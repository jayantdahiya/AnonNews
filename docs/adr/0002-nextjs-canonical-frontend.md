# ADR 0002: Next.js as Canonical Frontend

- Status: Accepted
- Date: 2026-02-28

## Context

AnonNews currently has multiple frontend implementations (`frontend` React app and `apps/web` Next.js app). Dual-write frontend development increases delivery latency and defect risk.

## Decision

Treat `apps/web` as the canonical frontend target for all ongoing architecture work. Keep `frontend` in a read-only state for rollback/reference only.

`apps/web` baseline requirements in Phase 1:

- TypeScript strict mode.
- Runtime env validation with fail-fast behavior.
- Tailwind + shadcn-style primitive foundation.
- Theme support with hydration-safe rendering.

## Consequences

- New features and migration work happen only in `apps/web`.
- Operational docs and CI checks focus on the canonical app.
- Legacy frontend remains available for comparison but does not receive net-new features.
