# AnonNews Task Tracker

Last updated: 2026-03-05 (Phase 4 Tasks 1-5 complete)

## Status Legend

- `[x]` Completed
- `[ ]` Not started
- `[-]` In progress
- `[!]` Blocked

## Program Milestones

- [x] Phase 1 - Foundation Replatform
- [x] Phase 2 - Contracts and Web3 Modernization
- [x] Phase 3 - Product Migration to Next.js
- [ ] Phase 4 - Reliability, Security, and Observability
- [ ] Phase 5 - Delivery System and Cutover
- [ ] Phase 6 - Chain Migration to Base

## Phase 1 - Foundation Replatform
Source: [2026-02-27-phase-1-foundation-replatform-implementation.md](./plans/2026-02-27-phase-1-foundation-replatform-implementation.md)

- [x] Task 1: Initialize workspace monorepo skeleton
- [x] Task 2: Harden Next.js app baseline in `apps/web`
- [x] Task 3: Initialize shadcn/ui design foundation
- [x] Task 4: Shared package bootstrap
- [x] Task 5: Architecture decision records and dev docs
- [x] Closure: Make `@anonnews/shared` dist-only exports
- [x] Closure: Ensure root web scripts prebuild shared artifacts
- [x] Closure: Validate `/design-system` route behavior in dev and production

## Phase 2 - Contracts and Web3 Modernization
Source: [2026-02-27-phase-2-contracts-web3-modernization-implementation.md](./plans/2026-02-27-phase-2-contracts-web3-modernization-implementation.md)

- [x] Task 1: Rehaul contracts stack from Hardhat to Foundry (production-grade shift)
- [x] Task 2: Fix contract correctness defects first (regression coverage + `getAllNews` indexing fix in Foundry tests/contracts)
- [x] Task 3: Standardize deployment and verification pipeline (deploy/finalize/manifest scripts + runbook complete; deployed to Ethereum Sepolia via Alchemy RPC)
- [x] Task 4: Publish ABI and typed contract surface to shared package (`abi:export`, `abi:check`, `packages/shared/src/abi/AnonNews.json`, `packages/shared/src/generated/anonNews.ts`, added ethSepolia to `chains.ts` and `contracts.ts`)
- [x] Task 5: Contract quality gates (`.github/workflows/contracts-quality.yml` + `slither.config.json` added; compilation and foundry-rs testing verified locally)
- [x] Rehaul Complete: Foundry toolchain adopted in `packages/contracts` (`forge` build/test/fmt, Solidity tests, Foundry deploy script, Hardhat configs/scripts removed)

## Phase 3 - Product Migration to Next.js
Source: [2026-02-27-phase-3-product-migration-nextjs-implementation.md](./plans/2026-02-27-phase-3-product-migration-nextjs-implementation.md)
Parity: [route-parity-matrix.md](./plans/parity/route-parity-matrix.md)

- [x] Task 1: Define route map and feature parity matrix (`docs/plans/parity/route-parity-matrix.md` created)
- [x] Task 2: Build data layer boundaries (`src/lib/contracts/`, `src/lib/ipfs/`, `src/lib/news/read-service.ts`, `write-service.ts`)
- [x] Task 3: Implement feed and post details (`news-feed.tsx`, `news-card.tsx`, `full-post-view.tsx`, `/news`, `/post/[slug]` pages)
- [x] Task 4: Implement post creation and media upload (`create-post-form.tsx`, `/post` wallet-gated page, IPFS pipeline)
- [x] Task 5: Implement voting lifecycle (`vote-button.tsx` with optimistic update, own-post guard, rollback on failure)
- [x] Task 6: Migrate legacy frontend theme (`apps/web` styling updated to match brutalist aesthetic, layout and navigation modernized, standard emojis replaced with `lucide-react`)
- [x] Task 7: Frontend test coverage for core flows

## Phase 4 - Reliability, Security, and Observability
Source: [2026-02-27-phase-4-reliability-security-observability-implementation.md](./plans/2026-02-27-phase-4-reliability-security-observability-implementation.md)

- [x] Task 1: Implement RPC fallback and health policy (`packages/shared/src/rpc/endpoints.ts`, `apps/web/src/lib/rpc/fallback-client.ts`, `apps/web/src/lib/rpc/health-check.ts`, `apps/web/src/lib/contracts/read.ts`)
- [x] Task 2: Standardize transaction state machine in UI (`apps/web/src/lib/tx/use-transaction-state-machine.ts`, receipt-driven flow in `create-post-form.tsx` and `vote-button.tsx`)
- [x] Task 3: Error boundaries and structured error reporting (`apps/web/app/error.tsx`, `apps/web/app/global-error.tsx`, `apps/web/src/lib/errors/app-error.ts`, `apps/web/src/lib/errors/report-error.ts`)
- [x] Task 4: Add security and dependency controls (`.github/workflows/security.yml`, `apps/web/.npm-audit-baseline.json`, existing contracts slither checks retained)
- [x] Task 5: Observability dashboards and alerts (`apps/web/src/lib/metrics/emit.ts`, `docs/operations/observability-metrics.md`, `docs/operations/alerts-runbook.md`)

## Phase 5 - Delivery System and Cutover
Source: [2026-02-27-phase-5-delivery-system-cutover-implementation.md](./plans/2026-02-27-phase-5-delivery-system-cutover-implementation.md)

- [ ] Task 1: CI pipeline consolidation
- [ ] Task 2: Staging deployment and smoke validation
- [ ] Task 3: Release process and rollback design
- [ ] Task 4: Legacy frontend retirement procedure
- [ ] Task 5: Post-cutover stabilization sprint

## Phase 6 - Chain Migration to Base
Source: [2026-02-27-phase-6-chain-migration-base-implementation.md](./plans/2026-02-27-phase-6-chain-migration-base-implementation.md)

- [-] Task 1: Build network abstraction layer (Base chain metadata centralized in `@anonnews/shared` and consumed by `apps/web`; env mapping module still pending)
- [ ] Task 2: Contract deployments on Base Sepolia
- [ ] Task 3: Frontend staging cutover to Base Sepolia
- [ ] Task 4: Mainnet readiness checklist
- [ ] Task 5: Base mainnet deployment and production cutover
- [ ] Task 6: Migration closure and legacy cleanup

## Global Quality Gates
Source: [2026-02-27-anonnews-major-rehaul-master-implementation.md](./plans/2026-02-27-anonnews-major-rehaul-master-implementation.md)

- [x] `apps/web`: lint + typecheck + build baseline active
- [x] `packages/contracts`: compile + test + lint scripts active
- [x] `packages/shared`: build + type exports active
- [ ] CI quality gates fully configured for all packages and protected branches

## Active Blockers / Notes

- [!] `pnpm install` may fail in restricted environments without npm registry access.
- [!] Foundry CLI (`forge`, `cast`, `anvil`) is required for contract task validation and is not currently installed in this environment.
- [x] Base Sepolia deploy is bypassed; successfully deployed to Ethereum Sepolia with Alchemy, verifying the entire end-to-end pipeline.
- [ ] Capture deployment environment matrix for staging and production before Phase 5.
