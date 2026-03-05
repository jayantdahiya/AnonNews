"use client";

import { FullPostView } from "@/src/components/post/full-post-view";
import { notFound } from "next/navigation";

type Props = {
  params: { slug: string };
};

export default function PostDetailPage({ params }: Props) {
  const id = Number(params.slug);
  if (!Number.isInteger(id) || id < 0) {
    notFound();
  }

  return <FullPostView id={id} />;
}