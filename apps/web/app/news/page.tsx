import { NewsFeed } from "@/src/components/news/news-feed";

export const metadata = {
  title: "News Feed",
  description: "Browse the latest decentralized news posts from AnonNews.",
};

export default function NewsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Latest News</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Posts are stored on-chain and immutable. Sorted by most recent.
        </p>
      </div>
      <NewsFeed />
    </div>
  );
}