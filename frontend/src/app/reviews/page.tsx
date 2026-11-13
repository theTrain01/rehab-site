import { fetchReviews } from "@/lib/api-reviews";
import { ReviewForm } from "@/components/reviews/ReviewForm";
import { ReviewsList } from "@/components/reviews/ReviewsList";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Отзывы",
  description:
    "Отзывы людей, которые прошли путь восстановления в центре реабилитации DeNAL.",
  alternates: {
    canonical: "/reviews",
  },
};

export default async function ReviewsPage() {
  const reviews = await fetchReviews();

  return (
    <div className="min-h-screen bg-white py-8 sm:py-14 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <Breadcrumbs items={[{ label: "Отзывы" }]} />

        <div className="max-w-3xl mb-6 sm:mb-10 md:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-2 sm:mb-4">
            Отзывы
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-graphite/70">
            Мнения людей, которые прошли путь восстановления вместе с DeNAL.
          </p>
        </div>

        <ReviewsList reviews={reviews} />

        <section
          id="leave-review"
          className="mt-10 sm:mt-14 md:mt-16 pt-10 sm:pt-14 md:pt-16 border-t border-gray-100"
        >
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-5 sm:mb-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-serif text-brand-900 mb-2 sm:mb-3">
                Оставьте свой отзыв
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-graphite/70">
                Поделитесь опытом — это поможет другим людям сделать правильный выбор.
              </p>
            </div>
            <ReviewForm />
          </div>
        </section>
      </div>
    </div>
  );
}