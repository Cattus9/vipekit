import "server-only";

import { requireAdmin } from "./access";
import type { AdminEntry, AdminSection } from "./sections";

const collectionFields = "id,title:name,description,href,published,category,featured,honorable";
const entryFields = "id,title,description,href,published";
export const pageSize = 20;

export function adminTable(client: Awaited<ReturnType<typeof requireAdmin>>, section: AdminSection) {
  return client.from(section === "collection" ? "collection_links" : "site_entries");
}

export async function listAdminEntries(section: AdminSection, search: string, status: string, page: number) {
  const client = await requireAdmin();
  const collection = section === "collection";
  let query = adminTable(client, section).select(collection ? collectionFields : entryFields, { count: "exact" });
  if (!collection) query = query.eq("section", section);
  if (search) query = query.ilike(collection ? "name" : "title", `%${search.replace(/[\\%_]/g, "\\$&")}%`);
  if (status === "published" || status === "draft") query = query.eq("published", status === "published");

  return query
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    .range((page - 1) * pageSize, page * pageSize - 1)
    .overrideTypes<AdminEntry[], { merge: false }>();
}

export async function getAdminEntry(section: AdminSection, id: string) {
  const client = await requireAdmin();
  const collection = section === "collection";
  let query = adminTable(client, section).select(collection ? collectionFields : `${entryFields},body`).eq("id", id);
  if (!collection) query = query.eq("section", section);
  return query.maybeSingle().overrideTypes<AdminEntry, { merge: false }>();
}
