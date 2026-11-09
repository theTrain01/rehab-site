import { HeartHandshake, Users, Home, Sparkles } from "lucide-react";

const advantages = [
  {
    icon: HeartHandshake,
    title: "Индивидуальный подход",
    description: "Программа восстановления выстраивается с учётом особенностей и потребностей каждого человека."
  },
  {
    icon: Users,
    title: "Профессиональная команда",
    description: "Специалисты с опытом работы в сфере реабилитации сопровождают на каждом этапе."
  },
  {
    icon: Home,
    title: "Комфортные условия",
    description: "Пространство, созданное для спокойствия, восстановления и ощущения безопасности."
  },
  {
    icon: Sparkles,
    title: "Комплексная поддержка",
    description: "Помощь не только человеку, но и его близким на всём пути восстановления."
  }
];

export function AdvantagesSection() {
  return (
    <section className="py-20 lg:py-28 bg-brand-50">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block text-sm font-medium tracking-[0.15em] text-brand-500 uppercase mb-4">
            Почему выбирают DeNAL
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-4 leading-tight">
            Подход, основанный на внимании к человеку
          </h2>
          <p className="text-lg text-graphite/70">
            Мы создаём условия, в которых восстановление проходит спокойно и с поддержкой на каждом этапе.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {advantages.map((item, index) => (
            <div 
              key={index}
              className="text-center group"
            >
              <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-white flex items-center justify-center text-brand-500 transition-all duration-300 group-hover:bg-brand-500 group-hover:text-white">
                <item.icon size={28} strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-semibold text-graphite mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}