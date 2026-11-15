import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { fetchSpecialists } from "@/lib/api-specialists";
import { getImageUrl } from "@/lib/api-services";
import { ArrowRight } from "lucide-react";
import { StaggerItem } from "@/components/ui/StaggerItem";

export async function SpecialistsSection() {
  const specialists = await fetchSpecialists();
  const preview = specialists.slice(0, 4);

  if (preview.length === 0) {
    return (
      <section className="section-py bg-white">
        <div className="container mx-auto px-4 md:px-6 text-center text-gray-500 text-sm">
          Специалисты пока не добавлены.
        </div>
      </section>
    );
  }

  return (
    <section className="section-py bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4 sm:gap-6">
          <div className="max-w-2xl">
            <span className="section-eyebrow">Наша команда</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-3 sm:mb-4">
              Команда DeNAL
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-graphite/70">
              Люди, которые сопровождают процесс реабилитации.
            </p>
          </div>
          <div className="hidden md:block">
            <Link href="/specialists">
              <Button variant="outline" size="sm" className="sm:h-11 sm:px-6">Вся команда</Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
          {preview.map((s, i) => (
            <StaggerItem key={s.id} delay={i * 100}>
              <Link href={`/specialists/${s.slug}`} className="group flex flex-col h-full">
                <div className="aspect-square sm:aspect-[4/5] rounded-xl sm:rounded-2xl overflow-hidden bg-brand-milk mb-2 sm:mb-4 relative">
                  <Image
                    src={getImageUrl(s.photo)}
                    alt={s.name}
                    width={400}
                    height={500}
                    className="w-full h-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                  />
                  <div className="hidden sm:flex absolute inset-0 bg-gradient-to-t from-brand-900/90 via-brand-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex-col justify-end p-4">
                    {s.bio && (
                      <p className="text-white text-xs leading-relaxed mb-2 line-clamp-3 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                        {s.bio}
                      </p>
                    )}
                    <div className="flex items-center gap-1 text-white font-medium text-xs transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                      <span>Подробнее</span>
                      <ArrowRight size={14} />
                    </div>
                  </div>
                </div>
                <div className="flex flex-col flex-1">
                  <h3 className="text-xs sm:text-sm lg:text-base font-semibold text-graphite group-hover:text-brand-500 transition-colors mb-0.5 leading-tight">
                    {s.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs lg:text-sm text-brand-500 leading-tight">
                    {s.position}
                  </p>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </div>

        <div className="mt-6 sm:mt-8 flex justify-center md:hidden">
          <Link href="/specialists">
            <Button variant="outline" size="sm">Вся команда</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}