import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { HeartHandshake, ShieldCheck, Home } from "lucide-react";

const principles = [
  {
    icon: HeartHandshake,
    title: "Индивидуальный подход",
    desc: "Внимание к потребностям каждого человека."
  },
  {
    icon: ShieldCheck,
    title: "Комплексная поддержка",
    desc: "Помощь на всех этапах восстановления."
  },
  {
    icon: Home,
    title: "Комфортная среда",
    desc: "Условия, созданные для спокойствия и восстановления."
  }
];

export function AboutSection() {
  return (
    <section className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Левая часть: Фото */}
          <div className="relative order-2 lg:order-1">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-brand-milk">
              <Image
                src="/images/about-placeholder.svg"
                alt="Территория центра реабилитации DeNAL"
                width={800}
                height={900}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Декоративный зеленый квадрат за фото */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-brand-50 rounded-2xl -z-10" />
          </div>

          {/* Правая часть: Текст */}
          <div className="order-1 lg:order-2">
            <span className="inline-block text-sm font-medium tracking-[0.15em] text-brand-500 uppercase mb-4">
              О DeNAL
            </span>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 leading-tight mb-6">
              Пространство для восстановления
            </h2>
            
            <p className="text-lg text-graphite/80 leading-relaxed mb-8">
              DeNAL — это центр реабилитации, где забота о человеке сочетается с профессиональным подходом. 
              Мы создаём условия, в которых каждый может пройти путь восстановления в комфортной и безопасной среде.
            </p>

            <div className="space-y-6 mb-10">
              {principles.map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-50 flex items-center justify-center flex-shrink-0 text-brand-500">
                    <item.icon size={24} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-graphite mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link href="/about">
              <Button size="lg">Подробнее о центре</Button>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}