import { ContactsSection } from "@/components/sections/ContactsSection";
import { ContactForm } from "@/components/sections/ContactForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Контакты",
  description:
    "Контактная информация центра реабилитации DeNAL: адрес, телефоны, электронная почта, режим работы и интерактивная карта.",
  alternates: {
    canonical: "/contacts",
  },
  openGraph: {
    title: "Контакты — Центр реабилитации DeNAL",
    description:
      "Свяжитесь с центром DeNAL: телефон, адрес, режим работы, мессенджеры.",
    url: "/contacts",
    type: "website",
  },
};

export default function ContactsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero страницы контактов */}
      <section className="bg-brand-milk py-8 sm:py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl">
            <span className="inline-block text-[11px] sm:text-sm font-medium tracking-[0.15em] text-brand-500 uppercase mb-2 sm:mb-4">
              Контакты
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-serif text-brand-900 mb-3 sm:mb-6 leading-tight">
              Свяжитесь с нами
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-graphite/80 leading-relaxed">
              Вы можете позвонить, написать в мессенджер, оставить заявку через форму
              или посетить центр лично — мы открыты к общению.
            </p>
          </div>
        </div>
      </section>

      {/* Блок с картой и контактами (переиспользуем с главной) */}
      <ContactsSection />

      {/* Форма обратной связи */}
      <ContactForm />
    </div>
  );
}