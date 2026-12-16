import "server-only";

import { createClient } from "@supabase/supabase-js";
import { connection } from "next/server";
import { getSupabaseConfig } from "@/lib/supabase/config";

export type SiteSection = "docs" | "showcase";
type SiteEntry = { id: number; title: string; description: string };
type SiteDetail = SiteEntry & { body: string; href: string | null };

function publicContentClient() {
  const config = getSupabaseConfig();
  return config ? createClient(config.url, config.publishableKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  }) : null;
}

export async function getSiteEntries(section: SiteSection) {
  await connection();
  const client = publicContentClient();
  if (!client) return { data: [], error: null };

  const result = await client.from("site_entries")
    .select("id,title,description")
    .eq("section", section)
    .eq("published", true)
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    .overrideTypes<SiteEntry[], { merge: false }>();
  if (result.error?.code === "PGRST205" || result.error?.code === "42P01") return { data: [], error: null };
  return result;
}

export async function getSiteEntry(section: SiteSection, id: string) {
  const client = publicContentClient();
  if (!client) return { data: null, error: null };

  return client.from("site_entries")
    .select("id,title,description,body,href")
    .eq("section", section)
    .eq("published", true)
    .eq("id", id)
    .maybeSingle()
    .overrideTypes<SiteDetail, { merge: false }>();
}
