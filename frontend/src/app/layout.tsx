import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { FloatingElements } from "@/components/layout/FloatingElements";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { fetchSettings } from "@/lib/api-settings";
import { fetchAllPages } from "@/lib/api-pages";
import { SettingsProvider } from "@/lib/settings-context";
import { PagesProvider } from "@/lib/pages-context";

const nunito = localFont({
  src: [
    { path: "./fonts/nunito-sans-v19-cyrillic_latin-regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/nunito-sans-v19-cyrillic_latin-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/nunito-sans-v19-cyrillic_latin-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-nunito",
  display: "swap",
});

const lora = localFont({
  src: [
    { path: "./fonts/lora-v37-cyrillic_latin-regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/lora-v37-cyrillic_latin-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/lora-v37-cyrillic_latin-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/lora-v37-cyrillic_latin-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-lora",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Центр реабилитации DeNAL",
    template: "%s — Центр DeNAL",
  },
  description: "Комплексная помощь, поддержка и создание условий для восстановления.",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "/",
    siteName: "Центр реабилитации DeNAL",
    title: "Центр реабилитации DeNAL",
    description: "Комплексная помощь, поддержка и создание условий для восстановления.",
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
        <ScrollProgress />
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
    <html lang="ru" className={`${nunito.variable} ${lora.variable}`}>
      <body className="font-sans flex flex-col min-h-screen bg-white text-graphite">
        <LayoutContent>{children}</LayoutContent>
      </body>
    </html>
  );
}