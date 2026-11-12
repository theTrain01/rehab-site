import type { Metadata } from "next";
import { Manrope, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { FloatingElements } from "@/components/layout/FloatingElements";
import { fetchSettings } from "@/lib/api-settings";
import { fetchAllPages } from "@/lib/api-pages";
import { SettingsProvider } from "@/lib/settings-context";
import { PagesProvider } from "@/lib/pages-context";

const manrope = Manrope({ subsets: ["latin", "cyrillic"], variable: "--font-manrope" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  // metadataBase обязателен для корректных canonical и OG URL
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Центр реабилитации DeNAL",
    template: "%s — Центр DeNAL", // Шаблон для внутренних страниц
  },
  description: "Комплексная помощь, поддержка и создание условий для восстановления.",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "/",
    siteName: "Центр реабилитации DeNAL",
    title: "Центр реабилитации DeNAL",
    description: "Комплексная помощь, поддержка и создание условий для восстановления.",
    images: [
      {
        url: "/images/og-default.jpg", // Сюда нужно будет положить картинку 1200x630
        width: 1200,
        height: 630,
        alt: "Центр реабилитации DeNAL",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};
async function LayoutContent({ children }: { children: React.ReactNode }) {
  const settings = await fetchSettings();
  const pages = await fetchAllPages();

  return (
    <SettingsProvider settings={settings}>
      <PagesProvider pages={pages}>
        <Header settings={settings} />
        <main className="flex-grow pt-24 lg:pt-28 bg-white text-graphite">
          {children}
        </main>
        <Footer settings={settings} pages={pages} />
        <CookieBanner />
        <FloatingElements settings={settings} />
      </PagesProvider>
    </SettingsProvider>
  );
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${manrope.variable} ${cormorant.variable}`}>
      <body className="font-sans flex flex-col min-h-screen bg-white text-graphite">
        <LayoutContent>{children}</LayoutContent>
      </body>
    </html>
  );
}