# AnonNews

## Project Overview
AnonNews is a decentralized, censorship-free news platform built on Web3 technologies. Users can post news and related media onto the blockchain (Polygon Mumbai Testnet) and vote on posts. The news with the most votes is prioritized. 

The project consists of three main parts:
- **Smart Contracts (`backend/Smart Contract/`)**: Solidity smart contracts managed and deployed using Hardhat.
- **Legacy Frontend (`frontend/`)**: A React application bootstrapped with Create React App, interacting with the blockchain and IPFS.
- **Modern Web App (`web/anon-news/`)**: A newer Next.js 14 application written in TypeScript and styled with Tailwind CSS.

### Architecture Highlights
- **Smart Contracts**: Store the news metadata (author, id, IPFS media link, timestamp, votes).
- **Storage**: Uses Infura IPFS to store the actual news content (heading, body, imageUrl) and media.
- **Network**: Deployed on the Polygon Mumbai Testnet.
- **Frontend Interaction**: Uses Alchemy SDK, `ethers.js`, and `wagmi` to interact with the blockchain.

---

## Directory Structure

- `backend/Smart Contract/`: Contains the Solidity contract (`contracts/AnonNews.sol`), Hardhat configuration, deployment scripts, and tests.
- `frontend/`: The Create React App frontend utilizing standard React, Tailwind CSS, and Web3 libraries.
- `web/anon-news/`: The Next.js web application utilizing App Router (`app/`), TypeScript, and Tailwind CSS.
- `Assets/`: Contains logo designs, favicons, and screenshots.

---

## Building and Running

### 1. Smart Contracts (`backend/Smart Contract`)
This directory uses Hardhat. Navigate to the directory to run these commands:
- **Install dependencies:** `npm install`
- **Compile contracts:** `npx hardhat compile`
- **Run tests:** `npx hardhat test`
- **Deploy:** `npx hardhat run scripts/deploy.js --network mumbai` (Requires `.env` configuration for Mumbai RPC and Private Key)

### 2. Modern Web App (`web/anon-news`)
This is a Next.js project. Navigate to `web/anon-news` to run these commands:
- **Install dependencies:** `npm install`
- **Development Server:** `npm run dev` (Runs on `http://localhost:3000`)
- **Build for Production:** `npm run build`
- **Linting:** `npm run lint`

### 3. Legacy Frontend (`frontend`)
This is a Create React App project. Navigate to `frontend` to run these commands:
- **Install dependencies:** `npm install`
- **Development Server:** `npm start`
- **Build:** `npm run build`
- **Test:** `npm test`

---

## Development Conventions & Usage

- **Web3 Wallet:** Users must have a MetaMask wallet connected to the Polygon Mumbai Testnet and have test MATIC (available from the Mumbai faucet) to interact with the platform (posting or voting).
- **Styling:** Tailwind CSS is used across both the legacy frontend and the Next.js web app.
- **TypeScript:** The modern Next.js web app enforces TypeScript for stronger type safety.
- **Testing:** The smart contracts use `chai` and `ethereum-waffle` for testing. The legacy frontend is configured with `@testing-library/react`.

> **Note:** The platform is currently operating on the Polygon Mumbai Testnet and may be under active development. Some features may be experimental.