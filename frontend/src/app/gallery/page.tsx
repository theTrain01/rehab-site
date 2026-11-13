import { fetchGallery } from "@/lib/api-gallery";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Фотогалерея",
  description:
    "Фотографии центра реабилитации DeNAL: территория, жилые комнаты, кабинеты для занятий и зоны отдыха.",
  alternates: {
    canonical: "/gallery",
  },
};

export default async function GalleryPage() {
  const categories = await fetchGallery();

  return (
    <div className="min-h-screen bg-white py-8 sm:py-14 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <Breadcrumbs items={[{ label: "Галерея" }]} />

        <div className="max-w-3xl mb-6 sm:mb-10 md:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-2 sm:mb-4">
            Фотогалерея
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-graphite/70">
            Посмотрите, как организовано пространство центра DeNAL.
          </p>
        </div>

        {categories.length === 0 ? (
          <div className="text-center py-12 text-gray-500 text-sm">
            Фотографии пока не добавлены.
          </div>
        ) : (
          <GalleryClient categories={categories} />
        )}
      </div>
    </div>
  );
}