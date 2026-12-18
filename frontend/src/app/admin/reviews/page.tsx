"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/admin-api";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  Plus, Edit, Trash2, X, Loader2, Eye, EyeOff, Save, AlertCircle, Star,
} from "lucide-react";
import { useConfirm } from "@/lib/confirm-context";

interface Review {
  id: number;
  author: string;
  text: string;
  rating: number;
  photo: string;
  published: boolean;
  published_at: string | null;
  created_at: string;
}

const empty: Omit<Review, "id" | "published_at" | "created_at"> = {
  author: "", text: "", rating: 5, photo: "", published: false,
};

export default function AdminReviewsPage() {
  const [items, setItems] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Review | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const confirmDialog = useConfirm();

  const load = async () => {
    try {
      const data = await adminFetch<Review[]>("/api/admin/reviews");
      setItems(data || []);
    } catch { setItems([]); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => { setFormData(empty); setEditing(null); setIsCreating(true); setError(""); };
  const openEdit = (r: Review) => {
    setFormData({ author: r.author, text: r.text, rating: r.rating, photo: r.photo, published: r.published });
    setEditing(r); setIsCreating(false); setError("");
  };
  const closeForm = () => { setEditing(null); setIsCreating(false); setError(""); };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault(); setError(""); setSaving(true);
    try {
      if (editing) {
        const updated = await adminFetch<Review>(`/api/admin/reviews/${editing.id}`, {
          method: "PUT", body: JSON.stringify(formData),
        });
        setItems((prev) => prev.map((x) => (x.id === editing.id ? updated : x)));
      } else {
        const created = await adminFetch<Review>("/api/admin/reviews", {
          method: "POST", body: JSON.stringify(formData),
        });
        setItems((prev) => [created, ...prev]);
      }
      closeForm();
    } catch (err: any) { setError(err.message || "Ошибка сохранения"); }
    finally { setSaving(false); }
  };

  const togglePublish = async (review: Review) => {
    try {
      const updated = await adminFetch<Review>(`/api/admin/reviews/${review.id}`, {
        method: "PUT",
        body: JSON.stringify({ ...review, published: !review.published }),
      });
      setItems((prev) => prev.map((x) => (x.id === review.id ? updated : x)));
    } catch { alert("Не удалось изменить статус"); }
  };

  const handleDelete = async (id: number) => {
    const ok = await confirmDialog({
      title: "Удалить отзыв?",
      message: "Это действие нельзя отменить.",
      confirmText: "Удалить",
      danger: true,
    });
    if (!ok) return;
    setDeletingId(id);
    try {
      await adminFetch(`/api/admin/reviews/${id}`, { method: "DELETE" });
      setItems((prev) => prev.filter((x) => x.id !== id));
    } catch { alert("Не удалось удалить"); }
    finally { setDeletingId(null); }
  };

  const pendingCount = items.filter((r) => !r.published).length;

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5 sm:mb-8">
        <div>
          <h1 className="text-xl sm:text-3xl font-serif text-brand-900 mb-1 sm:mb-2">Отзывы</h1>
          <p className="text-xs sm:text-base text-graphite/70">
            Модерация и управление отзывами
            {pendingCount > 0 && (
              <span className="ml-1.5 sm:ml-2 inline-flex items-center px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-medium bg-amber-50 text-amber-700">
                {pendingCount} на модерации
              </span>
            )}
          </p>
        </div>
        <Button onClick={openCreate} size="sm" className="self-start sm:self-auto">
          <Plus size={14} className="mr-1.5 sm:mr-2" />
          <span className="text-xs sm:text-sm">Добавить</span>
        </Button>
      </div>

      <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-8 sm:p-12 text-center text-gray-400 flex items-center justify-center gap-2 text-sm">
            <Loader2 className="animate-spin" size={18} /> Загрузка...
          </div>
        ) : items.length === 0 ? (
          <div className="p-8 sm:p-12 text-center text-gray-400 text-sm">Пока нет отзывов.</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {items.map((r) => (
              <div key={r.id} className="p-3.5 sm:p-6 hover:bg-brand-milk transition-colors">
                {/* Мобилка: колонка. Десктоп: строка */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5 sm:gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 sm:gap-3 mb-1.5 sm:mb-2 flex-wrap">
                      <span className="font-semibold text-graphite text-sm sm:text-base">{r.author}</span>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: r.rating }).map((_, i) => (
                          <Star key={i} size={11} className="fill-amber-400 text-amber-400 sm:hidden" />
                        ))}
                        {Array.from({ length: r.rating }).map((_, i) => (
                          <Star key={i} size={14} className="hidden sm:block fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <span className={`inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-medium ${
                        r.published ? "bg-green-50 text-green-700" : "bg-amber-50 text-amber-700"
                      }`}>
                        {r.published ? <Eye size={10} /> : <EyeOff size={10} />}
                        {r.published ? "Опубликован" : "На модерации"}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600 line-clamp-2">{r.text}</p>
                    <p className="text-[10px] sm:text-xs text-gray-400 mt-1.5 sm:mt-2">
                      {new Date(r.created_at).toLocaleString("ru-RU")}
                    </p>
                  </div>

                  {/* Кнопки — на мобилке отдельная строка снизу справа */}
                  <div className="flex items-center gap-1 flex-shrink-0 self-end sm:self-start">
                    <button onClick={() => togglePublish(r)}
                      className={`p-1.5 sm:p-2 rounded-lg transition-colors ${
                        r.published
                          ? "text-green-600 hover:bg-green-50"
                          : "text-amber-600 hover:bg-amber-50"
                      }`}
                      title={r.published ? "Снять с публикации" : "Опубликовать"}>
                      {r.published ? <Eye size={14} /> : <EyeOff size={14} />}
                    </button>
                    <button onClick={() => openEdit(r)}
                      className="p-1.5 sm:p-2 text-gray-400 hover:text-brand-500 hover:bg-brand-50 rounded-lg" title="Редактировать">
                      <Edit size={14} />
                    </button>
                    <button onClick={() => handleDelete(r.id)} disabled={deletingId === r.id}
                      className="p-1.5 sm:p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg disabled:opacity-50" title="Удалить">
                      {deletingId === r.id ? <Loader2 className="animate-spin" size={14} /> : <Trash2 size={14} />}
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
          <div className="bg-white rounded-xl sm:rounded-2xl max-w-full sm:max-w-2xl w-full p-4 sm:p-8 my-2 sm:my-8 relative">
            <button onClick={closeForm} className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1.5 sm:p-2 text-gray-400 hover:text-graphite">
              <X size={18} />
            </button>

            <h2 className="text-lg sm:text-2xl font-serif text-brand-900 mb-4 sm:mb-6 pr-8">
              {editing ? "Редактировать отзыв" : "Новый отзыв"}
            </h2>

            <form onSubmit={handleSave} className="space-y-4 sm:space-y-5">
              <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                <Input label="Автор *" placeholder="Елена М." required value={formData.author}
                  onChange={(e) => setFormData({ ...formData, author: e.target.value })} />
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-graphite">Рейтинг</label>
                  <select className="w-full h-10 sm:h-12 px-3 sm:px-4 rounded-lg border border-gray-200 bg-white text-graphite text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                    value={formData.rating}
                    onChange={(e) => setFormData({ ...formData, rating: parseInt(e.target.value) })}>
                    <option value={5}>5 звёзд</option>
                    <option value={4}>4 звезды</option>
                    <option value={3}>3 звезды</option>
                    <option value={2}>2 звезды</option>
                    <option value={1}>1 звезда</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-graphite">Текст отзыва *</label>
                <textarea className="w-full p-3 sm:p-4 rounded-lg border border-gray-200 bg-white text-graphite text-sm min-h-[110px] sm:min-h-[140px] resize-y focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                  placeholder="Текст отзыва..." required value={formData.text}
                  onChange={(e) => setFormData({ ...formData, text: e.target.value })} />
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

              <div className="flex flex-wrap gap-2 sm:gap-3 pt-3 sm:pt-4">
                <Button type="submit" disabled={saving} size="sm" className="sm:h-11 sm:px-6">
                  {saving ? <><Loader2 className="animate-spin mr-1.5" size={16} /> Сохранение...</> : <><Save size={16} className="mr-1.5" /> Сохранить</>}
                </Button>
                <Button type="button" variant="outline" onClick={closeForm} size="sm" className="sm:h-11 sm:px-6">Отмена</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}