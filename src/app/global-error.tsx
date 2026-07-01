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
        <main className="grid min-h-screen place-items-center bg-[#07070a] p-6 text-white">
          <div className="max-w-md rounded-lg border border-violet-500/40 bg-black/40 p-6">
            <Terminal className="mb-5 h-8 w-8 text-violet-300" />
            <h1 className="text-2xl font-semibold">Portfolio recovery mode</h1>
            <p className="mt-3 text-sm leading-6 text-zinc-300">
              Something interrupted the app shell. Restart the session to reload
              the portfolio.
            </p>
            <button
              className="mt-6 rounded border border-violet-500 px-4 py-2 text-sm font-bold uppercase tracking-widest text-violet-200 transition hover:bg-violet-500 hover:text-white"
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
