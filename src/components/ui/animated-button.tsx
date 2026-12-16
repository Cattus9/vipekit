"use client";

import { Button } from "@animate-ui/react/primitives/buttons/button";
import { type VariantProps } from "class-variance-authority";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function AnimatedButton({ className, variant, size, ...props }: React.ComponentProps<typeof Button> & VariantProps<typeof buttonVariants>) {
  return <Button className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
