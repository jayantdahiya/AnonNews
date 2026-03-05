import React from "react";
import { screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { NewsFeed } from "@/src/components/news/news-feed";
import { getAllPosts } from "@/src/lib/news/read-service";
import type { Post } from "@/src/lib/news/types";
import { renderWithProviders } from "@/src/test/render";

vi.mock("@/src/lib/news/read-service", () => ({
  getAllPosts: vi.fn(),
}));

const getAllPostsMock = vi.mocked(getAllPosts);

function makePost(overrides: Partial<Post>): Post {
  return {
    id: 1,
    author: "0x1111111111111111111111111111111111111111",
    heading: "Headline",
    content: "Article body",
    votes: 0,
    timestamp: new Date("2026-01-01T00:00:00.000Z"),
    mediaUrl: "ipfs://meta",
    ...overrides,
  };
}

describe("NewsFeed", () => {
  beforeEach(() => {
    getAllPostsMock.mockReset();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders loading skeleton while query is pending", () => {
    getAllPostsMock.mockImplementation(() => new Promise<Post[]>(() => undefined));

    const { container } = renderWithProviders(<NewsFeed />);

    expect(container.querySelectorAll(".animate-pulse").length).toBeGreaterThan(0);
  });

  it("renders an error state when loading fails", async () => {
    getAllPostsMock.mockRejectedValue(new Error("RPC unavailable"));

    renderWithProviders(<NewsFeed />);

    expect(await screen.findByText("Failed to load news", {}, { timeout: 6_000 })).toBeInTheDocument();
    expect(screen.getByText("RPC unavailable")).toBeInTheDocument();
  });

  it("renders the empty state when no posts are returned", async () => {
    getAllPostsMock.mockResolvedValue([]);

    renderWithProviders(<NewsFeed />);

    expect(await screen.findByText("No news yet")).toBeInTheDocument();
    expect(screen.getByText("Be the first to post something.")).toBeInTheDocument();
  });

  it("renders cards in the same order returned by the service", async () => {
    getAllPostsMock.mockResolvedValue([
      makePost({ id: 7, heading: "First card", votes: 7 }),
      makePost({ id: 3, heading: "Second card", votes: 3 }),
    ]);

    renderWithProviders(<NewsFeed />);

    const headings = await screen.findAllByRole("heading", { level: 3 });
    expect(headings.map((node) => node.textContent)).toEqual(["First card", "Second card"]);
  });
});
