import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { fetchSpecialistBySlug } from "@/lib/api-specialists";
import { getImageUrl } from "@/lib/api-services";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, GraduationCap, Briefcase, Award } from "lucide-react";

export default async function SpecialistPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = await fetchSpecialistBySlug(slug);

  if (!s) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <Link
          href="/specialists"
          className="inline-flex items-center gap-2 text-sm text-brand-500 hover:text-brand-900 mb-8 transition-colors"
        >
          <ArrowLeft size={16} />
          Вся команда
        </Link>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-brand-milk sticky top-28">
              <Image
                src={getImageUrl(s.photo)}
                alt={s.name}
                width={400}
                height={500}
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="text-brand-500 font-medium tracking-wider uppercase text-sm mb-2 block">
              {s.position}
            </span>
            <h1 className="text-4xl md:text-5xl font-serif text-brand-900 mb-6">
              {s.name}
            </h1>

            {s.bio && (
              <p className="text-lg text-graphite/80 leading-relaxed mb-8 whitespace-pre-wrap">
                {s.bio}
              </p>
            )}

            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {s.education && (
                <div className="p-5 rounded-2xl bg-brand-milk">
                  <div className="flex items-center gap-2 mb-2">
                    <GraduationCap size={18} className="text-brand-500" />
                    <span className="text-sm font-medium text-gray-500">Образование</span>
                  </div>
                  <p className="text-graphite whitespace-pre-wrap">{s.education}</p>
                </div>
              )}
              {s.experience && (
                <div className="p-5 rounded-2xl bg-brand-milk">
                  <div className="flex items-center gap-2 mb-2">
                    <Briefcase size={18} className="text-brand-500" />
                    <span className="text-sm font-medium text-gray-500">Опыт работы</span>
                  </div>
                  <p className="text-graphite">{s.experience}</p>
                </div>
              )}
              {s.qualification && (
                <div className="p-5 rounded-2xl bg-brand-milk sm:col-span-2">
                  <div className="flex items-center gap-2 mb-2">
                    <Award size={18} className="text-brand-500" />
                    <span className="text-sm font-medium text-gray-500">Квалификация</span>
                  </div>
                  <p className="text-graphite whitespace-pre-wrap">{s.qualification}</p>
                </div>
              )}
              {s.specialization && (
                <div className="p-5 rounded-2xl bg-brand-milk sm:col-span-2">
                  <div className="flex items-center gap-2 mb-2">
                    <Award size={18} className="text-brand-500" />
                    <span className="text-sm font-medium text-gray-500">Специализация</span>
                  </div>
                  <p className="text-graphite whitespace-pre-wrap">{s.specialization}</p>
                </div>
              )}
            </div>

            <div className="p-6 rounded-2xl border border-gray-100 bg-white shadow-sm">
              <h3 className="text-xl font-semibold text-graphite mb-3">
                Записаться на консультацию
              </h3>
              <p className="text-gray-500 mb-6">
                Оставьте заявку, и мы свяжемся с вами для уточнения деталей.
              </p>
              <Link href="/#contact-form">
                <Button size="lg">Получить консультацию</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}