const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export interface FaqItem {
  id: number;
  category_id: number;
  question: string;
  answer: string;
  sort_order: number;
  published: boolean;
}

export interface FaqCategory {
  id: number;
  slug: string;
  title: string;
  sort_order: number;
}

export interface FaqCategoryWithItems {
  id: number;
  slug: string;
  title: string;
  items: FaqItem[];
}

export async function fetchFaq(): Promise<FaqCategoryWithItems[]> {
  const res = await fetch(`${API_URL}/api/faq`, { next: { revalidate: 60 } });
  if (!res.ok) return [];
  return res.json();
}

// Для главной — плоский список вопросов (без категорий)
export async function fetchFaqFlat(): Promise<FaqItem[]> {
  const categories = await fetchFaq();
  const flat: FaqItem[] = [];
  for (const cat of categories) {
    flat.push(...cat.items);
  }
  return flat;
}