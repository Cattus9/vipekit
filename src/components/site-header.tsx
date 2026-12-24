"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { vipekitRepository } from "@/lib/vipekit-repo";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/docs", label: "Docs" },
  { href: "/collection", label: "Collection" },
  { href: "/showcase", label: "Showcase" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  if (pathname === "/login" || pathname === "/admin" || pathname.startsWith("/admin/")) return null;

  return (
    <header className="sticky top-0 z-40 border-b bg-background" data-home={pathname === "/" ? true : undefined}>
      <div className="flex min-h-site-header flex-wrap items-center gap-x-2 px-3 sm:gap-x-8 sm:px-6">
        <Link href="/" className="inline-flex shrink-0 items-center gap-1.5 rounded-sm font-display text-lg font-medium tracking-tight sm:gap-2">
          <Image src="/images/falconIc.png" alt="" width={32} height={32} className="size-7 object-contain sm:size-8" />
          Vipekit
          <span className="rounded-sm border border-border bg-muted px-1.5 py-0.5 font-sans text-xs leading-none font-medium tracking-normal text-muted-foreground">
            Beta
          </span>
        </Link>
        <nav aria-label="Main navigation" className="flex min-w-0 items-center gap-1">
          {navigation.map(({ href, label }) => {
            const isCurrent = pathname === href;

            return (
              <Link
                key={href}
                href={href}
                aria-current={isCurrent ? "page" : undefined}
                className="inline-flex min-h-9 items-center rounded-md px-1 text-nav font-semibold tracking-ui text-muted-foreground hover:bg-accent hover:text-accent-foreground aria-[current=page]:text-foreground sm:px-3"
              >
                {label}
              </Link>
            );
          })}
        </nav>
        {pathname === "/" && (
          <a href={`https://github.com/${vipekitRepository}`} target="_blank" rel="noopener noreferrer"
            className="ml-auto hidden min-h-11 items-center gap-1.5 text-nav font-medium text-muted-foreground hover:text-foreground md:inline-flex">
            GitHub <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        )}
      </div>
    </header>
  );
}
