# Deployments

This directory stores deployment manifests generated from Foundry broadcast output.

## Run Order

1. Ensure secrets are set in `packages/contracts/.env`.
2. Run deployment:
   - `pnpm deploy:base-sepolia` or `pnpm deploy:base`
3. Generate canonical manifest from broadcast logs:
   - `pnpm manifest:base-sepolia` or `pnpm manifest:base`
4. Optional one-shot command:
   - `pnpm deploy:finalize:base-sepolia` or `pnpm deploy:finalize:base`

## Source of Truth

Manifest generation reads:

- `packages/contracts/broadcast/Deploy.s.sol/<chainId>/run-latest.json`

## Expected Output Files

- `packages/contracts/deployments/base-sepolia/AnonNews.json`
- `packages/contracts/deployments/base-mainnet/AnonNews.json`

## Manifest Schema

- `contractName`
- `address`
- `chainId`
- `txHash`
- `deployer`
- `deployedAt`
- `rpcAlias`
- `verified`

## Blocked Handling

If deployment is blocked because secrets are unavailable (for example missing `ALCHEMY_URL`, `PRIVATE_KEY`, or `BASESCAN_API_KEY`):

1. Do not generate placeholder manifests.
2. Record the blocker in `docs/tasks.md` with explicit missing inputs.
3. Keep Task 3 marked blocked/in-progress until a real deployment manifest with tx hash is committed.
