import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { HeartHandshake, ShieldCheck, Home } from "lucide-react";

const principles = [
  {
    icon: HeartHandshake,
    title: "Индивидуальный подход",
    desc: "Внимание к потребностям каждого человека.",
  },
  {
    icon: ShieldCheck,
    title: "Комплексная поддержка",
    desc: "Помощь на всех этапах восстановления.",
  },
  {
    icon: Home,
    title: "Комфортная среда",
    desc: "Условия для спокойствия и восстановления.",
  },
];

export function AboutSection() {
  return (
    <section className="py-8 sm:py-14 lg:py-28 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid sm:grid-cols-2 gap-6 sm:gap-6 lg:gap-20 items-center">
          {/* Фото — от планшета и выше */}
          <div className="hidden sm:block relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-brand-milk">
              <Image
                src="/images/about-placeholder.svg"
                alt="Территория центра реабилитации DeNAL"
                width={800}
                height={900}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 lg:-bottom-6 -right-4 lg:-right-6 w-20 sm:w-24 lg:w-48 h-20 sm:h-24 lg:h-48 bg-brand-50 rounded-2xl -z-10" />
          </div>

          {/* Текст */}
          <div>
            <span className="inline-block text-[11px] sm:text-xs lg:text-sm font-medium tracking-[0.15em] text-brand-500 uppercase mb-2 sm:mb-3 lg:mb-4">
              О DeNAL
            </span>

            <h2 className="text-2xl sm:text-2xl md:text-3xl lg:text-5xl font-serif text-brand-900 leading-tight mb-3 sm:mb-4 lg:mb-6">
              Пространство для восстановления
            </h2>

            <p className="text-sm sm:text-sm lg:text-lg text-graphite/80 leading-relaxed mb-5 sm:mb-6 lg:mb-8">
              DeNAL — это центр реабилитации, где забота о человеке сочетается с
              профессиональным подходом. Мы создаём условия, в которых каждый может
              пройти путь восстановления в комфортной и безопасной среде.
            </p>

            <div className="space-y-3 sm:space-y-4 lg:space-y-5 mb-6 sm:mb-8 lg:mb-10">
              {principles.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-9 h-9 sm:w-9 sm:h-9 lg:w-11 lg:h-11 rounded-full bg-brand-50 flex items-center justify-center flex-shrink-0 text-brand-500">
                    <item.icon size={16} strokeWidth={1.5} className="lg:hidden" />
                    <item.icon size={22} strokeWidth={1.5} className="hidden lg:block" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-graphite text-sm sm:text-sm lg:text-base mb-0.5">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-xs lg:text-sm text-gray-500 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link href="/about">
              <Button size="sm" className="lg:h-11 lg:px-6">
                Подробнее о центре
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}