import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { HeartHandshake, Users, Home, ShieldCheck } from "lucide-react";
import { fetchGallery } from "@/lib/api-gallery";
import { fetchSettings } from "@/lib/api-settings";
import { getImageUrl } from "@/lib/api-services";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "О центре",
  description:
    "DeNAL — центр реабилитации, ориентированный на комплексную помощь, поддержку и создание условий для восстановления. Наша миссия, принципы работы и инфраструктура.",
  alternates: {
    canonical: "/about",
  },
};

const principles = [
  {
    icon: HeartHandshake,
    title: "Внимание к человеку",
    description: "В центре нашей работы — человек и его потребности.",
  },
  {
    icon: Users,
    title: "Командный подход",
    description: "Специалисты разных направлений работают согласованно.",
  },
  {
    icon: ShieldCheck,
    title: "Безопасность",
    description: "Условия, в которых человек чувствует себя защищённым.",
  },
  {
    icon: Home,
    title: "Комфортная среда",
    description: "Пространство для восстановления без лишнего стресса.",
  },
];

export default async function AboutPage() {
  const [categories, settings] = await Promise.all([
    fetchGallery(),
    fetchSettings(),
  ]);

  const allPhotos = categories.flatMap((cat) =>
    cat.items.map((item) => ({
      id: item.id,
      image: item.image,
      alt: item.alt || cat.title,
    }))
  );
  const photos = allPhotos.slice(0, 4);

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-brand-milk py-8 sm:py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <Breadcrumbs items={[{ label: "О центре" }]} />
          <div className="max-w-3xl">
            <span className="inline-block text-[11px] sm:text-sm font-medium tracking-[0.15em] text-brand-500 uppercase mb-2 sm:mb-4">
              О центре
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-serif text-brand-900 mb-3 sm:mb-6 leading-tight">
              DeNAL — пространство для восстановления
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-graphite/80 leading-relaxed">
              DeNAL — центр реабилитации, ориентированный на комплексную помощь,
              поддержку и создание условий для восстановления человека.
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-14 md:py-24 bg-brand-50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl text-center">
          <span className="inline-block text-[11px] sm:text-sm font-medium tracking-[0.15em] text-brand-500 uppercase mb-2 sm:mb-4">
            Миссия и цели
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-brand-900 mb-4 sm:mb-8">
            Наша миссия
          </h2>
          <p className="text-base sm:text-xl md:text-2xl text-graphite/80 leading-relaxed italic">
            «Создавать пространство, в котором человек может пройти путь восстановления
            с уважением к его потребностям и с поддержкой на каждом этапе.»
          </p>
        </div>
      </section>

      <section className="py-8 sm:py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mb-6 sm:mb-10 md:mb-12">
            <span className="inline-block text-[11px] sm:text-sm font-medium tracking-[0.15em] text-brand-500 uppercase mb-2 sm:mb-4">
              Принципы
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-brand-900 mb-2 sm:mb-4">
              Принципы нашей работы
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-graphite/70">
              То, на чём строится подход центра DeNAL.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6 lg:gap-8">
            {principles.map((item, index) => (
              <div
                key={index}
                className="p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl bg-brand-milk hover:bg-brand-50 transition-colors duration-300"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full bg-white flex items-center justify-center text-brand-500 mb-3 sm:mb-5">
                  <item.icon size={18} className="sm:hidden" strokeWidth={1.5} />
                  <item.icon size={24} className="hidden sm:block md:hidden" strokeWidth={1.5} />
                  <item.icon size={26} className="hidden md:block" strokeWidth={1.5} />
                </div>
                <h3 className="text-sm sm:text-lg md:text-xl font-semibold text-graphite mb-1 sm:mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm md:text-base text-graphite/70 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-14 md:py-24 bg-brand-milk">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mb-6 sm:mb-10 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-brand-900 mb-2 sm:mb-4">
              Инфраструктура центра
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-graphite/70">
              Пространство, организованное для комфорта и восстановления.
            </p>
          </div>

          {photos.length === 0 ? (
            <div className="text-center py-8 sm:py-12 text-gray-500 text-sm">
              Фотографии пока не добавлены.{" "}
              <Link href="/gallery" className="text-brand-500 hover:underline">
                Посмотреть галерею
              </Link>
            </div>
          ) : (
            <>
              <div
                className={`grid gap-2 sm:gap-3 md:gap-4 ${
                  photos.length === 1
                    ? "grid-cols-1 max-w-md mx-auto"
                    : photos.length === 2
                    ? "grid-cols-2"
                    : photos.length === 3
                    ? "grid-cols-2 md:grid-cols-3"
                    : "grid-cols-2 md:grid-cols-4"
                }`}
              >
                {photos.map((photo) => (
                  <div
                    key={photo.id}
                    className="aspect-square rounded-lg sm:rounded-xl overflow-hidden bg-white"
                  >
                    <Image
                      src={getImageUrl(photo.image)}
                      alt={photo.alt}
                      width={400}
                      height={400}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-5 sm:mt-8 text-center">
                <Link href="/gallery">
                  <Button variant="outline" size="sm" className="sm:h-11 sm:px-6">
                    Посмотреть всю галерею
                  </Button>
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      <section className="py-8 sm:py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-brand-900 mb-4 sm:mb-8">
            Юридическая информация
          </h2>
          <div className="space-y-2 sm:space-y-3 text-sm sm:text-base text-graphite/70">
            {settings.legal_name && (
              <p>
                <span className="font-medium text-graphite">Полное наименование:</span>{" "}
                {settings.legal_name}
              </p>
            )}
            {(settings.inn || settings.kpp) && (
              <p>
                {settings.inn && (
                  <>
                    <span className="font-medium text-graphite">ИНН:</span>{" "}
                    {settings.inn}
                  </>
                )}
                {settings.inn && settings.kpp && " · "}
                {settings.kpp && (
                  <>
                    <span className="font-medium text-graphite">КПП:</span>{" "}
                    {settings.kpp}
                  </>
                )}
              </p>
            )}
            {settings.legal_address && (
              <p>
                <span className="font-medium text-graphite">Юридический адрес:</span>{" "}
                {settings.legal_address}
              </p>
            )}
          </div>

          <div className="mt-5 sm:mt-8">
            <Link href="/documents">
              <Button variant="outline" size="sm" className="sm:h-11 sm:px-6">
                Смотреть документы и лицензии
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-14 md:py-16 bg-brand-900 text-white text-center">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif mb-2 sm:mb-4">
            Остались вопросы?
          </h2>
          <p className="text-brand-50/80 mb-5 sm:mb-8 text-sm sm:text-base md:text-lg">
            Свяжитесь с нами — мы ответим на все ваши вопросы.
          </p>
          <Link href="/#contact-form">
            <Button
              size="sm"
              className="sm:h-11 sm:px-6 !bg-white !text-brand-900 hover:!bg-brand-50"
            >
              Получить консультацию
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}