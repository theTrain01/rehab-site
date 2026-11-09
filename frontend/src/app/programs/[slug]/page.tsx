import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { fetchProgramBySlug } from "@/lib/api-programs";
import { getImageUrl } from "@/lib/api-services";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, Clock } from "lucide-react";

export default async function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = await fetchProgramBySlug(slug);

  if (!program) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-brand-milk py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 text-sm text-brand-500 hover:text-brand-900 mb-8 transition-colors"
          >
            <ArrowLeft size={16} />
            Все программы
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-serif text-brand-900 mb-6 leading-tight">
                {program.h1 || program.title}
              </h1>
              {program.duration && (
                <div className="flex items-center gap-2 text-brand-500 mb-6">
                  <Clock size={20} />
                  <span className="font-medium">Продолжительность: {program.duration}</span>
                </div>
              )}
              <p className="text-lg text-graphite/80 leading-relaxed">
                {program.short_desc}
              </p>
            </div>

            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white">
              <Image
                src={getImageUrl(program.image)}
                alt={program.title}
                width={600}
                height={400}
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="prose prose-brand max-w-none">
            <h2 className="text-3xl md:text-4xl font-serif text-brand-900 mb-6">
              Подробнее о программе
            </h2>
            <p className="text-lg text-graphite/80 leading-relaxed whitespace-pre-wrap">
              {program.content}
            </p>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-100 text-center">
            <p className="text-graphite/70 mb-6">
              Хотите узнать больше или записаться на программу?
            </p>
            <Link href="/#contact-form">
              <Button size="lg">Получить консультацию</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}