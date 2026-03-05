# ADR 0003: Base Chain Migration Strategy

- Status: Accepted
- Date: 2026-02-28

## Context

Current smart contract/deployment flow is centered on Polygon Mumbai, while long-term strategy targets Base ecosystems.

## Decision

Adopt a staged chain strategy:

1. Keep Polygon Mumbai support during transition.
2. Add Base Sepolia for testnet validation.
3. Target Base Mainnet for production cutover in later phases.

`packages/shared` will carry canonical chain constants for all three networks to avoid frontend/contract configuration drift.

## Consequences

- Migration can proceed incrementally without abrupt deprecation.
- Shared chain metadata becomes a single source of truth.
- Future phases can remove Polygon support after cutover gates pass.
