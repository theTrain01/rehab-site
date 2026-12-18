const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export interface SiteSettings {
  center_name: string;
  center_subname: string;
  center_description: string;
  phone: string;
  phone_href: string;
  email: string;
  address: string;
  work_hours: string;
  telegram: string;
  whatsapp: string;
  // Реквизиты организации
  legal_name: string;
  inn: string;
  kpp: string;
  legal_address: string;
}

export const DEFAULT_SETTINGS: SiteSettings = {
  center_name: "DeNAL",
  center_subname: "ЦЕНТР РЕАБИЛИТАЦИИ",
  center_description:
    "DeNAL — центр реабилитации, ориентированный на комплексную помощь, поддержку и создание условий для восстановления.",
  phone: "+7 (999) 000-00-00",
  phone_href: "tel:+79990000000",
  email: "info@denal.ru",
  address: "г. Москва, ул. Примерная, д. 1",
  work_hours: "Пн-Вс: 08:00 - 20:00",
  telegram: "https://t.me/denal_rehab",
  whatsapp: "https://wa.me/79990000000",
  // Реквизиты организации
  legal_name: 'ООО "ДЕНАЛ" (МУЖЕСТВО)',
  inn: "0600013890",
  kpp: "060001001",
  legal_address: "386001, Респ Ингушетия, г Магас, ул Б.Зязикова, д 9",
};

export async function fetchSettings(): Promise<SiteSettings> {
  try {
    const res = await fetch(`${API_URL}/api/settings`, {
      cache: "no-store",
    });
    if (!res.ok) return DEFAULT_SETTINGS;
    const data = await res.json();
    return { ...DEFAULT_SETTINGS, ...data };
  } catch {
    return DEFAULT_SETTINGS;
  }
}