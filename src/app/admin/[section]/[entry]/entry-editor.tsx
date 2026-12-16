"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { collectionCategories } from "@/lib/collection";
import { adminSections, type AdminEntry, type AdminSection } from "@/lib/admin/sections";
import { manageEntry } from "../../actions";

const fieldStyle = "rounded-lg border border-input bg-background px-3 py-2 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:text-sm";

export function EntryEditor({ section, entry, id }: { section: AdminSection; entry: AdminEntry | null; id: string | null }) {
  const action = manageEntry.bind(null, section, id);
  const [error, save, saving] = useActionState(action, "");
  const [deleteError, remove, deleting] = useActionState(action, "");
  const [draft, setDraft] = useState({
    title: entry?.title ?? "",
    href: entry?.href ?? "",
    category: entry?.category ?? "components",
    description: entry?.description ?? "",
    body: entry?.body ?? "",
    published: entry?.published ?? false,
    featured: entry?.featured ?? false,
    honorable: entry?.honorable ?? false,
  });
  const collection = section === "collection";
  const busy = saving || deleting;
  const href = `/admin/${section}`;

  function update<Key extends keyof typeof draft>(key: Key, value: (typeof draft)[Key]) {
    setDraft((previous) => ({ ...previous, [key]: value }));
  }

  return (
    <>
      <form action={save} className="grid gap-5 rounded-2xl bg-card p-4 sm:p-6">
        <fieldset disabled={busy} className="grid gap-4">
          <label className="grid gap-2 text-sm font-medium">
            {collection ? "Name" : "Title"}
            <Input name="title" value={draft.title} onChange={(event) => update("title", event.target.value)} required maxLength={120} className="h-11" />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            {collection ? "URL" : "External URL (optional)"}
            <Input name="href" type="url" value={draft.href} onChange={(event) => update("href", event.target.value)} required={collection} className="h-11" />
          </label>
          {collection && (
            <label className="grid gap-2 text-sm font-medium">
              Category
              <select name="category" value={draft.category} onChange={(event) => update("category", event.target.value)} className={`min-h-11 ${fieldStyle}`}>
                {Object.entries(collectionCategories).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
              </select>
            </label>
          )}
          <label className="grid gap-2 text-sm font-medium">
            {collection ? "Description" : "Summary"}
            <textarea name="description" value={draft.description} onChange={(event) => update("description", event.target.value)} maxLength={collection ? 4000 : 500} rows={3} className={fieldStyle} />
          </label>
          {!collection && (
            <label className="grid gap-2 text-sm font-medium">
              Content
              <textarea name="body" value={draft.body} onChange={(event) => update("body", event.target.value)} maxLength={30000} rows={10} className={fieldStyle} />
            </label>
          )}
          <div className="flex flex-wrap gap-x-5">
            <label className="flex min-h-11 items-center gap-2 text-sm">
              <input name="published" type="checkbox" checked={draft.published} onChange={(event) => update("published", event.target.checked)} />
              Published
            </label>
            {collection && (
              <>
                <label className="flex min-h-11 items-center gap-2 text-sm">
                  <input name="featured" type="checkbox" checked={draft.featured} onChange={(event) => update("featured", event.target.checked)} />
                  Featured
                </label>
                <label className="flex min-h-11 items-center gap-2 text-sm">
                  <input name="honorable" type="checkbox" checked={draft.honorable} onChange={(event) => update("honorable", event.target.checked)} />
                  Honorable
                </label>
              </>
            )}
          </div>
        </fieldset>
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <div className="flex flex-wrap items-center gap-2">
          <Button type="submit" disabled={busy} className="min-h-11">{saving ? "Saving…" : "Save changes"}</Button>
          <Button asChild variant="ghost" className="min-h-11"><Link href={href}>Cancel</Link></Button>
        </div>
      </form>

      {entry && (
        <details className="rounded-xl bg-card px-4 py-2 sm:px-6">
          <summary className="min-h-11 cursor-pointer rounded-sm py-3 text-sm text-destructive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">Delete {adminSections[section].item}</summary>
          <form action={remove} className="grid justify-items-start gap-2 pb-3">
            <input type="hidden" name="intent" value="delete" />
            <label className="flex min-h-11 items-center gap-2 text-sm">
              <input type="checkbox" name="confirmDelete" required />
              Permanently delete this entry
            </label>
            {deleteError && <p role="alert" className="text-sm text-destructive">{deleteError}</p>}
            <Button type="submit" variant="destructive" disabled={busy} className="min-h-11">{deleting ? "Deleting…" : "Delete entry"}</Button>
          </form>
        </details>
      )}
    </>
  );
}
