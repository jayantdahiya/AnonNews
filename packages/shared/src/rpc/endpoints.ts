import { CHAINS, type ChainKey } from "../chains";

export type RpcEndpointTier = "paid" | "public";

export type RpcEndpoint = {
  id: string;
  label: string;
  url: string;
  tier: RpcEndpointTier;
  timeoutMs: number;
};

export type RpcRetryPolicy = {
  maxAttempts: number;
  baseDelayMs: number;
  circuitBreakerFailureThreshold: number;
  circuitBreakerCooldownMs: number;
};

const DEFAULT_TIMEOUT_MS = 8_000;

const PUBLIC_RPC_ENDPOINTS: Record<ChainKey, RpcEndpoint[]> = {
  baseSepolia: [
    {
      id: "base-sepolia-public",
      label: "Base Sepolia Public",
      url: "https://sepolia.base.org",
      tier: "public",
      timeoutMs: DEFAULT_TIMEOUT_MS,
    },
  ],
  baseMainnet: [
    {
      id: "base-mainnet-public",
      label: "Base Mainnet Public",
      url: "https://mainnet.base.org",
      tier: "public",
      timeoutMs: DEFAULT_TIMEOUT_MS,
    },
  ],
  ethSepolia: [
    {
      id: "eth-sepolia-publicnode",
      label: "Ethereum Sepolia Public",
      url: "https://ethereum-sepolia-rpc.publicnode.com",
      tier: "public",
      timeoutMs: DEFAULT_TIMEOUT_MS,
    },
  ],
};

export const DEFAULT_RPC_RETRY_POLICY: RpcRetryPolicy = {
  maxAttempts: 3,
  baseDelayMs: 250,
  circuitBreakerFailureThreshold: 3,
  circuitBreakerCooldownMs: 30_000,
};

export function resolveRpcEndpoints(chainId: number, primaryRpcUrl?: string): RpcEndpoint[] {
  const chain = Object.values(CHAINS).find((candidate) => candidate.id === chainId);

  if (!chain) {
    throw new Error(`[rpc] Unsupported chain id: ${chainId}`);
  }

  const configuredPrimary = primaryRpcUrl?.trim();
  const endpoints: RpcEndpoint[] = [];

  if (configuredPrimary) {
    endpoints.push({
      id: `${chain.key}-primary`,
      label: `${chain.name} Primary`,
      url: configuredPrimary,
      tier: "paid",
      timeoutMs: DEFAULT_TIMEOUT_MS,
    });
  }

  endpoints.push(...PUBLIC_RPC_ENDPOINTS[chain.key]);

  const deduped = new Map<string, RpcEndpoint>();
  for (const endpoint of endpoints) {
    deduped.set(endpoint.url, endpoint);
  }

  return Array.from(deduped.values());
}
