import Link from "next/link";
import Image from "next/image";
import { fetchPrograms } from "@/lib/api-programs";
import { getImageUrl } from "@/lib/api-services";
import { ArrowRight, Clock } from "lucide-react";

export default async function ProgramsPage() {
  const programs = await fetchPrograms();

  return (
    <div className="min-h-screen bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mb-12">
          <h1 className="text-4xl md:text-5xl font-serif text-brand-900 mb-4">
            Программы реабилитации
          </h1>
          <p className="text-lg text-graphite/70">
            Выберите программу, которая подходит именно вам.
          </p>
        </div>

        {programs.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            Программы пока не добавлены.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((program) => (
              <Link
                key={program.id}
                href={`/programs/${program.slug}`}
                className="group flex flex-col bg-white rounded-2xl border border-gray-100 overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-lg"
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
                  <p className="text-sm text-gray-500 mb-4 flex-grow">{program.short_desc}</p>
                  {program.duration && (
                    <div className="flex items-center gap-2 text-sm text-brand-500 mb-4">
                      <Clock size={16} />
                      <span>{program.duration}</span>
                    </div>
                  )}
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