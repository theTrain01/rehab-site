import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { fetchPage } from "@/lib/api-pages";
import { PageContent } from "@/components/pages/PageContent";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = await fetchPage(slug);

  if (!page) {
    return { title: "Страница не найдена" };
  }

  return {
    title: page.seo_title || page.title,
    description: page.seo_description || "",
    robots: page.noindex ? { index: false, follow: false } : { index: true, follow: true },
  };
}

export default async function DynamicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = await fetchPage(slug);

  if (!page) {
    notFound();
  }

  return <PageContent page={page} />;
}
