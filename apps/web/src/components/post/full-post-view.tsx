"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { VoteButton } from "@/src/components/vote/vote-button";
import { getPostById } from "@/src/lib/news/read-service";

type FullPostViewProps = {
    id: number;
};

function truncateAddress(addr: string): string {
    return addr.slice(0, 6) + "…" + addr.slice(-4);
}

export function FullPostView({ id }: FullPostViewProps) {
    const { data: post, isLoading, isError } = useQuery({
        queryKey: ["news", "post", id],
        queryFn: () => getPostById(id),
        staleTime: 30_000,
    });
    const [votes, setVotes] = useState<number | undefined>(undefined);

    if (isLoading) {
        return (
            <div className="mx-auto max-w-2xl space-y-4 py-10 px-4">
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-48 w-full rounded-xl" />
                <Skeleton className="h-40 w-full" />
            </div>
        );
    }

    if (isError || post === null) {
        notFound();
    }

    if (!post) return null;

    const displayVotes = votes ?? post.votes;

    return (
        <article className="mx-auto max-w-2xl py-10 px-4 space-y-6">
            {/* Back link */}
            <Link
                href="/news"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1"
            >
                ← Back to Feed
            </Link>

            <h1 className="text-2xl font-bold leading-tight sm:text-3xl">{post.heading}</h1>

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                <Link
                    href={`/profile/${post.author}`}
                    className="font-medium text-foreground hover:underline"
                    title={post.author}
                >
                    {truncateAddress(post.author)}
                </Link>
                <span>·</span>
                <time dateTime={post.timestamp.toISOString()}>
                    {post.timestamp.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                </time>
            </div>

            {/* Cover image */}
            {post.image && (
                <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-muted">
                    <Image
                        src={post.image}
                        alt={post.heading}
                        fill
                        className="object-cover"
                        unoptimized
                    />
                </div>
            )}

            {/* Body */}
            <Card>
                <CardContent className="pt-6 text-sm leading-relaxed whitespace-pre-wrap text-foreground">
                    {post.content}
                </CardContent>
            </Card>

            {/* Vote row */}
            <Card>
                <CardHeader className="pb-0">
                    <Badge variant="secondary" className="w-fit text-xs">On-chain Post #{post.id}</Badge>
                </CardHeader>
                <CardContent className="pt-4">
                    <VoteButton
                        postId={post.id}
                        postAuthor={post.author}
                        currentVotes={displayVotes}
                        onVoteSuccess={setVotes}
                    />
                </CardContent>
            </Card>
        </article>
    );
}
