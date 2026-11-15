const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export interface NewsPost {
  id: number;
  slug: string;
  title: string;
  h1: string;
  excerpt: string;
  content: string;
  cover_image: string;
  seo_title: string;
  seo_description: string;
  published: boolean;
  published_at: string | null;
  created_at: string;
}

export async function fetchNews(): Promise<NewsPost[]> {
  try {
    const res = await fetch(`${API_URL}/api/news`, { next: { revalidate: 60 } });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export async function fetchNewsBySlug(slug: string): Promise<NewsPost | null> {
  try {
    const res = await fetch(`${API_URL}/api/news/${slug}`, { next: { revalidate: 60 } });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}