# AGENTS.md

## Project Overview

AnonNews is a decentralized news platform with three main parts:

- `frontend/`: React app (`react-scripts`) for the primary dApp frontend.
- `web/anon-news/`: Next.js 14 + TypeScript app.
- `backend/Smart Contract/`: Hardhat smart contract workspace.

Treat this repo as a multi-project workspace. Run commands from the correct subdirectory.

## Setup Commands

- Frontend app:
  - `cd frontend && npm install`
- Next.js web app:
  - `cd web/anon-news && npm install`
- Smart contracts:
  - `cd "backend/Smart Contract" && npm install`

If you need all parts ready, install dependencies in all three folders.

## Development Commands

- Frontend app:
  - `cd frontend && npm start`
- Next.js web app:
  - `cd web/anon-news && npm run dev`
- Smart contracts (local check):
  - `cd "backend/Smart Contract" && npx hardhat compile`

## Testing & Validation

Run checks only for the part you changed, then run adjacent checks when changes cross boundaries.

- Frontend app tests:
  - `cd frontend && npm test -- --watch=false`
- Next.js lint:
  - `cd web/anon-news && npm run lint`
- Smart contract tests:
  - `cd "backend/Smart Contract" && npx hardhat test`

For contract deployment scripts:

- Local run script:
  - `cd "backend/Smart Contract" && npx hardhat run scripts/run.js`
- Mumbai deploy (requires env vars):
  - `cd "backend/Smart Contract" && npx hardhat run scripts/deploy.js --network mumbai`

## Environment & Secrets

Do not commit secrets. Keep them in local environment files.

Smart contract workspace expects:

- `ALCHEMY_URL`
- `PRIVATE_KEY`
- `POLYGONSCAN_API_KEY`

Never hardcode private keys, RPC URLs, or API tokens in source files.

## Code Style & Editing Guidelines

- Keep changes scoped to the relevant subproject.
- Prefer small, targeted edits over broad refactors.
- Follow existing style in each directory rather than introducing new patterns.
- Do not rename/move directories unless explicitly requested.
- Be careful with paths containing spaces (quote `"backend/Smart Contract"` in shell commands).

## PR / Commit Guidance

- Use focused commit messages that explain intent and impact.
- Include what area changed (`frontend`, `web/anon-news`, or `backend/Smart Contract`).
- Before opening a PR, run the relevant tests/lint commands listed above.
- Mention any skipped checks and why they were skipped.
