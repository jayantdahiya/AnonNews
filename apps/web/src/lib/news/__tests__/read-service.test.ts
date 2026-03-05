import { beforeEach, describe, expect, it, vi } from "vitest";

import { fetchAllNewsOnChain } from "@/src/lib/contracts/read";
import { fetchMetadata } from "@/src/lib/ipfs/client";
import { getAllPosts } from "@/src/lib/news/read-service";
import type { PostMetadata, PostOnChain } from "@/src/lib/news/types";

vi.mock("@/src/lib/contracts/read", () => ({
  fetchAllNewsOnChain: vi.fn(),
}));

vi.mock("@/src/lib/ipfs/client", () => ({
  fetchMetadata: vi.fn(),
}));

const fetchAllNewsOnChainMock = vi.mocked(fetchAllNewsOnChain);
const fetchMetadataMock = vi.mocked(fetchMetadata);

function makeOnChainPost(overrides: Partial<PostOnChain>): PostOnChain {
  return {
    id: BigInt(1),
    author: "0x1111111111111111111111111111111111111111",
    mediaUrl: "ipfs://metadata-1",
    votes: BigInt(0),
    timestamp: BigInt(1_700_000_000),
    ...overrides,
  };
}

describe("read-service/getAllPosts", () => {
  beforeEach(() => {
    fetchAllNewsOnChainMock.mockReset();
    fetchMetadataMock.mockReset();
  });

  it("filters out posts with failed metadata resolution", async () => {
    fetchAllNewsOnChainMock.mockResolvedValue([
      makeOnChainPost({ id: BigInt(1), mediaUrl: "ipfs://ok" }),
      makeOnChainPost({ id: BigInt(2), mediaUrl: "ipfs://broken" }),
    ]);
    fetchMetadataMock.mockImplementation(async (url): Promise<PostMetadata | null> => {
      if (url === "ipfs://ok") {
        return { headline: "Good", body: "Metadata available" };
      }
      throw new Error("IPFS timeout");
    });

    const posts = await getAllPosts();

    expect(posts).toHaveLength(1);
    expect(posts[0]?.id).toBe(1);
    expect(posts[0]?.heading).toBe("Good");
  });

  it("returns posts sorted by newest timestamp first", async () => {
    fetchAllNewsOnChainMock.mockResolvedValue([
      makeOnChainPost({ id: BigInt(1), mediaUrl: "ipfs://old", timestamp: BigInt(1_700_000_000) }),
      makeOnChainPost({ id: BigInt(2), mediaUrl: "ipfs://new", timestamp: BigInt(1_800_000_000) }),
    ]);
    fetchMetadataMock.mockImplementation(async (url): Promise<PostMetadata | null> => ({
      headline: `headline-${url}`,
      body: `body-${url}`,
      media: undefined,
    }));

    const posts = await getAllPosts();

    expect(posts.map((post) => post.id)).toEqual([2, 1]);
  });
});
