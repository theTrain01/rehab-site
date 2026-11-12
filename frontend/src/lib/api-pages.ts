const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export interface Page {
  id: number;
  slug: string;
  title: string;
  h1: string;
  content: string;
  seo_title: string;
  seo_description: string;
  published: boolean;
  noindex: boolean;
}

export async function fetchPage(slug: string): Promise<Page | null> {
  try {
    const res = await fetch(`${API_URL}/api/pages/${slug}`, {
      next: { revalidate: 0 },
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function fetchAllPages(): Promise<Page[]> {
    try {
      // Получаем список всех страниц (публичный роут должен отдавать только опубликованные)
      const res = await fetch(`${API_URL}/api/pages`, {
        next: { revalidate: 0 },
      });
      if (!res.ok) return [];
      return res.json();
    } catch {
      return [];
    }
  }