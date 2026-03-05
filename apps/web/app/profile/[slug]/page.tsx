"use client";

import { useQuery } from "@tanstack/react-query";
import { isAddress } from "viem";
import { notFound } from "next/navigation";

import { NewsCard } from "@/src/components/news/news-card";
import { NewsSkeleton } from "@/src/components/news/news-skeleton";
import { getAllPosts } from "@/src/lib/news/read-service";

type Props = {
  params: { slug: string };
};

export default function ProfilePage({ params }: Props) {
  const address = params.slug as `0x${string}`;

  if (!isAddress(address)) notFound();

  const { data: posts, isLoading, isError } = useQuery({
    queryKey: ["news", "profile", address],
    queryFn: async () => {
      const all = await getAllPosts();
      return all.filter((p) => p.author.toLowerCase() === address.toLowerCase());
    },
    staleTime: 30_000,
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold break-all">Author Profile</h1>
        <p className="mt-1 text-sm text-muted-foreground font-mono">{address}</p>
      </div>

      {isLoading && <NewsSkeleton />}

      {isError && (
        <p className="text-sm text-destructive">Failed to load posts for this author.</p>
      )}

      {!isLoading && !isError && posts?.length === 0 && (
        <div className="rounded-xl border border-dashed px-6 py-12 text-center">
          <p className="text-2xl">📭</p>
          <p className="mt-3 font-semibold">No posts from this author yet</p>
        </div>
      )}

      {posts && posts.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <NewsCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}