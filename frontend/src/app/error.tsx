"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { AlertCircle, RotateCw, Home } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="min-h-[70vh] bg-brand-milk flex items-center justify-center px-4 py-12">
      <div className="max-w-lg text-center">
        <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertCircle size={40} className="text-red-500" />
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif text-brand-900 mb-4">
          Что-то пошло не так
        </h1>
        <p className="text-sm sm:text-base text-graphite/70 mb-8">
          Произошла ошибка при загрузке страницы. Попробуйте обновить или
          вернуться на главную. Если проблема повторяется — позвоните нам.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Button onClick={reset} size="lg">
            <RotateCw size={18} className="mr-2" />
            Обновить страницу
          </Button>
          <Link href="/">
            <Button variant="outline" size="lg">
              <Home size={18} className="mr-2" />
              На главную
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}