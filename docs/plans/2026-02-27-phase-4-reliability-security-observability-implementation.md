# Phase 4 Reliability Security Observability Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Make production behavior predictable under RPC failures, transaction failures, dependency risk, and runtime errors.

**Architecture:** Reliability is added as a cross-cutting layer: RPC fallback at client/service level, consistent transaction state machine at UX level, and centralized telemetry for failures and degraded performance.

**Tech Stack:** Next.js logging/error boundaries, wagmi/viem clients, RPC fallback providers, CI security tooling, observability backend.

---

### Task 1: Implement RPC Fallback and Health Policy

**Files:**
- Create: `packages/shared/src/rpc/endpoints.ts`
- Create: `apps/web/src/lib/rpc/fallback-client.ts`
- Create: `apps/web/src/lib/rpc/health-check.ts`
- Modify: `apps/web/src/lib/contracts/read.ts`

**Step 1: Define primary/secondary RPC list**

- Include at least one paid and one public fallback endpoint for each environment.

**Step 2: Add fallback selection logic**

- Retry policy with capped attempts.
- Backoff and circuit-breaker behavior for failing endpoint.

**Step 3: Surface endpoint health metrics**

- Track active endpoint and failover counts.

### Task 2: Standardize Transaction State Machine in UI

**Files:**
- Create: `apps/web/src/lib/tx/state-machine.ts`
- Create: `apps/web/src/components/tx/tx-status-badge.tsx`
- Create: `apps/web/src/components/tx/tx-status-toast.tsx`
- Modify: vote/post action components to use shared tx model

**Step 1: Define canonical states**

- `idle`, `awaiting_wallet`, `submitted`, `pending`, `confirmed`, `failed`.

**Step 2: Implement reusable hooks**

- Hook returns state + transitions + metadata (`hash`, `error`, `confirmations`).

**Step 3: Replace ad-hoc alerts**

- Remove direct `alert()` patterns.
- Route all status via shared component and toast system.

### Task 3: Error Boundaries and Structured Error Reporting

**Files:**
- Create: `apps/web/app/error.tsx`
- Create: `apps/web/app/global-error.tsx`
- Create: `apps/web/src/lib/errors/app-error.ts`
- Create: `apps/web/src/lib/errors/report-error.ts`
- Modify: route-level components to throw typed errors

**Step 1: Add route-level recoverability**

- User-friendly retry paths for transient failures.

**Step 2: Add typed error categories**

- `RpcUnavailableError`
- `ContractCallError`
- `MetadataDecodeError`
- `WalletActionRejectedError`

**Step 3: Emit structured events**

- Include operation, route, chain id, and correlation id.

### Task 4: Add Security and Dependency Controls

**Files:**
- Create/Modify CI files: `.github/workflows/security.yml` (or `infra/ci/security.yml`)
- Create: `packages/contracts/slither.config.json` (if not added earlier)
- Create: `apps/web/.npm-audit-baseline.json` (optional baseline strategy)

**Step 1: Add automated dependency scanning**

- Fail builds on high/critical vulnerabilities above policy threshold.

**Step 2: Add contract static analysis**

- Run security static checks on every PR touching contracts.

**Step 3: Add secret leak scanning**

- Block merge when known secret patterns are detected.

### Task 5: Observability Dashboards and Alerts

**Files:**
- Create: `docs/operations/observability-metrics.md`
- Create: `docs/operations/alerts-runbook.md`
- Create: `apps/web/src/lib/metrics/emit.ts`

**Step 1: Define SLO metrics**

- RPC success rate
- Tx confirmation time percentile
- Client error rate by route
- IPFS metadata fetch success rate

**Step 2: Define alert thresholds**

- Per-metric threshold and escalation path.

**Step 3: Validate alert realism**

- Trigger synthetic failures in staging and verify alert delivery.

## Phase 4 Definition of Done

- RPC fallback works and is test-verified.
- All transaction paths use shared state machine UX.
- Errors are recoverable and traceable with structured telemetry.
- Security and dependency checks are enforced in CI.
- On-call docs and alert runbooks are present and tested.

