import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Check } from "lucide-react";

const features = [
  "Комфортные жилые помещения",
  "Пространства для занятий и отдыха",
  "Сбалансированное питание",
  "Прогулочная территория"
];

export function StayConditionsSection() {
  return (
    <section className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Левая часть: Большое фото и сетка маленьких */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {/* Большое фото (занимает 2 колонки) */}
              <div className="col-span-2 aspect-[16/9] rounded-2xl overflow-hidden bg-brand-milk">
                <Image
                  src="/images/stay-placeholder.svg"
                  alt="Общая зона центра"
                  width={800}
                  height={450}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Маленькие фото */}
              <div className="aspect-square rounded-2xl overflow-hidden bg-brand-milk">
                <Image
                  src="/images/stay-placeholder.svg"
                  alt="Жилая комната"
                  width={400}
                  height={400}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden bg-brand-milk">
                <Image
                  src="/images/stay-placeholder.svg"
                  alt="Зона отдыха"
                  width={400}
                  height={400}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            {/* Декоративный акцент */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand-50 rounded-full -z-10" />
          </div>

          {/* Правая часть: Текст */}
          <div>
            <span className="inline-block text-sm font-medium tracking-[0.15em] text-brand-500 uppercase mb-4">
              Условия пребывания
            </span>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 leading-tight mb-6">
              Пространство, созданное для комфортного пребывания
            </h2>
            
            <p className="text-lg text-graphite/80 leading-relaxed mb-8">
              Мы уделяем внимание каждой детали, чтобы пребывание в центре было спокойным, 
              безопасным и способствовало восстановлению.
            </p>

            <ul className="space-y-4 mb-10">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-brand-50 text-brand-500 flex items-center justify-center flex-shrink-0">
                    <Check size={14} strokeWidth={3} />
                  </div>
                  <span className="text-graphite">{feature}</span>
                </li>
              ))}
            </ul>

            <Link href="/gallery">
              <Button variant="outline" size="lg">
                Посмотреть фотографии центра
              </Button>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}