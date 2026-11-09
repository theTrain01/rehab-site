import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { HeartHandshake, Users, Home, ShieldCheck } from "lucide-react";

const principles = [
  {
    icon: HeartHandshake,
    title: "Внимание к человеку",
    description: "В центре нашей работы — человек и его потребности. Программа выстраивается индивидуально."
  },
  {
    icon: Users,
    title: "Командный подход",
    description: "Специалисты разных направлений работают согласованно, чтобы обеспечить комплексную поддержку."
  },
  {
    icon: ShieldCheck,
    title: "Безопасность",
    description: "Мы создаём условия, в которых человек чувствует себя защищённым и спокойным."
  },
  {
    icon: Home,
    title: "Комфортная среда",
    description: "Пространство центра организовано так, чтобы восстановление проходило без лишнего стресса."
  }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      
      {/* Hero */}
      <section className="bg-brand-milk py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl">
            <span className="inline-block text-sm font-medium tracking-[0.15em] text-brand-500 uppercase mb-4">
              О центре
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-brand-900 mb-6 leading-tight">
              DeNAL — пространство для восстановления
            </h1>
            <p className="text-lg md:text-xl text-graphite/80 leading-relaxed">
              DeNAL — центр реабилитации, ориентированный на комплексную помощь, 
              поддержку и создание условий для восстановления человека.
            </p>
          </div>
        </div>
      </section>

      {/* История и деятельность */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-brand-milk order-2 lg:order-1">
              <Image
                src="/images/about-placeholder.svg"
                alt="Центр реабилитации DeNAL"
                width={800}
                height={900}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-serif text-brand-900 mb-6">
                Наша деятельность
              </h2>
              <div className="space-y-4 text-graphite/80 leading-relaxed">
                <p>
                  <em className="text-brand-500 not-italic font-medium">
                    [Текст будет согласован с заказчиком — история создания центра, 
                    год основания, ключевые события.]
                  </em>
                </p>
                <p>
                  Основная задача центра — создание условий для восстановления человека 
                  через комплексный подход, участие команды специалистов и комфортную среду.
                </p>
                <p>
                  <em className="text-brand-500 not-italic font-medium">
                    [Здесь будет размещён утверждённый текст о деятельности организации 
                    и её направлениях.]
                  </em>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Миссия и цели */}
      <section className="py-16 md:py-24 bg-brand-50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl text-center">
          <span className="inline-block text-sm font-medium tracking-[0.15em] text-brand-500 uppercase mb-4">
            Миссия и цели
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-brand-900 mb-8">
            Наша миссия
          </h2>
          <p className="text-xl md:text-2xl text-graphite/80 leading-relaxed italic">
            «Создавать пространство, в котором человек может пройти путь восстановления 
            с уважением к его потребностям и с поддержкой на каждом этапе.»
          </p>
          <p className="text-sm text-graphite/50 mt-6">
            <em>(Текст миссии будет утверждён заказчиком)</em>
          </p>
        </div>
      </section>

      {/* Принципы работы */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mb-12">
            <span className="inline-block text-sm font-medium tracking-[0.15em] text-brand-500 uppercase mb-4">
              Принципы
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-brand-900 mb-4">
              Принципы нашей работы
            </h2>
            <p className="text-lg text-graphite/70">
              То, на чём строится подход центра DeNAL.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {principles.map((item, index) => (
              <div 
                key={index}
                className="p-8 rounded-2xl bg-brand-milk hover:bg-brand-50 transition-colors duration-300"
              >
                <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-brand-500 mb-5">
                  <item.icon size={26} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-semibold text-graphite mb-2">
                  {item.title}
                </h3>
                <p className="text-graphite/70 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Инфраструктура */}
      <section className="py-16 md:py-24 bg-brand-milk">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-brand-900 mb-4">
              Инфраструктура центра
            </h2>
            <p className="text-lg text-graphite/70">
              Пространство, организованное для комфорта и восстановления.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div 
                key={i} 
                className="aspect-square rounded-xl overflow-hidden bg-white"
              >
                <Image
                  src="/images/service-placeholder.svg"
                  alt={`Фотография инфраструктуры ${i}`}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link href="/gallery">
              <Button variant="outline">Посмотреть галерею</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Юридическая информация */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-serif text-brand-900 mb-8">
            Юридическая информация
          </h2>
          <div className="space-y-3 text-graphite/70">
            <p>
              <span className="font-medium text-graphite">Полное наименование:</span>{" "}
              <em>[уточняется у заказчика]</em>
            </p>
            <p>
              <span className="font-medium text-graphite">ИНН / ОГРН:</span>{" "}
              <em>[уточняется у заказчика]</em>
            </p>
            <p>
              <span className="font-medium text-graphite">Юридический адрес:</span>{" "}
              <em>[уточняется у заказчика]</em>
            </p>
            <p>
              <span className="font-medium text-graphite">Лицензии:</span>{" "}
              <em>Информация будет опубликована после предоставления документов.</em>
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-900 text-white text-center">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-serif mb-4">
            Остались вопросы?
          </h2>
          <p className="text-brand-50/80 mb-8 text-lg">
            Свяжитесь с нами — мы ответим на все ваши вопросы.
          </p>
          <Link href="/#contact-form">
            <Button size="lg" className="!bg-white !text-brand-900 hover:!bg-brand-50">
              Получить консультацию
            </Button>
          </Link>
        </div>
      </section>

    </div>
  );
}