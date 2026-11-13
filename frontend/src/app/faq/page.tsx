import { fetchFaq } from "@/lib/api-faq";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Часто задаваемые вопросы",
  description:
    "Ответы на частые вопросы о центре реабилитации DeNAL: как обратиться, условия пребывания, программы, документы.",
  alternates: {
    canonical: "/faq",
  },
};

export default async function FaqPage() {
  const categories = await fetchFaq();

  return (
    <div className="min-h-screen bg-white py-8 sm:py-14 md:py-24">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <Breadcrumbs items={[{ label: "FAQ" }]} />

        <div className="max-w-3xl mb-6 sm:mb-10 md:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-2 sm:mb-4">
            Часто задаваемые вопросы
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-graphite/70">
            Ответы на вопросы, которые возникают чаще всего.
          </p>
        </div>

        {categories.length === 0 ? (
          <div className="text-center py-12 text-gray-500 text-sm">
            Пока нет вопросов и ответов.
          </div>
        ) : (
          <div className="space-y-6 sm:space-y-10 md:space-y-12">
            {categories.map((cat) => (
              <section key={cat.id}>
                <h2 className="text-lg sm:text-2xl md:text-3xl font-serif text-brand-900 mb-3 sm:mb-6">
                  {cat.title}
                </h2>
                <FaqAccordion items={cat.items} />
              </section>
            ))}
          </div>
        )}

        <div className="mt-10 sm:mt-14 md:mt-16 text-center">
          <p className="text-sm sm:text-base text-graphite/70 mb-4 sm:mb-6">
            Не нашли ответ на свой вопрос?
          </p>
          <Link href="/#contact-form">
            <Button size="sm" className="sm:h-11 sm:px-6">
              Задать свой вопрос
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}