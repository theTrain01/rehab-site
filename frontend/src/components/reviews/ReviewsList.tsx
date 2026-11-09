"use client";

import { useState } from "react";
import { Quote } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { Review } from "@/lib/api-reviews";

export function ReviewsList({ reviews }: { reviews: Review[] }) {
  const [visibleCount, setVisibleCount] = useState(6);

  const showMore = () => {
    setVisibleCount((prev) => prev + 6);
  };

  const visibleReviews = reviews.slice(0, visibleCount);
  const hasMore = visibleCount < reviews.length;

  if (reviews.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        Пока нет опубликованных отзывов.
      </div>
    );
  }

  return (
    <div>
      <div className="grid md:grid-cols-2 gap-6">
        {visibleReviews.map((review) => (
          <div key={review.id} className="bg-brand-milk p-8 rounded-2xl flex flex-col">
            <Quote size={32} className="text-brand-300 mb-4" />
            <p className="text-graphite/80 leading-relaxed mb-6 flex-grow">{review.text}</p>
            <div className="flex items-center gap-4 border-t border-gray-200 pt-4 mt-auto">
              <div className="w-10 h-10 rounded-full bg-brand-50 text-brand-500 flex items-center justify-center font-bold">
                {review.author.substring(0, 1)}
              </div>
              <div>
                <h4 className="font-semibold text-graphite">{review.author}</h4>
                {review.published_at && (
                  <span className="text-sm text-gray-400">
                    {new Date(review.published_at).toLocaleDateString("ru-RU")}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {hasMore && (
        <div className="mt-10 flex justify-center">
          <Button variant="outline" size="lg" onClick={showMore}>
            Показать ещё отзывы
          </Button>
        </div>
      )}
    </div>
  );
}