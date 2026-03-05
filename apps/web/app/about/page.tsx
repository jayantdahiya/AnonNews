export const metadata = {
  title: "About AnonNews",
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-2xl px-4 py-10 space-y-8 prose prose-neutral dark:prose-invert">
      <div>
        <h1 className="text-2xl font-bold not-prose">About AnonNews</h1>
        <p className="text-muted-foreground text-sm mt-1 not-prose">
          A decentralized, censorship-resistant news platform on the Base blockchain.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">What is AnonNews?</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          AnonNews is a platform that lets anyone post and vote on news articles. Content is stored
          permanently on-chain and on IPFS — no single entity can delete or censor a post.
          Votes are recorded on the Base blockchain, providing a transparent popularity signal
          for each article.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">How it works</h2>
        <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
          <li>Connect your wallet (Coinbase Wallet, MetaMask, WalletConnect, etc.)</li>
          <li>Write your headline, article body, and optionally upload a cover image</li>
          <li>Your content is uploaded to IPFS and the link is stored on-chain via the AnonNews smart contract</li>
          <li>Other users can vote on your post — each vote sends a small ETH tip to the author</li>
        </ol>
      </section>

      <section id="terms" className="space-y-3 border-t pt-6">
        <h2 className="text-lg font-semibold">Terms of Use</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          By posting on AnonNews, you agree to the following:
        </p>
        <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
          <li>You are the original author of the content or have rights to publish it.</li>
          <li>You will not post illegal, defamatory, or deliberately false content.</li>
          <li>You understand that posts are permanent — stored on IPFS and the blockchain — and cannot be removed.</li>
          <li>You take sole responsibility for the content you publish.</li>
          <li>AnonNews is a protocol, not a publisher. The platform operators do not moderate or endorse content.</li>
        </ul>
        <p className="text-xs text-muted-foreground mt-4">
          This platform is experimental software provided as-is with no warranties.
          Use at your own risk.
        </p>
      </section>
    </article>
  );
}