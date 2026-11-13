import Link from "next/link";
import Image from "next/image";
import { fetchSpecialists } from "@/lib/api-specialists";
import { getImageUrl } from "@/lib/api-services";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

export const metadata: Metadata = {
  title: "Наши специалисты",
  description:
    "Команда специалистов центра DeNAL: врачи-реабилитологи, психологи, специалисты по физической и социальной реабилитации.",
  alternates: {
    canonical: "/specialists",
  },
};

export default async function SpecialistsPage() {
  const specialists = await fetchSpecialists();

  return (
    <div className="min-h-screen bg-white py-8 sm:py-14 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <Breadcrumbs items={[{ label: "Специалисты" }]} />
        <div className="max-w-3xl mb-6 sm:mb-10 md:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-2 sm:mb-4">
            Наши специалисты
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-graphite/70">
            Команда, которая сопровождает вас на пути к восстановлению.
          </p>
        </div>

        {specialists.length === 0 ? (
          <div className="text-center py-12 text-gray-500 text-sm">
            Специалисты пока не добавлены.
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
            {specialists.map((s) => (
              <Link
                key={s.id}
                href={`/specialists/${s.slug}`}
                className="group flex flex-col h-full"
              >
                <div className="aspect-square sm:aspect-[4/5] rounded-xl sm:rounded-2xl overflow-hidden bg-brand-milk mb-2 sm:mb-4">
                  <Image
                    src={getImageUrl(s.photo)}
                    alt={s.name}
                    width={400}
                    height={500}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col flex-1">
                  <h3 className="text-xs sm:text-base lg:text-lg font-semibold text-graphite group-hover:text-brand-500 transition-colors mb-0.5 sm:mb-1 leading-tight">
                    {s.name}
                  </h3>
                  <p className="text-[11px] sm:text-sm text-brand-500 mb-1 sm:mb-2 leading-tight">
                    {s.position}
                  </p>
                  <div className="flex items-center gap-1 text-[11px] sm:text-xs text-gray-400 group-hover:text-brand-500 transition-colors mt-auto">
                    <span>Подробнее</span>
                    <ArrowRight size={11} className="sm:hidden transition-transform group-hover:translate-x-1" />
                    <ArrowRight size={12} className="hidden sm:block transition-transform group-hover:translate-x-1" />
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