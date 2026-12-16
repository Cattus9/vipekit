import type { Metadata } from "next";
import { AdminBrand } from "@/components/admin-brand";
import { Button } from "@/components/ui/button";
import { requireAdmin } from "@/lib/admin/access";
import { signOut } from "../login/actions";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();

  return (
    <>
      <header className="bg-card">
        <div className="mx-auto flex min-h-site-header max-w-landing items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <AdminBrand />
            <span className="text-sm text-muted-foreground">Admin</span>
          </div>
          <form action={signOut}>
            <Button type="submit" variant="ghost" className="min-h-11">Sign out</Button>
          </form>
        </div>
      </header>
      {children}
    </>
  );
}
