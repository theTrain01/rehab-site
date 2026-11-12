import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { fetchFaqFlat } from "@/lib/api-faq";
import { FaqAccordion } from "@/components/faq/FaqAccordion";

export async function FaqSection() {
  const items = await fetchFaqFlat();
  const preview = items.slice(0, 6);

  if (preview.length === 0) {
    return null;
  }

  return (
    <section className="py-8 sm:py-14 lg:py-28 bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="text-center mb-6 sm:mb-12 lg:mb-16">
          <span className="inline-block text-[11px] sm:text-sm font-medium tracking-[0.15em] text-brand-500 uppercase mb-2 sm:mb-4">
            FAQ
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-2 sm:mb-4">
            Часто задаваемые вопросы
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-graphite/70">
            Ответы на вопросы, которые возникают чаще всего.
          </p>
        </div>

        <FaqAccordion items={preview} />

        <div className="mt-6 sm:mt-10 lg:mt-12 flex flex-col sm:flex-row justify-center gap-2 sm:gap-4">
          <Link href="/faq">
            <Button variant="outline" size="sm" className="w-full sm:w-auto sm:h-11 sm:px-6">
              Все вопросы и ответы
            </Button>
          </Link>
          <Link href="/#contact-form">
            <Button size="sm" className="w-full sm:w-auto sm:h-11 sm:px-6">
              Задать свой вопрос
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}