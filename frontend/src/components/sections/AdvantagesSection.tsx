import { HeartHandshake, Users, Home, Sparkles } from "lucide-react";
import { StaggerItem } from "@/components/ui/StaggerItem";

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
    <section className="section-py bg-brand-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-12 lg:mb-16">
          <span className="section-eyebrow justify-center before:hidden">Почему выбирают DeNAL</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-3 sm:mb-4 leading-tight">
            Подход, основанный на внимании к человеку
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-graphite/70">
            Мы создаём условия для спокойного восстановления с поддержкой на каждом этапе.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
          {advantages.map((item, i) => (
            <StaggerItem key={i} delay={i * 100}>
              <div className="text-center group p-4 sm:p-6 rounded-2xl bg-white h-full transition-shadow duration-500 hover:shadow-md">
                <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 mx-auto mb-3 sm:mb-4 rounded-full bg-brand-50 flex items-center justify-center text-brand-500 transition-all duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:bg-brand-500 group-hover:text-white group-hover:scale-110 group-hover:rotate-6">
                  <item.icon size={24} strokeWidth={1.5} className="sm:hidden" />
                  <item.icon size={28} strokeWidth={1.5} className="hidden sm:block md:hidden" />
                  <item.icon size={36} strokeWidth={1.5} className="hidden md:block" />
                </div>
                <h3 className="text-sm sm:text-lg md:text-xl font-semibold text-graphite mb-1.5 sm:mb-2 leading-tight">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm md:text-base text-gray-500 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </div>
      </div>
    </section>
  );
}