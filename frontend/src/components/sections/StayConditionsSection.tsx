import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Check } from "lucide-react";
import { fetchGallery } from "@/lib/api-gallery";
import { getImageUrl } from "@/lib/api-services";

const features = [
  "Комфортные жилые помещения",
  "Пространства для занятий и отдыха",
  "Сбалансированное питание",
  "Прогулочная территория",
];

export async function StayConditionsSection() {
  const categories = await fetchGallery();

  const allPhotos = categories.flatMap((cat) =>
    cat.items.map((item) => ({
      id: item.id,
      image: item.image,
      alt: item.alt || cat.title,
    }))
  );

  const photos = allPhotos.slice(0, 3);

  while (photos.length < 3) {
    photos.push({
      id: -1 - photos.length,
      image: "/images/stay-placeholder.svg",
      alt: "Фото центра",
    });
  }

  return (
    <section className="py-8 sm:py-14 lg:py-28 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 lg:gap-16 items-center">
          {/* Фото */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-2 sm:gap-4">
              <div className="col-span-2 aspect-[16/9] rounded-xl sm:rounded-2xl overflow-hidden bg-brand-milk">
                <Image
                  src={getImageUrl(photos[0].image)}
                  alt={photos[0].alt}
                  width={800}
                  height={450}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square rounded-xl sm:rounded-2xl overflow-hidden bg-brand-milk">
                <Image
                  src={getImageUrl(photos[1].image)}
                  alt={photos[1].alt}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square rounded-xl sm:rounded-2xl overflow-hidden bg-brand-milk">
                <Image
                  src={getImageUrl(photos[2].image)}
                  alt={photos[2].alt}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="hidden sm:block absolute -bottom-4 sm:-bottom-6 -left-4 sm:-left-6 w-20 sm:w-24 lg:w-32 h-20 sm:h-24 lg:h-32 bg-brand-50 rounded-full -z-10" />
          </div>

          {/* Текст */}
          <div>
            <span className="inline-block text-[11px] sm:text-sm font-medium tracking-[0.15em] text-brand-500 uppercase mb-2 sm:mb-4">
              Условия пребывания
            </span>

            <h2 className="text-2xl sm:text-3xl md:text-3xl lg:text-5xl font-serif text-brand-900 leading-tight mb-3 sm:mb-6">
              Пространство, созданное для комфортного пребывания
            </h2>

            <p className="text-sm sm:text-base md:text-sm lg:text-lg text-graphite/80 leading-relaxed mb-4 sm:mb-8">
              Мы уделяем внимание каждой детали, чтобы пребывание в центре было спокойным,
              безопасным и способствовало восстановлению.
            </p>

            <ul className="space-y-2 sm:space-y-4 mb-5 sm:mb-10">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center gap-2 sm:gap-3">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-brand-50 text-brand-500 flex items-center justify-center flex-shrink-0">
                    <Check size={11} strokeWidth={3} className="sm:hidden" />
                    <Check size={14} strokeWidth={3} className="hidden sm:block" />
                  </div>
                  <span className="text-xs sm:text-sm lg:text-base text-graphite">{feature}</span>
                </li>
              ))}
            </ul>

            <Link href="/gallery">
              <Button variant="outline" size="sm" className="sm:h-11 sm:px-6">
                Посмотреть фотографии центра
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}