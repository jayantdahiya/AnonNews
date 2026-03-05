# ADR 0001: Monorepo Structure

- Status: Accepted
- Date: 2026-02-28

## Context

AnonNews historically evolved as separate projects with duplicated tooling and drifting configuration. This made cross-package changes expensive and increased integration risk.

## Decision

Adopt a pnpm workspace monorepo with canonical package boundaries:

- `apps/web`: Next.js App Router frontend.
- `packages/contracts`: Hardhat smart contract workspace.
- `packages/shared`: Shared chain and contract metadata/types.
- `frontend`: Legacy React app retained as read-only reference during migration.

Use root scripts to orchestrate package-level dev/build/lint/typecheck/test flows.

## Consequences

- Faster cross-package iteration with deterministic workspace commands.
- Single lockfile and consistent package manager behavior.
- Clear ownership boundaries and lower integration drift.
- Temporary cost: maintaining legacy app read-only until migration completes.
