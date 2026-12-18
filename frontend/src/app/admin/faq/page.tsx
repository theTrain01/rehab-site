"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/admin-api";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  Plus, Edit, Trash2, X, Loader2, Eye, EyeOff, Save, AlertCircle, FolderPlus,
} from "lucide-react";
import { useConfirm } from "@/lib/confirm-context";

interface Category { id: number; slug: string; title: string; sort_order: number; }
interface Item { id: number; category_id: number; question: string; answer: string; sort_order: number; published: boolean; }

export default function AdminFaqPage() {
  const [tab, setTab] = useState<"categories" | "items">("items");
  const [categories, setCategories] = useState<Category[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  const [catEditing, setCatEditing] = useState<Category | null>(null);
  const [catIsCreating, setCatIsCreating] = useState(false);
  const [catForm, setCatForm] = useState({ slug: "", title: "", sort_order: 0 });

  const [itemEditing, setItemEditing] = useState<Item | null>(null);
  const [itemIsCreating, setItemIsCreating] = useState(false);
  const [itemForm, setItemForm] = useState({ category_id: 0, question: "", answer: "", sort_order: 0, published: true });
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const confirmDialog = useConfirm();

  const load = async () => {
    try {
      const [cats, its] = await Promise.all([
        adminFetch<Category[]>("/api/admin/faq/categories"),
        adminFetch<Item[]>("/api/admin/faq/items"),
      ]);
      setCategories(cats || []);
      setItems(its || []);
    } catch { /* ignore */ }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const openCatCreate = () => {
    setCatForm({ slug: "", title: "", sort_order: categories.length });
    setCatEditing(null); setCatIsCreating(true); setError("");
  };
  const openCatEdit = (c: Category) => {
    setCatForm({ slug: c.slug, title: c.title, sort_order: c.sort_order });
    setCatEditing(c); setCatIsCreating(false); setError("");
  };
  const closeCat = () => { setCatEditing(null); setCatIsCreating(false); setError(""); };

  const saveCat = async (e: React.FormEvent) => {
    e.preventDefault(); setError(""); setSaving(true);
    try {
      if (catEditing) {
        const updated = await adminFetch<Category>(`/api/admin/faq/categories/${catEditing.id}`, {
          method: "PUT", body: JSON.stringify(catForm),
        });
        setCategories((prev) => prev.map((x) => (x.id === catEditing.id ? updated : x)));
      } else {
        const created = await adminFetch<Category>("/api/admin/faq/categories", {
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
      message: "Все вопросы внутри тоже удалятся. Это действие нельзя отменить.",
      confirmText: "Удалить",
      danger: true,
    });
    if (!ok) return;

    setDeletingId(id);
    try {
      await adminFetch(`/api/admin/faq/categories/${id}`, { method: "DELETE" });
      setCategories((prev) => prev.filter((x) => x.id !== id));
      setItems((prev) => prev.filter((x) => x.category_id !== id));
    } catch {
      alert("Не удалось удалить");
    } finally {
      setDeletingId(null);
    }
  };
  const openItemCreate = () => {
    setItemForm({ category_id: categories[0]?.id || 0, question: "", answer: "", sort_order: items.length, published: true });
    setItemEditing(null); setItemIsCreating(true); setError("");
  };
  const openItemEdit = (i: Item) => {
    setItemForm({ category_id: i.category_id, question: i.question, answer: i.answer, sort_order: i.sort_order, published: i.published });
    setItemEditing(i); setItemIsCreating(false); setError("");
  };
  const closeItem = () => { setItemEditing(null); setItemIsCreating(false); setError(""); };

  const saveItem = async (e: React.FormEvent) => {
    e.preventDefault(); setError(""); setSaving(true);
    try {
      if (itemEditing) {
        const updated = await adminFetch<Item>(`/api/admin/faq/items/${itemEditing.id}`, {
          method: "PUT", body: JSON.stringify(itemForm),
        });
        setItems((prev) => prev.map((x) => (x.id === itemEditing.id ? updated : x)));
      } else {
        const created = await adminFetch<Item>("/api/admin/faq/items", {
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
      title: "Удалить вопрос?",
      message: "Это действие нельзя отменить.",
      confirmText: "Удалить",
      danger: true,
    });
    if (!ok) return;

    setDeletingId(id);
    try {
      await adminFetch(`/api/admin/faq/items/${id}`, { method: "DELETE" });
      setItems((prev) => prev.filter((x) => x.id !== id));
    } catch {
      alert("Не удалось удалить");
    } finally {
      setDeletingId(null);
    }
  };

  const getCatTitle = (id: number) => categories.find((c) => c.id === id)?.title || "—";

  if (loading) {
    return <div className="p-8 sm:p-12 text-center text-gray-400 flex items-center justify-center gap-2 text-sm"><Loader2 className="animate-spin" size={18} /> Загрузка...</div>;
  }

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
        <div>
          <h1 className="text-xl sm:text-3xl font-serif text-brand-900 mb-1 sm:mb-2">FAQ</h1>
          <p className="text-xs sm:text-base text-graphite/70">Категории и вопросы</p>
        </div>
      </div>

      <div className="flex gap-1 sm:gap-2 mb-4 sm:mb-6 border-b border-gray-100">
        <button onClick={() => setTab("items")}
          className={`px-3 sm:px-5 py-2 sm:py-3 text-xs sm:text-sm font-medium border-b-2 transition-colors ${
            tab === "items" ? "border-brand-500 text-brand-500" : "border-transparent text-gray-500 hover:text-graphite"
          }`}>
          Вопросы ({items.length})
        </button>
        <button onClick={() => setTab("categories")}
          className={`px-3 sm:px-5 py-2 sm:py-3 text-xs sm:text-sm font-medium border-b-2 transition-colors ${
            tab === "categories" ? "border-brand-500 text-brand-500" : "border-transparent text-gray-500 hover:text-graphite"
          }`}>
          Категории ({categories.length})
        </button>
      </div>

      {tab === "items" && (
        <>
          <div className="mb-4 sm:mb-6">
            <Button onClick={openItemCreate} disabled={categories.length === 0} size="sm" className="sm:h-11 sm:px-6">
              <Plus size={14} className="mr-1.5 sm:mr-2" /> Добавить вопрос
            </Button>
            {categories.length === 0 && (
              <p className="text-xs sm:text-sm text-amber-600 mt-2">Сначала создайте категорию.</p>
            )}
          </div>

          <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 overflow-hidden">
            {items.length === 0 ? (
              <div className="p-8 sm:p-12 text-center text-gray-400 text-sm">Пока нет вопросов.</div>
            ) : (
              <div className="divide-y divide-gray-100">
                {items.map((i) => (
                  <div key={i.id} className="p-3.5 sm:p-6 hover:bg-brand-milk transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5 sm:gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 sm:gap-3 mb-1.5 sm:mb-2 flex-wrap">
                          <span className="text-[10px] sm:text-xs font-medium px-1.5 sm:px-2 py-0.5 rounded-full bg-brand-50 text-brand-700">
                            {getCatTitle(i.category_id)}
                          </span>
                          <span className={`inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-medium ${
                            i.published ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"
                          }`}>
                            {i.published ? <Eye size={10} /> : <EyeOff size={10} />}
                            {i.published ? "Опубликован" : "Скрыт"}
                          </span>
                        </div>
                        <p className="font-medium text-graphite mb-1 text-sm sm:text-base">{i.question}</p>
                        <p className="text-xs sm:text-sm text-gray-500 line-clamp-2">{i.answer}</p>
                      </div>
                      <div className="flex items-center gap-1 flex-shrink-0 self-end sm:self-start">
                        <button onClick={() => openItemEdit(i)} className="p-1.5 sm:p-2 text-gray-400 hover:text-brand-500 hover:bg-brand-50 rounded-lg" title="Редактировать">
                          <Edit size={14} />
                        </button>
                        <button
                          onClick={() => deleteItem(i.id)}
                          disabled={deletingId === i.id}
                          className="p-1.5 sm:p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg disabled:opacity-50"
                          title="Удалить"
                        >
                          {deletingId === i.id ? <Loader2 className="animate-spin" size={14} /> : <Trash2 size={14} />}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {tab === "categories" && (
        <>
          <div className="mb-4 sm:mb-6">
            <Button onClick={openCatCreate} size="sm" className="sm:h-11 sm:px-6">
              <FolderPlus size={14} className="mr-1.5 sm:mr-2" /> Добавить
            </Button>
          </div>
          <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 overflow-hidden">
            {categories.length === 0 ? (
              <div className="p-8 sm:p-12 text-center text-gray-400 text-sm">Пока нет категорий.</div>
            ) : (
              <div className="divide-y divide-gray-100">
                {categories.map((c) => (
                  <div key={c.id} className="p-3.5 sm:p-6 hover:bg-brand-milk transition-colors flex items-center justify-between gap-2 sm:gap-4">
                    <div className="min-w-0">
                      <p className="font-medium text-graphite text-sm sm:text-base truncate">{c.title}</p>
                      <p className="text-[11px] sm:text-sm text-gray-500 font-mono truncate">{c.slug}</p>
                    </div>
                    <div className="flex items-center gap-0.5 sm:gap-1 flex-shrink-0">
                      <button onClick={() => openCatEdit(c)} className="p-1.5 sm:p-2 text-gray-400 hover:text-brand-500 hover:bg-brand-50 rounded-lg" title="Редактировать">
                        <Edit size={14} />
                      </button>
                      <button
                        onClick={() => deleteCat(c.id)}
                        disabled={deletingId === c.id}
                        className="p-1.5 sm:p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg disabled:opacity-50"
                        title="Удалить"
                      >
                        {deletingId === c.id ? <Loader2 className="animate-spin" size={14} /> : <Trash2 size={14} />}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {/* Модалка категории */}
      {(catEditing || catIsCreating) && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center p-2 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-xl sm:rounded-2xl max-w-full sm:max-w-md w-full p-4 sm:p-8 my-2 sm:my-8 relative">
            <button onClick={closeCat} className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1.5 sm:p-2 text-gray-400 hover:text-graphite"><X size={18} /></button>
            <h2 className="text-lg sm:text-2xl font-serif text-brand-900 mb-4 sm:mb-6 pr-8">{catEditing ? "Редактировать категорию" : "Новая категория"}</h2>
            <form onSubmit={saveCat} className="space-y-4 sm:space-y-5">
              <Input label="Название *" required value={catForm.title}
                onChange={(e) => setCatForm({ ...catForm, title: e.target.value })} />
              <Input label="Порядок" type="number" value={catForm.sort_order}
                onChange={(e) => setCatForm({ ...catForm, sort_order: parseInt(e.target.value) || 0 })} />
              {error && <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 p-3 rounded-lg"><AlertCircle size={16} /><span>{error}</span></div>}
              <div className="flex flex-wrap gap-2 sm:gap-3 pt-2">
                <Button type="submit" disabled={saving} size="sm" className="sm:h-11 sm:px-6">
                  {saving ? <><Loader2 className="animate-spin mr-1.5" size={16} />...</> : <><Save size={16} className="mr-1.5" /> Сохранить</>}
                </Button>
                <Button type="button" variant="outline" onClick={closeCat} size="sm" className="sm:h-11 sm:px-6">Отмена</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Модалка вопроса */}
      {(itemEditing || itemIsCreating) && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center p-2 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-xl sm:rounded-2xl max-w-full sm:max-w-2xl w-full p-4 sm:p-8 my-2 sm:my-8 relative">
            <button onClick={closeItem} className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1.5 sm:p-2 text-gray-400 hover:text-graphite"><X size={18} /></button>
            <h2 className="text-lg sm:text-2xl font-serif text-brand-900 mb-4 sm:mb-6 pr-8">{itemEditing ? "Редактировать вопрос" : "Новый вопрос"}</h2>
            <form onSubmit={saveItem} className="space-y-4 sm:space-y-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-graphite">Категория *</label>
                <select className="w-full h-10 sm:h-12 px-3 sm:px-4 rounded-lg border border-gray-200 bg-white text-graphite text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                  value={itemForm.category_id} required
                  onChange={(e) => setItemForm({ ...itemForm, category_id: parseInt(e.target.value) })}>
                  <option value={0} disabled>Выберите категорию</option>
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                </select>
              </div>
              <Input label="Вопрос *" required value={itemForm.question}
                onChange={(e) => setItemForm({ ...itemForm, question: e.target.value })} />
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-graphite">Ответ *</label>
                <textarea className="w-full p-3 sm:p-4 rounded-lg border border-gray-200 bg-white text-graphite text-sm min-h-[110px] sm:min-h-[140px] resize-y focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                  required value={itemForm.answer}
                  onChange={(e) => setItemForm({ ...itemForm, answer: e.target.value })} />
              </div>
              <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                <Input label="Порядок" type="number" value={itemForm.sort_order}
                  onChange={(e) => setItemForm({ ...itemForm, sort_order: parseInt(e.target.value) || 0 })} />
                <div className="flex items-end">
                  <label className="flex items-center gap-2.5 sm:gap-3 cursor-pointer p-2.5 sm:p-3 rounded-lg border border-gray-200 hover:bg-brand-milk transition-colors w-full">
                    <input type="checkbox" className="w-4 h-4 text-brand-500 rounded border-gray-300"
                      checked={itemForm.published}
                      onChange={(e) => setItemForm({ ...itemForm, published: e.target.checked })} />
                    <span className="text-xs sm:text-sm font-medium text-graphite">Опубликовать</span>
                  </label>
                </div>
              </div>
              {error && <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 p-3 rounded-lg"><AlertCircle size={16} /><span>{error}</span></div>}
              <div className="flex flex-wrap gap-2 sm:gap-3 pt-2">
                <Button type="submit" disabled={saving} size="sm" className="sm:h-11 sm:px-6">
                  {saving ? <><Loader2 className="animate-spin mr-1.5" size={16} />...</> : <><Save size={16} className="mr-1.5" /> Сохранить</>}
                </Button>
                <Button type="button" variant="outline" onClick={closeItem} size="sm" className="sm:h-11 sm:px-6">Отмена</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}