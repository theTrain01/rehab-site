import Link from "next/link";
import { siteConfig } from "@/lib/config";
import type { SiteSettings } from "@/lib/api-settings";
import type { Page } from "@/lib/api-pages";

export function Footer({
  settings,
  pages,
}: {
  settings: SiteSettings;
  pages: Page[];
}) {
  const additionalPages = pages.filter(
    (p) => p.slug !== "privacy" && p.slug !== "consent"
  );

  return (
    <footer className="bg-brand-900 text-white pt-10 sm:pt-14 lg:pt-16 pb-6 sm:pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10 mb-8 sm:mb-12">
          {/* Колонка 1: Информация */}
          <div>
            <div className="flex flex-col mb-3 sm:mb-4">
              <span className="text-2xl sm:text-3xl font-serif font-bold text-white">
                {settings.center_name}
              </span>
              <span className="text-[10px] tracking-widest text-brand-50/70 mt-1 uppercase">
                {settings.center_subname}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-brand-50/80 leading-relaxed mb-4">
              {settings.center_description}
            </p>
            <div className="text-[11px] sm:text-xs text-brand-50/60 leading-relaxed space-y-1">
              <p>
                Благотворительный Фонд реабилитации и профилактики наркомании,
                алкоголизма и игровой зависимости «Денал» (Мужество)
              </p>
              <p>ОГРН: 1210600004647</p>
            </div>
          </div>

          {/* Колонка 2: Навигация */}
          <div>
            <h4 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4 text-white">
              Навигация
            </h4>
            <ul className="space-y-2 sm:space-y-3">
              {siteConfig.footerNav.map((item) => (
                <li key={item.title}>
                  <Link
                    href={item.href}
                    className="text-xs sm:text-sm text-brand-50/80 hover:text-white transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Колонка 3: Контакты */}
          <div>
            <h4 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4 text-white">
              Контакты
            </h4>
            <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-brand-50/80">
              <li>
                <a
                  href={settings.phone_href}
                  className="hover:text-white transition-colors block font-medium text-sm sm:text-base text-white"
                >
                  {settings.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:text-white transition-colors break-all"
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
            <h4 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4 text-white">
              Обратная связь
            </h4>
            <p className="text-xs sm:text-sm text-brand-50/80 mb-3 sm:mb-4">
              Оставьте заявку, и мы свяжемся с вами в ближайшее время.
            </p>
            <div className="flex flex-col gap-2 sm:gap-3">
              <Link
                href="/#contact-form"
                className="bg-white text-brand-900 text-center py-2 px-4 rounded-lg text-sm sm:text-base font-medium hover:bg-brand-50 transition-colors"
              >
                Получить консультацию
              </Link>
              {(settings.telegram || settings.whatsapp) && (
                <div className="flex gap-3 mt-1 sm:mt-2">
                  {settings.telegram && (
                    <a
                      href={settings.telegram}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs sm:text-sm text-brand-50/80 hover:text-white underline"
                    >
                      Telegram
                    </a>
                  )}
                  {settings.whatsapp && (
                    <a
                      href={settings.whatsapp}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs sm:text-sm text-brand-50/80 hover:text-white underline"
                    >
                      WhatsApp
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-5 sm:pt-8 flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6 text-xs sm:text-sm text-brand-50/70">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} БФ «Денал» (Мужество). Все права защищены.
          </p>
          <div className="flex flex-wrap gap-x-4 sm:gap-x-6 md:gap-x-8 gap-y-2 justify-center md:justify-end">
            <Link href="/documents" className="hover:text-white transition-colors">
              Документы
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Политика конфиденциальности
            </Link>
            <Link href="/consent" className="hover:text-white transition-colors">
              Согласие на обработку ПД
            </Link>
            {additionalPages.map((page) => (
              <Link
                key={page.id}
                href={`/pages/${page.slug}`}
                className="hover:text-white transition-colors"
              >
                {page.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}