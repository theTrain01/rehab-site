"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Award, Users, Clock } from "lucide-react";

const HERO_IMAGE = "/images/hero.jpg";

export function HeroSection() {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const handleScroll = () => {
      const y = window.scrollY;
      // Параллакс только в пределах 600px от верха
      if (y < 600) setOffsetY(y * 0.15);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToForm = () => {
    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden hero-gradient">
      <div className="container mx-auto px-4 md:px-6 pt-6 sm:pt-10 md:pt-12 lg:pt-20 pb-8 sm:pb-12 lg:pb-16">
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 lg:gap-16 items-center">
          {/* Текстовая часть */}
          <div className="space-y-3 sm:space-y-5 lg:space-y-6 animate-fade-up">
            <span className="section-eyebrow">Центр реабилитации DeNAL</span>

            <h1 className="text-2xl sm:text-3xl md:text-3xl lg:text-5xl xl:text-6xl font-serif font-medium text-brand-900 leading-[1.2] sm:leading-[1.15] lg:leading-[1.1]">
              Путь к восстановлению начинается с первого шага
            </h1>

            <p className="text-sm sm:text-base md:text-sm lg:text-lg text-graphite/80 max-w-lg leading-relaxed">
              DeNAL — центр реабилитации, ориентированный на комплексную помощь,
              поддержку и создание условий для восстановления.
            </p>

            <div className="flex flex-wrap gap-2 sm:gap-3 pt-2 sm:pt-4">
              <Button
                size="sm"
                className="sm:h-11 sm:px-6 md:h-12 md:px-8 md:text-base"
                onClick={scrollToForm}
              >
                Получить консультацию
              </Button>
              <Link href="/about">
                <Button
                  variant="outline"
                  size="sm"
                  className="sm:h-11 sm:px-6 md:h-12 md:px-8 md:text-base"
                >
                  О центре
                </Button>
              </Link>
            </div>
          </div>

          {/* Изображение + капли */}
          <div className="hidden md:block relative animate-fade-up [animation-delay:200ms]">
            <div className="absolute -bottom-6 -left-6 w-32 h-32 overflow-hidden -z-10 animate-blob-1">
              <div
                className="absolute inset-0 bg-cover bg-center scale-150 blur-2xl opacity-60"
                style={{ backgroundImage: `url(${HERO_IMAGE})` }}
              />
            </div>

            <div className="absolute -top-6 -right-6 w-20 h-20 overflow-hidden -z-10 animate-blob-2">
              <div
                className="absolute inset-0 bg-cover bg-center scale-150 blur-2xl opacity-50"
                style={{ backgroundImage: `url(${HERO_IMAGE})` }}
              />
            </div>

            <div className="aspect-[4/3] rounded-2xl      overflow-hidden shadow-xl">
              <div
                className="w-full h-full will-change-transform"
                style={{ transform: `translateY(${offsetY}px)` }}
              >
                <Image
                  src={HERO_IMAGE}
                  alt="Территория центра реабилитации DeNAL"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover scale-[1.15]"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

       {/* Бегущая строка с цифрами */}
       <div className="mt-10 sm:mt-14 lg:mt-20 pt-6 sm:pt-8 border-t border-brand-500/10">
          <div className="grid grid-cols-3 gap-2 sm:gap-6 text-center">
            <div>
              <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-1 sm:mb-2">
                <Award size={16} className="text-brand-500 hidden sm:block" />
                <span className="inline-block text-xl sm:text-3xl lg:text-4xl font-serif font-semibold text-brand-900 transition-all duration-500 ease-out hover:text-brand-500 hover:scale-110 cursor-default">
                  <AnimatedCounter end={10} suffix="+" />
                </span>
              </div>
              <p className="text-[10px] sm:text-xs lg:text-sm text-graphite/70 uppercase tracking-wider">
                Лет опыта
              </p>
            </div>
            <div className="border-x border-brand-500/10">
              <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-1 sm:mb-2">
                <Users size={16} className="text-brand-500 hidden sm:block" />
                <span className="inline-block text-xl sm:text-3xl lg:text-4xl font-serif font-semibold text-brand-900 transition-all duration-500 ease-out hover:text-brand-500 hover:scale-110 cursor-default">
                  <AnimatedCounter end={500} suffix="+" />
                </span>
              </div>
              <p className="text-[10px] sm:text-xs lg:text-sm text-graphite/70 uppercase tracking-wider">
                Пациентов
              </p>
            </div>
            <div>
              <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-1 sm:mb-2">
                <Clock size={16} className="text-brand-500 hidden sm:block" />
                <span className="inline-block text-xl sm:text-3xl lg:text-4xl font-serif font-semibold text-brand-900 transition-all duration-500 ease-out hover:text-brand-500 hover:scale-110 cursor-default">
                  24/7
                </span>
              </div>
              <p className="text-[10px] sm:text-xs lg:text-sm text-graphite/70 uppercase tracking-wider">
                Поддержка
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}