import * as React from "react";
import { cn } from "@/lib/utils";

export interface PanelProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Panel({ className, ...props }: Readonly<PanelProps>) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border/70 bg-background/92 text-foreground shadow-[0_24px_80px_rgba(0,0,0,0.42)] backdrop-blur-xl",
        className
      )}
      {...props}
    />
  );
}
