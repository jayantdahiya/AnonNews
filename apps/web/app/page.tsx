import Link from "next/link";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ACTIVE_CHAIN, APP_DESCRIPTION, APP_NAME } from "@/src/lib/constants";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">{APP_NAME}</CardTitle>
          <CardDescription>{APP_DESCRIPTION}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Active chain:{" "}
            <span className="font-semibold text-foreground">
              {ACTIVE_CHAIN.name}
            </span>{" "}
            (ID: {ACTIVE_CHAIN.id})
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/news">
              <Button>Browse the Feed</Button>
            </Link>
            <Link href="/post">
              <Button variant="outline">Post News</Button>
            </Link>
            <Link href="/about">
              <Button variant="ghost" size="sm">About</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
