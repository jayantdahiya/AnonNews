"use client";

import Link from "next/link";
import { useState } from "react";

import { ModeToggle } from "@/components/mode-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/components/ui/toast";
import { NewsCard } from "@/src/components/news/news-card";
import type { Post } from "@/src/lib/news/types";

const samplePost: Post = {
  id: 101,
  author: "0x1234567890abcdef1234567890abcdef12345678",
  heading: "Design System Preview Post",
  content:
    "This preview card uses the same primitives as the live feed so UI changes in shared components are visible here immediately.",
  image: "https://picsum.photos/960/540",
  votes: 42,
  timestamp: new Date("2026-03-01T12:00:00.000Z"),
  mediaUrl: "ipfs://sample-media",
};

export function DesignSystemDemo() {
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Design System Sandbox</h1>
          <p className="text-sm text-muted-foreground">Phase 1 UI primitives validation route.</p>
        </div>
        <ModeToggle />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Buttons</CardTitle>
          <CardDescription>Primary action styles and states.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Badges</CardTitle>
          <CardDescription>Status and compact metadata labels.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="destructive">Destructive</Badge>
          <Badge variant="outline">Outline</Badge>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Input + Form</CardTitle>
          <CardDescription>Simple field group using form primitives.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form
            onSubmit={(event) => {
              event.preventDefault();
              toast({
                title: "Form Submitted",
                description: "Form primitives are wired correctly.",
              });
            }}
          >
            <FormField>
              <FormLabel htmlFor="headline">Headline</FormLabel>
              <FormControl>
                <Input id="headline" placeholder="Write a headline" />
              </FormControl>
              <FormMessage>Use concise and verifiable wording.</FormMessage>
            </FormField>
            <Button type="submit">Submit</Button>
          </Form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Dialog + Toast</CardTitle>
          <CardDescription>Interaction and focus-ready primitives.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Button onClick={() => setDialogOpen(true)}>Open Dialog</Button>
          <Button
            variant="outline"
            onClick={() =>
              toast({
                title: "Toast Triggered",
                description: "Toast primitive is active.",
              })
            }
          >
            Trigger Toast
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Skeleton</CardTitle>
          <CardDescription>Loading placeholders.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-24 w-full" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Live Feature Preview</CardTitle>
          <CardDescription>Current feed card composed from shared UI primitives.</CardDescription>
        </CardHeader>
        <CardContent className="max-w-xl">
          <NewsCard post={samplePost} />
        </CardContent>
      </Card>

      <Link href="/" className="text-sm text-primary underline underline-offset-4">
        Back to Home
      </Link>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Dialog Primitive</DialogTitle>
            <DialogDescription>This route is for development QA and hidden in production.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                setDialogOpen(false);
                toast({
                  title: "Dialog Confirmed",
                  description: "Dialog interactions are working.",
                });
              }}
            >
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}
