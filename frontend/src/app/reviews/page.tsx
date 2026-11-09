import { fetchReviews } from "@/lib/api-reviews";
import { ReviewForm } from "@/components/reviews/ReviewForm";
import { ReviewsList } from "@/components/reviews/ReviewsList";

export default async function ReviewsPage() {
  const reviews = await fetchReviews();

  return (
    <div className="min-h-screen bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mb-12">
          <h1 className="text-4xl md:text-5xl font-serif text-brand-900 mb-4">Отзывы</h1>
          <p className="text-lg text-graphite/70">
            Мнения людей, которые прошли путь восстановления вместе с DeNAL.
          </p>
        </div>

        {/* Список отзывов с кнопкой "Показать еще" */}
        <ReviewsList reviews={reviews} />

        {/* Форма отзыва */}
        <section id="leave-review" className="mt-16 pt-16 border-t border-gray-100">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-serif text-brand-900 mb-3">
                Оставьте свой отзыв
              </h2>
              <p className="text-graphite/70">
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