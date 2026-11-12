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
      <div className="text-center py-12 text-gray-500 text-sm">
        Пока нет опубликованных отзывов.
      </div>
    );
  }

  return (
    <div>
      <div className="grid sm:grid-cols-2 gap-3 sm:gap-6">
        {visibleReviews.map((review) => (
          <div
            key={review.id}
            className="bg-brand-milk p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl flex flex-col"
          >
            <Quote size={20} className="sm:hidden text-brand-300 mb-2" />
            <Quote size={32} className="hidden sm:block text-brand-300 mb-3 sm:mb-4" />
            <p className="text-xs sm:text-sm md:text-base text-graphite/80 leading-relaxed mb-3 sm:mb-6 flex-grow">
              {review.text}
            </p>
            <div className="flex items-center gap-2.5 sm:gap-4 border-t border-gray-200 pt-3 sm:pt-4 mt-auto">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-brand-50 text-brand-500 flex items-center justify-center font-bold text-xs sm:text-base flex-shrink-0">
                {review.author.substring(0, 1)}
              </div>
              <div className="min-w-0">
                <h4 className="font-semibold text-graphite text-xs sm:text-sm md:text-base truncate">
                  {review.author}
                </h4>
                {review.published_at && (
                  <span className="text-[10px] sm:text-xs md:text-sm text-gray-400">
                    {new Date(review.published_at).toLocaleDateString("ru-RU")}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {hasMore && (
        <div className="mt-6 sm:mt-10 flex justify-center">
          <Button
            variant="outline"
            size="sm"
            className="sm:h-11 sm:px-6"
            onClick={showMore}
          >
            Показать ещё отзывы
          </Button>
        </div>
      )}
    </div>
  );
}