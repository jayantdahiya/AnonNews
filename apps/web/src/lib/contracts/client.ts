import { createPublicClient, http } from "viem";
import { baseSepolia, base } from "wagmi/chains";

import { anonNewsAbi } from "@anonnews/shared";

// Pick the right chain based on env
const CHAIN_ID = Number(process.env.NEXT_PUBLIC_CHAIN_ID ?? 84532);
const CHAIN = CHAIN_ID === 8453 ? base : baseSepolia;

export const publicClient = createPublicClient({
    chain: CHAIN,
    transport: http(process.env.NEXT_PUBLIC_RPC_URL ?? ""),
});

export const CONTRACT_ADDRESS =
    (process.env.NEXT_PUBLIC_CONTRACT_ADDRESS as `0x${string}`) ??
    "0x0000000000000000000000000000000000000000";

// Re-export so consumer files only import from this module
export const ANONEWS_ABI = anonNewsAbi;
