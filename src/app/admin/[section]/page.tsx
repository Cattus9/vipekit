import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowUpRight, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { collectionCategories, type CollectionCategory } from "@/lib/collection";
import { listAdminEntries, pageSize } from "@/lib/admin/content";
import { adminSections, isAdminSection } from "@/lib/admin/sections";

type Query = { q?: string | string[]; status?: string | string[]; page?: string | string[] };

export default async function AdminSectionPage({ params, searchParams }: {
  params: Promise<{ section: string }>;
  searchParams: Promise<Query>;
}) {
  const { section } = await params;
  if (!isAdminSection(section)) notFound();
  const query = await searchParams;
  const search = typeof query.q === "string" ? query.q.trim().slice(0, 120) : "";
  const status = query.status === "draft" || query.status === "published" ? query.status : "";
  const page = typeof query.page === "string" && /^[1-9]\d{0,5}$/.test(query.page) ? Number(query.page) : 1;
  const { label, item, publicPath } = adminSections[section];
  const href = `/admin/${section}`;
  const { data, count, error } = await listAdminEntries(section, search, status, page);
  const totalPages = Math.max(1, Math.ceil((count ?? 0) / pageSize));

  function pageLink(value: number) {
    const filters = new URLSearchParams();
    if (search) filters.set("q", search);
    if (status) filters.set("status", status);
    if (value > 1) filters.set("page", String(value));
    return filters.size ? `${href}?${filters}` : href;
  }

  if (!error && page > totalPages) redirect(pageLink(totalPages));

  return (
    <main className="mx-auto grid max-w-landing gap-6 px-4 py-8 sm:px-6 sm:py-12">
      <nav aria-label="Admin sections" className="flex flex-wrap gap-1">
        {Object.entries(adminSections).map(([key, info]) => (
          <Button key={key} asChild variant={section === key ? "secondary" : "ghost"} className="min-h-11">
            <Link href={`/admin/${key}`} aria-current={section === key ? "page" : undefined}>{info.label}</Link>
          </Button>
        ))}
      </nav>
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-collection-title font-title">{label}</h1>
        <div className="flex flex-wrap items-center gap-2">
          <Button asChild variant="ghost" className="min-h-11">
            <Link href={publicPath}>View site <ArrowUpRight aria-hidden="true" /></Link>
          </Button>
          <Button asChild className="min-h-11">
            <Link href={`${href}/new`}><Plus aria-hidden="true" /> New {item}</Link>
          </Button>
        </div>
      </header>
      <section aria-label={`${label} entries`} className="grid gap-4 rounded-2xl bg-card p-4 sm:p-5">
        <form className="flex flex-wrap items-center gap-2" action={href}>
          <Input name="q" type="search" aria-label={`Search ${label}`} placeholder={`Search ${label}…`} defaultValue={search} maxLength={120} className="h-11 sm:max-w-xs" />
          <select aria-label="Publication status" name="status" defaultValue={status} className="h-11 rounded-lg border border-input bg-background px-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
            <option value="">All statuses</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
          <Button type="submit" variant="secondary" className="min-h-11"><Search aria-hidden="true" /> Search</Button>
          {(search || status) && <Button asChild variant="ghost" className="min-h-11"><Link href={href}>Clear</Link></Button>}
        </form>
        {error ? (
          <p role="alert" className="p-3 text-sm text-destructive">Entries could not be loaded. Reload the page to try again.</p>
        ) : data && data.length > 0 ? (
          <ul className="grid gap-1">
            {data.map((entry) => (
              <li key={entry.id}>
                <Link href={`${href}/${entry.id}`} className="flex min-h-14 items-center justify-between gap-3 rounded-lg px-3 py-2 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                  <div className="min-w-0">
                    <div className="break-words text-sm font-medium">{entry.title}</div>
                    <div className="break-words text-xs text-muted-foreground">
                      {entry.category ? collectionCategories[entry.category as CollectionCategory] : entry.description.slice(0, 100)}
                      {entry.featured ? " · Featured" : ""}{entry.honorable ? " · Honorable" : ""}
                    </div>
                  </div>
                  <span className={`shrink-0 rounded-md px-2 py-1 text-xs ${entry.published ? "bg-secondary text-foreground" : "text-muted-foreground"}`}>
                    {entry.published ? "Published" : "Draft"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="p-3 text-sm text-muted-foreground">
            {search || status ? "No entries match these filters." : `No entries yet. Add your first ${item}.`}
          </p>
        )}
        {!error && totalPages > 1 && (
          <nav aria-label="Entry pages" className="flex flex-wrap items-center justify-between gap-2 px-3 text-sm text-muted-foreground">
            <span>Page {page} of {totalPages}</span>
            <div className="flex gap-1">
              {page > 1 && <Button asChild variant="ghost" className="min-h-11"><Link href={pageLink(page - 1)}>Previous</Link></Button>}
              {page < totalPages && <Button asChild variant="ghost" className="min-h-11"><Link href={pageLink(page + 1)}>Next</Link></Button>}
            </div>
          </nav>
        )}
      </section>
    </main>
  );
}
