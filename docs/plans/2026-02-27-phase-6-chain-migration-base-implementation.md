# Phase 6 Chain Migration to Base Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Complete chain migration from legacy Mumbai assumptions to Base Sepolia staging and Base Mainnet production.

**Architecture:** Network selection is centralized in `packages/shared` and consumed by both contract scripts and frontend wallet configuration. Deployment artifacts are environment-scoped and versioned for rollback confidence.

**Tech Stack:** Base Sepolia/Base Mainnet, wagmi v2, viem, Hardhat deploy/verify scripts, explorer verification.

---

### Task 1: Build Network Abstraction Layer

**Files:**
- Create: `packages/shared/src/chains/base.ts`
- Modify: `packages/shared/src/chains.ts`
- Create: `packages/shared/src/networks/env-map.ts`
- Modify: `apps/web/src/lib/constants.ts` to import from shared
- Modify: contracts network constants in `packages/contracts`

**Step 1: Define explicit chain objects**

- `BASE_SEPOLIA`
- `BASE_MAINNET`
- Include chain id, rpc urls, explorer urls, native currency metadata.

**Step 2: Add environment mapping**

- `development` -> Base Sepolia
- `staging` -> Base Sepolia
- `production` -> Base Mainnet

**Step 3: Remove hardcoded Mumbai references**

- Search and eliminate chain-specific literals from app and contracts.

### Task 2: Contract Deployments on Base Sepolia

**Files:**
- Modify/Create: `packages/contracts/scripts/deploy-base-sepolia.*`
- Modify/Create: `packages/contracts/scripts/verify-base-sepolia.*`
- Create: `packages/contracts/deployments/base-sepolia/AnonNews.json`

**Step 1: Deploy with isolated deployer key**

- Use environment-scoped private key and RPC.

**Step 2: Verify on explorer**

- Automate verify command in script and CI job.

**Step 3: Publish deployment metadata**

- Address, tx hash, chain id, ABI version hash.

### Task 3: Frontend Staging Cutover to Base Sepolia

**Files:**
- Modify: `apps/web/src/lib/contracts/client.ts`
- Modify: `apps/web/src/lib/contracts/read.ts`
- Modify: wallet connector config in `apps/web`
- Modify: `apps/web/.env.example`

**Step 1: Point read/write clients to Base Sepolia**

- Ensure both server reads and client wallet flows use consistent chain id.

**Step 2: Update UI chain messaging**

- User-facing network mismatch prompts must reference Base Sepolia.

**Step 3: Validate end-to-end**

- Connect wallet.
- Create post.
- View post.
- Vote.
- Verify event/log visibility in explorer.

### Task 4: Mainnet Readiness Checklist

**Files:**
- Create: `docs/operations/mainnet-readiness-checklist.md`
- Create: `docs/operations/mainnet-launch-approvals.md`
- Create: `docs/operations/mainnet-risk-register.md`

**Step 1: Security and gas sign-off**

- Contract test + static analysis + gas review all approved.

**Step 2: Operational sign-off**

- On-call owner assigned.
- Alerting and dashboards validated.
- Rollback playbook reviewed.

**Step 3: Product sign-off**

- UX and legal/compliance constraints reviewed if applicable.

### Task 5: Base Mainnet Deployment and Production Cutover

**Files:**
- Create: `packages/contracts/deployments/base-mainnet/AnonNews.json`
- Modify: production environment config in app deployment target
- Modify: `README.md` and `AGENTS.md` network sections

**Step 1: Deploy and verify to Base Mainnet**

- Capture deployment metadata and explorer links.

**Step 2: Update production app configuration**

- Switch production chain id and RPC endpoint mapping.

**Step 3: Launch guarded rollout**

- Start with controlled percentage or canary environment where possible.

**Step 4: Observe and stabilize**

- Monitor first 24h/72h metrics and incident signals.

### Task 6: Migration Closure and Legacy Cleanup

**Files:**
- Create: `docs/migration/mumbai-to-base-migration-report.md`
- Update: historical docs mentioning Mumbai/Amoy

**Step 1: Remove deprecated references**

- Update docs, scripts, comments, and runbooks.

**Step 2: Capture migration outcomes**

- What changed, incident summary, follow-up tasks.

## Phase 6 Definition of Done

- Staging runs on Base Sepolia with successful user flows.
- Production runs on Base Mainnet with verified contracts.
- No active Mumbai assumptions remain in code or docs.
- Migration report and operational artifacts are complete.

