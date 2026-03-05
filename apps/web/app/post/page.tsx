"use client";

import { useAccount } from "wagmi";
import Link from "next/link";

import { CreatePostForm } from "@/src/components/post/create-post-form";
import { Button } from "@/components/ui/button";

export default function PostPage() {
    const { address } = useAccount();

    if (!address) {
        return (
            <div className="mx-auto max-w-lg px-4 py-16 text-center space-y-4">
                <p className="text-4xl">🔐</p>
                <h1 className="text-xl font-bold">Connect your wallet to post</h1>
                <p className="text-sm text-muted-foreground">
                    Posting news requires a connected wallet to sign the on-chain transaction.
                </p>
                <div className="flex justify-center">
                    <Link href="/news">
                        <Button variant="outline">Browse the feed instead</Button>
                    </Link>
                </div>
            </div>
        );
    }

    return <CreatePostForm />;
}
