import { ContactsSection } from "@/components/sections/ContactsSection";
import { ContactForm } from "@/components/sections/ContactForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Контакты — Центр реабилитации DeNAL",
  description: "Контактная информация центра реабилитации DeNAL: адрес, телефоны, электронная почта, режим работы и интерактивная карта.",
};

export default function ContactsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero страницы контактов */}
      <section className="bg-brand-milk py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl">
            <span className="inline-block text-sm font-medium tracking-[0.15em] text-brand-500 uppercase mb-4">
              Контакты
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-brand-900 mb-6 leading-tight">
              Свяжитесь с нами
            </h1>
            <p className="text-lg md:text-xl text-graphite/80 leading-relaxed">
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