"use client";

import { useQuery } from "@tanstack/react-query";

import { NewsCard } from "@/src/components/news/news-card";
import { NewsSkeleton } from "@/src/components/news/news-skeleton";
import { getAllPosts } from "@/src/lib/news/read-service";

export function NewsFeed() {
    const { data: posts, isLoading, isError, error } = useQuery({
        queryKey: ["news", "feed"],
        queryFn: getAllPosts,
        staleTime: 30_000,
        retry: 2,
    });

    if (isLoading) return <NewsSkeleton />;

    if (isError) {
        return (
            <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-6 py-8 text-center text-sm text-destructive">
                <p className="font-semibold">Failed to load news</p>
                <p className="mt-1 text-muted-foreground">
                    {error instanceof Error ? error.message : "An unexpected error occurred."}
                </p>
            </div>
        );
    }

    if (!posts || posts.length === 0) {
        return (
            <div className="rounded-xl border border-dashed px-6 py-16 text-center">
                <p className="text-3xl">📰</p>
                <p className="mt-3 font-semibold text-lg">No news yet</p>
                <p className="mt-1 text-sm text-muted-foreground">Be the first to post something.</p>
            </div>
        );
    }

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
                <NewsCard key={post.id} post={post} />
            ))}
        </div>
    );
}
