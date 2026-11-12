import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { fetchServices, getImageUrl } from "@/lib/api-services";

export async function ServicesSection() {
  const services = await fetchServices();
  const preview = services.slice(0, 3);

  if (preview.length === 0) {
    return (
      <section className="py-8 sm:py-20 bg-brand-milk">
        <div className="container mx-auto px-4 md:px-6 text-center text-gray-500 text-sm">
          Направления пока не добавлены. Зайдите в админку, чтобы добавить.
        </div>
      </section>
    );
  }

  return (
    <section className="py-8 sm:py-14 lg:py-20 bg-brand-milk">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mb-6 sm:mb-10 lg:mb-12">
          <span className="inline-block text-[11px] sm:text-sm font-medium tracking-[0.15em] text-brand-500 uppercase mb-2 sm:mb-4">
            Направления работы
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-2 sm:mb-4">
            Направления нашей деятельности
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-graphite/70">
            Ознакомьтесь с направлениями и программами реабилитации центра DeNAL.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
          {preview.map((service) => (
            <Link
              key={service.id}
              href={`/services/${service.slug}`}
              className="group flex sm:flex-col h-full bg-white rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 sm:hover:-translate-y-2 hover:shadow-lg"
            >
              <div className="w-28 sm:w-full flex-shrink-0 sm:aspect-[4/3] aspect-square overflow-hidden bg-gray-100">
                <Image
                  src={getImageUrl(service.image)}
                  alt={service.title}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-3 sm:p-6 flex flex-col flex-1 min-w-0">
                <h3 className="text-sm sm:text-lg lg:text-xl font-semibold text-graphite mb-1 sm:mb-2 group-hover:text-brand-500 transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 leading-relaxed mb-2 sm:mb-6 line-clamp-2 sm:line-clamp-none flex-grow">
                  {service.short_desc}
                </p>
                <div className="flex items-center gap-1 sm:gap-2 text-brand-500 font-medium text-xs sm:text-sm mt-auto">
                  <span>Подробнее</span>
                  <ArrowRight
                    size={14}
                    className="transition-transform duration-300 group-hover:translate-x-1 sm:hidden"
                  />
                  <ArrowRight
                    size={16}
                    className="hidden sm:block transition-transform duration-300 group-hover:translate-x-1"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 sm:mt-10 lg:mt-12 flex justify-center">
          <Link href="/services">
            <Button variant="outline" size="sm" className="sm:h-11 sm:px-6">
              Все направления
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}