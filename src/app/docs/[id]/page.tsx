import { SiteContentDetail } from "@/components/site-content";

export default async function DocumentPage({ params }: { params: Promise<{ id: string }> }) {
  return <SiteContentDetail section="docs" id={(await params).id} />;
}
