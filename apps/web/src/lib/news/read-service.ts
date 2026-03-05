import { fetchAllNewsOnChain } from "@/src/lib/contracts/read";
import { fetchMetadata } from "@/src/lib/ipfs/client";
import type { Post } from "@/src/lib/news/types";

/**
 * Fetch all posts from the contract, resolve their IPFS metadata, and
 * return fully enriched Post objects sorted by newest first.
 */
export async function getAllPosts(): Promise<Post[]> {
    const onChainPosts = await fetchAllNewsOnChain();

    const settled = await Promise.allSettled(
        onChainPosts.map(async (p) => {
            const meta = await fetchMetadata(p.mediaUrl);
            const post: Post = {
                id: Number(p.id),
                author: p.author,
                heading: meta?.headline ?? "Untitled",
                content: meta?.body ?? "",
                image: meta?.media,
                votes: Number(p.votes),
                timestamp: new Date(Number(p.timestamp) * 1000),
                mediaUrl: p.mediaUrl,
            };
            return post;
        })
    );

    return settled
        .filter((r): r is PromiseFulfilledResult<Post> => r.status === "fulfilled")
        .map((r) => r.value)
        .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
}

/**
 * Get a single post by id. Returns null if not found.
 */
export async function getPostById(id: number): Promise<Post | null> {
    const all = await getAllPosts();
    return all.find((p) => p.id === id) ?? null;
}
