const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export interface Document {
  id: number;
  title: string;
  file: string;
  description: string;
  sort_order: number;
}

export async function fetchDocuments(): Promise<Document[]> {
  try {
    const res = await fetch(`${API_URL}/api/documents`, {
      next: { revalidate: 0 },
    });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

// Проверка: PDF или картинка
export function isPdf(file: string): boolean {
  return file.toLowerCase().endsWith(".pdf");
}