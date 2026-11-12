"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/admin-api";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  Edit, Trash2, X, Loader2, Eye, EyeOff, Save, AlertCircle, ExternalLink, FileText, Plus,
} from "lucide-react";

interface Page {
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

const empty: Omit<Page, "id"> = {
  slug: "", title: "", h1: "", content: "",
  seo_title: "", seo_description: "",
  published: true, noindex: false,
};

export default function AdminPagesPage() {
  const [items, setItems] = useState<Page[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Page | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState<Omit<Page, "id">>(empty);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const load = async () => {
    try {
      const data = await adminFetch<Page[]>("/api/admin/pages");
      setItems(data || []);
    } catch { setItems([]); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => {
    setFormData(empty); setEditing(null); setIsCreating(true); setError("");
  };

  const openEdit = (p: Page) => {
    const { id, ...rest } = p;
    setFormData(rest);
    setEditing(p); setIsCreating(false); setError("");
  };

  const closeForm = () => { setEditing(null); setIsCreating(false); setError(""); };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault(); setError(""); setSaving(true);
    try {
      if (editing) {
        const updated = await adminFetch<Page>(`/api/admin/pages/${editing.id}`, {
          method: "PUT", body: JSON.stringify(formData),
        });
        setItems((prev) => prev.map((x) => (x.id === editing.id ? updated : x)));
      } else {
        const created = await adminFetch<Page>("/api/admin/pages", {
          method: "POST", body: JSON.stringify(formData),
        });
        setItems((prev) => [...prev, created]);
      }
      closeForm();
    } catch (err: any) { setError(err.message || "Ошибка"); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Удалить страницу?")) return;
    setDeletingId(id);
    try {
      await adminFetch(`/api/admin/pages/${id}`, { method: "DELETE" });
      setItems((prev) => prev.filter((x) => x.id !== id));
    } catch { alert("Не удалось удалить"); }
    finally { setDeletingId(null); }
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-serif text-brand-900 mb-2">Страницы</h1>
          <p className="text-graphite/70">Текстовые страницы сайта (политики, согласия и т.д.)</p>
        </div>
        <Button onClick={openCreate}>
          <Plus size={16} className="mr-2" /> Добавить страницу
        </Button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-gray-400 flex items-center justify-center gap-2">
            <Loader2 className="animate-spin" size={20} /> Загрузка...
          </div>
        ) : items.length === 0 ? (
          <div className="p-12 text-center text-gray-400">Пока нет страниц.</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {items.map((p) => (
              <div key={p.id} className="p-6 hover:bg-brand-milk transition-colors flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-50 text-brand-500 flex items-center justify-center flex-shrink-0">
                  <FileText size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap mb-1">
                    <span className="font-medium text-graphite">{p.title}</span>
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                      p.published ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"
                    }`}>
                      {p.published ? <Eye size={12} /> : <EyeOff size={12} />}
                      {p.published ? "Опубликована" : "Черновик"}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 font-mono">/pages/{p.slug}</p>
                  <a
                    href={`/pages/${p.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-brand-500 hover:underline inline-flex items-center gap-1 mt-1"
                  >
                    <ExternalLink size={12} /> Открыть на сайте
                  </a>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <button onClick={() => openEdit(p)} className="p-2 text-gray-400 hover:text-brand-500 hover:bg-brand-50 rounded-lg" title="Редактировать">
                    <Edit size={18} />
                  </button>
                  <button onClick={() => handleDelete(p.id)} disabled={deletingId === p.id}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg disabled:opacity-50" title="Удалить">
                    {deletingId === p.id ? <Loader2 className="animate-spin" size={18} /> : <Trash2 size={18} />}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {(editing || isCreating) && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center p-4 overflow-y-auto" onClick={closeForm}>
          <div className="bg-white rounded-2xl max-w-4xl w-full p-8 my-8 relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={closeForm} className="absolute top-4 right-4 p-2 text-gray-400 hover:text-graphite">
              <X size={20} />
            </button>

            <h2 className="text-2xl font-serif text-brand-900 mb-6">
              {editing ? "Редактировать страницу" : "Новая страница"}
            </h2>

            <form onSubmit={handleSave} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <Input label="Название *" placeholder="Политика конфиденциальности" required value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
                <Input label="Slug *" placeholder="privacy" required value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  disabled={!!editing} />
              </div>
              {editing && (
                <p className="text-xs text-gray-400 -mt-3">Slug нельзя изменить после создания (это URL страницы).</p>
              )}

              <Input label="Заголовок H1" placeholder="Оставьте пустым — будет использовано название" value={formData.h1}
                onChange={(e) => setFormData({ ...formData, h1: e.target.value })} />

                <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-graphite">
                    Содержимое страницы
                    </label>
                    <RichTextEditor
                    value={formData.content}
                    onChange={(html) => setFormData({ ...formData, content: html })}
                    />
                    <p className="text-xs text-gray-400">
                    Редактируйте как в Word: выделите текст и используйте кнопки на панели.
                    </p>
                </div>

              <div className="pt-4 border-t border-gray-100">
                <h3 className="text-sm font-semibold text-graphite mb-3">SEO</h3>
                <div className="space-y-4">
                  <Input label="SEO Title" placeholder="Title для поисковиков" value={formData.seo_title}
                    onChange={(e) => setFormData({ ...formData, seo_title: e.target.value })} />
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-graphite">SEO Description</label>
                    <textarea
                      className="w-full p-4 rounded-lg border border-gray-200 bg-white text-graphite min-h-[60px] resize-y focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                      placeholder="Description (до 160 символов)"
                      value={formData.seo_description}
                      onChange={(e) => setFormData({ ...formData, seo_description: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <label className="flex items-center gap-3 cursor-pointer p-3 rounded-lg border border-gray-200 hover:bg-brand-milk transition-colors">
                  <input type="checkbox" className="w-4 h-4 text-brand-500 rounded border-gray-300"
                    checked={formData.published}
                    onChange={(e) => setFormData({ ...formData, published: e.target.checked })} />
                  <span className="text-sm font-medium text-graphite">Опубликована</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer p-3 rounded-lg border border-gray-200 hover:bg-brand-milk transition-colors">
                  <input type="checkbox" className="w-4 h-4 text-brand-500 rounded border-gray-300"
                    checked={formData.noindex}
                    onChange={(e) => setFormData({ ...formData, noindex: e.target.checked })} />
                  <span className="text-sm font-medium text-graphite">Закрыть от индексации</span>
                </label>
              </div>

              {error && (
                <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 p-3 rounded-lg">
                  <AlertCircle size={18} /><span>{error}</span>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <Button type="submit" disabled={saving} size="lg">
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