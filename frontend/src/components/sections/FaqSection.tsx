import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { fetchFaqFlat } from "@/lib/api-faq";
import { FaqAccordion } from "@/components/faq/FaqAccordion";

export async function FaqSection() {
  const items = await fetchFaqFlat();
  const preview = items.slice(0, 6); // первые 6 вопросов

  if (preview.length === 0) {
    return null;
  }

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-medium tracking-[0.15em] text-brand-500 uppercase mb-4">
            FAQ
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-4">
            Часто задаваемые вопросы
          </h2>
          <p className="text-lg text-graphite/70">
            Ответы на вопросы, которые возникают чаще всего.
          </p>
        </div>

        <FaqAccordion items={preview} />

        <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/faq">
            <Button variant="outline">Все вопросы и ответы</Button>
          </Link>
          <Link href="/#contact-form">
            <Button>Задать свой вопрос</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}