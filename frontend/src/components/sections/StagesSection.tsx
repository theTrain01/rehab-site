const stages = [
    {
      number: "01",
      title: "Первичное обращение",
      description: "Человек или его родственники связываются с центром удобным способом."
    },
    {
      number: "02",
      title: "Консультация",
      description: "Обсуждаются ситуация, запрос и возможные варианты помощи."
    },
    {
      number: "03",
      title: "Составление программы",
      description: "Определяется подходящий план работы с учётом возможностей центра и индивидуальных обстоятельств."
    },
    {
      number: "04",
      title: "Реализация программы",
      description: "Проходит работа в соответствии с согласованной программой."
    }
  ];
  
  export function StagesSection() {
    return (
      <section className="py-20 lg:py-28 bg-brand-milk">
        <div className="container mx-auto px-4 md:px-6">
          
          {/* Заголовок */}
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="inline-block text-sm font-medium tracking-[0.15em] text-brand-500 uppercase mb-4">
              Как мы работаем
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-4 leading-tight">
              Основные этапы работы
            </h2>
            <p className="text-lg text-graphite/70">
              Последовательность взаимодействия с центром DeNAL.
            </p>
          </div>
  
          {/* Сетка этапов */}
          <div className="relative">
            {/* Соединительная линия (только для десктопа) */}
            <div className="hidden lg:block absolute top-[40px] left-[12%] right-[12%] h-px bg-brand-300/50" />
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
              {stages.map((stage, index) => (
                <div key={index} className="relative flex flex-col items-center text-center group">
                  
                  {/* Круг с номером */}
                  <div className="w-20 h-20 rounded-full bg-white border-2 border-brand-100 flex items-center justify-center text-2xl font-serif font-medium text-brand-900 mb-6 relative z-10 transition-colors duration-300 group-hover:border-brand-500 group-hover:bg-brand-500 group-hover:text-white">
                    {stage.number}
                  </div>
                  
                  {/* Текст */}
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