import Link from "next/link";
import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Post } from "@/src/lib/news/types";

type NewsCardProps = {
    post: Post;
};

function truncateAddress(addr: string): string {
    return addr.slice(0, 6) + "…" + addr.slice(-4);
}

function formatDate(date: Date): string {
    return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

export function NewsCard({ post }: NewsCardProps) {
    return (
        <Link href={`/post/${post.id}`} className="block group focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl">
            <Card className="overflow-hidden transition-all duration-200 group-hover:shadow-md group-hover:border-primary/40">
                {post.image && (
                    <div className="relative h-40 w-full overflow-hidden bg-muted">
                        <Image
                            src={post.image}
                            alt={post.heading}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                            unoptimized
                        />
                    </div>
                )}
                <CardHeader className="pb-2">
                    <CardTitle className="line-clamp-2 text-base leading-snug group-hover:text-primary transition-colors">
                        {post.heading}
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground line-clamp-3">{post.content}</p>
                    <div className="flex items-center justify-between pt-1">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span title={post.author}>{truncateAddress(post.author)}</span>
                            <span>·</span>
                            <span>{formatDate(post.timestamp)}</span>
                        </div>
                        <Badge variant="secondary" className="text-xs gap-1">
                            <span aria-hidden="true">▲</span>
                            {post.votes}
                        </Badge>
                    </div>
                </CardContent>
            </Card>
        </Link>
    );
}
