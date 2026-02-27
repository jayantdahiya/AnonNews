# Phase 3 Product Migration to Next.js Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Rebuild the user-facing product in Next.js App Router with full feature parity and better UX reliability.

**Architecture:** Keep read operations optimized through server-friendly pathways and cache-aware requests while preserving wallet-dependent writes in client components. Move all UI to a reusable shadcn-based component system.

**Tech Stack:** Next.js App Router, React Server Components, client components for wallet actions, shadcn/ui, wagmi v2, viem, TanStack Query.

---

### Task 1: Define Route Map and Feature Parity Matrix

**Files:**
- Create: `docs/plans/parity/route-parity-matrix.md`
- Modify/Create in `apps/web/app`:
  - `page.tsx`
  - `news/page.tsx`
  - `post/page.tsx`
  - `post/[id]/page.tsx`
  - `settings/page.tsx`

**Step 1: Map legacy routes to Next routes**

- Legacy -> target mapping with acceptance criteria for each route.

**Step 2: Define parity checklist fields**

- Data loaded
- Actions available
- Error/loading states
- Empty states
- Accessibility baseline

**Step 3: Lock acceptance criteria**

- Sign off checklist before feature migration starts.

### Task 2: Build Data Layer Boundaries

**Files:**
- Create: `apps/web/src/lib/news/read-service.ts`
- Create: `apps/web/src/lib/news/write-service.ts`
- Create: `apps/web/src/lib/ipfs/client.ts`
- Create: `apps/web/src/lib/contracts/client.ts`
- Create: `apps/web/src/lib/contracts/read.ts`

**Step 1: Separate reads and writes**

- Read service:
  - no wallet requirement
  - server-compatible
- Write service:
  - wallet signer required
  - explicit user action only

**Step 2: Add schema parsing**

- Parse all fetched metadata with strict schema validation.
- Reject malformed payloads gracefully.

**Step 3: Add error taxonomy**

- Network error
- RPC error
- Contract revert
- IPFS unavailable

### Task 3: Implement Feed and Post Details

**Files:**
- Create: `apps/web/src/components/news/news-feed.tsx`
- Create: `apps/web/src/components/news/news-card.tsx`
- Create: `apps/web/src/components/news/news-empty-state.tsx`
- Create: `apps/web/src/components/news/news-error-state.tsx`
- Create: `apps/web/src/components/post/full-post-view.tsx`
- Modify: `apps/web/app/news/page.tsx`
- Modify: `apps/web/app/post/[id]/page.tsx`

**Step 1: Feed vertical slice**

- Load feed data using read-service.
- Render cards with loading skeletons.

**Step 2: Post details vertical slice**

- Fetch by id.
- Add guard for missing/invalid ids.

**Step 3: UX state completeness**

- Loading, empty, error, not-found states all implemented.

### Task 4: Implement Post Creation + Media Upload

**Files:**
- Create: `apps/web/src/components/post/create-post-form.tsx`
- Create: `apps/web/src/components/post/media-upload.tsx`
- Create: `apps/web/src/components/post/submit-status.tsx`
- Modify: `apps/web/app/post/page.tsx`

**Step 1: Build validated form**

- Use typed form schema.
- Validate required fields and field lengths.

**Step 2: IPFS upload pipeline**

- Upload media first.
- Construct metadata object.
- Upload metadata and submit resulting URI to contract.

**Step 3: Add transactional UX**

- Pending, success, failed states with actionable retry messages.

### Task 5: Implement Voting Lifecycle

**Files:**
- Create: `apps/web/src/components/vote/vote-button.tsx`
- Create: `apps/web/src/components/vote/vote-state.tsx`
- Modify: `apps/web/src/components/post/full-post-view.tsx`

**Step 1: Add wallet-gated vote action**

- If disconnected: prompt connect.
- If connected: execute vote flow with tx status.

**Step 2: Optimistic update strategy**

- Apply temporary count update.
- Reconcile with chain-confirmed state.

**Step 3: Revert-safe fallback**

- Roll back optimistic state on tx failure with clear message.

### Task 6: Frontend Test Coverage for Core Flows

**Files:**
- Create: `apps/web/src/components/news/__tests__/news-feed.test.tsx`
- Create: `apps/web/src/components/post/__tests__/create-post-form.test.tsx`
- Create: `apps/web/src/components/vote/__tests__/vote-button.test.tsx`
- Create: `apps/web/tests/e2e/core-user-flows.spec.ts` (if Playwright/Cypress adopted)

**Step 1: Unit test rendering/state logic**

- Feed states.
- Form validation.
- Vote action state machine.

**Step 2: Integration test service boundaries**

- Mock RPC/IPFS responses and verify UI behavior.

**Step 3: E2E smoke flow**

- Load feed -> open post -> vote -> confirm UI state changes.

## Phase 3 Definition of Done

- Next.js app reaches feature parity for feed, detail, post, and vote.
- Wallet and transaction UX is stable and understandable.
- Core flows have automated test coverage.
- Legacy frontend is no longer required for day-to-day dev validation.

