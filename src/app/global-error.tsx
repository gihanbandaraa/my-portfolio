"use client";

import { Terminal } from "lucide-react";

export default function GlobalError({
  reset,
}: Readonly<{
  error: Error & { digest?: string };
  reset: () => void;
}>) {
  return (
    <html lang="en">
      <body>
        <main className="grid min-h-screen place-items-center bg-background p-6 text-foreground">
          <div className="max-w-md rounded-lg border border-primary/40 bg-[rgb(var(--theme-black-rgb)/0.4)] p-6">
            <Terminal className="mb-5 h-8 w-8 text-primary" />
            <h1 className="text-2xl font-semibold">Portfolio recovery mode</h1>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Something interrupted the app shell. Restart the session to reload
              the portfolio.
            </p>
            <button
              className="mt-6 rounded border border-primary px-4 py-2 text-sm font-bold uppercase tracking-widest text-primary transition hover:bg-primary hover:text-primary-foreground"
              onClick={reset}
              type="button"
            >
              restart session
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
