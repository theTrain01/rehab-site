import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { fetchNews } from "@/lib/api-news";
import { getImageUrl } from "@/lib/api-services";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Новости и статьи",
  description:
    "Новости центра DeNAL, полезные статьи о реабилитации, восстановлении и поддержке. Актуальная информация от специалистов.",
  alternates: { canonical: "/news" },
};

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export default async function NewsPage() {
  const posts = await fetchNews();

  return (
    <div className="min-h-screen bg-white section-py">
      <div className="container mx-auto px-4 md:px-6">
        <Breadcrumbs items={[{ label: "Новости" }]} />

        <div className="max-w-3xl mb-8 sm:mb-12">
          <span className="section-eyebrow">Блог</span>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-3 sm:mb-4">
            Новости и статьи
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-graphite/70">
            Актуальная информация от специалистов центра DeNAL: о реабилитации,
            восстановлении и поддержке.
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-12 text-gray-500 text-sm">
            Публикации скоро появятся.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={`/news/${post.slug}`}
                className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-gray-100 transition-all duration-300 hover:-translate-y-1 sm:hover:-translate-y-2 hover:shadow-lg"
              >
                <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                  {post.cover_image ? (
                    <Image
                      src={getImageUrl(post.cover_image)}
                      alt={post.title}
                      width={600}
                      height={375}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-brand-milk text-gray-400 text-sm">
                      Нет обложки
                    </div>
                  )}
                </div>

                <div className="p-4 sm:p-6 flex flex-col flex-1">
                  {post.published_at && (
                    <time className="text-[11px] sm:text-xs text-gray-400 uppercase tracking-wider mb-2">
                      {formatDate(post.published_at)}
                    </time>
                  )}
                  <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-graphite mb-2 group-hover:text-brand-500 transition-colors leading-tight">
                    {post.title}
                  </h3>
                  {post.excerpt && (
                    <p className="text-xs sm:text-sm text-gray-500 leading-relaxed mb-4 line-clamp-3 flex-grow">
                      {post.excerpt}
                    </p>
                  )}
                  <div className="flex items-center gap-1.5 text-brand-500 font-medium text-xs sm:text-sm mt-auto">
                    <span>Читать</span>
                    <ArrowRight
                      size={14}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}