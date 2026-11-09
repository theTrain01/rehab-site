"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import { galleryData, GalleryImage } from "@/lib/gallery-data";
import { Button } from "@/components/ui/Button";

const categories = ["Все", "Территория", "Комнаты", "Кабинеты", "Отдых"];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("Все");
  const [index, setIndex] = useState(-1);

  const filteredImages = activeCategory === "Все" 
    ? galleryData 
    : galleryData.filter(img => img.category === activeCategory);

  // Преобразуем в слайды для лайтбокса
  const slides = filteredImages.map(img => ({
    src: img.src,
    width: img.width,
    height: img.height,
    alt: img.alt,
  }));

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        {/* Заголовок */}
        <div className="max-w-3xl mb-12">
          <span className="inline-block text-sm font-medium tracking-[0.15em] text-brand-500 uppercase mb-4">
            Фотогалерея
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-4">
            Жизнь центра в деталях
          </h2>
          <p className="text-lg text-graphite/70">
            Посмотрите, как организовано пространство DeNAL.
          </p>
        </div>

        {/* Фильтры */}
        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? "bg-brand-500 text-white"
                  : "bg-brand-milk text-graphite hover:bg-brand-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Сетка изображений */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[200px]">
          {filteredImages.map((img, i) => (
            <div
              key={i}
              onClick={() => setIndex(i)}
              className={`relative group cursor-pointer overflow-hidden rounded-xl bg-gray-100 ${
                i === 0 ? "sm:col-span-2 sm:row-span-2" : ""
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              <div className="absolute bottom-4 left-4 text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                {img.alt}
              </div>
            </div>
          ))}
        </div>

        {/* Лайтбокс */}
        <Lightbox
          open={index >= 0}
          close={() => setIndex(-1)}
          index={index}
          slides={slides}
          plugins={[Thumbnails, Zoom]}
          // Настройки для красоты
          animation={{ fade: 300, swipe: 300 }}
          carousel={{ padding: 0, spacing: 16 }}
        />
      </div>
    </section>
  );
}