const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export interface GalleryItem {
  id: number;
  category_id: number;
  image: string;
  alt: string;
  sort_order: number;
}

export interface GalleryCategory {
  id: number;
  slug: string;
  title: string;
  sort_order: number;
}

export interface GalleryCategoryWithItems {
  id: number;
  slug: string;
  title: string;
  items: GalleryItem[];
}

export async function fetchGallery(): Promise<GalleryCategoryWithItems[]> {
  try {
    const res = await fetch(`${API_URL}/api/gallery`, {
      next: { revalidate: 0 },
    });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}