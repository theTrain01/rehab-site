import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { fetchNewsBySlug } from "@/lib/api-news";
import { getImageUrl } from "@/lib/api-services";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ArrowLeft } from "lucide-react";
import { ShareButtons } from "@/components/news/ShareButtons";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchNewsBySlug(slug);
  if (!post) return { title: "Статья не найдена" };

  const title = post.seo_title || `${post.title} — Центр DeNAL`;
  const description =
    post.seo_description || post.excerpt || "Новости и статьи центра DeNAL";

  return {
    title,
    description,
    alternates: { canonical: `/news/${post.slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/news/${post.slug}`,
      images: post.cover_image ? [{ url: getImageUrl(post.cover_image) }] : [],
    },
  };
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await fetchNewsBySlug(slug);

  if (!post) notFound();

  return (
    <article className="min-h-screen bg-white section-py">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <Breadcrumbs
          items={[{ label: "Новости", href: "/news" }, { label: post.title }]}
        />

        <Link
          href="/news"
          className="inline-flex items-center gap-2 text-xs sm:text-sm text-brand-500 hover:text-brand-900 mb-6 transition-colors"
        >
          <ArrowLeft size={14} />
          Все новости
        </Link>

        {post.published_at && (
          <time className="block text-xs sm:text-sm text-gray-400 uppercase tracking-wider mb-3">
            {formatDate(post.published_at)}
          </time>
        )}

        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-4 sm:mb-6 leading-tight">
          {post.h1 || post.title}
        </h1>

        {post.excerpt && (
          <p className="text-base sm:text-lg text-graphite/70 leading-relaxed mb-6 sm:mb-8">
            {post.excerpt}
          </p>
        )}

        {post.cover_image && (
          <div className="aspect-[16/9] rounded-2xl overflow-hidden mb-8 sm:mb-10 bg-gray-100">
            <Image
              src={getImageUrl(post.cover_image)}
              alt={post.title}
              width={1200}
              height={675}
              className="w-full h-full object-cover"
              priority
            />
          </div>
        )}

        <div
          className="prose prose-brand max-w-none text-graphite/80 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-100">
          <ShareButtons url={`/news/${post.slug}`} title={post.title} />
        </div>

        <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-gray-100">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-sm text-brand-500 hover:text-brand-900 transition-colors"
          >
            <ArrowLeft size={14} />
            Вернуться ко всем новостям
          </Link>
        </div>
      </div>
    </article>
  );
}