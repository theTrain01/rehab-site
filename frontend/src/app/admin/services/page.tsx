"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/admin-api";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ImageUploader } from "@/components/admin/ImageUploader";
import {
  Plus, Edit, Trash2, X, Loader2, Eye, EyeOff, Save, AlertCircle, RefreshCw,
} from "lucide-react";

interface Service {
  id: number;
  slug: string;
  title: string;
  h1: string;
  short_desc: string;
  content: string;
  image: string;
  seo_title: string;
  seo_description: string;
  published: boolean;
  sort_order: number;
}

const emptyService: Omit<Service, "id"> = {
  slug: "", title: "", h1: "", short_desc: "", content: "",
  image: "/images/service-placeholder.svg",
  seo_title: "", seo_description: "", published: true, sort_order: 0,
};

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Service | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState<Omit<Service, "id">>(emptyService);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const loadServices = async () => {
    try {
      const data = await adminFetch<Service[]>("/api/admin/services");
      setServices(data || []);
    } catch { setServices([]); }
    finally { setLoading(false); }
  };

  useEffect(() => { loadServices(); }, []);

  const openCreate = () => {
    setFormData(emptyService);
    setEditing(null);
    setIsCreating(true);
    setError("");
  };

  const openEdit = (service: Service) => {
    setFormData({
      slug: service.slug, title: service.title, h1: service.h1,
      short_desc: service.short_desc, content: service.content,
      image: service.image, seo_title: service.seo_title,
      seo_description: service.seo_description,
      published: service.published, sort_order: service.sort_order,
    });
    setEditing(service);
    setIsCreating(false);
    setError("");
  };

  const closeForm = () => { setEditing(null); setIsCreating(false); setError(""); };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault(); setError(""); setSaving(true);
    try {
      if (editing) {
        const updated = await adminFetch<Service>(`/api/admin/services/${editing.id}`, {
          method: "PUT", body: JSON.stringify(formData),
        });
        setServices((prev) => prev.map((s) => (s.id === editing.id ? updated : s)));
      } else {
        const created = await adminFetch<Service>("/api/admin/services", {
          method: "POST", body: JSON.stringify(formData),
        });
        setServices((prev) => [...prev, created]);
      }
      closeForm();
    } catch (err: any) { setError(err.message || "Не удалось сохранить услугу"); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Удалить услугу? Это действие нельзя отменить.")) return;
    setDeletingId(id);
    try {
      await adminFetch(`/api/admin/services/${id}`, { method: "DELETE" });
      setServices((prev) => prev.filter((s) => s.id !== id));
    } catch { alert("Не удалось удалить услугу"); }
    finally { setDeletingId(null); }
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
    if (!formData.title.trim()) {
      setError("Сначала заполните название — slug генерируется из него");
      return;
    }
    setError("");
    setFormData({ ...formData, slug: slugify(formData.title) });
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-serif text-brand-900 mb-2">Услуги</h1>
          <p className="text-graphite/70">Направления деятельности центра</p>
        </div>
        <Button onClick={openCreate} title="Создать новую услугу">
          <Plus size={16} className="mr-2" /> Добавить услугу
        </Button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-gray-400 flex items-center justify-center gap-2">
            <Loader2 className="animate-spin" size={20} /> Загрузка...
          </div>
        ) : services.length === 0 ? (
          <div className="p-12 text-center text-gray-400">
            Пока нет услуг. Нажмите «Добавить услугу», чтобы создать первую.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Название</th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">URL (slug)</th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Статус</th>
                  <th className="text-right px-6 py-3 text-xs font-medium text-gray-500 uppercase">Действия</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {services.map((service) => (
                  <tr key={service.id} className="hover:bg-brand-milk transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-graphite">{service.title}</td>
                    <td className="px-6 py-4 text-sm text-gray-500 font-mono">/services/{service.slug}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                        service.published ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"
                      }`}>
                        {service.published ? <Eye size={12} /> : <EyeOff size={12} />}
                        {service.published ? "Опубликовано" : "Черновик"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEdit(service)}
                          className="p-2 text-gray-400 hover:text-brand-500 hover:bg-brand-50 rounded-lg transition-colors"
                          title="Редактировать услугу"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(service.id)}
                          disabled={deletingId === service.id}
                          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                          title="Удалить услугу (безвозвратно)"
                        >
                          {deletingId === service.id ? <Loader2 className="animate-spin" size={18} /> : <Trash2 size={18} />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {(editing || isCreating) && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center p-4 overflow-y-auto"
          onClick={closeForm}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full p-8 my-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeForm}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-graphite"
              title="Закрыть без сохранения"
            >
              <X size={20} />
            </button>

            <h2 className="text-2xl font-serif text-brand-900 mb-6">
              {editing ? "Редактировать услугу" : "Новая услуга"}
            </h2>

            <form onSubmit={handleSave} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <Input
                  label="Название *"
                  placeholder="Например: Физическая реабилитация"
                  required
                  value={formData.title}
                  onChange={(e) => {
                    const title = e.target.value;
                    setFormData({
                      ...formData,
                      title,
                      h1: formData.h1 || title,
                      slug: editing ? formData.slug : slugify(title),
                    });
                  }}
                />

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-graphite">URL (slug) *</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      required
                      placeholder="fizicheskaya-reabilitaciya"
                      value={formData.slug}
                      onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                      className="flex-1 h-12 px-4 rounded-lg border border-gray-200 bg-white text-graphite focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 font-mono text-sm"
                    />
                    <button
                      type="button"
                      onClick={regenerateSlug}
                      className="h-12 px-4 rounded-lg border border-brand-500 text-brand-500 hover:bg-brand-50 flex items-center gap-2 transition-colors text-sm font-medium whitespace-nowrap"
                      title="Автоматически сгенерировать slug из названия (латиница)"
                    >
                      <RefreshCw size={16} />
                      <span className="hidden sm:inline">Сгенерировать</span>
                    </button>
                  </div>
                  <p className="text-xs text-gray-400">
                    Часть URL после <code>/services/</code>. Только латиница, цифры и дефисы.
                  </p>
                </div>
              </div>

              <Input
                label="Заголовок H1"
                placeholder="Оставьте пустым — будет использован заголовок"
                value={formData.h1}
                onChange={(e) => setFormData({ ...formData, h1: e.target.value })}
              />

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-graphite">Краткое описание</label>
                <textarea
                  className="w-full p-4 rounded-lg border border-gray-200 bg-white text-graphite placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 min-h-[80px] resize-y"
                  placeholder="Опишите услугу в 1–2 предложениях"
                  value={formData.short_desc}
                  onChange={(e) => setFormData({ ...formData, short_desc: e.target.value })}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-graphite">Полное описание</label>
                <textarea
                  className="w-full p-4 rounded-lg border border-gray-200 bg-white text-graphite placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 min-h-[160px] resize-y"
                  placeholder="Подробное описание услуги"
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                />
              </div>

              <ImageUploader
                label="Изображение услуги"
                value={formData.image}
                onChange={(url) => setFormData({ ...formData, image: url })}
              />

              <div className="pt-4 border-t border-gray-100">
                <h3 className="text-sm font-semibold text-graphite mb-3">SEO</h3>
                <div className="space-y-4">
                  <Input
                    label="SEO Title"
                    placeholder="Title для поисковых систем"
                    value={formData.seo_title}
                    onChange={(e) => setFormData({ ...formData, seo_title: e.target.value })}
                  />
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-graphite">SEO Description</label>
                    <textarea
                      className="w-full p-4 rounded-lg border border-gray-200 bg-white text-graphite placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 min-h-[60px] resize-y"
                      placeholder="Description для поисковых систем (до 160 символов)"
                      value={formData.seo_description}
                      onChange={(e) => setFormData({ ...formData, seo_description: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-graphite">Порядок сортировки</label>
                  <input
                    type="number"
                    className="w-full h-12 px-4 rounded-lg border border-gray-200 bg-white text-graphite focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                    value={formData.sort_order}
                    onChange={(e) => setFormData({ ...formData, sort_order: parseInt(e.target.value) || 0 })}
                    title="Меньшее число — выше в списке на сайте"
                  />
                </div>
                <div className="flex items-end">
                  <label className="flex items-center gap-3 cursor-pointer p-3 rounded-lg border border-gray-200 hover:bg-brand-milk transition-colors w-full">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-brand-500 rounded border-gray-300 focus:ring-brand-500"
                      checked={formData.published}
                      onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                    />
                    <span className="text-sm font-medium text-graphite">Опубликовать на сайте</span>
                  </label>
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 p-3 rounded-lg">
                  <AlertCircle size={18} /><span>{error}</span>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <Button type="submit" disabled={saving} size="lg" title="Сохранить изменения">
                  {saving ? <><Loader2 className="animate-spin mr-2" size={20} /> Сохранение...</> : <><Save size={18} className="mr-2" /> Сохранить</>}
                </Button>
                <Button type="button" variant="outline" onClick={closeForm} size="lg" title="Закрыть без сохранения">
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