import type { Metadata } from "next";
import { CollectionBrowser } from "@/components/collection-browser";
import { getCollection } from "@/lib/collection-server";

export const metadata: Metadata = { title: "Collection" };

export default async function CollectionPage({ searchParams }: PageProps<"/collection">) {
  await searchParams;
  const collection = await getCollection();
  return <CollectionBrowser {...collection} />;
}
