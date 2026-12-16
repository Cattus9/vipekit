"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin/access";
import { adminTable } from "@/lib/admin/content";
import { adminSections, isAdminSection } from "@/lib/admin/sections";
import { collectionCategories } from "@/lib/collection";

function readText(form: FormData, name: string) {
  const value = form.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function manageEntry(section: string, id: string | null, _previous: string, form: FormData) {
  const client = await requireAdmin();
  if (!isAdminSection(section) || (id !== null && !/^[1-9]\d{0,18}$/.test(id))) return "Invalid entry.";
  const table = adminTable(client, section);
  const collection = section === "collection";
  const intent = form.get("intent");

  if (intent === "delete") {
    if (!id || form.get("confirmDelete") !== "on") return "Confirm the deletion before continuing.";
    let operation = table.delete().eq("id", id);
    if (!collection) operation = operation.eq("section", section);
    const { data, error } = await operation.select("id").maybeSingle();
    if (error || !data) return "The entry could not be deleted. It may have changed or been removed.";
  } else {
    const title = readText(form, "title");
    const description = readText(form, "description");
    const href = readText(form, "href");
    const body = readText(form, "body");
    const category = readText(form, "category");
    if (!title || title.length > 120) return "Enter a name or title of up to 120 characters.";
    if (href || collection) {
      const url = URL.parse(href);
      if (!url || !["http:", "https:"].includes(url.protocol) || url.username || url.password || !/^https?:\/\/\S+$/i.test(href)) {
        return "Enter a valid HTTP or HTTPS URL.";
      }
    }
    if (description.length > (collection ? 4000 : 500) || body.length > 30000) return "The description or content is too long.";
    if (collection && !Object.hasOwn(collectionCategories, category)) return "Choose a collection category.";
    const common = { description, published: form.get("published") === "on" };
    const values = collection
      ? { ...common, name: title, href, category, featured: form.get("featured") === "on", honorable: form.get("honorable") === "on" }
      : { ...common, section, title, href: href || null, body };
    let operation = id ? table.update<typeof values>(values).eq("id", id) : table.insert<typeof values>(values);
    if (id && !collection) operation = operation.eq("section", section);
    const { data, error } = await operation.select("id").maybeSingle();
    if (error?.code === "23505") return "That URL already exists in Collection.";
    if (error || !data) return "The entry could not be saved. Check your access and try again.";
  }

  if (collection) updateTag("collection");
  const publicPath = adminSections[section].publicPath;
  revalidatePath(publicPath);
  if (!collection && id) revalidatePath(`${publicPath}/${id}`);
  revalidatePath(`/admin/${section}`);
  redirect(`/admin/${section}`);
}
