"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/config";
import type { SiteSettings } from "@/lib/api-settings";
import { Button } from "@/components/ui/Button";
import { Menu, X, Phone } from "lucide-react";

export function Header({ settings }: { settings: SiteSettings }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isLinkActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? "bg-white/95 backdrop-blur-md shadow-sm py-2.5 sm:py-3"
          : "bg-transparent py-3 sm:py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex flex-col items-start group">
          <span className="text-xl sm:text-2xl font-serif font-bold text-brand-500 tracking-tight leading-none group-hover:text-brand-900 transition-colors">
            {settings.center_name}
          </span>
          <span className="text-[9px] sm:text-[10px] tracking-widest text-gray-500 mt-0.5 sm:mt-1 uppercase">
            {settings.center_subname}
          </span>
        </Link>

        {/* Десктопное меню — с 1280px */}
        <nav className="hidden xl:flex items-center gap-8">
          {siteConfig.nav.map((item) => {
            const active = isLinkActive(item.href);
            return (
              <Link
                key={item.title}
                href={item.href}
                className={`text-sm transition-colors relative link-underline ${
                  active
                    ? "text-brand-500 font-semibold"
                    : "text-graphite font-medium hover:text-brand-500"
                }`}
              >
                {item.title}
                {active && (
                  <span className="absolute -bottom-1.5 left-0 w-full h-0.5 bg-brand-500 rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Контакты — с 1280px */}
        <div className="hidden xl:flex items-center gap-6">
          <a
            href={settings.phone_href}
            className="flex items-center gap-2 font-semibold text-graphite hover:text-brand-500 transition-colors whitespace-nowrap"
          >
            <Phone size={18} className="text-brand-500" />
            {settings.phone}
          </a>
          <Button
            onClick={() =>
              document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Получить консультацию
          </Button>
        </div>

        {/* Бургер — до 1280px */}
        <button
          className="xl:hidden p-1.5 text-graphite"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Меню"
        >
          {isMobileMenuOpen ? (
            <X size={24} className="sm:hidden" />
          ) : (
            <Menu size={24} className="sm:hidden" />
          )}
          {isMobileMenuOpen ? (
            <X size={28} className="hidden sm:block" />
          ) : (
            <Menu size={28} className="hidden sm:block" />
          )}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="xl:hidden absolute top-full left-0 w-full bg-white border-t shadow-xl max-h-[calc(100vh-60px)] overflow-y-auto flex flex-col px-4 sm:px-6 py-4 sm:py-6">
          <nav className="flex flex-col gap-0 flex-1">
            {siteConfig.nav.map((item) => {
              const active = isLinkActive(item.href);
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-base sm:text-lg font-medium border-b border-gray-100 py-2.5 sm:py-3 transition-colors ${
                    active ? "text-brand-500" : "text-graphite hover:text-brand-500"
                  }`}
                >
                  {item.title}
                </Link>
              );
            })}
          </nav>
          <div className="mt-5 sm:mt-8 flex flex-col gap-3 sm:gap-4">
            <a
              href={settings.phone_href}
              className="flex items-center gap-2 text-lg sm:text-xl font-bold text-graphite"
            >
              <Phone size={20} className="sm:hidden text-brand-500" />
              <Phone size={24} className="hidden sm:block text-brand-500" />
              {settings.phone}
            </a>
            <Button
              onClick={() => {
                setIsMobileMenuOpen(false);
                document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full"
              size="sm"
            >
              Получить консультацию
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}