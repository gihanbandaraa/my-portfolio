"use client";

import { useCallback, useState } from "react";
import { BootSequence } from "@/components/boot-sequence";
import { OperatingSystem } from "@/components/operating-system";

export default function Home() {
  const [booted, setBooted] = useState(false);
  const handleBootComplete = useCallback(() => setBooted(true), []);

  return (
    <>
      {booted ? <OperatingSystem /> : <BootSequence onComplete={handleBootComplete} />}
    </>
  );
}
