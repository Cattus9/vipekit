import type { Metadata } from "next";
import { SiteContentList } from "@/components/site-content";

export const metadata: Metadata = { title: "Showcase" };

export default function ShowcasePage() {
  return <SiteContentList section="showcase" empty="Vipekit experiments are coming soon." />;
}
