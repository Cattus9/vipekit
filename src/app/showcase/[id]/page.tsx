import { SiteContentDetail } from "@/components/site-content";

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  return <SiteContentDetail section="showcase" id={(await params).id} />;
}
