import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { fetchServices, getImageUrl } from "@/lib/api-services";

export async function ServicesSection() {
  const services = await fetchServices();
  // Берём только первые 3 для главной
  const preview = services.slice(0, 3);

  if (preview.length === 0) {
    return (
      <section className="py-20 bg-brand-milk">
        <div className="container mx-auto px-4 md:px-6 text-center text-gray-500">
          Направления пока не добавлены. Зайдите в админку, чтобы добавить.
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-brand-milk">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mb-12">
          <span className="inline-block text-sm font-medium tracking-[0.15em] text-brand-500 uppercase mb-4">
            Направления работы
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-4">
            Направления нашей деятельности
          </h2>
          <p className="text-lg text-graphite/70">
            Ознакомьтесь с направлениями и программами реабилитации центра DeNAL.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {preview.map((service) => (
            <Link
              key={service.id}
              href={`/services/${service.slug}`}
              className="group block bg-white rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-lg"
            >
              <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                <Image
                  src={getImageUrl(service.image)}
                  alt={service.title}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-graphite mb-2 group-hover:text-brand-500 transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-6">
                  {service.short_desc}
                </p>
                <div className="flex items-center gap-2 text-brand-500 font-medium text-sm">
                  <span>Подробнее</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link href="/services">
            <Button variant="outline" size="lg">
              Все направления
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}