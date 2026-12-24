"use client";

import { Effect } from "@animate-ui/react/primitives/effects/effect";
import { shift, transition, useTempoTransition } from "@animate-ui/react/utils/motion";
import type { ReactNode } from "react";

// Magic UI's simple Safari chrome adapted for responsive, interactive HTML.
export function Safari({ children, controls }: { children: ReactNode; controls: ReactNode }) {
  const reveal = useTempoTransition(transition.reveal);

  return (
    <Effect
      inView
      slide={{ offset: shift.tabs }}
      fade={{ initialOpacity: 0.92 }}
      transition={reveal}
      className="frame overflow-clip rounded-2xl border border-border bg-background"
    >
      <div className="relative flex h-11 items-center gap-1.5 border-b border-border bg-card pr-1 pl-4">
        <span className="size-2 rounded-full bg-muted-foreground/50" />
        <span className="pointer-events-none absolute inset-x-0 text-center text-xs font-medium text-muted-foreground">Skill walkthrough</span>
        <span className="size-2 rounded-full bg-muted-foreground/50" />
        <span className="size-2 rounded-full bg-muted-foreground/50" />
        <div className="ml-auto flex">{controls}</div>
      </div>
      {children}
    </Effect>
  );
}
