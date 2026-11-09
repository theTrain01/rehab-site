import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { fetchPrograms } from "@/lib/api-programs";
import { getImageUrl } from "@/lib/api-services";
import { ArrowRight, Clock } from "lucide-react";

export async function ProgramsSection() {
  const programs = await fetchPrograms();
  const preview = programs.slice(0, 3);

  if (preview.length === 0) {
    return (
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 text-center text-gray-500">
          Программы пока не добавлены.
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mb-12">
          <span className="inline-block text-sm font-medium tracking-[0.15em] text-brand-500 uppercase mb-4">
            Программы
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-4">
            Программы реабилитации
          </h2>
          <p className="text-lg text-graphite/70">
            Подробная информация о доступных программах, их особенностях и этапах прохождения.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {preview.map((program) => (
            <Link
              key={program.id}
              href={`/programs/${program.slug}`}
              className="group flex flex-col bg-brand-milk rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-lg"
            >
              <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                <Image
                  src={getImageUrl(program.image)}
                  alt={program.title}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold text-graphite mb-2 group-hover:text-brand-500 transition-colors">
                  {program.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">
                  {program.short_desc}
                </p>
                {program.duration && (
                  <div className="flex items-center gap-2 text-sm text-brand-500 mb-4 mt-auto">
                    <Clock size={16} />
                    <span>{program.duration}</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-brand-500 font-medium text-sm">
                  <span>Подробнее</span>
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link href="/programs">
            <Button variant="outline" size="lg">
              Все программы
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}