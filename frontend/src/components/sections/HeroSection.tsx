"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  const scrollToForm = () => {
    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="container mx-auto px-4 md:px-6 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Текстовая часть */}
          <div className="space-y-6 animate-fade-in-up">
            <span className="inline-block text-sm font-medium tracking-[0.15em] text-brand-500 uppercase">
              Центр реабилитации DeNAL
            </span>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium text-brand-900 leading-[1.1]">
              Путь к восстановлению начинается с первого шага
            </h1>
            
            <p className="text-lg text-graphite/80 max-w-lg leading-relaxed">
              DeNAL — центр реабилитации, ориентированный на комплексную помощь, 
              поддержку и создание условий для восстановления.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" onClick={scrollToForm}>
                Получить консультацию
              </Button>
              <Link href="/about">
                <Button variant="outline" size="lg">
                  О центре
                </Button>
              </Link>
            </div>
          </div>

          {/* Изображение */}
          <div className="relative animate-fade-in-up [animation-delay:200ms]">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-brand-50">
              <Image
                src="/images/hero-placeholder.svg"
                alt="Территория центра реабилитации DeNAL"
                width={800}
                height={600}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            
            {/* Декоративный акцент */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-brand-500/10 -z-10" />
            <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full bg-brand-500/5 -z-10" />
          </div>
          
        </div>
      </div>
    </section>
  );
}