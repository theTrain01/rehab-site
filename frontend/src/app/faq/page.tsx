import { fetchFaq } from "@/lib/api-faq";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/faq/FaqAccordion";

export default async function FaqPage() {
  const categories = await fetchFaq();

  return (
    <div className="min-h-screen bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="max-w-3xl mb-12">
          <h1 className="text-4xl md:text-5xl font-serif text-brand-900 mb-4">
            Часто задаваемые вопросы
          </h1>
          <p className="text-lg text-graphite/70">
            Ответы на вопросы, которые возникают чаще всего.
          </p>
        </div>

        {categories.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            Пока нет вопросов и ответов.
          </div>
        ) : (
          <div className="space-y-12">
            {categories.map((cat) => (
              <section key={cat.id}>
                <h2 className="text-2xl md:text-3xl font-serif text-brand-900 mb-6">
                  {cat.title}
                </h2>
                <FaqAccordion items={cat.items} />
              </section>
            ))}
          </div>
        )}

        <div className="mt-16 text-center">
          <p className="text-graphite/70 mb-6">Не нашли ответ на свой вопрос?</p>
          <Link href="/#contact-form">
            <Button>Задать свой вопрос</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}