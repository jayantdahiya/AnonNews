# Phase 1 Foundation Replatform Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Create a stable monorepo foundation and production-grade Next.js baseline before feature migration.

**Architecture:** Establish `apps/web`, `packages/contracts`, and `packages/shared` as explicit ownership boundaries. Define root scripts, lint/type/test standards, and environment contracts so future phases are additive, not corrective.

**Tech Stack:** pnpm workspaces, Next.js App Router, TypeScript strict mode, ESLint, Prettier, shadcn/ui, Tailwind.

---

### Task 1: Initialize Workspace Monorepo Skeleton

**Files:**
- Create: `pnpm-workspace.yaml`
- Create: `package.json` (root workspace scripts)
- Create: `.npmrc`
- Create: `.gitignore` updates for workspace artifacts
- Move: `web/anon-news` -> `apps/web` (planned operation)
- Move: `backend/Smart Contract` -> `packages/contracts` (planned operation)
- Create: `packages/shared/package.json`

**Step 1: Define workspace map**

- Include globs:
  - `apps/*`
  - `packages/*`

**Step 2: Add root scripts**

- `dev:web`, `build:web`, `lint:web`, `test:web`
- `contracts:compile`, `contracts:test`, `contracts:lint`
- `shared:build`, `typecheck`, `lint`, `test`, `verify`

**Step 3: Add install constraints**

- Pin package manager with `"packageManager": "pnpm@<version>"`.
- Add `engine` constraints for Node runtime.

**Step 4: Validate workspace bootstrapping**

Run:
- `pnpm install`
- `pnpm -r list --depth 0`

Expected:
- `apps/web`, `packages/contracts`, and `packages/shared` resolve as workspace packages.

### Task 2: Harden Next.js App Baseline in `apps/web`

**Files:**
- Modify: `apps/web/package.json`
- Modify: `apps/web/tsconfig.json`
- Modify: `apps/web/eslint.config.*` or `.eslintrc*`
- Create: `apps/web/.env.example`
- Create: `apps/web/src/lib/env.ts`
- Create: `apps/web/src/lib/constants.ts`
- Modify: `apps/web/app/layout.tsx`

**Step 1: Enforce strict TS + lint hygiene**

- Enable strict TS settings.
- Add scripts:
  - `typecheck`
  - `lint`
  - `lint:fix`
  - `test` (placeholder if tests are added in Phase 3)

**Step 2: Add runtime env validation**

- Validate required vars at startup.
- Fail fast in local/dev if required keys are missing.

**Step 3: Replace scaffold metadata and defaults**

- Update app title/description.
- Remove default starter placeholders.

**Step 4: Validate app baseline**

Run:
- `pnpm --filter web lint`
- `pnpm --filter web typecheck`
- `pnpm --filter web build`

Expected:
- Zero lint/type/build errors.

### Task 3: Initialize shadcn/ui Design Foundation

**Files:**
- Modify/Create in `apps/web`:
  - `components.json` (shadcn config)
  - `app/globals.css`
  - `components/ui/*` primitives
  - `components/theme-provider.tsx`
  - `components/mode-toggle.tsx`
  - `lib/utils.ts`

**Step 1: Initialize shadcn**

Run:
- `pnpm --filter web dlx shadcn@latest init`

Expected:
- CLI creates base config and utility scaffolding.

**Step 2: Add base primitives**

Add:
- `button`, `card`, `dialog`, `input`, `form`, `toast`, `skeleton`

**Step 3: Establish theme strategy**

- Use CSS variables token model.
- Add dark mode with `next-themes`.
- Verify no hydration mismatch in theme switching.

**Step 4: Validate primitives**

- Build a temporary `/design-system` route with all primitives.
- Validate keyboard navigation and focus states.

### Task 4: Shared Package Bootstrap

**Files:**
- Create: `packages/shared/package.json`
- Create: `packages/shared/tsconfig.json`
- Create: `packages/shared/src/index.ts`
- Create: `packages/shared/src/chains.ts`
- Create: `packages/shared/src/contracts.ts`

**Step 1: Define output format**

- Export ESM-compatible TS build outputs.
- Export chain constants and placeholder contract metadata types.

**Step 2: Add build pipeline**

Run:
- `pnpm --filter @anonnews/shared build`

Expected:
- Dist output generated and importable from `apps/web`.

**Step 3: Wire consumption smoke test**

- Import one constant in `apps/web`.
- Ensure app compiles with shared package imports.

### Task 5: Architecture Decision Records and Dev Docs

**Files:**
- Create: `docs/adr/0001-monorepo-structure.md`
- Create: `docs/adr/0002-nextjs-canonical-frontend.md`
- Create: `docs/adr/0003-base-chain-strategy.md`
- Modify: `AGENTS.md`
- Modify: `README.md`

**Step 1: Document irreversible decisions**

- Why monorepo.
- Why Next.js canonical frontend.
- Why Base Sepolia -> Base Mainnet.

**Step 2: Update operator docs**

- Setup commands.
- New directory map.
- Run/test commands by package.

**Step 3: Verify docs accuracy**

- Execute each listed command once.
- Fix docs if command output differs.

## Phase 1 Definition of Done

- Monorepo structure exists and installs cleanly.
- `apps/web` builds cleanly with strict TS and lint.
- shadcn primitives and theming baseline are in place.
- `packages/shared` is importable from `apps/web`.
- ADRs + docs are merged and accurate.

