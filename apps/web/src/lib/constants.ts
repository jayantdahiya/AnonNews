import { CHAINS, type ChainConfig } from "@anonnews/shared";

export const APP_NAME = "AnonNews";
export const APP_DESCRIPTION = "A decentralized, censorship-resistant news platform.";

export const SUPPORTED_CHAINS = CHAINS;

const ACTIVE_CHAIN_ID = Number(process.env.NEXT_PUBLIC_CHAIN_ID ?? 84532);

export const ACTIVE_CHAIN: ChainConfig =
  Object.values(SUPPORTED_CHAINS).find((chain) => chain.id === ACTIVE_CHAIN_ID) ??
  (() => {
    throw new Error(`[chain] Unsupported NEXT_PUBLIC_CHAIN_ID: ${ACTIVE_CHAIN_ID}`);
  })();
