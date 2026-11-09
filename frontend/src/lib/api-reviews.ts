const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export interface Review {
  id: number;
  author: string;
  text: string;
  rating: number;
  photo: string;
  published: boolean;
  published_at: string | null;
  created_at: string;
}

export async function fetchReviews(): Promise<Review[]> {
  const res = await fetch(`${API_URL}/api/reviews`, { next: { revalidate: 60 } });
  if (!res.ok) return [];
  return res.json();
}