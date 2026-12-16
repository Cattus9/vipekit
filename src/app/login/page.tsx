import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminBrand } from "@/components/admin-brand";
import { getAdminClient } from "@/lib/admin/access";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Admin sign-in", robots: { index: false, follow: false } };

export default async function LoginPage() {
  if (await getAdminClient()) redirect("/admin");

  return (
    <main className="grid min-h-svh place-items-center px-4 py-12">
      <section className="grid w-full max-w-sm gap-6 rounded-2xl bg-card p-6 sm:p-8">
        <AdminBrand />
        <h1 className="text-collection-title font-title">Admin sign-in</h1>
        <LoginForm configured={Boolean(getSupabaseConfig())} />
      </section>
    </main>
  );
}
