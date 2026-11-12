"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("cookie_accepted");
    if (!accepted) {
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookie_accepted", "true");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-2xl">
      <div className="container mx-auto px-3 sm:px-4 md:px-6 py-3 sm:py-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
          <div className="flex items-start gap-2 sm:gap-3 flex-1">
            <Cookie size={18} className="text-brand-500 flex-shrink-0 mt-0.5 sm:hidden" />
            <Cookie size={24} className="hidden sm:block text-brand-500 flex-shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-graphite/80 leading-relaxed">
              Мы используем файлы cookie для корректной работы сайта. Продолжая работу с сайтом, вы соглашаетесь с{" "}
              <Link href="/privacy" className="text-brand-500 hover:underline font-medium">
                политикой использования cookie
              </Link>
              .
            </div>
          </div>
          <div className="flex gap-2 flex-shrink-0 w-full sm:w-auto">
            <Button onClick={accept} size="sm" className="flex-1 sm:flex-none">
              Принять
            </Button>
            <button
              onClick={accept}
              className="p-2 text-gray-400 hover:text-graphite transition-colors"
              aria-label="Закрыть"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}