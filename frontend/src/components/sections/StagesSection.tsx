const stages = [
  {
    number: "01",
    title: "Первичное обращение",
    description: "Человек или его родственники связываются с центром удобным способом.",
  },
  {
    number: "02",
    title: "Консультация",
    description: "Обсуждаются ситуация, запрос и возможные варианты помощи.",
  },
  {
    number: "03",
    title: "Составление программы",
    description: "Определяется подходящий план работы с учётом обстоятельств.",
  },
  {
    number: "04",
    title: "Реализация программы",
    description: "Проходит работа в соответствии с согласованной программой.",
  },
];

export function StagesSection() {
  return (
    <section className="py-8 sm:py-14 lg:py-28 bg-brand-milk">
      <div className="container mx-auto px-4 md:px-6">
        {/* Заголовок */}
        <div className="max-w-3xl mx-auto text-center mb-6 sm:mb-12 lg:mb-16">
          <span className="inline-block text-[11px] sm:text-sm font-medium tracking-[0.15em] text-brand-500 uppercase mb-2 sm:mb-4">
            Как мы работаем
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-2 sm:mb-4 leading-tight">
            Основные этапы работы
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-graphite/70">
            Последовательность взаимодействия с центром DeNAL.
          </p>
        </div>

        {/* Мобильная версия — вертикальный список */}
        <div className="lg:hidden space-y-2.5">
          {stages.map((stage, index) => (
            <div
              key={index}
              className="flex items-start gap-3 bg-white p-3 sm:p-4 rounded-xl"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-brand-500 text-white flex items-center justify-center text-xs sm:text-sm font-bold flex-shrink-0">
                {stage.number}
              </div>
              <div className="flex-1 min-w-0 pt-0.5">
                <h3 className="text-sm font-semibold text-graphite mb-0.5">
                  {stage.title}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {stage.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Десктопная версия — горизонтальная линия */}
        <div className="hidden lg:block relative">
          <div className="absolute top-[40px] left-[12%] right-[12%] h-px bg-brand-300/50" />
          <div className="grid lg:grid-cols-4 gap-6">
            {stages.map((stage, index) => (
              <div
                key={index}
                className="relative flex flex-col items-center text-center group"
              >
                <div className="w-20 h-20 rounded-full bg-white border-2 border-brand-100 flex items-center justify-center text-2xl font-serif font-medium text-brand-900 mb-6 relative z-10 transition-colors duration-300 group-hover:border-brand-500 group-hover:bg-brand-500 group-hover:text-white">
                  {stage.number}
                </div>
                <h3 className="text-lg font-semibold text-graphite mb-3">
                  {stage.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}