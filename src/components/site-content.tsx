import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getSiteEntries, getSiteEntry, type SiteSection } from "@/lib/site-content";

const labels = { docs: "Docs", showcase: "Showcase" };

export async function SiteContentList({ section, empty }: { section: SiteSection; empty: string }) {
  const { data, error } = await getSiteEntries(section);
  return (
    <main className="mx-auto grid max-w-site gap-5 px-4 py-12 sm:px-6">
      <h1 className="text-section font-normal">{labels[section]}</h1>
      {error ? (
        <p role="alert" className="text-muted-foreground">Content is temporarily unavailable.</p>
      ) : data?.length ? (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((entry) => (
            <li key={entry.id}>
              <Link href={`/${section}/${entry.id}`} className="grid h-full gap-2 break-words rounded-xl bg-card p-5 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                <h2 className="font-display text-lg font-medium">{entry.title}</h2>
                {entry.description && <p className="text-sm text-muted-foreground">{entry.description}</p>}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted-foreground">{empty}</p>
      )}
    </main>
  );
}

export async function SiteContentDetail({ section, id }: { section: SiteSection; id: string }) {
  if (!/^[1-9]\d{0,18}$/.test(id)) notFound();
  const { data, error } = await getSiteEntry(section, id);
  if (!error && !data) notFound();
  const external = data?.href ? URL.parse(data.href) : null;

  return (
    <main className="mx-auto grid max-w-3xl gap-5 px-4 py-12 sm:px-6">
      <Button asChild variant="ghost" className="min-h-11 w-fit">
        <Link href={`/${section}`}><ArrowLeft aria-hidden="true" /> {labels[section]}</Link>
      </Button>
      {error ? <p role="alert" className="text-muted-foreground">Content is temporarily unavailable.</p> : data && (
        <article className="grid gap-4 break-words">
          <h1 className="text-section font-normal">{data.title}</h1>
          {data.description && <p className="text-muted-foreground">{data.description}</p>}
          {data.body && <div className="whitespace-pre-wrap leading-relaxed">{data.body}</div>}
          {external && ["http:", "https:"].includes(external.protocol) && (
            <Button asChild variant="outline" className="min-h-11 w-fit">
              <a href={external.href} target="_blank" rel="noreferrer">Open external link <ArrowUpRight aria-hidden="true" /></a>
            </Button>
          )}
        </article>
      )}
    </main>
  );
}
