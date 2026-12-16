import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export async function hasAdminAccess(client: Awaited<ReturnType<typeof createClient>>) {
  const { data: session } = await client.auth.getClaims();
  const userId = session?.claims.sub;
  if (!userId) return false;

  const { data, error } = await client
    .from("vipekit_admins")
    .select("user_id")
    .eq("user_id", userId)
    .maybeSingle();

  return !error && Boolean(data);
}

export const getAdminClient = cache(async () => {
  if (!getSupabaseConfig()) return null;
  const client = await createClient();
  return (await hasAdminAccess(client)) ? client : null;
});

export async function requireAdmin() {
  const client = await getAdminClient();
  if (!client) redirect("/login");
  return client;
}
