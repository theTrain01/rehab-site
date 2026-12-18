"use client";

import Image from "next/image";

export function AboutImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative">
      {/* Базовая мягкая подсветка — всегда видна */}
      <div className="absolute -inset-3 rounded-3xl bg-brand-500/20 blur-2xl" />

      {/* Волна 1 */}
      <div className="absolute inset-0 rounded-2xl bg-brand-500/50 blur-xl animate-wave-1 pointer-events-none" />

      {/* Волна 2 (с задержкой) */}
      <div className="absolute inset-0 rounded-2xl bg-brand-500/40 blur-xl animate-wave-2 pointer-events-none" />

      {/* Фото */}
      <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-brand-milk">
        <Image
          src={src}
          alt={alt}
          width={800}
          height={900}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Декоративный квадрат */}
      <div className="absolute -bottom-4 lg:-bottom-6 -right-4 lg:-right-6 w-20 sm:w-24 lg:w-48 h-20 sm:h-24 lg:h-48 bg-brand-50 rounded-2xl -z-10" />
    </div>
  );
}