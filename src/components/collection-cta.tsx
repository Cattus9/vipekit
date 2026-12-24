"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { AnimatedButton } from "@/components/ui/animated-button";

export function CollectionCta() {
  return (
    <AnimatedButton asChild size="lg" className="min-h-12 px-5">
      <Link href="/collection">
        Explore collection <ArrowRight aria-hidden="true" />
      </Link>
    </AnimatedButton>
  );
}
