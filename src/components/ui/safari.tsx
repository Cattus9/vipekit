"use client";

import { Effect } from "@animate-ui/react/primitives/effects/effect";
import { shift, transition, useTempoTransition } from "@animate-ui/react/utils/motion";
import type { ReactNode } from "react";

// Magic UI's simple Safari chrome adapted for responsive, interactive HTML.
export function Safari({ children }: { children: ReactNode }) {
  const reveal = useTempoTransition(transition.reveal);

  return (
    <Effect
      inView
      slide={{ offset: shift.tabs }}
      fade={{ initialOpacity: 0.92 }}
      transition={reveal}
      className="frame overflow-clip rounded-xl border border-border bg-background shadow-xl"
    >
      <div aria-hidden="true" className="flex h-9 items-center gap-1.5 border-b border-border bg-card px-3 sm:h-10 sm:px-4">
        <span className="size-2 rounded-full bg-muted-foreground/50" />
        <span className="size-2 rounded-full bg-muted-foreground/50" />
        <span className="size-2 rounded-full bg-muted-foreground/50" />
      </div>
      {children}
    </Effect>
  );
}
