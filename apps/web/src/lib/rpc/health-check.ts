import type { RpcEndpoint } from "@anonnews/shared";

export type EndpointHealth = {
    endpoint: RpcEndpoint;
    consecutiveFailures: number;
    totalFailures: number;
    totalSuccesses: number;
    lastFailureAt?: number;
    circuitOpenUntil?: number;
};

export type RpcHealthSnapshot = {
    activeEndpointId: string;
    failoverCount: number;
    endpoints: EndpointHealth[];
};

type HealthMonitorOptions = {
    failureThreshold: number;
    cooldownMs: number;
};

export class RpcHealthMonitor {
    private readonly endpointStates: EndpointHealth[];
    private activeIndex = 0;
    private failoverCount = 0;

    public constructor(
        private readonly endpoints: RpcEndpoint[],
        private readonly options: HealthMonitorOptions,
    ) {
        if (endpoints.length === 0) {
            throw new Error("[rpc] Health monitor requires at least one endpoint");
        }

        this.endpointStates = endpoints.map((endpoint) => ({
            endpoint,
            consecutiveFailures: 0,
            totalFailures: 0,
            totalSuccesses: 0,
        }));
    }

    public pickEndpoint(now = Date.now()): { index: number; endpoint: RpcEndpoint } {
        const total = this.endpointStates.length;

        for (let offset = 0; offset < total; offset += 1) {
            const index = (this.activeIndex + offset) % total;
            const state = this.endpointStates[index];

            if (!state.circuitOpenUntil || state.circuitOpenUntil <= now) {
                return { index, endpoint: state.endpoint };
            }
        }

        return { index: this.activeIndex, endpoint: this.endpointStates[this.activeIndex].endpoint };
    }

    public recordSuccess(index: number): void {
        const state = this.endpointStates[index];
        state.totalSuccesses += 1;
        state.consecutiveFailures = 0;
        state.circuitOpenUntil = undefined;

        this.activeIndex = index;
    }

    public recordFailure(index: number, now = Date.now()): void {
        const state = this.endpointStates[index];
        state.totalFailures += 1;
        state.consecutiveFailures += 1;
        state.lastFailureAt = now;

        if (state.consecutiveFailures >= this.options.failureThreshold) {
            state.circuitOpenUntil = now + this.options.cooldownMs;
            state.consecutiveFailures = 0;
        }

        if (this.endpointStates.length > 1) {
            this.activeIndex = (index + 1) % this.endpointStates.length;
            this.failoverCount += 1;
        }
    }

    public snapshot(): RpcHealthSnapshot {
        return {
            activeEndpointId: this.endpointStates[this.activeIndex].endpoint.id,
            failoverCount: this.failoverCount,
            endpoints: this.endpointStates.map((state) => ({ ...state })),
        };
    }
}
