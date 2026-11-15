"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { Review } from "@/lib/api-reviews";

export function ReviewsCarousel({ reviews }: { reviews: Review[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const current = reviews[currentIndex];

  const next = () => setCurrentIndex((prev) => (prev + 1) % reviews.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <section className="py-8 sm:py-14 lg:py-28 bg-brand-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-6 sm:mb-10 lg:mb-12">
          <span className="inline-block text-[11px] sm:text-sm font-medium tracking-[0.15em] text-brand-500 uppercase mb-2 sm:mb-4">
            Отзывы
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-2 sm:mb-4">
            Мнения о нашей работе
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-graphite/70">
            Истории людей, которые прошли путь восстановления вместе с DeNAL.
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative px-2 sm:px-6 md:px-12 lg:px-16">
        <div
            key={currentIndex}
            className="animate-review-slide bg-white p-5 sm:p-8 md:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center relative z-10"
          >
            <Quote size={28} className="text-brand-300 mb-3 sm:mb-6 lg:mb-8 sm:hidden" />
            <Quote size={48} className="hidden sm:block text-brand-300 mb-6 lg:mb-8" />
            <p className="text-sm sm:text-lg md:text-2xl text-graphite/90 leading-relaxed mb-5 sm:mb-8 lg:mb-10 font-light italic">
              «{current.text}»
            </p>
            <div className="flex flex-col items-center gap-1 sm:gap-2">
              <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full bg-brand-50 text-brand-500 flex items-center justify-center font-bold text-base sm:text-lg lg:text-xl mb-1 sm:mb-2">
                {current.author.substring(0, 1)}
              </div>
              <h4 className="font-semibold text-graphite text-sm sm:text-base lg:text-lg">
                {current.author}
              </h4>
              {current.published_at && (
                <span className="text-xs sm:text-sm text-gray-400">
                  {new Date(current.published_at).toLocaleDateString("ru-RU")}
                </span>
              )}
            </div>
          </div>

          {/* Стрелки — на десктопе рядом с карточкой */}
          {reviews.length > 1 && (
            <>
              <div className="hidden md:block absolute top-1/2 -translate-y-1/2 -left-4 lg:-left-6 z-20">
                <button
                  onClick={prev}
                  className="w-12 h-12 bg-white rounded-full shadow-md text-brand-500 flex items-center justify-center hover:bg-brand-500 hover:text-white transition-colors border border-gray-100"
                  aria-label="Предыдущий отзыв"
                >
                  <ChevronLeft size={24} />
                </button>
              </div>
              <div className="hidden md:block absolute top-1/2 -translate-y-1/2 -right-4 lg:-right-6 z-20">
                <button
                  onClick={next}
                  className="w-12 h-12 bg-white rounded-full shadow-md text-brand-500 flex items-center justify-center hover:bg-brand-500 hover:text-white transition-colors border border-gray-100"
                  aria-label="Следующий отзыв"
                >
                  <ChevronRight size={24} />
                </button>
              </div>
            </>
          )}
        </div>

        {/* Навигация для мобилки и планшета (стрелки + точки) */}
        {reviews.length > 1 && (
          <div className="flex items-center justify-center gap-4 mt-5 sm:mt-6 md:hidden">
            <button
              onClick={prev}
              className="w-9 h-9 bg-white rounded-full shadow-sm text-brand-500 flex items-center justify-center border border-gray-100"
              aria-label="Предыдущий"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-1.5">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${
                    index === currentIndex ? "bg-brand-500" : "bg-brand-200"
                  }`}
                  aria-label={`Перейти к отзыву ${index + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-9 h-9 bg-white rounded-full shadow-sm text-brand-500 flex items-center justify-center border border-gray-100"
              aria-label="Следующий"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}

        {/* Точки для десктопа */}
        {reviews.length > 1 && (
          <div className="hidden md:flex justify-center gap-2 mt-8">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  index === currentIndex ? "bg-brand-500" : "bg-brand-200 hover:bg-brand-300"
                }`}
                aria-label={`Перейти к отзыву ${index + 1}`}
              />
            ))}
          </div>
        )}

        <div className="mt-6 sm:mt-10 lg:mt-12 flex justify-center">
          <Link href="/reviews">
            <Button variant="outline" size="sm" className="sm:h-11 sm:px-6">
              Смотреть все отзывы
            </Button>
          </Link>
        </div>

        <div className="mt-4 sm:mt-8 text-center">
          <p className="text-[11px] sm:text-sm text-gray-400">
            * Публикация отзывов осуществляется с согласия авторов.
          </p>
        </div>
      </div>
    </section>
  );
}