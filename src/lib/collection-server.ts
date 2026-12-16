import "server-only";

import { createClient } from "@supabase/supabase-js";
import { unstable_cache } from "next/cache";
import { collectionLinks, type CollectionLink } from "@/lib/collection";
import collectionPreviews from "@/lib/collection-previews.json";
import collectionThumbnails from "@/lib/collection-thumbnails.json";
import { getSupabaseConfig } from "@/lib/supabase/config";

type CollectionBrowserLink = Omit<CollectionLink, "mark">;
const previewImages: Readonly<Record<string, string>> = collectionPreviews;
const thumbnailImages: Readonly<Record<string, string>> = collectionThumbnails;

const databaseBatchSize = 500;

const getPublishedLinks = unstable_cache(
  async (url: string): Promise<CollectionBrowserLink[]> => {
    const config = getSupabaseConfig();
    if (!config) throw new Error("Supabase is not configured.");

    // All visitors share the same published catalog, so use the anonymous role.
    const supabase = createClient(url, config.publishableKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
    const links: CollectionBrowserLink[] = [];

    for (let offset = 0; ; offset += databaseBatchSize) {
      const { data, error } = await supabase
        .from("collection_links")
        .select("name, href, category, description, featured, honorable")
        .eq("published", true)
        .order("created_at", { ascending: false })
        .order("id", { ascending: true })
        .range(offset, offset + databaseBatchSize - 1)
        .overrideTypes<CollectionBrowserLink[], { merge: false }>();

      if (error) throw error;
      links.push(...data);
      if (data.length < databaseBatchSize) return links;
    }
  },
  ["collection-published-links"],
  { revalidate: 300, tags: ["collection"] },
);

// The starter collection remains available until Supabase is configured.
export async function getCollection(): Promise<{ links: readonly CollectionBrowserLink[]; error?: boolean }> {
  const config = getSupabaseConfig();

  try {
    const links = config ? await getPublishedLinks(config.url) : collectionLinks;
    return {
      links: links.map((link) => ({
        ...link,
        previewImage: thumbnailImages[link.href] ?? previewImages[link.href],
      })),
    };
  } catch (error) {
    console.error("Unable to load the collection:", error);
    return { links: [], error: true };
  }
}
