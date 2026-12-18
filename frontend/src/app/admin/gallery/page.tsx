"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { adminFetch } from "@/lib/admin-api";
import { getImageUrl } from "@/lib/api-services";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { useConfirm } from "@/lib/confirm-context";
import {
  Plus, Edit, Trash2, X, Loader2, Save, AlertCircle, FolderPlus,
} from "lucide-react";

interface Category { id: number; slug: string; title: string; sort_order: number; }
interface Item { id: number; category_id: number; image: string; alt: string; sort_order: number; }

export default function AdminGalleryPage() {
  const [tab, setTab] = useState<"items" | "categories">("items");
  const [categories, setCategories] = useState<Category[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  const [catEditing, setCatEditing] = useState<Category | null>(null);
  const [catIsCreating, setCatIsCreating] = useState(false);
  const [catForm, setCatForm] = useState({ title: "", slug: "", sort_order: 0 });

  const [itemEditing, setItemEditing] = useState<Item | null>(null);
  const [itemIsCreating, setItemIsCreating] = useState(false);
  const [itemForm, setItemForm] = useState({ category_id: 0, image: "", alt: "", sort_order: 0 });

  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const confirmDialog = useConfirm();

  const load = async () => {
    try {
      const [cats, its] = await Promise.all([
        adminFetch<Category[]>("/api/admin/gallery/categories"),
        adminFetch<Item[]>("/api/admin/gallery/items"),
      ]);
      setCategories(cats || []);
      setItems(its || []);
    } catch { /* ignore */ }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const openCatCreate = () => {
    setCatForm({ title: "", slug: "", sort_order: categories.length });
    setCatEditing(null); setCatIsCreating(true); setError("");
  };
  const openCatEdit = (c: Category) => {
    setCatForm({ title: c.title, slug: c.slug, sort_order: c.sort_order });
    setCatEditing(c); setCatIsCreating(false); setError("");
  };
  const closeCat = () => { setCatEditing(null); setCatIsCreating(false); setError(""); };

  const saveCat = async (e: React.FormEvent) => {
    e.preventDefault(); setError(""); setSaving(true);
    try {
      if (catEditing) {
        const updated = await adminFetch<Category>(`/api/admin/gallery/categories/${catEditing.id}`, {
          method: "PUT", body: JSON.stringify(catForm),
        });
        setCategories((prev) => prev.map((x) => (x.id === catEditing.id ? updated : x)));
      } else {
        const created = await adminFetch<Category>("/api/admin/gallery/categories", {
          method: "POST", body: JSON.stringify(catForm),
        });
        setCategories((prev) => [...prev, created]);
      }
      closeCat();
    } catch (err: any) { setError(err.message || "Ошибка"); }
    finally { setSaving(false); }
  };

  const deleteCat = async (id: number) => {
    const ok = await confirmDialog({
      title: "Удалить категорию?",
      message: "Все фото внутри тоже удалятся. Это действие нельзя отменить.",
      confirmText: "Удалить",
      danger: true,
    });
    if (!ok) return;

    setDeletingId(id);
    try {
      await adminFetch(`/api/admin/gallery/categories/${id}`, { method: "DELETE" });
      setCategories((prev) => prev.filter((x) => x.id !== id));
      setItems((prev) => prev.filter((x) => x.category_id !== id));
    } catch {
      alert("Не удалось удалить");
    } finally {
      setDeletingId(null);
    }
  };

  const openItemCreate = () => {
    setItemForm({ category_id: categories[0]?.id || 0, image: "", alt: "", sort_order: items.length });
    setItemEditing(null); setItemIsCreating(true); setError("");
  };
  const openItemEdit = (i: Item) => {
    setItemForm({ category_id: i.category_id, image: i.image, alt: i.alt, sort_order: i.sort_order });
    setItemEditing(i); setItemIsCreating(false); setError("");
  };
  const closeItem = () => { setItemEditing(null); setItemIsCreating(false); setError(""); };

  const saveItem = async (e: React.FormEvent) => {
    e.preventDefault(); setError(""); setSaving(true);
    try {
      if (itemEditing) {
        const updated = await adminFetch<Item>(`/api/admin/gallery/items/${itemEditing.id}`, {
          method: "PUT", body: JSON.stringify(itemForm),
        });
        setItems((prev) => prev.map((x) => (x.id === itemEditing.id ? updated : x)));
      } else {
        const created = await adminFetch<Item>("/api/admin/gallery/items", {
          method: "POST", body: JSON.stringify(itemForm),
        });
        setItems((prev) => [...prev, created]);
      }
      closeItem();
    } catch (err: any) { setError(err.message || "Ошибка"); }
    finally { setSaving(false); }
  };

  const deleteItem = async (id: number) => {
    const ok = await confirmDialog({
      title: "Удалить фото?",
      message: "Это действие нельзя отменить.",
      confirmText: "Удалить",
      danger: true,
    });
    if (!ok) return;

    setDeletingId(id);
    try {
      await adminFetch(`/api/admin/gallery/items/${id}`, { method: "DELETE" });
      setItems((prev) => prev.filter((x) => x.id !== id));
    } catch {
      alert("Не удалось удалить");
    } finally {
      setDeletingId(null);
    }
  };

  const getCatTitle = (id: number) => categories.find((c) => c.id === id)?.title || "—";

  if (loading) {
    return (
      <div className="p-8 sm:p-12 text-center text-gray-400 flex items-center justify-center gap-2 text-sm">
        <Loader2 className="animate-spin" size={18} /> Загрузка...
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 sm:mb-6">
        <h1 className="text-xl sm:text-3xl font-serif text-brand-900 mb-1 sm:mb-2">Галерея</h1>
        <p className="text-xs sm:text-base text-graphite/70">Категории и фотографии центра</p>
      </div>

      <div className="flex gap-1 sm:gap-2 mb-4 sm:mb-6 border-b border-gray-100">
        <button
          onClick={() => setTab("items")}
          className={`px-3 sm:px-5 py-2 sm:py-3 text-xs sm:text-sm font-medium border-b-2 transition-colors ${
            tab === "items" ? "border-brand-500 text-brand-500" : "border-transparent text-gray-500 hover:text-graphite"
          }`}
        >
          Фото ({items.length})
        </button>
        <button
          onClick={() => setTab("categories")}
          className={`px-3 sm:px-5 py-2 sm:py-3 text-xs sm:text-sm font-medium border-b-2 transition-colors ${
            tab === "categories" ? "border-brand-500 text-brand-500" : "border-transparent text-gray-500 hover:text-graphite"
          }`}
        >
          Категории ({categories.length})
        </button>
      </div>

      {tab === "items" && (
        <>
          <div className="mb-4 sm:mb-6">
            <Button
              onClick={openItemCreate}
              disabled={categories.length === 0}
              className="h-9 px-3 text-xs sm:h-11 sm:px-6 sm:text-sm"
            >
              <Plus size={14} className="mr-1.5 sm:mr-2" /> Загрузить фото
            </Button>
            {categories.length === 0 && (
              <p className="text-xs sm:text-sm text-amber-600 mt-2">Сначала создайте хотя бы одну категорию.</p>
            )}
          </div>

          {items.length === 0 ? (
            <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 p-8 sm:p-12 text-center text-gray-400 text-sm">
              Пока нет фотографий.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4">
              {items.map((item) => (
                <div key={item.id} className="group relative bg-white rounded-lg sm:rounded-xl border border-gray-100 overflow-hidden">
                  <div className="aspect-square bg-gray-50 relative">
                    <Image
                      src={getImageUrl(item.image)}
                      alt={item.alt || "Фото"}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-2 sm:p-3">
                    <p className="text-[10px] sm:text-xs text-brand-500 font-medium mb-0.5 sm:mb-1">
                      {getCatTitle(item.category_id)}
                    </p>
                    <p className="text-[11px] sm:text-sm text-graphite line-clamp-1">{item.alt || "Без описания"}</p>
                  </div>
                  <div className="absolute top-1 right-1 sm:top-2 sm:right-2 flex gap-0.5 sm:gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => openItemEdit(item)}
                      className="p-1 sm:p-1.5 bg-white/90 rounded-md sm:rounded-lg text-gray-600 hover:text-brand-500 shadow"
                      title="Редактировать"
                    >
                      <Edit size={12} className="sm:hidden" />
                      <Edit size={16} className="hidden sm:block" />
                    </button>
                    <button
                      onClick={() => deleteItem(item.id)}
                      disabled={deletingId === item.id}
                      className="p-1 sm:p-1.5 bg-white/90 rounded-md sm:rounded-lg text-gray-600 hover:text-red-500 shadow disabled:opacity-50"
                      title="Удалить"
                    >
                      {deletingId === item.id ? (
                        <>
                          <Loader2 className="animate-spin sm:hidden" size={12} />
                          <Loader2 className="animate-spin hidden sm:block" size={16} />
                        </>
                      ) : (
                        <>
                          <Trash2 size={12} className="sm:hidden" />
                          <Trash2 size={16} className="hidden sm:block" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {tab === "categories" && (
        <>
          <div className="mb-4 sm:mb-6">
            <Button onClick={openCatCreate} className="h-9 px-3 text-xs sm:h-11 sm:px-6 sm:text-sm">
              <FolderPlus size={14} className="mr-1.5 sm:mr-2" /> Добавить
            </Button>
          </div>

          {categories.length === 0 ? (
            <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 p-8 sm:p-12 text-center text-gray-400 text-sm">
              Пока нет категорий.
            </div>
          ) : (
            <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 overflow-hidden divide-y divide-gray-100">
              {categories.map((c) => (
                <div key={c.id} className="p-3 sm:p-4 flex items-center justify-between gap-2 hover:bg-brand-milk transition-colors">
                  <div className="min-w-0">
                    <p className="font-medium text-graphite text-sm sm:text-base truncate">{c.title}</p>
                    <p className="text-[11px] sm:text-sm text-gray-500 font-mono truncate">{c.slug}</p>
                  </div>
                  <div className="flex items-center gap-0.5 sm:gap-1 flex-shrink-0">
                    <button
                      onClick={() => openCatEdit(c)}
                      className="p-1.5 sm:p-2 text-gray-400 hover:text-brand-500 hover:bg-brand-50 rounded-lg"
                    >
                      <Edit size={14} />
                    </button>
                    <button
                      onClick={() => deleteCat(c.id)}
                      disabled={deletingId === c.id}
                      className="p-1.5 sm:p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg disabled:opacity-50"
                    >
                      {deletingId === c.id ? <Loader2 className="animate-spin" size={14} /> : <Trash2 size={14} />}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Модалка категории — без закрытия по клику вне */}
      {(catEditing || catIsCreating) && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center p-2 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-xl sm:rounded-2xl max-w-full sm:max-w-md w-full p-4 sm:p-8 my-2 sm:my-8 relative">
            <button
              onClick={closeCat}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1.5 sm:p-2 text-gray-400 hover:text-graphite"
            >
              <X size={18} />
            </button>
            <h2 className="text-lg sm:text-2xl font-serif text-brand-900 mb-4 sm:mb-6 pr-8">
              {catEditing ? "Редактировать" : "Новая категория"}
            </h2>
            <form onSubmit={saveCat} className="space-y-4 sm:space-y-5">
              <Input
                label="Название *"
                required
                value={catForm.title}
                onChange={(e) => setCatForm({ ...catForm, title: e.target.value })}
              />
              <Input
                label="Slug (необязательно)"
                placeholder="сгенерируется"
                value={catForm.slug}
                onChange={(e) => setCatForm({ ...catForm, slug: e.target.value })}
              />
              <Input
                label="Порядок"
                type="number"
                value={catForm.sort_order}
                onChange={(e) => setCatForm({ ...catForm, sort_order: parseInt(e.target.value) || 0 })}
              />
              {error && (
                <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 p-3 rounded-lg">
                  <AlertCircle size={16} /><span>{error}</span>
                </div>
              )}
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-3 pt-2">
                <Button
                  type="submit"
                  disabled={saving}
                  className="h-8 px-3 text-xs sm:h-11 sm:px-6 sm:text-sm"
                >
                  {saving ? (
                    <><Loader2 className="animate-spin mr-1" size={13} /> Сохранение</>
                  ) : (
                    <><Save size={13} className="mr-1" /> Сохранить</>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={closeCat}
                  className="h-8 px-3 text-xs sm:h-11 sm:px-6 sm:text-sm"
                >
                  Отмена
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Модалка фото — без закрытия по клику вне */}
      {(itemEditing || itemIsCreating) && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center p-2 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-xl sm:rounded-2xl max-w-full sm:max-w-2xl w-full p-4 sm:p-8 my-2 sm:my-8 relative">
            <button
              onClick={closeItem}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1.5 sm:p-2 text-gray-400 hover:text-graphite"
            >
              <X size={18} />
            </button>
            <h2 className="text-lg sm:text-2xl font-serif text-brand-900 mb-4 sm:mb-6 pr-8">
              {itemEditing ? "Редактировать фото" : "Новое фото"}
            </h2>
            <form onSubmit={saveItem} className="space-y-4 sm:space-y-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-graphite">Категория *</label>
                <select
                  className="w-full h-10 sm:h-12 px-3 sm:px-4 rounded-lg border border-gray-200 bg-white text-graphite text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                  value={itemForm.category_id}
                  required
                  onChange={(e) => setItemForm({ ...itemForm, category_id: parseInt(e.target.value) })}
                >
                  <option value={0} disabled>Выберите категорию</option>
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                </select>
              </div>

              <ImageUploader
                label="Фотография *"
                value={itemForm.image}
                onChange={(url) => setItemForm({ ...itemForm, image: url })}
              />

              <Input
                label="Описание (alt)"
                placeholder="Например: Жилая комната"
                value={itemForm.alt}
                onChange={(e) => setItemForm({ ...itemForm, alt: e.target.value })}
              />

              <Input
                label="Порядок"
                type="number"
                value={itemForm.sort_order}
                onChange={(e) => setItemForm({ ...itemForm, sort_order: parseInt(e.target.value) || 0 })}
              />

              {error && (
                <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 p-3 rounded-lg">
                  <AlertCircle size={16} /><span>{error}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-1.5 sm:gap-3 pt-2">
                <Button
                  type="submit"
                  disabled={saving}
                  className="h-8 px-3 text-xs sm:h-11 sm:px-6 sm:text-sm"
                >
                  {saving ? (
                    <><Loader2 className="animate-spin mr-1" size={13} /> Сохранение</>
                  ) : (
                    <><Save size={13} className="mr-1" /> Сохранить</>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={closeItem}
                  className="h-8 px-3 text-xs sm:h-11 sm:px-6 sm:text-sm"
                >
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