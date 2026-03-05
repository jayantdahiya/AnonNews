import { describe, expect, it } from "vitest";

import type { RpcEndpoint } from "@anonnews/shared";

import { RpcHealthMonitor } from "@/src/lib/rpc/health-check";

const endpoints: RpcEndpoint[] = [
  {
    id: "primary",
    label: "Primary",
    url: "https://primary.example",
    tier: "paid",
    timeoutMs: 5_000,
  },
  {
    id: "fallback",
    label: "Fallback",
    url: "https://fallback.example",
    tier: "public",
    timeoutMs: 5_000,
  },
];

describe("RpcHealthMonitor", () => {
  it("fails over to the next endpoint after a failure", () => {
    const monitor = new RpcHealthMonitor(endpoints, {
      failureThreshold: 3,
      cooldownMs: 10_000,
    });

    const first = monitor.pickEndpoint(1_000);
    expect(first.endpoint.id).toBe("primary");

    monitor.recordFailure(first.index, 1_000);

    const next = monitor.pickEndpoint(1_001);
    expect(next.endpoint.id).toBe("fallback");
    expect(monitor.snapshot().failoverCount).toBe(1);
  });

  it("opens circuit breaker after threshold failures", () => {
    const monitor = new RpcHealthMonitor(endpoints, {
      failureThreshold: 2,
      cooldownMs: 10_000,
    });

    const first = monitor.pickEndpoint(100);
    monitor.recordFailure(first.index, 100);
    monitor.recordFailure(first.index, 200);

    const state = monitor.snapshot().endpoints.find((entry) => entry.endpoint.id === "primary");
    expect(state?.circuitOpenUntil).toBe(10_200);
  });
});
