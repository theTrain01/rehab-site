import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { fetchSpecialists } from "@/lib/api-specialists";
import { getImageUrl } from "@/lib/api-services";
import { ArrowRight } from "lucide-react";

export async function SpecialistsSection() {
  const specialists = await fetchSpecialists();
  const preview = specialists.slice(0, 4);

  if (preview.length === 0) {
    return (
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 text-center text-gray-500">
          Специалисты пока не добавлены.
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="inline-block text-sm font-medium tracking-[0.15em] text-brand-500 uppercase mb-4">
              Наша команда
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-4">
              Команда DeNAL
            </h2>
            <p className="text-lg text-graphite/70">
              Люди, которые участвуют в работе центра и сопровождают процесс реабилитации.
            </p>
          </div>
          <div className="hidden md:block">
            <Link href="/specialists">
              <Button variant="outline">Вся команда</Button>
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {preview.map((s) => (
            <Link
              key={s.id}
              href={`/specialists/${s.slug}`}
              className="group block"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-brand-milk mb-4 relative">
                <Image
                  src={getImageUrl(s.photo)}
                  alt={s.name}
                  width={400}
                  height={500}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-900/80 via-brand-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  {s.bio && (
                    <p className="text-white text-sm leading-relaxed mb-4 line-clamp-4">
                      {s.bio}
                    </p>
                  )}
                  <div className="flex items-center gap-2 text-white font-medium text-sm">
                    <span>Подробнее</span>
                    <ArrowRight size={16} />
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-graphite group-hover:text-brand-500 transition-colors mb-1">
                {s.name}
              </h3>
              <p className="text-sm text-brand-500">{s.position}</p>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex justify-center md:hidden">
          <Link href="/specialists">
            <Button variant="outline">Вся команда</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}