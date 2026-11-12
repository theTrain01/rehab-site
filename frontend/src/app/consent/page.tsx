import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { fetchPage } from "@/lib/api-pages";
import { PageContent } from "@/components/pages/PageContent";

export async function generateMetadata(): Promise<Metadata> {
  const page = await fetchPage("consent");
  if (!page) {
    return { title: "Согласие на обработку персональных данных" };
  }
  return {
    title: page.seo_title || page.title,
    description:
      page.seo_description || "Согласие на обработку персональных данных центра DeNAL",
    alternates: {
      canonical: "/consent",
    },
  };
}

export default async function ConsentPage() {
  const page = await fetchPage("consent");
  if (!page) notFound();
  return <PageContent page={page} />;
}