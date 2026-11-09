const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export interface Specialist {
  id: number;
  slug: string;
  name: string;
  position: string;
  education: string;
  qualification: string;
  experience: string;
  specialization: string;
  bio: string;
  photo: string;
  seo_title: string;
  seo_description: string;
  published: boolean;
  sort_order: number;
}

export async function fetchSpecialists(): Promise<Specialist[]> {
  const res = await fetch(`${API_URL}/api/specialists`, { next: { revalidate: 60 } });
  if (!res.ok) return [];
  return res.json();
}

export async function fetchSpecialistBySlug(slug: string): Promise<Specialist | null> {
  const res = await fetch(`${API_URL}/api/specialists/${slug}`, { next: { revalidate: 60 } });
  if (!res.ok) return null;
  return res.json();
}