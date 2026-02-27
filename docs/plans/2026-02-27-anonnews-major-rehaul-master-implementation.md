# AnonNews Major Rehaul Master Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Execute a full-stack rehaul of AnonNews over 3-6 months with a single Next.js app, modern smart contract pipeline, and stable Base chain strategy.

**Architecture:** The target architecture separates concerns into `apps/web`, `packages/contracts`, and `packages/shared` in a workspace monorepo. Frontend read paths use server-friendly data access, while transaction signing remains in client wallet flows. Shared ABI and chain config are centralized to eliminate drift.

**Tech Stack:** Next.js App Router, TypeScript, shadcn/ui, Tailwind, wagmi v2, viem, TanStack Query, Hardhat (@nomicfoundation plugins), Base Sepolia/Base Mainnet.

---

## Phase Files

1. [Phase 1 - Foundation Replatform](./2026-02-27-phase-1-foundation-replatform-implementation.md)
2. [Phase 2 - Contracts and Web3 Modernization](./2026-02-27-phase-2-contracts-web3-modernization-implementation.md)
3. [Phase 3 - Product Migration to Next.js](./2026-02-27-phase-3-product-migration-nextjs-implementation.md)
4. [Phase 4 - Reliability, Security, and Observability](./2026-02-27-phase-4-reliability-security-observability-implementation.md)
5. [Phase 5 - Delivery System and Cutover](./2026-02-27-phase-5-delivery-system-cutover-implementation.md)
6. [Phase 6 - Chain Migration to Base](./2026-02-27-phase-6-chain-migration-base-implementation.md)

## Execution Order

- Run phases in order unless a dependency note explicitly allows parallel workstreams.
- Use short-lived branches per phase task cluster.
- Require green checks before starting the next phase.

## Global Working Rules

- Keep each PR scoped to one phase task cluster.
- Enforce TDD for contract logic and critical frontend flows.
- Commit at least once per completed sub-task cluster (2-5 atomic steps).
- Do not cut over production chain or retire legacy frontend until all Phase 5 gates pass.

## Global Quality Gates

- `apps/web`: lint + typecheck + unit/integration tests pass.
- `packages/contracts`: compile + test + lint + security checks pass.
- `packages/shared`: build and type exports pass.
- CI must pass on pull requests and protected branches.

