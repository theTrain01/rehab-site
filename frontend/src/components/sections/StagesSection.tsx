import { StaggerItem } from "@/components/ui/StaggerItem";

const stages = [
  { number: "01", title: "Первичное обращение", description: "Человек или его родственники связываются с центром удобным способом." },
  { number: "02", title: "Консультация", description: "Обсуждаются ситуация, запрос и возможные варианты помощи." },
  { number: "03", title: "Составление программы", description: "Определяется подходящий план работы с учётом возможностей центра." },
  { number: "04", title: "Реализация программы", description: "Проходит работа в соответствии с согласованной программой." },
];

export function StagesSection() {
  return (
    <section className="section-py bg-brand-milk">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-12 lg:mb-16">
          <span className="section-eyebrow justify-center before:hidden">Как мы работаем</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-3 sm:mb-4 leading-tight">
            Основные этапы работы
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-graphite/70">
            Последовательность взаимодействия с центром DeNAL.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-[40px] left-[12%] right-[12%] h-px bg-brand-300/50" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-6">
            {stages.map((stage, i) => (
              <StaggerItem key={i} delay={i * 120}>
                <div className="relative flex flex-col items-center text-center group">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white border-2 border-brand-100 flex items-center justify-center text-xl sm:text-2xl font-serif font-medium text-brand-900 mb-4 sm:mb-6 relative z-10 transition-all duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:border-brand-500 group-hover:bg-brand-500 group-hover:text-white group-hover:scale-110 group-hover:shadow-[0_0_0_8px_rgba(40,107,50,0.08)]">
                    {stage.number}
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-graphite mb-2 sm:mb-3">
                    {stage.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}