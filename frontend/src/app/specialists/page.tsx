import Link from "next/link";
import Image from "next/image";
import { fetchSpecialists } from "@/lib/api-specialists";
import { getImageUrl } from "@/lib/api-services";
import { ArrowRight } from "lucide-react";

export default async function SpecialistsPage() {
  const specialists = await fetchSpecialists();

  return (
    <div className="min-h-screen bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mb-12">
          <h1 className="text-4xl md:text-5xl font-serif text-brand-900 mb-4">
            Наши специалисты
          </h1>
          <p className="text-lg text-graphite/70">
            Команда, которая сопровождает вас на пути к восстановлению.
          </p>
        </div>

        {specialists.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            Специалисты пока не добавлены.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {specialists.map((s) => (
              <Link
                key={s.id}
                href={`/specialists/${s.slug}`}
                className="group block"
              >
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-brand-milk mb-4">
                  <Image
                    src={getImageUrl(s.photo)}
                    alt={s.name}
                    width={400}
                    height={500}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-lg font-semibold text-graphite group-hover:text-brand-500 transition-colors mb-1">
                  {s.name}
                </h3>
                <p className="text-sm text-brand-500 mb-2">{s.position}</p>
                <div className="flex items-center gap-1 text-xs text-gray-400 group-hover:text-brand-500 transition-colors">
                  <span>Подробнее</span>
                  <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}