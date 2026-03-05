# Observability Metrics

This document defines Phase 4 service-level indicators for `apps/web`.

## Metrics Catalog

- `rpc.success_rate`
  - Type: gauge (0 or 1 per contract-read attempt)
  - Dimensions: `chainId`, `endpointId`, `tier`
  - Target: >= 99% success over 15m windows
- `rpc.failover.count`
  - Type: counter
  - Dimensions: `chainId`, `endpointId`, `attempt`
  - Target: no sustained spikes (> 20 per 15m)
- `tx.confirmation.ms`
  - Type: timing
  - Dimensions: `status`
  - Target: p95 < 120000 ms on testnet
- `client.error.count`
  - Type: counter
  - Dimensions: `operation`, `code`, `status`
  - Target: < 2% of route activity per 15m
- `ipfs.metadata.success_rate`
  - Type: gauge (0 or 1 per metadata fetch)
  - Dimensions: `status`, `reason`
  - Target: >= 98% success over 15m windows

## Dashboard Views

- RPC reliability panel: success rate + failover counts by endpoint.
- Transaction panel: p50/p95/p99 confirmation latency.
- Client stability panel: top error operations by count.
- IPFS panel: metadata success trend and failure reasons.

## Owners

- Primary: Web platform on-call.
- Secondary: Contract/RPC owner for provider-level incidents.
