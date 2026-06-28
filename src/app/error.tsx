"use client";

import { useEffect } from "react";
import { Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset
}: Readonly<{
  error: Error & { digest?: string };
  reset: () => void;
}>) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="grid min-h-screen place-items-center bg-background p-6 text-foreground">
      <div className="max-w-md rounded-lg border border-border bg-muted/30 p-6">
        <Terminal className="mb-5 h-8 w-8 text-primary" />
        <h1 className="text-2xl font-semibold">System recovery required</h1>
        <p className="mt-3 text-muted-foreground">The interface hit an unexpected fault. Restart the session to reload the environment.</p>
        <Button className="mt-6" onClick={reset}>
          restart session
        </Button>
      </div>
    </main>
  );
}
