export const specialistsData = [
    {
      slug: "ivanov-ivan",
      name: "Гойгов Расул",
      position: "Врач-реабилитолог",
      shortDescription: "Опыт работы более 10 лет. Специализируется на разработке индивидуальных программ восстановления.",
      education: "[Уточняется у заказчика]",
      experience: "10+ лет",
      image: "/images/specialist-placeholder.svg",
    },
    {
      slug: "petrova-anna",
      name: "Шахбанова Зейнап",
      position: "Клинический психолог",
      shortDescription: "Помогает справляться с эмоциональными трудностями и адаптироваться к изменениям в жизни.",
      education: "[Уточняется у заказчика]",
      experience: "7 лет",
      image: "/images/specialist-placeholder.svg",
    },
    {
      slug: "sidorov-alexey",
      name: "Сидорова Напсат",
      position: "Специалист по физической реабилитации",
      shortDescription: "Работает над восстановлением двигательных функций и возвращением к активной жизни.",
      education: "[Уточняется у заказчика]",
      experience: "5 лет",
      image: "/images/specialist-placeholder.svg",
    },
    {
      slug: "smirnova-elena",
      name: "Смирной Олег",
      position: "Специалист по социальной адаптации",
      shortDescription: "Помогает восстановить навыки повседневной жизни и подготовиться к возвращению в общество.",
      education: "[Уточняется у заказчика]",
      experience: "8 лет",
      image: "/images/specialist-placeholder.svg",
    }
  ];
  
  export function getSpecialistBySlug(slug: string) {
    return specialistsData.find((s) => s.slug === slug);
  }