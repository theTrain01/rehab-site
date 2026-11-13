import Link from "next/link";
import Image from "next/image";
import { fetchPrograms } from "@/lib/api-programs";
import { getImageUrl } from "@/lib/api-services";
import { ArrowRight, Clock } from "lucide-react";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

export const metadata: Metadata = {
  title: "Программы реабилитации",
  description:
    "Программы реабилитации центра DeNAL: базовая, интенсивная и программа поддержки. Выберите подходящий формат восстановления.",
  alternates: {
    canonical: "/programs",
  },
};

export default async function ProgramsPage() {
  const programs = await fetchPrograms();

  return (
    <div className="min-h-screen bg-white py-8 sm:py-14 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <Breadcrumbs items={[{ label: "Программы" }]} />
        <div className="max-w-3xl mb-6 sm:mb-10 md:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-2 sm:mb-4">
            Программы реабилитации
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-graphite/70">
            Выберите программу, которая подходит именно вам.
          </p>
        </div>

        {programs.length === 0 ? (
          <div className="text-center py-12 text-gray-500 text-sm">
            Программы пока не добавлены.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {programs.map((program) => (
              <Link
                key={program.id}
                href={`/programs/${program.slug}`}
                className="group flex sm:flex-col h-full bg-white rounded-xl sm:rounded-2xl border border-gray-100 overflow-hidden transition-all duration-300 hover:-translate-y-1 sm:hover:-translate-y-2 hover:shadow-lg"
              >
                <div className="w-28 sm:w-full flex-shrink-0 aspect-square sm:aspect-[4/3] overflow-hidden bg-gray-100">
                  <Image
                    src={getImageUrl(program.image)}
                    alt={program.title}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3 sm:p-6 flex flex-col flex-1 min-w-0">
                  <h3 className="text-sm sm:text-lg lg:text-xl font-semibold text-graphite mb-1 sm:mb-2 group-hover:text-brand-500 transition-colors leading-tight">
                    {program.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 mb-2 sm:mb-4 flex-grow line-clamp-2 sm:line-clamp-none">
                    {program.short_desc}
                  </p>
                  <div className="mt-auto">
                    {program.duration && (
                      <div className="flex items-center gap-1 sm:gap-2 text-[11px] sm:text-sm text-brand-500 mb-1.5 sm:mb-4">
                        <Clock size={11} className="sm:hidden" />
                        <Clock size={16} className="hidden sm:block" />
                        <span>{program.duration}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1 sm:gap-2 text-brand-500 font-medium text-xs sm:text-sm">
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
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}