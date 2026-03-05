"use client";

type GlobalErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalError({ error, reset }: GlobalErrorPageProps) {
  return (
    <html lang="en">
      <body>
        <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-4 px-6 text-center">
          <h1 className="text-2xl font-bold">Application error</h1>
          <p className="text-sm text-muted-foreground">
            {error.message || "An unrecoverable error occurred."}
          </p>
          <button
            type="button"
            onClick={reset}
            className="rounded-md border px-4 py-2 text-sm font-semibold hover:bg-muted"
          >
            Reload
          </button>
        </main>
      </body>
    </html>
  );
}
