"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import type { GalleryCategoryWithItems } from "@/lib/api-gallery";
import { getImageUrl } from "@/lib/api-services";

export function GalleryClient({ categories }: { categories: GalleryCategoryWithItems[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [index, setIndex] = useState(-1);

  const allItems = categories.flatMap((c) => c.items);
  const filteredItems =
    activeCategory === "all"
      ? allItems
      : categories.find((c) => c.slug === activeCategory)?.items || [];

  const slides = filteredItems.map((img) => ({
    src: getImageUrl(img.image),
    alt: img.alt || "",
  }));

  return (
    <>
      {/* Фильтры — горизонтальный скролл на мобилке */}
      <div className="flex gap-2 mb-6 sm:mb-10 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible">
        <button
          onClick={() => {
            setActiveCategory("all");
            setIndex(-1);
          }}
          className={`flex-shrink-0 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 whitespace-nowrap ${
            activeCategory === "all"
              ? "bg-brand-500 text-white shadow-sm"
              : "bg-brand-milk text-graphite hover:bg-brand-50"
          }`}
        >
          Все ({allItems.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => {
              setActiveCategory(cat.slug);
              setIndex(-1);
            }}
            className={`flex-shrink-0 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 whitespace-nowrap ${
              activeCategory === cat.slug
                ? "bg-brand-500 text-white shadow-sm"
                : "bg-brand-milk text-graphite hover:bg-brand-50"
            }`}
          >
            {cat.title} ({cat.items.length})
          </button>
        ))}
      </div>

      {/* Сетка — с плавным появлением при смене фильтра */}
      <div
        key={activeCategory}
        className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-4 auto-rows-[150px] sm:auto-rows-[200px] lg:auto-rows-[250px] animate-fade-up"
      >
        {filteredItems.map((img, i) => (
          <div
            key={img.id}
            onClick={() => setIndex(i)}
            className={`relative group cursor-pointer overflow-hidden rounded-lg sm:rounded-xl bg-gray-100 transition-all duration-300 hover:-translate-y-1 sm:hover:-translate-y-2 hover:shadow-lg ${
              i === 0 && filteredItems.length > 3 ? "sm:col-span-2 sm:row-span-2" : ""
            }`}
          >
            <Image
              src={getImageUrl(img.image)}
              alt={img.alt || "Фото центра"}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300" />
            {img.alt && (
              <div className="absolute bottom-2 left-2 right-2 sm:bottom-4 sm:left-4 sm:right-4 text-white text-[10px] sm:text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 line-clamp-1">
                {img.alt}
              </div>
            )}
          </div>
        ))}
      </div>

      <Lightbox
        open={index >= 0}
        close={() => setIndex(-1)}
        index={index}
        slides={slides}
        plugins={[Thumbnails, Zoom]}
        animation={{ fade: 400, swipe: 400 }}
        carousel={{ padding: 0, spacing: 16 }}
      />
    </>
  );
}