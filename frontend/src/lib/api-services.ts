const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export interface Service {
  id: number;
  slug: string;
  title: string;
  h1: string;
  short_desc: string;
  content: string;
  image: string;
  seo_title: string;
  seo_description: string;
  published: boolean;
  sort_order: number;
}

export async function fetchServices(): Promise<Service[]> {
  const res = await fetch(`${API_URL}/api/services`, {
    next: { revalidate: 60 }, // кэш на 60 секунд
  });
  if (!res.ok) return [];
  return res.json();
}

export async function fetchServiceBySlug(slug: string): Promise<Service | null> {
  const res = await fetch(`${API_URL}/api/services/${slug}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) return null;
  return res.json();
}

// Хелпер для получения URL картинки (для локальных /images/... и /uploads/...)
export function getImageUrl(path: string): string {
  if (!path) return "/images/service-placeholder.svg";
  if (path.startsWith("http")) return path;
  return path; // /images/... или /uploads/... — оба работают через rewrite
}