"use client";

import { useEffect, useState } from "react";
import { adminFetch, getToken } from "@/lib/admin-api";
import { getImageUrl } from "@/lib/api-services";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  Plus, Edit, Trash2, X, Loader2, Save, AlertCircle, FileText, Upload,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

interface Doc {
  id: number;
  title: string;
  file: string;
  description: string;
  sort_order: number;
}

const empty: Omit<Doc, "id"> = {
  title: "", file: "", description: "", sort_order: 0,
};

export default function AdminDocumentsPage() {
  const [items, setItems] = useState<Doc[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Doc | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState<Omit<Doc, "id">>(empty);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);

  const load = async () => {
    try {
      const data = await adminFetch<Doc[]>("/api/documents");
      setItems(data || []);
    } catch { setItems([]); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => {
    setFormData(empty); setEditing(null); setIsCreating(true); setError("");
  };

  const openEdit = (d: Doc) => {
    setFormData({
      title: d.title, file: d.file,
      description: d.description, sort_order: d.sort_order,
    });
    setEditing(d); setIsCreating(false); setError("");
  };

  const closeForm = () => { setEditing(null); setIsCreating(false); setError(""); };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const token = getToken();
      const res = await fetch(`${API_URL}/api/admin/upload`, {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: fd,
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Ошибка загрузки");
      }
      const data = await res.json();
      setFormData((prev) => ({ ...prev, file: data.url }));
    } catch (err: any) {
      setError(err.message || "Не удалось загрузить файл");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault(); setError(""); setSaving(true);
    try {
      if (editing) {
        const updated = await adminFetch<Doc>(`/api/admin/documents/${editing.id}`, {
          method: "PUT", body: JSON.stringify(formData),
        });
        setItems((prev) => prev.map((x) => (x.id === editing.id ? updated : x)));
      } else {
        const created = await adminFetch<Doc>("/api/admin/documents", {
          method: "POST", body: JSON.stringify(formData),
        });
        setItems((prev) => [...prev, created]);
      }
      closeForm();
    } catch (err: any) { setError(err.message || "Ошибка"); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Удалить документ?")) return;
    setDeletingId(id);
    try {
      await adminFetch(`/api/admin/documents/${id}`, { method: "DELETE" });
      setItems((prev) => prev.filter((x) => x.id !== id));
    } catch { alert("Не удалось удалить"); }
    finally { setDeletingId(null); }
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-serif text-brand-900 mb-2">Документы</h1>
          <p className="text-graphite/70">Лицензии, свидетельства и разрешительные документы</p>
        </div>
        <Button onClick={openCreate}>
          <Plus size={16} className="mr-2" /> Добавить документ
        </Button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-gray-400 flex items-center justify-center gap-2">
            <Loader2 className="animate-spin" size={20} /> Загрузка...
          </div>
        ) : items.length === 0 ? (
          <div className="p-12 text-center text-gray-400">Пока нет документов.</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {items.map((d) => (
              <div key={d.id} className="p-6 hover:bg-brand-milk transition-colors flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-50 text-brand-500 flex items-center justify-center flex-shrink-0">
                  <FileText size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-graphite">{d.title}</p>
                  {d.description && (
                    <p className="text-sm text-gray-500 mt-1">{d.description}</p>
                  )}
                  <a
                    href={getImageUrl(d.file)}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-brand-500 hover:underline mt-1 inline-block"
                  >
                    {d.file}
                  </a>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <button onClick={() => openEdit(d)} className="p-2 text-gray-400 hover:text-brand-500 hover:bg-brand-50 rounded-lg" title="Редактировать">
                    <Edit size={18} />
                  </button>
                  <button onClick={() => handleDelete(d.id)} disabled={deletingId === d.id}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg disabled:opacity-50" title="Удалить">
                    {deletingId === d.id ? <Loader2 className="animate-spin" size={18} /> : <Trash2 size={18} />}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {(editing || isCreating) && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center p-4 overflow-y-auto" onClick={closeForm}>
          <div className="bg-white rounded-2xl max-w-2xl w-full p-8 my-8 relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={closeForm} className="absolute top-4 right-4 p-2 text-gray-400 hover:text-graphite">
              <X size={20} />
            </button>

            <h2 className="text-2xl font-serif text-brand-900 mb-6">
              {editing ? "Редактировать документ" : "Новый документ"}
            </h2>

            <form onSubmit={handleSave} className="space-y-5">
              <Input label="Название *" placeholder="Лицензия на медицинскую деятельность" required value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })} />

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-graphite">Описание</label>
                <textarea className="w-full p-4 rounded-lg border border-gray-200 bg-white text-graphite min-h-[80px] resize-y focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                  placeholder="Номер лицензии, дата выдачи, кем выдана..." value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-graphite">Файл (PDF или изображение) *</label>
                <div className="flex items-center gap-3">
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-graphite hover:bg-brand-50 hover:border-brand-300 transition-colors cursor-pointer">
                    {uploading ? (
                      <><Loader2 className="animate-spin" size={16} /> Загрузка...</>
                    ) : (
                      <><Upload size={16} /> Загрузить файл</>
                    )}
                    <input
                      type="file"
                      accept=".pdf,image/jpeg,image/png,image/webp"
                      onChange={handleFileUpload}
                      className="hidden"
                      disabled={uploading}
                    />
                  </label>
                  {formData.file && (
                    <a href={getImageUrl(formData.file)} target="_blank" rel="noreferrer"
                      className="text-sm text-brand-500 hover:underline truncate">
                      {formData.file.split("/").pop()}
                    </a>
                  )}
                </div>
                <p className="text-xs text-gray-400">PDF, JPG, PNG, WebP. Максимум 20 МБ.</p>
              </div>

              <Input label="Порядок сортировки" type="number" value={formData.sort_order}
                onChange={(e) => setFormData({ ...formData, sort_order: parseInt(e.target.value) || 0 })} />

              {error && (
                <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 p-3 rounded-lg">
                  <AlertCircle size={18} /><span>{error}</span>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <Button type="submit" disabled={saving || !formData.file} size="lg">
                  {saving ? <><Loader2 className="animate-spin mr-2" size={20} /> Сохранение...</> : <><Save size={18} className="mr-2" /> Сохранить</>}
                </Button>
                <Button type="button" variant="outline" onClick={closeForm} size="lg">Отмена</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}