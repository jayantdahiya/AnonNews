// Types shared across the news data layer.

/** Raw on-chain post as returned by the AnonNews contract's getAllNews() */
export type PostOnChain = {
    id: bigint;
    author: `0x${string}`;
    mediaUrl: string;
    votes: bigint;
    timestamp: bigint;
};

/** Metadata stored as JSON on IPFS, referenced by mediaUrl */
export type PostMetadata = {
    headline: string;
    body: string;
    media?: string; // optional IPFS image URL
};

/** Fully enriched post (on-chain + resolved IPFS metadata) */
export type Post = {
    id: number;
    author: `0x${string}`;
    heading: string;
    content: string;
    image?: string;
    votes: number;
    timestamp: Date;
    mediaUrl: string; // raw IPFS URL for reference
};
