# AGENTS.md

## Project Overview

AnonNews is a decentralized news platform organized as a workspace monorepo.

Canonical active workspaces:

- `apps/web`: Next.js 14 + TypeScript app (canonical frontend).
- `packages/contracts`: Hardhat smart contract workspace.
- `packages/shared`: Shared chain/contract metadata and types.

Legacy workspace:

- `frontend/`: React app retained as read-only reference during migration.

## Setup Commands

From repo root:

- Install all workspace dependencies:
  - `pnpm install`

Package-specific installs (if needed):

- `cd apps/web && pnpm install`
- `cd packages/contracts && pnpm install`
- `cd packages/shared && pnpm install`

## Development Commands

From repo root:

- Web app:
  - `pnpm dev:web`
- Web build:
  - `pnpm build:web`
- Web lint/typecheck:
  - `pnpm lint:web`
  - `pnpm typecheck:web`

`dev:web`, `lint:web`, `typecheck:web`, and `build:web` automatically run `shared:build` first so `@anonnews/shared` dist artifacts are always present.

- Contracts:
  - `pnpm contracts:compile`
  - `pnpm contracts:test`
  - `pnpm contracts:lint`

- Shared package:
  - `pnpm shared:build`

## Testing & Validation

Run checks for only the package(s) changed, then run cross-package checks when changes span boundaries.

- Web checks:
  - `pnpm --filter @anonnews/web lint`
  - `pnpm --filter @anonnews/web typecheck`
  - `pnpm --filter @anonnews/web build`

- Shared checks:
  - `pnpm --filter @anonnews/shared build`

- Contracts checks:
  - `pnpm --filter @anonnews/contracts lint`
  - `pnpm --filter @anonnews/contracts compile`
  - `pnpm --filter @anonnews/contracts test`

- End-to-end workspace gate:
  - `pnpm verify`

`pnpm verify` includes web build, so it requires valid web environment variables from `apps/web/.env.example`.

## Environment & Secrets

Do not commit secrets. Keep them in local environment files.

`apps/web` expects:

- `NEXT_PUBLIC_APP_URL`
- `NEXT_PUBLIC_CHAIN_ID`
- `NEXT_PUBLIC_RPC_URL`
- `NEXT_PUBLIC_CONTRACT_ADDRESS`
- `NEXT_PUBLIC_ALCHEMY_API_KEY`
- `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`
- `INFURA_PROJECT_ID`
- `INFURA_PROJECT_SECRET`

`packages/contracts` expects:

- `ALCHEMY_URL`
- `PRIVATE_KEY`
- `BASESCAN_API_KEY`

Never hardcode private keys, RPC URLs, or API tokens in source files.

## Code Style & Editing Guidelines

- Keep changes scoped to the relevant subproject.
- Prefer small, targeted edits over broad refactors.
- Follow existing style in each directory.
- Do not rename/move directories unless explicitly requested.
- Keep `frontend/` unchanged unless explicitly requested.

## PR / Commit Guidance

- Use focused commit messages that explain intent and impact.
- Include changed area(s): `apps/web`, `packages/contracts`, `packages/shared`, or `frontend`.
- Before opening a PR, run relevant checks listed above.
- Mention any skipped checks and why.

## Documentation Maintenance

- Keep `docs/tasks.md` as the source of truth for roadmap and execution status.
- Whenever a feature is marked as completed, update the corresponding checklist/status in `docs/tasks.md` in the same change.
