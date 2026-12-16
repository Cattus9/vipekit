import type { Metadata } from "next";
import { SiteContentList } from "@/components/site-content";

export const metadata: Metadata = { title: "Docs" };

export default function DocsPage() {
  return <SiteContentList section="docs" empty="Skills and prompts for coding agents are coming soon." />;
}
