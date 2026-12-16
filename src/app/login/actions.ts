"use server";

import { redirect } from "next/navigation";
import { hasAdminAccess } from "@/lib/admin/access";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export async function signIn(_previous: string, formData: FormData) {
  if (!getSupabaseConfig()) return "Connect Supabase to enable sign-in.";
  const email = formData.get("email");
  const password = formData.get("password");
  if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
    return "Enter your email and password.";
  }

  const client = await createClient();
  const { error } = await client.auth.signInWithPassword({ email: email.trim(), password });
  if (error) return "Sign-in failed. Check your credentials and try again.";

  if (!(await hasAdminAccess(client))) {
    await client.auth.signOut({ scope: "local" });
    return "This account could not be verified for admin access.";
  }

  redirect("/admin");
}

export async function signOut() {
  if (getSupabaseConfig()) {
    const client = await createClient();
    await client.auth.signOut({ scope: "local" });
  }
  redirect("/login");
}
