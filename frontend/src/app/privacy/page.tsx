import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { fetchPage } from "@/lib/api-pages";
import { PageContent } from "@/components/pages/PageContent";

export async function generateMetadata(): Promise<Metadata> {
  const page = await fetchPage("privacy");
  if (!page) {
    return { title: "Политика конфиденциальности" };
  }
  return {
    title: page.seo_title || page.title,
    description: page.seo_description || "Политика конфиденциальности центра DeNAL",
    alternates: {
      canonical: "/privacy",
    },
  };
}

export default async function PrivacyPage() {
  const page = await fetchPage("privacy");
  if (!page) notFound();
  return <PageContent page={page} />;
}