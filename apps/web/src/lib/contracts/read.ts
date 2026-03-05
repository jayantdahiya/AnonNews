import { ANONEWS_ABI, CONTRACT_ADDRESS } from "./client";

import { getRpcFallbackClient } from "@/src/lib/rpc/fallback-client";

import type { PostOnChain } from "@/src/lib/news/types";

/**
 * Fetch all news posts from the contract.
 * Returns the raw on-chain struct array.
 */
export async function fetchAllNewsOnChain(): Promise<PostOnChain[]> {
    const chainId = Number(process.env.NEXT_PUBLIC_CHAIN_ID ?? 84532);
    const primaryRpcUrl = process.env.NEXT_PUBLIC_RPC_URL;
    const rpcClient = getRpcFallbackClient(chainId, primaryRpcUrl);

    const result = await rpcClient.readContract({
        address: CONTRACT_ADDRESS,
        abi: ANONEWS_ABI,
        functionName: "getAllNews",
    });

    // Cast: the ABI typing returns readonly tuples, we map to our type
    return (result as readonly {
        id: bigint;
        author: `0x${string}`;
        mediaUrl: string;
        votes: bigint;
        timestamp: bigint;
    }[]).map((p) => ({
        id: p.id,
        author: p.author,
        mediaUrl: p.mediaUrl,
        votes: p.votes,
        timestamp: p.timestamp,
    }));
}
