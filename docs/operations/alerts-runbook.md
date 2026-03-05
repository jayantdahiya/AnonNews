# Alerts Runbook

## Alert Thresholds

- RPC degradation
  - Trigger: `rpc.success_rate < 0.97` for 10m
  - Severity: Sev2
  - Action: verify active endpoint health, rotate provider key if needed
- Failover storm
  - Trigger: `rpc.failover.count > 20` in 15m
  - Severity: Sev2
  - Action: inspect fallback endpoints and provider incidents
- Transaction latency
  - Trigger: `tx.confirmation.ms p95 > 120000` for 15m
  - Severity: Sev2
  - Action: inspect chain congestion and wallet/provider issues
- Client error spike
  - Trigger: `client.error.count` exceeds 2% of route volume for 15m
  - Severity: Sev2
  - Action: inspect latest deploy and rollback if regression confirmed
- IPFS metadata failures
  - Trigger: `ipfs.metadata.success_rate < 0.98` for 15m
  - Severity: Sev3
  - Action: verify gateway availability and auth configuration

## Escalation Path

1. On-call engineer acknowledges within 10 minutes.
2. If unresolved in 20 minutes, escalate to web lead.
3. If customer-impacting for 30+ minutes, declare incident and page platform owner.

## Synthetic Validation (Staging)

Run once per release candidate:

1. Simulate RPC outage with an invalid primary RPC URL and verify RPC alerts fire.
2. Force tx revert path and verify `client.error.count` and tx failure alerts.
3. Force metadata fetch failures (bad IPFS URL) and verify IPFS alert path.
4. Confirm alert delivery to paging channel and incident channel.
