import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { fetchServices, getImageUrl } from "@/lib/api-services";

export default async function ServicesPage() {
  const services = await fetchServices();

  return (
    <div className="min-h-screen bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mb-12">
          <h1 className="text-4xl md:text-5xl font-serif text-brand-900 mb-4">
            Направления реабилитации
          </h1>
          <p className="text-lg text-graphite/70">
            Ознакомьтесь с основными направлениями работы центра DeNAL.
          </p>
        </div>

        {services.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            Направления пока не добавлены.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="group block bg-white rounded-2xl overflow-hidden border border-gray-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg"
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
                  <p className="text-sm text-gray-500 mb-4">{service.short_desc}</p>
                  <div className="flex items-center gap-2 text-brand-500 font-medium text-sm">
                    <span>Подробнее</span>
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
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