import Link from "next/link";
import { siteConfig } from "@/lib/config";
import type { SiteSettings } from "@/lib/api-settings";

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="bg-brand-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Колонка 1: Информация */}
          <div>
            <div className="flex flex-col mb-4">
              <span className="text-3xl font-serif font-bold text-white">
                {settings.center_name}
              </span>
              <span className="text-xs tracking-widest text-brand-50/70 mt-1 uppercase">
                {settings.center_subname}
              </span>
            </div>
            <p className="text-sm text-brand-50/80 leading-relaxed mb-6">
              {settings.center_description}
            </p>
          </div>

          {/* Колонка 2: Навигация */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-white">Навигация</h4>
            <ul className="space-y-3">
              {siteConfig.footerNav.map((item) => (
                <li key={item.title}>
                  <Link
                    href={item.href}
                    className="text-sm text-brand-50/80 hover:text-white transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Колонка 3: Контакты */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-white">Контакты</h4>
            <ul className="space-y-4 text-sm text-brand-50/80">
              <li>
                <a
                  href={settings.phone_href}
                  className="hover:text-white transition-colors block font-medium text-base text-white"
                >
                  {settings.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:text-white transition-colors"
                >
                  {settings.email}
                </a>
              </li>
              <li>{settings.address}</li>
              <li>{settings.work_hours}</li>
            </ul>
          </div>

          {/* Колонка 4: Связь */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-white">Обратная связь</h4>
            <p className="text-sm text-brand-50/80 mb-4">
              Оставьте заявку, и мы свяжемся с вами в ближайшее время.
            </p>
            <div className="flex flex-col gap-3">
              <Link
                href="/#contact-form"
                className="bg-white text-brand-900 text-center py-2 px-4 rounded-lg font-medium hover:bg-brand-50 transition-colors"
              >
                Получить консультацию
              </Link>
              {(settings.telegram || settings.whatsapp) && (
                <div className="flex gap-3 mt-2">
                  {settings.telegram && (
                    <a
                      href={settings.telegram}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-brand-50/80 hover:text-white underline"
                    >
                      Telegram
                    </a>
                  )}
                  {settings.whatsapp && (
                    <a
                      href={settings.whatsapp}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-brand-50/80 hover:text-white underline"
                    >
                      WhatsApp
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-brand-50/60">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} {settings.center_name}. Все права защищены.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Политика конфиденциальности
            </Link>
            <Link href="/consent" className="hover:text-white transition-colors">
              Согласие на обработку ПД
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}