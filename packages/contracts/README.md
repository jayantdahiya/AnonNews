# `@anonnews/contracts` (Foundry)

This workspace uses Foundry for contract compile, test, deploy, and verification.

## Install Foundry

```bash
curl -L https://foundry.paradigm.xyz | bash
foundryup
```

## Workspace Setup

From `packages/contracts`:

```bash
cp .env.example .env
pnpm bootstrap
```

## Core Commands

```bash
# Compile
pnpm compile

# Test
pnpm test
pnpm test:gas

# Formatting checks
pnpm lint
pnpm fmt

# Deploy
pnpm deploy:base-sepolia
pnpm deploy:base

# Deploy + manifest finalize
pnpm deploy:finalize:base-sepolia
pnpm deploy:finalize:base
```

## Verify Existing Deployment

The verify scripts intentionally require explicit contract parameters:

```bash
pnpm verify:base-sepolia -- <address> src/AnonNews.sol:AnonNews --constructor-args <encodedOrEmpty>
pnpm verify:base -- <address> src/AnonNews.sol:AnonNews --constructor-args <encodedOrEmpty>
```

## Deployment Manifests

Canonical deployment manifests are generated from Foundry broadcast files:

- `broadcast/Deploy.s.sol/<chainId>/run-latest.json` (source of truth)
- `deployments/base-sepolia/AnonNews.json` (generated output)
- `deployments/base-mainnet/AnonNews.json` (generated output)

Generate manifests directly:

```bash
pnpm manifest:base-sepolia
pnpm manifest:base
```
