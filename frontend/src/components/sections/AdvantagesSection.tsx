import { HeartHandshake, Users, Home, Sparkles } from "lucide-react";

const advantages = [
  {
    icon: HeartHandshake,
    title: "Индивидуальный подход",
    description: "Программа восстановления выстраивается с учётом особенностей каждого человека.",
  },
  {
    icon: Users,
    title: "Профессиональная команда",
    description: "Специалисты с опытом сопровождают на каждом этапе.",
  },
  {
    icon: Home,
    title: "Комфортные условия",
    description: "Пространство для спокойствия и восстановления.",
  },
  {
    icon: Sparkles,
    title: "Комплексная поддержка",
    description: "Помощь человеку и его близким на всём пути.",
  },
];

export function AdvantagesSection() {
  return (
    <section className="py-8 sm:py-14 lg:py-28 bg-brand-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-6 sm:mb-12 lg:mb-16">
          <span className="inline-block text-[11px] sm:text-sm font-medium tracking-[0.15em] text-brand-500 uppercase mb-2 sm:mb-4">
            Почему выбирают DeNAL
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-2 sm:mb-4 leading-tight">
            Подход, основанный на внимании к человеку
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-graphite/70">
            Мы создаём условия для спокойного восстановления с поддержкой на каждом этапе.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 md:gap-8 lg:gap-10">
          {advantages.map((item, index) => (
            <div
              key={index}
              className="text-center group p-4 sm:p-6 rounded-2xl bg-white transition-colors"
            >
              <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 mx-auto mb-3 sm:mb-5 rounded-full bg-brand-50 flex items-center justify-center text-brand-500 transition-all duration-300 group-hover:bg-brand-500 group-hover:text-white">
                <item.icon size={22} strokeWidth={1.5} className="sm:hidden" />
                <item.icon size={28} strokeWidth={1.5} className="hidden sm:block md:hidden" />
                <item.icon size={36} strokeWidth={1.5} className="hidden md:block" />
              </div>
              <h3 className="text-sm sm:text-lg md:text-xl font-semibold text-graphite mb-1 sm:mb-2 leading-tight">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm md:text-base text-gray-500 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}