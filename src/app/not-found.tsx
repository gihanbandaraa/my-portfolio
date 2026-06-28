import Link from "next/link";
import { Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-background p-6 text-foreground">
      <div className="max-w-md rounded-lg border border-border bg-muted/30 p-6">
        <Terminal className="mb-5 h-8 w-8 text-primary" />
        <h1 className="text-2xl font-semibold">Route not indexed</h1>
        <p className="mt-3 text-muted-foreground">This module is not available in the current GihanOS map.</p>
        <Link className="mt-6 inline-flex rounded-md border border-border px-4 py-2 text-sm hover:bg-muted" href="/">
          return home
        </Link>
      </div>
    </main>
  );
}
