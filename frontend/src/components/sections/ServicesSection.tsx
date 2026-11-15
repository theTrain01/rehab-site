import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { fetchServices, getImageUrl } from "@/lib/api-services";
import { StaggerItem } from "@/components/ui/StaggerItem";

export async function ServicesSection() {
  const services = await fetchServices();
  const preview = services.slice(0, 3);

  if (preview.length === 0) {
    return (
      <section className="section-py bg-brand-milk">
        <div className="container mx-auto px-4 md:px-6 text-center text-gray-500 text-sm">
          Направления пока не добавлены.
        </div>
      </section>
    );
  }

  return (
    <section className="section-py bg-brand-milk">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mb-8 sm:mb-12">
          <span className="section-eyebrow">Направления работы</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-3 sm:mb-4">
            Направления нашей деятельности
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-graphite/70">
            Ознакомьтесь с направлениями и программами реабилитации центра DeNAL.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {preview.map((service, i) => (
            <StaggerItem key={service.id} delay={i * 100}>
              <Link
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
                    <ArrowRight size={12} className="sm:hidden transition-transform group-hover:translate-x-1" />
                    <ArrowRight size={16} className="hidden sm:block transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </div>

        <div className="mt-8 sm:mt-12 flex justify-center">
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