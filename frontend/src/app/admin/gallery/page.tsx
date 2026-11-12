"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { adminFetch } from "@/lib/admin-api";
import { getImageUrl } from "@/lib/api-services";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ImageUploader } from "@/components/admin/ImageUploader";
import {
  Plus, Edit, Trash2, X, Loader2, Save, AlertCircle, FolderPlus, Image as ImageIcon,
} from "lucide-react";

interface Category { id: number; slug: string; title: string; sort_order: number; }
interface Item { id: number; category_id: number; image: string; alt: string; sort_order: number; }

export default function AdminGalleryPage() {
  const [tab, setTab] = useState<"items" | "categories">("items");
  const [categories, setCategories] = useState<Category[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  // Модалка категории
  const [catEditing, setCatEditing] = useState<Category | null>(null);
  const [catIsCreating, setCatIsCreating] = useState(false);
  const [catForm, setCatForm] = useState({ title: "", slug: "", sort_order: 0 });

  // Модалка фото
  const [itemEditing, setItemEditing] = useState<Item | null>(null);
  const [itemIsCreating, setItemIsCreating] = useState(false);
  const [itemForm, setItemForm] = useState({ category_id: 0, image: "", alt: "", sort_order: 0 });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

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

  // --- Категории ---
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
    if (!confirm("Удалить категорию? Все фото внутри тоже удалятся.")) return;
    try {
      await adminFetch(`/api/admin/gallery/categories/${id}`, { method: "DELETE" });
      setCategories((prev) => prev.filter((x) => x.id !== id));
      setItems((prev) => prev.filter((x) => x.category_id !== id));
    } catch { alert("Не удалось удалить"); }
  };

  // --- Фото ---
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
    if (!confirm("Удалить фото?")) return;
    try {
      await adminFetch(`/api/admin/gallery/items/${id}`, { method: "DELETE" });
      setItems((prev) => prev.filter((x) => x.id !== id));
    } catch { alert("Не удалось удалить"); }
  };

  const getCatTitle = (id: number) => categories.find((c) => c.id === id)?.title || "—";

  if (loading) {
    return <div className="p-12 text-center text-gray-400 flex items-center justify-center gap-2"><Loader2 className="animate-spin" size={20} /> Загрузка...</div>;
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-serif text-brand-900 mb-2">Галерея</h1>
        <p className="text-graphite/70">Категории и фотографии центра</p>
      </div>

      <div className="flex gap-2 mb-6 border-b border-gray-100">
        <button onClick={() => setTab("items")}
          className={`px-5 py-3 text-sm font-medium border-b-2 transition-colors ${
            tab === "items" ? "border-brand-500 text-brand-500" : "border-transparent text-gray-500 hover:text-graphite"
          }`}>
          Фотографии ({items.length})
        </button>
        <button onClick={() => setTab("categories")}
          className={`px-5 py-3 text-sm font-medium border-b-2 transition-colors ${
            tab === "categories" ? "border-brand-500 text-brand-500" : "border-transparent text-gray-500 hover:text-graphite"
          }`}>
          Категории ({categories.length})
        </button>
      </div>

      {tab === "items" && (
        <>
          <div className="mb-6">
            <Button onClick={openItemCreate} disabled={categories.length === 0}>
              <Plus size={16} className="mr-2" /> Загрузить фото
            </Button>
            {categories.length === 0 && (
              <p className="text-sm text-amber-600 mt-2">Сначала создайте хотя бы одну категорию.</p>
            )}
          </div>

          {items.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center text-gray-400">
              Пока нет фотографий.
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {items.map((item) => (
                <div key={item.id} className="group relative bg-white rounded-xl border border-gray-100 overflow-hidden">
                  <div className="aspect-square bg-gray-50 relative">
                    <Image
                      src={getImageUrl(item.image)}
                      alt={item.alt || "Фото"}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-xs text-brand-500 font-medium mb-1">{getCatTitle(item.category_id)}</p>
                    <p className="text-sm text-graphite line-clamp-1">{item.alt || "Без описания"}</p>
                  </div>
                  <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => openItemEdit(item)} className="p-1.5 bg-white/90 rounded-lg text-gray-600 hover:text-brand-500 shadow" title="Редактировать">
                      <Edit size={16} />
                    </button>
                    <button onClick={() => deleteItem(item.id)} className="p-1.5 bg-white/90 rounded-lg text-gray-600 hover:text-red-500 shadow" title="Удалить">
                      <Trash2 size={16} />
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
          <div className="mb-6">
            <Button onClick={openCatCreate}>
              <FolderPlus size={16} className="mr-2" /> Добавить категорию
            </Button>
          </div>

          {categories.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center text-gray-400">
              Пока нет категорий.
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden divide-y divide-gray-100">
              {categories.map((c) => (
                <div key={c.id} className="p-4 flex items-center justify-between hover:bg-brand-milk transition-colors">
                  <div>
                    <p className="font-medium text-graphite">{c.title}</p>
                    <p className="text-sm text-gray-500 font-mono">{c.slug}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button onClick={() => openCatEdit(c)} className="p-2 text-gray-400 hover:text-brand-500 hover:bg-brand-50 rounded-lg" title="Редактировать">
                      <Edit size={18} />
                    </button>
                    <button onClick={() => deleteCat(c.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg" title="Удалить">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Модалка категории */}
      {(catEditing || catIsCreating) && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center p-4 overflow-y-auto" onClick={closeCat}>
          <div className="bg-white rounded-2xl max-w-md w-full p-8 my-8 relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={closeCat} className="absolute top-4 right-4 p-2 text-gray-400 hover:text-graphite"><X size={20} /></button>
            <h2 className="text-2xl font-serif text-brand-900 mb-6">{catEditing ? "Редактировать" : "Новая категория"}</h2>
            <form onSubmit={saveCat} className="space-y-5">
              <Input label="Название *" required value={catForm.title}
                onChange={(e) => setCatForm({ ...catForm, title: e.target.value })} />
              <Input label="Slug (необязательно)" placeholder="оставьте пустым — сгенерируется" value={catForm.slug}
                onChange={(e) => setCatForm({ ...catForm, slug: e.target.value })} />
              <Input label="Порядок" type="number" value={catForm.sort_order}
                onChange={(e) => setCatForm({ ...catForm, sort_order: parseInt(e.target.value) || 0 })} />
              {error && <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 p-3 rounded-lg"><AlertCircle size={18} /><span>{error}</span></div>}
              <div className="flex gap-3 pt-2">
                <Button type="submit" disabled={saving} size="lg">
                  {saving ? <><Loader2 className="animate-spin mr-2" size={20} />...</> : <><Save size={18} className="mr-2" /> Сохранить</>}
                </Button>
                <Button type="button" variant="outline" onClick={closeCat} size="lg">Отмена</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Модалка фото */}
      {(itemEditing || itemIsCreating) && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center p-4 overflow-y-auto" onClick={closeItem}>
          <div className="bg-white rounded-2xl max-w-2xl w-full p-8 my-8 relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={closeItem} className="absolute top-4 right-4 p-2 text-gray-400 hover:text-graphite"><X size={20} /></button>
            <h2 className="text-2xl font-serif text-brand-900 mb-6">{itemEditing ? "Редактировать фото" : "Новое фото"}</h2>
            <form onSubmit={saveItem} className="space-y-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-graphite">Категория *</label>
                <select className="w-full h-12 px-4 rounded-lg border border-gray-200 bg-white text-graphite focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                  value={itemForm.category_id} required
                  onChange={(e) => setItemForm({ ...itemForm, category_id: parseInt(e.target.value) })}>
                  <option value={0} disabled>Выберите категорию</option>
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                </select>
              </div>

              <ImageUploader
                label="Фотография *"
                value={itemForm.image}
                onChange={(url) => setItemForm({ ...itemForm, image: url })}
              />

              <Input label="Описание (alt)" placeholder="Например: Жилая комната" value={itemForm.alt}
                onChange={(e) => setItemForm({ ...itemForm, alt: e.target.value })} />

              <Input label="Порядок" type="number" value={itemForm.sort_order}
                onChange={(e) => setItemForm({ ...itemForm, sort_order: parseInt(e.target.value) || 0 })} />

              {error && <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 p-3 rounded-lg"><AlertCircle size={18} /><span>{error}</span></div>}
              <div className="flex gap-3 pt-2">
                <Button type="submit" disabled={saving} size="lg">
                  {saving ? <><Loader2 className="animate-spin mr-2" size={20} />...</> : <><Save size={18} className="mr-2" /> Сохранить</>}
                </Button>
                <Button type="button" variant="outline" onClick={closeItem} size="lg">Отмена</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}