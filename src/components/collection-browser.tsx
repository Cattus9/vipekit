"use client";

import {
  ArrowUpRight, BadgeCheck, BookOpen, Box, Film, GitFork, Globe, LayoutGrid, Layers3, Library, List,
  PanelsTopLeft, Search, Shapes, Sparkles, Star, Type, Wrench,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatedButton as Button } from "@/components/ui/animated-button";
import { Input } from "@/components/ui/input";
import { collectionCategories, type CollectionLink } from "@/lib/collection";
import { cn } from "@/lib/utils";

const resultBatchSize = 24;
type CollectionBrowserLink = Omit<CollectionLink, "mark">;

const primaryFilters = [
  { id: "all", label: "All links", icon: Library },
  { id: "featured", label: "Featured", icon: Star },
  { id: "honorable", label: "Honorable", icon: BadgeCheck },
] as const;

const categoryFilters = [
  { id: "design", label: collectionCategories.design, icon: PanelsTopLeft },
  { id: "components", label: collectionCategories.components, icon: Layers3 },
  { id: "motion", label: collectionCategories.motion, icon: Film },
  { id: "icons", label: collectionCategories.icons, icon: Shapes },
  { id: "tools", label: collectionCategories.tools, icon: Wrench },
  { id: "agents", label: collectionCategories.agents, icon: Sparkles },
  { id: "3d", label: collectionCategories["3d"], icon: Box },
  { id: "type", label: collectionCategories.type, icon: Type },
  { id: "learning", label: collectionCategories.learning, icon: BookOpen },
] as const;

const categories = [...primaryFilters, ...categoryFilters];

function inCategory(link: CollectionBrowserLink, category: string) {
  if (category === "all") return true;
  if (category === "featured" || category === "honorable") return link[category] === true;
  return link.category === category;
}

function domainOf(href: string) {
  return new URL(href).hostname.replace(/^www\./, "");
}

export function CollectionBrowser({ links, error }: { links: readonly CollectionBrowserLink[]; error?: boolean }) {
  const categoriesWithCounts = categories.map((category) => ({
    ...category,
    count: links.filter((link) => inCategory(link, category.id)).length,
  }));
  const categoryGroups = [categoriesWithCounts.slice(0, primaryFilters.length), categoriesWithCounts.slice(primaryFilters.length)];
  const params = useSearchParams();
  const activeCategory = categories.find(({ id }) => id === params.get("category")) ?? categories[0];
  const urlQuery = params.get("q") ?? "";
  const [query, setQuery] = useState(urlQuery);
  const view = params.get("view") === "list" ? "list" : "grid";
  const matchingCategory = links.filter((link) => inCategory(link, activeCategory.id));
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const results = matchingCategory.filter((link) => {
    const searchable = `${link.name} ${domainOf(link.href)} ${collectionCategories[link.category]} ${link.description}`.toLowerCase();
    return terms.every((term) => searchable.includes(term));
  });

  useEffect(() => {
    // Next can render an older URL snapshot while the user is still typing.
    if (urlQuery === (new URLSearchParams(window.location.search).get("q") ?? "")) {
      setQuery(urlQuery);
    }
  }, [urlQuery]);

  function updateFilters(values: Partial<Record<"category" | "q" | "view", string>>) {
    if (values.q !== undefined) setQuery(values.q);
    const url = new URL(window.location.href);
    const categoryChanged = values.category !== undefined && (values.category || "all") !== activeCategory.id;
    for (const [key, value] of Object.entries(values)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    window.history.replaceState(null, "", url);
    if (categoryChanged) window.scrollTo({ top: 0, behavior: "instant" });
  }

  return (
    <main className="collection-shell grid w-full">
      <aside className="min-w-0 border-b bg-sidebar text-sidebar-foreground lg:border-r lg:border-b-0" aria-label="Collection filters">
        <div className="lg:sticky lg:top-site-header lg:px-3 lg:py-6">
          <div className="hidden px-1 pb-4 lg:block">
            <CollectionSearch label="Search links from sidebar" value={query} onChange={(q) => updateFilters({ q })} />
          </div>
          <div className="flex min-w-0 gap-1 overflow-x-auto p-4 lg:grid lg:gap-6 lg:overflow-visible lg:p-1">
            {categoryGroups.map((group, groupIndex) => (
              <div key={group[0].id} role="group" aria-label={groupIndex === 0 ? "Main filters" : "Link categories"} className="flex gap-1 lg:grid">
                {groupIndex === 1 && <p aria-hidden="true" className="hidden px-3 pb-2 text-xs text-muted-foreground lg:block">Categories</p>}
                {group.map(({ id, label, icon: Icon, count }) => (
                  <Button
                    key={id}
                    type="button"
                    variant="ghost"
                    aria-pressed={activeCategory.id === id}
                    className="min-h-10 justify-start gap-2 px-3 text-nav text-muted-foreground active:bg-secondary aria-pressed:bg-sidebar-accent aria-pressed:text-sidebar-accent-foreground"
                    onClick={() => updateFilters({ category: id === "all" ? "" : id })}
                  >
                    <Icon aria-hidden="true" />
                    {label}
                    <span className="ml-auto pl-1 text-xs text-muted-foreground tabular-nums">{count}</span>
                  </Button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </aside>

      <section className="min-w-0 px-4 pb-16 lg:px-8" aria-labelledby="collection-title">
        <header className="grid gap-4 pt-6 pb-5 sm:pt-8">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
            <h1 id="collection-title" className="text-collection-title font-normal">{activeCategory.label}</h1>
            {!error && (
              <p role="status" className="text-sm text-muted-foreground tabular-nums">
                {results.length === matchingCategory.length
                  ? `${results.length} ${results.length === 1 ? "link" : "links"}`
                  : `${results.length} of ${matchingCategory.length} links`}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1 sm:max-w-sm" role="search" aria-label="Search collection">
              <CollectionSearch label="Search links" value={query} onChange={(q) => updateFilters({ q })} />
            </div>
            <div role="group" aria-label="Link view" className="flex shrink-0 rounded-lg border p-0.5">
              <Button type="button" size="icon" variant="ghost" aria-label="Grid view" aria-pressed={view === "grid"} onClick={() => updateFilters({ view: "" })} className="active:bg-secondary aria-pressed:bg-accent">
                <LayoutGrid aria-hidden="true" />
              </Button>
              <Button type="button" size="icon" variant="ghost" aria-label="List view" aria-pressed={view === "list"} onClick={() => updateFilters({ view: "list" })} className="active:bg-secondary aria-pressed:bg-accent">
                <List aria-hidden="true" />
              </Button>
            </div>
          </div>
        </header>

        {error ? (
          <div role="alert" className="mt-4 rounded-lg border bg-card p-6 text-card-foreground">
            Collection is temporarily unavailable. Please try again later.
          </div>
        ) : results.length ? (
          <CollectionResults key={JSON.stringify([activeCategory.id, terms])} results={results} view={view} />
        ) : (
          <div className="grid justify-items-start gap-3 rounded-lg border bg-card p-6 text-card-foreground">
            <p>No links found.</p>
            <Button type="button" variant="outline" onClick={() => updateFilters({ q: "", category: "" })}>Reset filters</Button>
          </div>
        )}
      </section>
    </main>
  );
}

function CollectionResults({ results, view }: { results: readonly CollectionBrowserLink[]; view: "grid" | "list" }) {
  const [visibleCount, setVisibleCount] = useState(resultBatchSize);
  const hasMore = visibleCount < results.length;

  return (
    <>
      <ul data-view={view} className={view === "grid" ? "grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 xl:gap-6" : "grid gap-2"}>
        {results.slice(0, visibleCount).map((link) => <CollectionItem key={link.href} link={link} view={view} />)}
      </ul>
      {results.length > resultBatchSize && (
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <p role="status" className="text-sm text-muted-foreground">
            Showing {Math.min(visibleCount, results.length)} of {results.length}
          </p>
          {hasMore && (
            <Button type="button" variant="outline" onClick={() => setVisibleCount((count) => count + resultBatchSize)}>
              Load more links
            </Button>
          )}
        </div>
      )}
    </>
  );
}

function CollectionSearch({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <div className="relative">
      <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
      <Input type="search" aria-label={label} placeholder="Search links…" value={value} className="h-10 bg-card pl-9" onChange={(event) => onChange(event.target.value)} />
    </div>
  );
}

function CollectionItem({ link, view }: { link: CollectionBrowserLink; view: "grid" | "list" }) {
  const isGrid = view === "grid";
  const [iconFailed, setIconFailed] = useState(false);
  const url = new URL(link.href);
  const isGitHub = url.hostname === "github.com";
  const repository = isGitHub ? url.pathname.split("/").filter(Boolean).slice(0, 2).join("/") : "";

  return (
    <li className="min-w-0">
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-full flex-col rounded-lg border bg-card text-card-foreground hover:border-ring active:border-ring"
      >
        {isGrid && (
          <CollectionCover key={link.previewImage} link={link} repository={repository} />
        )}
        <div className={cn("grid flex-1 grid-cols-collection-item items-start gap-x-4 gap-y-2 p-4", isGrid ? "sm:p-5" : "md:grid-cols-collection-row md:items-center")}>
          <div className="grid min-w-0 gap-1">
            <h2 className="flex min-w-0 items-center gap-2 font-display text-base font-medium tracking-tight">
              {iconFailed ? (
                <Globe aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
              ) : (
                <img
                  src={`${url.origin}/favicon.ico`}
                  alt=""
                  loading="lazy"
                  className={cn("size-4 shrink-0 object-contain", isGitHub && "rounded-sm bg-github-icon-surface p-0.5")}
                  onError={() => setIconFailed(true)}
                />
              )}
              <span>{link.name}<span className="sr-only"> (opens in a new tab)</span></span>
            </h2>
            <p className="break-all text-xs text-muted-foreground">{repository || domainOf(link.href)}</p>
          </div>
          <ArrowUpRight aria-hidden="true" className={cn("mt-1 size-4 text-muted-foreground group-hover:text-foreground", !isGrid && "md:order-last md:mt-0")} />
          <p className={cn("col-span-full text-sm leading-relaxed text-muted-foreground", !isGrid && "md:col-span-1")}>{link.description}</p>
          <p className={cn("col-span-full text-xs text-muted-foreground", !isGrid && "md:col-span-1")}>{collectionCategories[link.category]}</p>
        </div>
      </a>
    </li>
  );
}

function CollectionCover({ link, repository }: { link: CollectionBrowserLink; repository: string }) {
  const [failedImages, setFailedImages] = useState<string[]>([]);
  const owner = repository.split("/")[0];
  const preview = link.previewImage && !failedImages.includes(link.previewImage) ? link.previewImage : undefined;
  const ownerAvatar = owner ? `https://github.com/${encodeURIComponent(owner)}.png?size=192` : undefined;
  const avatar = ownerAvatar && !failedImages.includes(ownerAvatar) ? ownerAvatar : undefined;
  const src = preview ?? avatar;
  const Icon = repository ? GitFork : Globe;

  return (
    <div aria-hidden="true" data-category={link.category} className="collection-cover isolate grid aspect-video place-items-center overflow-hidden rounded-t-lg">
      {src ? (
        <img
          key={src}
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className={cn("relative", preview ? cn("size-full", repository ? "object-contain" : "object-cover") : "size-16 rounded-full object-cover")}
          onError={() => setFailedImages((failed) => [...failed, src])}
        />
      ) : (
        <Icon className="relative size-10 text-muted-foreground" />
      )}
    </div>
  );
}
