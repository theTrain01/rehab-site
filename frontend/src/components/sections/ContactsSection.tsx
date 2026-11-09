"use client";

import { useSettings } from "@/lib/settings-context";
import { Button } from "@/components/ui/Button";
import { MapPin, Phone, Mail, Clock, Send, Navigation } from "lucide-react";

export function ContactsSection() {
  const settings = useSettings();
  const routeUrl = `https://yandex.ru/maps/?text=${encodeURIComponent(settings.address)}`;

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12">
          <span className="inline-block text-sm font-medium tracking-[0.15em] text-brand-500 uppercase mb-4">
            Контакты
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-4">
            Мы всегда на связи
          </h2>
          <p className="text-lg text-graphite/70 max-w-2xl">
            Вы можете связаться с нами удобным способом или посетить центр лично.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div className="flex flex-col justify-between">
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-50 text-brand-500 flex items-center justify-center flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Адрес центра</h3>
                  <p className="text-lg font-medium text-graphite">{settings.address}</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-50 text-brand-500 flex items-center justify-center flex-shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Телефон</h3>
                    <a href={settings.phone_href} className="text-lg font-medium text-graphite hover:text-brand-500 transition-colors">
                      {settings.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-50 text-brand-500 flex items-center justify-center flex-shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Электронная почта</h3>
                    <a href={`mailto:${settings.email}`} className="text-lg font-medium text-graphite hover:text-brand-500 transition-colors">
                      {settings.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-50 text-brand-500 flex items-center justify-center flex-shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Режим работы</h3>
                  <p className="text-lg font-medium text-graphite">{settings.work_hours}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mt-10">
              <a href={settings.phone_href}>
                <Button variant="primary">
                  <Phone size={18} className="mr-2" /> Позвонить
                </Button>
              </a>
              {settings.telegram && (
                <a href={settings.telegram} target="_blank" rel="noreferrer">
                  <Button variant="secondary">
                    <Send size={18} className="mr-2" /> Написать
                  </Button>
                </a>
              )}
              <a href={routeUrl} target="_blank" rel="noreferrer">
                <Button variant="outline">
                  <Navigation size={18} className="mr-2" /> Построить маршрут
                </Button>
              </a>
            </div>
          </div>

          <div className="h-[400px] lg:h-auto min-h-[400px] rounded-2xl overflow-hidden bg-brand-milk border border-gray-100 relative">
            <iframe
              src="https://yandex.ru/map-widget/v1/?ll=44.8131207%2C43.1688611&z=16&pt=44.8131207,43.1688611,pm2rdm"
              width="100%"
              height="100%"
              frameBorder="0"
              allowFullScreen={true}
              className="absolute inset-0 w-full h-full"
              title="Карта расположения центра"
            >
            </iframe>
          </div>
        </div>
      </div>
    </section>
  );
}