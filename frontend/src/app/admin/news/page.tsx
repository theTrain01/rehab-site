"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/admin-api";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import {
  Plus, Edit, Trash2, X, Loader2, Eye, EyeOff, Save, AlertCircle, RefreshCw, ExternalLink,
} from "lucide-react";
import { useConfirm } from "@/lib/confirm-context";
interface NewsPost {
  id: number;
  slug: string;
  title: string;
  h1: string;
  excerpt: string;
  content: string;
  cover_image: string;
  seo_title: string;
  seo_description: string;
  published: boolean;
  published_at: string | null;
  created_at: string;
}

const empty: Omit<NewsPost, "id" | "published_at" | "created_at"> = {
  slug: "", title: "", h1: "", excerpt: "", content: "",
  cover_image: "", seo_title: "", seo_description: "", published: false,
};

export default function AdminNewsPage() {
  const [items, setItems] = useState<NewsPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<NewsPost | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const confirmDialog = useConfirm();

  const load = async () => {
    try {
      const data = await adminFetch<NewsPost[]>("/api/admin/news");
      setItems(data || []);
    } catch { setItems([]); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => {
    setFormData(empty); setEditing(null); setIsCreating(true); setError("");
  };
  const openEdit = (p: NewsPost) => {
    setFormData({
      slug: p.slug, title: p.title, h1: p.h1, excerpt: p.excerpt,
      content: p.content, cover_image: p.cover_image,
      seo_title: p.seo_title, seo_description: p.seo_description,
      published: p.published,
    });
    setEditing(p); setIsCreating(false); setError("");
  };
  const closeForm = () => { setEditing(null); setIsCreating(false); setError(""); };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault(); setError(""); setSaving(true);
    try {
      if (editing) {
        const updated = await adminFetch<NewsPost>(`/api/admin/news/${editing.id}`, {
          method: "PUT", body: JSON.stringify(formData),
        });
        setItems((prev) => prev.map((x) => (x.id === editing.id ? updated : x)));
      } else {
        const created = await adminFetch<NewsPost>("/api/admin/news", {
          method: "POST", body: JSON.stringify(formData),
        });
        setItems((prev) => [created, ...prev]);
      }
      closeForm();
    } catch (err: any) { setError(err.message || "Ошибка сохранения"); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: number) => {
    const ok = await confirmDialog({
      title: "Удалить статью?",
      message: "Это действие нельзя отменить.",
      confirmText: "Удалить",
      danger: true,
    });
    if (!ok) return;

    setDeletingId(id);
    try {
      await adminFetch(`/api/admin/news/${id}`, { method: "DELETE" });
      setItems((prev) => prev.filter((x) => x.id !== id));
    } catch {
      alert("Не удалось удалить");
    } finally {
      setDeletingId(null);
    }
  };

  const slugify = (text: string) => {
    const translit: Record<string, string> = {
      "а": "a", "б": "b", "в": "v", "г": "g", "д": "d", "е": "e", "ё": "yo",
      "ж": "zh", "з": "z", "и": "i", "й": "y", "к": "k", "л": "l", "м": "m",
      "н": "n", "о": "o", "п": "p", "р": "r", "с": "s", "т": "t", "у": "u",
      "ф": "f", "х": "kh", "ц": "ts", "ч": "ch", "ш": "sh", "щ": "shch",
      "ъ": "", "ы": "y", "ь": "", "э": "e", "ю": "yu", "я": "ya",
    };
    return text.toLowerCase().split("").map((c) => translit[c] ?? c).join("")
      .replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/--+/g, "-")
      .replace(/^-+|-+$/g, "").trim();
  };

  const regenerateSlug = () => {
    if (!formData.title.trim()) { setError("Сначала заполните заголовок"); return; }
    setError("");
    setFormData({ ...formData, slug: slugify(formData.title) });
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5 sm:mb-8">
        <div>
          <h1 className="text-xl sm:text-3xl font-serif text-brand-900 mb-1 sm:mb-2">Новости</h1>
          <p className="text-xs sm:text-base text-graphite/70">Статьи и публикации</p>
        </div>
        <Button onClick={openCreate} className="h-9 px-3 text-xs sm:h-11 sm:px-6 sm:text-sm self-start sm:self-auto">
          <Plus size={14} className="mr-1.5 sm:mr-2" /> Добавить
        </Button>
      </div>

      <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-8 sm:p-12 text-center text-gray-400 flex items-center justify-center gap-2 text-sm">
            <Loader2 className="animate-spin" size={18} /> Загрузка...
          </div>
        ) : items.length === 0 ? (
          <div className="p-8 sm:p-12 text-center text-gray-400 text-sm">Пока нет статей.</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {items.map((p) => (
              <div key={p.id} className="p-3.5 sm:p-6 hover:bg-brand-milk transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-start gap-2.5 sm:gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 sm:gap-3 flex-wrap mb-1">
                      <span className="font-medium text-graphite text-sm sm:text-base truncate">{p.title}</span>
                      <span className={`inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-medium ${
                        p.published ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"
                      }`}>
                        {p.published ? <Eye size={10} /> : <EyeOff size={10} />}
                        {p.published ? "Опубликована" : "Черновик"}
                      </span>
                    </div>
                    <p className="text-[11px] sm:text-sm text-gray-500 font-mono truncate">/news/{p.slug}</p>
                    {p.published && p.published_at && (
                      <p className="text-[10px] sm:text-xs text-gray-400 mt-1">
                        {new Date(p.published_at).toLocaleDateString("ru-RU")}
                      </p>
                    )}
                    {p.published && (
                      <a
                        href={`/news/${p.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[10px] sm:text-xs text-brand-500 hover:underline inline-flex items-center gap-1 mt-1"
                      >
                        <ExternalLink size={10} /> Открыть на сайте
                      </a>
                    )}
                  </div>
                  <div className="flex items-center gap-0.5 sm:gap-1 flex-shrink-0 self-end sm:self-start">
                    <button onClick={() => openEdit(p)} className="p-1.5 sm:p-2 text-gray-400 hover:text-brand-500 hover:bg-brand-50 rounded-lg" title="Редактировать">
                      <Edit size={14} />
                    </button>
                    <button onClick={() => handleDelete(p.id)} disabled={deletingId === p.id}
                      className="p-1.5 sm:p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg disabled:opacity-50" title="Удалить">
                      {deletingId === p.id ? <Loader2 className="animate-spin" size={14} /> : <Trash2 size={14} />}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {(editing || isCreating) && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center p-2 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-xl sm:rounded-2xl max-w-full sm:max-w-4xl w-full p-4 sm:p-8 my-2 sm:my-8 relative">
            <button onClick={closeForm} className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1.5 sm:p-2 text-gray-400 hover:text-graphite">
              <X size={18} />
            </button>

            <h2 className="text-lg sm:text-2xl font-serif text-brand-900 mb-4 sm:mb-6 pr-8">
              {editing ? "Редактировать статью" : "Новая статья"}
            </h2>

            <form onSubmit={handleSave} className="space-y-4 sm:space-y-5">
              <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                <Input label="Заголовок *" placeholder="Советы по восстановлению после травм" required
                  value={formData.title}
                  onChange={(e) => {
                    const title = e.target.value;
                    setFormData({ ...formData, title, h1: formData.h1 || title, slug: editing ? formData.slug : slugify(title) });
                  }} />
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-graphite">URL (slug) *</label>
                  <div className="flex gap-2">
                    <input type="text" required placeholder="sovety-po-vosstanovleniyu" value={formData.slug}
                      onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                      className="flex-1 min-w-0 h-10 sm:h-12 px-3 sm:px-4 rounded-lg border border-gray-200 bg-white text-graphite font-mono text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500" />
                    <button type="button" onClick={regenerateSlug}
                      className="h-10 sm:h-12 px-2.5 sm:px-4 rounded-lg border border-brand-500 text-brand-500 hover:bg-brand-50 flex items-center gap-1 sm:gap-2 text-xs sm:text-sm font-medium whitespace-nowrap">
                      <RefreshCw size={14} />
                      <span className="hidden sm:inline">Сгенерировать</span>
                    </button>
                  </div>
                </div>
              </div>

              <Input label="Заголовок H1" placeholder="Оставьте пустым — будет использован заголовок"
                value={formData.h1}
                onChange={(e) => setFormData({ ...formData, h1: e.target.value })} />

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-graphite">Краткое описание (excerpt)</label>
                <textarea className="w-full p-3 sm:p-4 rounded-lg border border-gray-200 bg-white text-graphite text-sm min-h-[70px] sm:min-h-[80px] resize-y focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                  placeholder="Краткое описание для карточки в списке (1–2 предложения)"
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })} />
              </div>

              <ImageUploader label="Обложка статьи" value={formData.cover_image}
                onChange={(url) => setFormData({ ...formData, cover_image: url })} />

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-graphite">Содержимое статьи</label>
                <RichTextEditor
                  value={formData.content}
                  onChange={(html) => setFormData({ ...formData, content: html })}
                />
                <p className="text-[10px] sm:text-xs text-gray-400">
                  Форматирование как в Word: заголовки, списки, ссылки.
                </p>
              </div>

              <div className="pt-3 sm:pt-4 border-t border-gray-100">
                <h3 className="text-sm font-semibold text-graphite mb-2 sm:mb-3">SEO</h3>
                <div className="space-y-3 sm:space-y-4">
                  <Input label="SEO Title" placeholder="Title для поисковиков" value={formData.seo_title}
                    onChange={(e) => setFormData({ ...formData, seo_title: e.target.value })} />
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-graphite">SEO Description</label>
                    <textarea className="w-full p-3 sm:p-4 rounded-lg border border-gray-200 bg-white text-graphite text-sm min-h-[50px] sm:min-h-[60px] resize-y focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                      placeholder="Description (до 160 символов)"
                      value={formData.seo_description}
                      onChange={(e) => setFormData({ ...formData, seo_description: e.target.value })} />
                  </div>
                </div>
              </div>

              <label className="flex items-center gap-2.5 sm:gap-3 cursor-pointer p-2.5 sm:p-3 rounded-lg border border-gray-200 hover:bg-brand-milk transition-colors">
                <input type="checkbox" className="w-4 h-4 text-brand-500 rounded border-gray-300"
                  checked={formData.published}
                  onChange={(e) => setFormData({ ...formData, published: e.target.checked })} />
                <span className="text-xs sm:text-sm font-medium text-graphite">Опубликовать на сайте</span>
              </label>

              {error && (
                <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 p-3 rounded-lg">
                  <AlertCircle size={16} /><span>{error}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-1.5 sm:gap-3 pt-3 sm:pt-4">
                <Button type="submit" disabled={saving} className="h-8 px-3 text-xs sm:h-11 sm:px-6 sm:text-sm">
                  {saving ? <><Loader2 className="animate-spin mr-1" size={13} /> Сохранение</> : <><Save size={13} className="mr-1" /> Сохранить</>}
                </Button>
                <Button type="button" variant="outline" onClick={closeForm} className="h-8 px-3 text-xs sm:h-11 sm:px-6 sm:text-sm">
                  Отмена
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}