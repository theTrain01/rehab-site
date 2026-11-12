"use client";

import { useSettings } from "@/lib/settings-context";
import { Button } from "@/components/ui/Button";
import { MapPin, Phone, Mail, Clock, Send, Navigation } from "lucide-react";

export function ContactsSection() {
  const settings = useSettings();
  const routeUrl = `https://yandex.ru/maps/?text=${encodeURIComponent(settings.address)}`;

  return (
    <section className="py-8 sm:py-14 lg:py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-6 sm:mb-10 lg:mb-12">
          <span className="inline-block text-[11px] sm:text-sm font-medium tracking-[0.15em] text-brand-500 uppercase mb-2 sm:mb-4">
            Контакты
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-2 sm:mb-4">
            Мы всегда на связи
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-graphite/70 max-w-2xl">
            Вы можете связаться с нами удобным способом или посетить центр лично.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-16 items-start">
          <div className="flex flex-col justify-between">
            <div className="space-y-4 sm:space-y-6 lg:space-y-8">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-brand-50 text-brand-500 flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="sm:hidden" />
                  <MapPin size={24} className="hidden sm:block" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xs sm:text-sm font-medium text-gray-500 mb-0.5 sm:mb-1">
                    Адрес центра
                  </h3>
                  <p className="text-sm sm:text-base lg:text-lg font-medium text-graphite">
                    {settings.address}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-brand-50 text-brand-500 flex items-center justify-center flex-shrink-0">
                    <Phone size={18} className="sm:hidden" />
                    <Phone size={24} className="hidden sm:block" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs sm:text-sm font-medium text-gray-500 mb-0.5 sm:mb-1">
                      Телефон
                    </h3>
                    <a
                      href={settings.phone_href}
                      className="text-sm sm:text-base lg:text-lg font-medium text-graphite hover:text-brand-500 transition-colors"
                    >
                      {settings.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-brand-50 text-brand-500 flex items-center justify-center flex-shrink-0">
                    <Mail size={18} className="sm:hidden" />
                    <Mail size={24} className="hidden sm:block" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs sm:text-sm font-medium text-gray-500 mb-0.5 sm:mb-1">
                      Электронная почта
                    </h3>
                    <a
                      href={`mailto:${settings.email}`}
                      className="text-sm sm:text-base lg:text-lg font-medium text-graphite hover:text-brand-500 transition-colors break-all"
                    >
                      {settings.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-brand-50 text-brand-500 flex items-center justify-center flex-shrink-0">
                  <Clock size={18} className="sm:hidden" />
                  <Clock size={24} className="hidden sm:block" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-medium text-gray-500 mb-0.5 sm:mb-1">
                    Режим работы
                  </h3>
                  <p className="text-sm sm:text-base lg:text-lg font-medium text-graphite">
                    {settings.work_hours}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 sm:gap-3 mt-6 sm:mt-8 lg:mt-10">
              <a href={settings.phone_href}>
                <Button variant="primary" size="sm" className="sm:h-11 sm:px-6">
                  <Phone size={14} className="mr-1.5 sm:mr-2 sm:hidden" />
                  <Phone size={18} className="mr-2 hidden sm:block" />
                  Позвонить
                </Button>
              </a>
              {settings.telegram && (
                <a href={settings.telegram} target="_blank" rel="noreferrer">
                  <Button variant="secondary" size="sm" className="sm:h-11 sm:px-6">
                    <Send size={14} className="mr-1.5 sm:mr-2 sm:hidden" />
                    <Send size={18} className="mr-2 hidden sm:block" />
                    Написать
                  </Button>
                </a>
              )}
              <a href={routeUrl} target="_blank" rel="noreferrer">
                <Button variant="outline" size="sm" className="sm:h-11 sm:px-6">
                  <Navigation size={14} className="mr-1.5 sm:mr-2 sm:hidden" />
                  <Navigation size={18} className="mr-2 hidden sm:block" />
                  Маршрут
                </Button>
              </a>
            </div>
          </div>

          <div className="h-[280px] sm:h-[350px] md:h-full md:min-h-[400px] rounded-2xl overflow-hidden bg-brand-milk border border-gray-100 relative">
            <iframe
              src="https://yandex.ru/map-widget/v1/?ll=44.8131207%2C43.1688611&z=16&pt=44.8131207,43.1688611,pm2rdm"
              width="100%"
              height="100%"
              frameBorder="0"
              allowFullScreen={true}
              className="absolute inset-0 w-full h-full"
              title="Карта расположения центра"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}