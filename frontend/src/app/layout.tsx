import type { Metadata } from "next";
import { Manrope, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingElements } from "@/components/layout/FloatingElements";
import { fetchSettings } from "@/lib/api-settings";
import { SettingsProvider } from "@/lib/settings-context";

const manrope = Manrope({ subsets: ["latin", "cyrillic"], variable: "--font-manrope" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: "Центр реабилитации DeNAL",
  description: "Комплексная помощь, поддержка и создание условий для восстановления.",
};

async function LayoutContent({ children }: { children: React.ReactNode }) {
  const settings = await fetchSettings();

  return (
    <SettingsProvider settings={settings}>
      <Header settings={settings} />
      <main className="flex-grow pt-24 lg:pt-28 bg-white text-graphite">
        {children}
      </main>
      <Footer settings={settings} />
      <FloatingElements settings={settings} />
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