const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export interface Program {
  id: number;
  slug: string;
  title: string;
  h1: string;
  short_desc: string;
  content: string;
  duration: string;
  image: string;
  seo_title: string;
  seo_description: string;
  published: boolean;
  sort_order: number;
}

export async function fetchPrograms(): Promise<Program[]> {
  const res = await fetch(`${API_URL}/api/programs`, { next: { revalidate: 60 } });
  if (!res.ok) return [];
  return res.json();
}

export async function fetchProgramBySlug(slug: string): Promise<Program | null> {
  const res = await fetch(`${API_URL}/api/programs/${slug}`, { next: { revalidate: 60 } });
  if (!res.ok) return null;
  return res.json();
}
