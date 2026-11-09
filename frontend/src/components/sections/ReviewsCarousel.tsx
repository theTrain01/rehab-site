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
    <section className="py-20 lg:py-28 bg-brand-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="inline-block text-sm font-medium tracking-[0.15em] text-brand-500 uppercase mb-4">
            Отзывы
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-4">
            Мнения о нашей работе
          </h2>
          <p className="text-lg text-graphite/70">
            Истории людей, которые прошли путь восстановления вместе с DeNAL.
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative px-6 lg:px-24">
          <div key={currentIndex} className="animate-review bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center relative z-10">
            <Quote size={48} className="text-brand-300 mb-8" />
            <p className="text-xl md:text-2xl text-graphite/90 leading-relaxed mb-10 font-light italic">
              «{current.text}»
            </p>
            <div className="flex flex-col items-center gap-2">
              <div className="w-14 h-14 rounded-full bg-brand-50 text-brand-500 flex items-center justify-center font-bold text-xl mb-2">
                {current.author.substring(0, 1)}
              </div>
              <h4 className="font-semibold text-graphite text-lg">{current.author}</h4>
              {current.published_at && (
                <span className="text-sm text-gray-400">
                  {new Date(current.published_at).toLocaleDateString("ru-RU")}
                </span>
              )}
            </div>
          </div>

          {reviews.length > 1 && (
            <>
              <div className="absolute top-1/2 -translate-y-1/2 -left-2 lg:-left-16 z-20">
                <button onClick={prev} className="w-12 h-12 bg-white rounded-full shadow-md text-brand-500 flex items-center justify-center hover:bg-brand-500 hover:text-white transition-colors border border-gray-100" aria-label="Предыдущий отзыв">
                  <ChevronLeft size={24} />
                </button>
              </div>
              <div className="absolute top-1/2 -translate-y-1/2 -right-2 lg:-right-16 z-20">
                <button onClick={next} className="w-12 h-12 bg-white rounded-full shadow-md text-brand-500 flex items-center justify-center hover:bg-brand-500 hover:text-white transition-colors border border-gray-100" aria-label="Следующий отзыв">
                  <ChevronRight size={24} />
                </button>
              </div>
            </>
          )}
        </div>

        {reviews.length > 1 && (
          <div className="flex justify-center gap-2 mt-8">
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

        <div className="mt-12 flex justify-center">
          <Link href="/reviews">
            <Button variant="outline" size="lg">Смотреть все отзывы</Button>
          </Link>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-400">* Публикация отзывов осуществляется с согласия авторов.</p>
        </div>
      </div>
    </section>
  );
}