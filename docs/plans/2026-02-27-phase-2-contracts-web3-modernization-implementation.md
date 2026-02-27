# Phase 2 Contracts and Web3 Modernization Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Modernize smart contract tooling, fix contract correctness issues, and establish a deterministic deploy + ABI publishing pipeline.

**Architecture:** `packages/contracts` becomes the source of truth for contract code, deployments, verification, and generated artifacts. `packages/shared` consumes generated ABI/types and exposes them to frontend code.

**Tech Stack:** Hardhat with `@nomicfoundation` plugins, Solidity, TypeChain or ABI exports, Base Sepolia, Base Mainnet.

---

### Task 1: Migrate Hardhat Plugin Stack

**Files:**
- Modify: `packages/contracts/package.json`
- Modify: `packages/contracts/hardhat.config.js` (or `.ts`)
- Modify: `packages/contracts/.eslintrc*` if plugin/lint assumptions change

**Step 1: Replace deprecated plugins**

- Remove:
  - `@nomiclabs/hardhat-ethers`
  - `@nomiclabs/hardhat-etherscan`
  - legacy toolbox packages as needed
- Add:
  - `@nomicfoundation/hardhat-ethers`
  - `@nomicfoundation/hardhat-verify`
  - optional `@nomicfoundation/hardhat-network-helpers`

**Step 2: Update config imports/requires**

- Replace legacy plugin require lines with `@nomicfoundation/*`.
- Validate network sections are explicit for Base environments.

**Step 3: Verify compile/test parity**

Run:
- `pnpm --filter contracts compile`
- `pnpm --filter contracts test`

Expected:
- Same or better test pass rate after migration.

### Task 2: Fix Contract Correctness Defects First

**Files:**
- Modify: `packages/contracts/contracts/AnonNews.sol`
- Modify: `packages/contracts/test/AnonNews.test.js`

**Step 1: Add failing regression test**

- Add test covering:
  - `getAllNews` returns first inserted post.
  - returned array length and indexing correctness.

**Step 2: Run targeted test**

Run:
- `pnpm --filter contracts test -- AnonNews`

Expected:
- Failing assertion on current indexing bug.

**Step 3: Apply minimal contract fix**

- Correct loop indexing logic.
- Keep storage layout and external interface stable unless explicitly refactoring.

**Step 4: Re-run all contract tests**

Run:
- `pnpm --filter contracts test`

Expected:
- Full suite green.

### Task 3: Standardize Deployment and Verification Pipeline

**Files:**
- Create/Modify: `packages/contracts/scripts/deploy-sepolia-base.*`
- Create/Modify: `packages/contracts/scripts/deploy-mainnet-base.*`
- Create: `packages/contracts/deployments/README.md`
- Modify: `packages/contracts/package.json` scripts

**Step 1: Add environment-separated deploy scripts**

- Explicit script per environment.
- Include dry-run mode where possible.

**Step 2: Add verification script**

- Contract address + constructor args support.
- Network-aware verification endpoint usage.

**Step 3: Add deployment manifest output**

- Persist deployment metadata to JSON:
  - contract name
  - address
  - chain id
  - tx hash
  - deploy timestamp

**Step 4: Validate on Base Sepolia**

Run:
- deploy script
- verify script

Expected:
- Verified contract and manifest committed (non-secret metadata only).

### Task 4: Publish ABI and Typed Contract Surface to Shared Package

**Files:**
- Create: `packages/contracts/scripts/export-abi.*`
- Create: `packages/shared/src/abi/AnonNews.json`
- Create: `packages/shared/src/generated/*` (if using generated types)
- Modify: `packages/shared/src/index.ts`
- Modify: `packages/contracts/package.json` post-compile hooks

**Step 1: Define ABI export contract**

- Exact artifact path mapping from contracts package to shared package.

**Step 2: Add generation command**

Run:
- `pnpm --filter contracts abi:export`

Expected:
- Shared package updates with latest ABI/types.

**Step 3: Add drift guard**

- CI check fails if ABI changes are uncommitted after compile/test.

### Task 5: Contract Quality Gates

**Files:**
- Modify/Create: `packages/contracts/.solhint.json`
- Create: `packages/contracts/slither.config.json` (or equivalent)
- Modify: CI workflow file in `infra` or `.github/workflows`

**Step 1: Add lint and static checks**

- `solhint` for style/security smells.
- `slither` for security analysis (if available in CI environment).

**Step 2: Add gas report baseline**

- Track gas costs for key functions.
- Store summary artifact per CI run.

**Step 3: Enforce PR checks**

- Required checks:
  - compile
  - test
  - lint
  - static analysis

## Phase 2 Definition of Done

- Hardhat stack fully migrated to `@nomicfoundation`.
- Known contract correctness bug fixed with regression coverage.
- Base Sepolia deployment + verification works end-to-end.
- ABI/types exported to shared package and consumed downstream.
- Contract quality gates enforced in CI.

