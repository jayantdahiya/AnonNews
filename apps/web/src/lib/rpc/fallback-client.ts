import {
    DEFAULT_RPC_RETRY_POLICY,
    resolveRpcEndpoints,
    type RpcEndpoint,
    type RpcRetryPolicy,
} from "@anonnews/shared";
import { createPublicClient, http } from "viem";
import { base, baseSepolia, sepolia } from "wagmi/chains";

import { emitCounter, emitMetric } from "@/src/lib/metrics/emit";
import { RpcHealthMonitor, type RpcHealthSnapshot } from "./health-check";

type RpcFallbackClient = {
    readContract: (parameters: Parameters<ReturnType<typeof createPublicClient>["readContract"]>[0]) => Promise<unknown>;
    getHealthSnapshot: () => RpcHealthSnapshot;
};

const fallbackClients = new Map<string, RpcFallbackClient>();

function resolveChain(chainId: number) {
    switch (chainId) {
        case base.id:
            return base;
        case baseSepolia.id:
            return baseSepolia;
        case sepolia.id:
            return sepolia;
        default:
            throw new Error(`[rpc] Unsupported chain id for fallback client: ${chainId}`);
    }
}

function sleep(ms: number): Promise<void> {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}

function createClients(chain: ReturnType<typeof resolveChain>, endpoints: RpcEndpoint[]) {
    return endpoints.map((endpoint) =>
        createPublicClient({
            chain,
            transport: http(endpoint.url, { timeout: endpoint.timeoutMs }),
        }),
    );
}

export function getRpcFallbackClient(
    chainId: number,
    primaryRpcUrl?: string,
    retryPolicy: RpcRetryPolicy = DEFAULT_RPC_RETRY_POLICY,
): RpcFallbackClient {
    const cacheKey = `${chainId}:${primaryRpcUrl ?? ""}`;
    const existing = fallbackClients.get(cacheKey);

    if (existing) {
        return existing;
    }

    const chain = resolveChain(chainId);
    const endpoints = resolveRpcEndpoints(chainId, primaryRpcUrl);
    const clients = createClients(chain, endpoints);
    const monitor = new RpcHealthMonitor(endpoints, {
        failureThreshold: retryPolicy.circuitBreakerFailureThreshold,
        cooldownMs: retryPolicy.circuitBreakerCooldownMs,
    });

    const rpcClient: RpcFallbackClient = {
        async readContract(parameters) {
            let lastError: unknown;
            for (let attempt = 1; attempt <= retryPolicy.maxAttempts; attempt += 1) {
                const { index } = monitor.pickEndpoint();
                const selectedClient = clients[index];
                const endpoint = endpoints[index];

                try {
                    const result = await selectedClient.readContract(parameters);
                    monitor.recordSuccess(index);
                    emitMetric("rpc.success_rate", 1, {
                        chainId,
                        endpointId: endpoint.id,
                        tier: endpoint.tier,
                    });
                    return result;
                } catch (error) {
                    lastError = error;
                    monitor.recordFailure(index);
                    emitMetric("rpc.success_rate", 0, {
                        chainId,
                        endpointId: endpoint.id,
                        tier: endpoint.tier,
                    });
                    emitCounter("rpc.failover.count", {
                        chainId,
                        endpointId: endpoint.id,
                        attempt,
                    });

                    if (attempt < retryPolicy.maxAttempts) {
                        const delay = retryPolicy.baseDelayMs * 2 ** (attempt - 1);
                        await sleep(delay);
                    }
                }
            }

            throw new Error(
                `[rpc] Failed after ${retryPolicy.maxAttempts} attempts across ${endpoints.length} endpoints`,
                { cause: lastError },
            );
        },
        getHealthSnapshot() {
            return monitor.snapshot();
        },
    };

    fallbackClients.set(cacheKey, rpcClient);
    return rpcClient;
}

export function getRpcHealthSnapshot(chainId: number, primaryRpcUrl?: string): RpcHealthSnapshot {
    return getRpcFallbackClient(chainId, primaryRpcUrl).getHealthSnapshot();
}
