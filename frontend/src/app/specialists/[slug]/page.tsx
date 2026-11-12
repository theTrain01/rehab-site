import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { fetchSpecialistBySlug } from "@/lib/api-specialists";
import { getImageUrl } from "@/lib/api-services";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, GraduationCap, Briefcase, Award } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const specialist = await fetchSpecialistBySlug(slug);

  if (!specialist) {
    return { title: "Специалист не найден" };
  }

  const title = specialist.seo_title || `${specialist.name} — Центр DeNAL`;
  const description =
    specialist.seo_description ||
    specialist.bio ||
    `${specialist.name}, ${specialist.position || "специалист"} центра реабилитации DeNAL`;

  return {
    title,
    description,
    alternates: {
      canonical: `/specialists/${specialist.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `/specialists/${specialist.slug}`,
      type: "profile",
      images: specialist.photo ? [{ url: getImageUrl(specialist.photo) }] : [],
    },
  };
}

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
    <div className="min-h-screen bg-white py-6 sm:py-10 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <Link
          href="/specialists"
          className="inline-flex items-center gap-2 text-xs sm:text-sm text-brand-500 hover:text-brand-900 mb-4 sm:mb-8 transition-colors"
        >
          <ArrowLeft size={14} className="sm:hidden" />
          <ArrowLeft size={16} className="hidden sm:block" />
          Вся команда
        </Link>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-20">
          <div className="lg:col-span-5">
            <div className="aspect-[16/10] sm:aspect-square lg:aspect-[4/5] rounded-xl sm:rounded-2xl overflow-hidden bg-brand-milk lg:sticky lg:top-28">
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
            <span className="text-brand-500 font-medium tracking-wider uppercase text-[11px] sm:text-sm mb-1 sm:mb-2 block">
              {s.position}
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-3 sm:mb-6 leading-tight">
              {s.name}
            </h1>

            {s.bio && (
              <p className="text-sm sm:text-base md:text-lg text-graphite/80 leading-relaxed mb-4 sm:mb-8 whitespace-pre-wrap">
                {s.bio}
              </p>
            )}

            <div className="grid sm:grid-cols-2 gap-2.5 sm:gap-4 mb-6 sm:mb-10">
              {s.education && (
                <div className="p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-brand-milk">
                  <div className="flex items-center gap-1.5 sm:gap-2 mb-1 sm:mb-2">
                    <GraduationCap size={14} className="sm:hidden text-brand-500" />
                    <GraduationCap size={18} className="hidden sm:block text-brand-500" />
                    <span className="text-[11px] sm:text-sm font-medium text-gray-500">
                      Образование
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm md:text-base text-graphite whitespace-pre-wrap leading-relaxed">
                    {s.education}
                  </p>
                </div>
              )}
              {s.experience && (
                <div className="p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-brand-milk">
                  <div className="flex items-center gap-1.5 sm:gap-2 mb-1 sm:mb-2">
                    <Briefcase size={14} className="sm:hidden text-brand-500" />
                    <Briefcase size={18} className="hidden sm:block text-brand-500" />
                    <span className="text-[11px] sm:text-sm font-medium text-gray-500">
                      Опыт работы
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm md:text-base text-graphite">
                    {s.experience}
                  </p>
                </div>
              )}
              {s.qualification && (
                <div className="p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-brand-milk sm:col-span-2">
                  <div className="flex items-center gap-1.5 sm:gap-2 mb-1 sm:mb-2">
                    <Award size={14} className="sm:hidden text-brand-500" />
                    <Award size={18} className="hidden sm:block text-brand-500" />
                    <span className="text-[11px] sm:text-sm font-medium text-gray-500">
                      Квалификация
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm md:text-base text-graphite whitespace-pre-wrap leading-relaxed">
                    {s.qualification}
                  </p>
                </div>
              )}
              {s.specialization && (
                <div className="p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-brand-milk sm:col-span-2">
                  <div className="flex items-center gap-1.5 sm:gap-2 mb-1 sm:mb-2">
                    <Award size={14} className="sm:hidden text-brand-500" />
                    <Award size={18} className="hidden sm:block text-brand-500" />
                    <span className="text-[11px] sm:text-sm font-medium text-gray-500">
                      Специализация
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm md:text-base text-graphite whitespace-pre-wrap leading-relaxed">
                    {s.specialization}
                  </p>
                </div>
              )}
            </div>

            <div className="p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-gray-100 bg-white shadow-sm">
              <h3 className="text-base sm:text-xl font-semibold text-graphite mb-1.5 sm:mb-3">
                Записаться на консультацию
              </h3>
              <p className="text-xs sm:text-sm md:text-base text-gray-500 mb-3 sm:mb-6">
                Оставьте заявку, и мы свяжемся с вами для уточнения деталей.
              </p>
              <Link href="/#contact-form">
                <Button size="sm" className="sm:h-11 sm:px-6">
                  Получить консультацию
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}