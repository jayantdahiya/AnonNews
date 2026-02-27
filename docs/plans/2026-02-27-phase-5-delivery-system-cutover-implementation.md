# Phase 5 Delivery System and Cutover Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Establish robust CI/CD and execute a controlled migration to the new stack with rollback safety.

**Architecture:** Delivery reliability is handled through gated CI, staged deployments, explicit rollout checkpoints, and a rollback-ready artifact model.

**Tech Stack:** GitHub Actions (or equivalent), preview/staging environments, e2e smoke tests, release runbooks.

---

### Task 1: CI Pipeline Consolidation

**Files:**
- Create: `.github/workflows/ci.yml`
- Create: `.github/workflows/contracts.yml`
- Create: `.github/workflows/release-readiness.yml`
- Modify: root `package.json` scripts for CI entrypoints

**Step 1: Define package-aware jobs**

- `apps/web`: lint, typecheck, unit tests, build
- `packages/contracts`: compile, tests, lint, security checks
- `packages/shared`: build + type exports

**Step 2: Add path filters**

- Avoid running contract jobs for docs-only changes.
- Ensure full pipeline for release branches.

**Step 3: Add artifact uploads**

- Build artifact
- Test reports
- Coverage and gas report summaries

### Task 2: Staging Deployment and Smoke Validation

**Files:**
- Create: `docs/operations/staging-deploy-runbook.md`
- Create: `apps/web/tests/e2e/staging-smoke.spec.ts`
- Create: environment templates for staging

**Step 1: Define staging promotion criteria**

- Green CI + approved PR + successful deploy preview.

**Step 2: Add smoke tests**

- Home/feed loads.
- Post detail loads.
- Wallet connect UI works.
- Vote/post routes render without runtime crash.

**Step 3: Add manual validation checklist**

- Exploratory checklist for one release candidate per cycle.

### Task 3: Release Process and Rollback Design

**Files:**
- Create: `docs/operations/release-checklist.md`
- Create: `docs/operations/rollback-procedure.md`
- Create: `docs/operations/release-notes-template.md`

**Step 1: Define release gates**

- All required CI checks green.
- Staging smoke tests pass.
- No unresolved Sev1/Sev2 issues.

**Step 2: Define rollback triggers**

- Error rate threshold breach.
- Transaction failure spike.
- RPC degradation exceeding threshold.

**Step 3: Define rollback mechanism**

- Previous known-good deployment artifact.
- Environment variable-based rollback switch where possible.

### Task 4: Legacy Frontend Retirement Procedure

**Files:**
- Modify: `README.md`
- Modify: `AGENTS.md`
- Create: `docs/migration/legacy-frontend-retirement.md`
- Remove/Archive: `frontend/` (after final go-live hold period)

**Step 1: Freeze legacy codebase**

- Mark `frontend/` read-only except critical hotfix policy.

**Step 2: Execute cutover window**

- Route traffic and developer workflows to `apps/web`.

**Step 3: Hold rollback window**

- Keep legacy app available for defined interval (for example 2 weeks).

**Step 4: Archive and remove**

- Remove legacy app after successful stability window.

### Task 5: Post-Cutover Stabilization Sprint

**Files:**
- Create: `docs/operations/post-cutover-monitoring.md`
- Create: `docs/operations/incidents-log-template.md`

**Step 1: Monitor high-signal metrics daily**

- Transaction completion rate
- RPC error rate
- Client crash-free sessions

**Step 2: Run weekly triage**

- Track defects found post-cutover.
- Prioritize regressions before net-new features.

## Phase 5 Definition of Done

- CI/CD is the only accepted path to production.
- Staging and release runbooks are complete and tested.
- New stack is serving production traffic.
- Legacy frontend is retired with rollback period honored.

