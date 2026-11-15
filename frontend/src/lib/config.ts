export const siteConfig = {
  name: "DeNAL",
  subName: "ЦЕНТР РЕАБИЛИТАЦИИ",
  description: "DeNAL — центр реабилитации, ориентированный на комплексную помощь, поддержку и создание условий для восстановления.",
  phone: "+7 (999) 000-00-00", // Заглушка
  phoneHref: "tel:+79990000000",
  email: "info@denal.ru",
  address: "г. Москва, ул. Примерная, д. 1",
  workHours: "Пн-Вс: 08:00 - 20:00",
  socials: {
    telegram: "https://t.me/denal_rehab",
    whatsapp: "https://wa.me/79990000000",
  },
  // Меню для шапки
  nav: [
    { title: "Главная", href: "/" },
    { title: "О центре", href: "/about" },
    { title: "Направления", href: "/services", hasDropdown: true },
    { title: "Программы", href: "/programs" },
    { title: "Специалисты", href: "/specialists" },
    { title: "Контакты", href: "/contacts" },
    { title: "Новости", href: "/news" },
    { title: "Отзывы", href: "/reviews" },
  ],
  // Меню для подвала (Footer)
  footerNav: [
    { title: "Главная", href: "/" },
    { title: "О центре", href: "/about" },
    { title: "Направления", href: "/services" },
    { title: "Программы", href: "/programs" },
    { title: "Специалисты", href: "/specialists" },
    { title: "Галерея", href: "/gallery" },
    { title: "Отзывы", href: "/reviews" },
    { title: "Новости", href: "/news" },
    { title: "Контакты", href: "/contacts" },
  ]
};