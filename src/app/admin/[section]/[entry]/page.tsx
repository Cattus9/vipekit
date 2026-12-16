import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { requireAdmin } from "@/lib/admin/access";
import { getAdminEntry } from "@/lib/admin/content";
import { adminSections, isAdminSection } from "@/lib/admin/sections";
import { EntryEditor } from "./entry-editor";

export default async function AdminEntryPage({ params }: { params: Promise<{ section: string; entry: string }> }) {
  await requireAdmin();
  const { section, entry } = await params;
  if (!isAdminSection(section) || (entry !== "new" && !/^[1-9]\d{0,18}$/.test(entry))) notFound();
  const info = adminSections[section];
  const result = entry === "new" ? null : await getAdminEntry(section, entry);
  if (result && !result.error && !result.data) notFound();

  return (
    <main className="mx-auto grid max-w-3xl gap-5 px-4 py-8 sm:px-6 sm:py-12">
      <Button asChild variant="ghost" className="min-h-11 w-fit">
        <Link href={`/admin/${section}`}><ArrowLeft aria-hidden="true" /> {info.label}</Link>
      </Button>
      <h1 className="text-collection-title font-title">{result ? "Edit" : "New"} {info.item}</h1>
      {result?.error ? (
        <p role="alert" className="rounded-xl bg-card p-4 text-sm text-destructive">This entry could not be loaded. Reload the page to try again.</p>
      ) : (
        <EntryEditor section={section} entry={result?.data ?? null} id={result ? entry : null} />
      )}
    </main>
  );
}
