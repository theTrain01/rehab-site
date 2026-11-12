"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Check, Loader2, AlertCircle, Star } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export function ReviewForm() {
  const [author, setAuthor] = useState("");
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("idle");
    setMessage("");

    if (!author.trim() || !text.trim()) {
      setStatus("error");
      setMessage("Заполните имя и текст отзыва");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ author: author.trim(), text: text.trim(), rating }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Ошибка отправки");
      }

      setStatus("success");
      setMessage("Спасибо! Ваш отзыв появится на сайте после проверки администратором.");
      setAuthor("");
      setText("");
      setRating(5);
    } catch (err: any) {
      setStatus("error");
      setMessage(err.message || "Не удалось отправить отзыв. Попробуйте позже.");
    } finally {
      setLoading(false);
    }
  };

  if (status === "success") {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl sm:rounded-2xl p-5 sm:p-8 text-center">
        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
          <Check size={24} className="sm:hidden" />
          <Check size={32} className="hidden sm:block" />
        </div>
        <h3 className="text-lg sm:text-xl font-serif text-brand-900 mb-1.5 sm:mb-2">
          Спасибо за отзыв!
        </h3>
        <p className="text-xs sm:text-sm md:text-base text-graphite/70">{message}</p>
        <Button
          variant="outline"
          size="sm"
          className="mt-4 sm:mt-6 sm:h-11 sm:px-6"
          onClick={() => setStatus("idle")}
        >
          Оставить ещё один отзыв
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 p-4 sm:p-6 md:p-8 space-y-3 sm:space-y-5"
    >
      <div className="grid sm:grid-cols-2 gap-3 sm:gap-5">
        <Input
          label="Ваше имя *"
          placeholder="Как к вам обращаться"
          required
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-graphite">Оценка</label>
          <div className="flex items-center gap-0.5 sm:gap-1 h-10 sm:h-12">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                className="p-0.5 sm:p-1 transition-transform hover:scale-110"
                aria-label={`${star} звёзд`}
              >
                <Star
                  size={24}
                  className={`sm:hidden ${
                    star <= (hoverRating || rating)
                      ? "fill-amber-400 text-amber-400"
                      : "text-gray-300"
                  }`}
                />
                <Star
                  size={28}
                  className={`hidden sm:block ${
                    star <= (hoverRating || rating)
                      ? "fill-amber-400 text-amber-400"
                      : "text-gray-300"
                  }`}
                />
              </button>
            ))}
            <span className="ml-1 sm:ml-2 text-xs sm:text-sm text-gray-500">
              {rating} из 5
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-graphite">Текст отзыва *</label>
        <textarea
          className="w-full p-3 sm:p-4 rounded-lg border border-gray-200 bg-white text-sm sm:text-base text-graphite placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 min-h-[110px] sm:min-h-[140px] resize-y"
          placeholder="Расскажите о вашем опыте..."
          required
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      {status === "error" && (
        <div className="flex items-center gap-2 text-red-500 text-xs sm:text-sm bg-red-50 p-2.5 sm:p-3 rounded-lg">
          <AlertCircle size={16} className="flex-shrink-0" />
          <span>{message}</span>
        </div>
      )}

      <p className="text-[11px] sm:text-xs text-gray-400 leading-relaxed">
        Отправляя отзыв, вы соглашаетесь с обработкой персональных данных.
        Отзыв будет опубликован после проверки администратором.
      </p>

      <Button
        type="submit"
        size="sm"
        disabled={loading}
        className="w-full sm:w-auto sm:h-11 sm:px-6"
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin mr-2" size={16} /> Отправка...
          </>
        ) : (
          "Отправить отзыв"
        )}
      </Button>
    </form>
  );
}