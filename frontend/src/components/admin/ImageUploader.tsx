"use client";

import { useRef, useState } from "react";
import { getToken } from "@/lib/admin-api";
import { Upload, Loader2, X } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

interface ImageUploaderProps {
  label?: string;
  value: string;
  onChange: (url: string) => void;
}

export function ImageUploader({ label = "Изображение", value, onChange }: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const token = getToken();
      const res = await fetch(`${API_URL}/api/admin/upload`, {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({ error: "Ошибка загрузки" }));
        throw new Error(data.error || "Ошибка загрузки");
      }

      const data = await res.json();
      onChange(data.url);
    } catch (err: any) {
      setError(err.message || "Не удалось загрузить файл");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const previewUrl = value
    ? value.startsWith("http") || value.startsWith("/images")
      ? value
      : `${API_URL}${value}`
    : "";

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-graphite">{label}</label>
      <div className="flex items-start gap-4">
        {/* Превью */}
        <div className="w-32 h-24 rounded-lg border border-gray-200 bg-gray-50 overflow-hidden flex-shrink-0 flex items-center justify-center relative">
          {previewUrl ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={previewUrl} alt="Превью" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => onChange("")}
                className="absolute top-1 right-1 w-6 h-6 bg-white/90 rounded-full flex items-center justify-center text-gray-500 hover:text-red-500 shadow"
                title="Удалить фото"
              >
                <X size={14} />
              </button>
            </>
          ) : (
            <span className="text-xs text-gray-400">Нет фото</span>
          )}
        </div>

        {/* Кнопка загрузки */}
        <div className="flex-1">
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/svg+xml,image/gif"
            onChange={handleUpload}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-graphite hover:bg-brand-50 hover:border-brand-300 transition-colors disabled:opacity-50"
          >
            {uploading ? (
              <><Loader2 className="animate-spin" size={16} /> Загрузка...</>
            ) : (
              <><Upload size={16} /> Загрузить фото</>
            )}
          </button>
          <p className="text-xs text-gray-400 mt-2">JPG, PNG, WebP, SVG, GIF. Максимум 5 МБ.</p>
          {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
        </div>
      </div>
    </div>
  );
}