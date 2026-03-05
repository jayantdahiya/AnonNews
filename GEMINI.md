# AnonNews

## Project Overview
AnonNews is a decentralized, censorship-free news platform built on the blockchain. The platform allows users to post news and media, while other users can vote on these posts. The application is organized as a pnpm workspace monorepo, currently undergoing a multi-phase migration.

### Architecture & Workspaces
- `apps/web`: Canonical frontend application built with Next.js (App Router), Tailwind CSS, and shadcn/ui.
- `packages/contracts`: Smart contracts written in Solidity and managed via Foundry (`forge`, `cast`, `anvil`).
- `packages/shared`: Shared TypeScript package containing chain configurations, contract metadata, and ABIs.
- `frontend`: Legacy React application (read-only during migration).

### Key Technologies
- Next.js 14, React 18, Tailwind CSS, TypeScript
- Solidity, Foundry, OpenZeppelin
- Base Network (Mainnet/Sepolia), IPFS (Infura/Alchemy)
- pnpm workspaces

## Building and Running

### Prerequisites
- Node.js (>=20.0.0)
- pnpm (>=9.0.0)
- Foundry (for smart contract development)

### Common Commands (Run from root)

**Setup:**
```bash
pnpm install
```

**Web Frontend:**
```bash
pnpm dev:web      # Start Next.js development server
pnpm build:web    # Build Next.js application
pnpm lint:web     # Lint frontend code
pnpm typecheck:web # Typecheck frontend code
```
*(Note: Web commands automatically build `@anonnews/shared` artifacts first)*

**Smart Contracts:**
```bash
pnpm contracts:compile  # Compile Foundry contracts
pnpm contracts:test     # Run Foundry tests
pnpm contracts:lint     # Lint contracts
pnpm contracts:abi      # Export contract ABIs
```

**Full Verification:**
```bash
pnpm verify       # Run full lint, typecheck, and build verification
```

## Development Conventions

- **Package Manager:** Use `pnpm` exclusively. Do not use `npm` or `yarn`.
- **Environment Variables:** Define required environment variables as seen in `apps/web/.env.example`. Environment configurations are strictly validated via `apps/web/src/lib/env.ts`.
- **Shared Code:** Any shared types, configurations, or ABIs must be updated within `@anonnews/shared`. Make sure `shared:build` completes so dependent packages (`@anonnews/web`) can use the dist artifacts.
- **Smart Contracts:** The project transitioned from Hardhat to Foundry. Use Foundry tools (`forge test`, `forge fmt`) for contract development.
- **Frontend Strategy:** Follow the App Router conventions for Next.js, use shadcn/ui for interface primitives, and prioritize Vanilla CSS for extensive custom styling (unless utilizing Tailwind configurations).
- **Test First:** Ensure smart contract logic is heavily covered by Foundry tests. Confirm UI builds locally using the `verify` gate before committing.
