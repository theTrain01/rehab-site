import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { fetchServices, getImageUrl } from "@/lib/api-services";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Направления реабилитации",
  description:
    "Основные направления работы центра DeNAL: физическая реабилитация, психологическая поддержка, социальная адаптация. Индивидуальный подход к каждому.",
  alternates: {
    canonical: "/services",
  },
};

export default async function ServicesPage() {
  const services = await fetchServices();

  return (
    <div className="min-h-screen bg-white py-8 sm:py-14 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        
        <Breadcrumbs items={[{ label: "Направления" }]} />

        <div className="max-w-3xl mb-6 sm:mb-10 md:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-2 sm:mb-4">
            Направления реабилитации
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-graphite/70">
            Ознакомьтесь с основными направлениями работы центра DeNAL.
          </p>
        </div>

        {services.length === 0 ? (
          <div className="text-center py-12 text-gray-500 text-sm">
            Направления пока не добавлены.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {services.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="group flex sm:flex-col h-full bg-white rounded-xl sm:rounded-2xl overflow-hidden border border-gray-100 transition-all duration-300 hover:-translate-y-1 sm:hover:-translate-y-2 hover:shadow-lg"
              >
                <div className="w-28 sm:w-full flex-shrink-0 aspect-square sm:aspect-[4/3] overflow-hidden bg-gray-100">
                  <Image
                    src={getImageUrl(service.image)}
                    alt={service.title}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3 sm:p-6 flex flex-col flex-1 min-w-0">
                  <h3 className="text-sm sm:text-lg lg:text-xl font-semibold text-graphite mb-1 sm:mb-2 group-hover:text-brand-500 transition-colors leading-tight">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 mb-2 sm:mb-4 line-clamp-2 sm:line-clamp-none flex-grow">
                    {service.short_desc}
                  </p>
                  <div className="flex items-center gap-1 sm:gap-2 text-brand-500 font-medium text-xs sm:text-sm mt-auto">
                    <span>Подробнее</span>
                    <ArrowRight
                      size={12}
                      className="sm:hidden transition-transform group-hover:translate-x-1"
                    />
                    <ArrowRight
                      size={16}
                      className="hidden sm:block transition-transform group-hover:translate-x-1"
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