import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { fetchServiceBySlug, getImageUrl } from "@/lib/api-services";
import { Button } from "@/components/ui/Button";
import { ArrowLeft } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await fetchServiceBySlug(slug);

  if (!service) {
    return { title: "Услуга не найдена" };
  }

  const title = service.seo_title || `${service.title} — Центр DeNAL`;
  const description =
    service.seo_description || service.short_desc || "Направление реабилитации центра DeNAL";

  return {
    title,
    description,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `/services/${service.slug}`,
      type: "article",
      images: service.image ? [{ url: getImageUrl(service.image) }] : [],
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await fetchServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-brand-milk py-6 sm:py-10 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-brand-500 hover:text-brand-900 mb-4 sm:mb-8 transition-colors"
          >
            <ArrowLeft size={14} className="sm:hidden" />
            <ArrowLeft size={16} className="hidden sm:block" />
            Все направления
          </Link>

          <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-center">
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-3 sm:mb-6 leading-tight">
                {service.h1 || service.title}
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-graphite/80 leading-relaxed">
                {service.short_desc}
              </p>
            </div>

            <div className="hidden lg:block aspect-[4/3] rounded-2xl overflow-hidden bg-white">
              <Image
                src={getImageUrl(service.image)}
                alt={service.title}
                width={600}
                height={400}
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="prose prose-brand max-w-none">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-serif text-brand-900 mb-3 sm:mb-6">
              Подробнее о направлении
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-graphite/80 leading-relaxed whitespace-pre-wrap">
              {service.content}
            </p>
          </div>

          <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-100 text-center">
            <p className="text-sm sm:text-base text-graphite/70 mb-4 sm:mb-6">
              Хотите узнать больше или записаться на консультацию?
            </p>
            <Link href="/#contact-form">
              <Button size="sm" className="sm:h-11 sm:px-6">
                Получить консультацию
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}