"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/admin-api";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ImageUploader } from "@/components/admin/ImageUploader";
import {
  Plus, Edit, Trash2, X, Loader2, Eye, EyeOff, Save, AlertCircle, RefreshCw,
} from "lucide-react";
import { useConfirm } from "@/lib/confirm-context";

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
  const confirmDialog = useConfirm();

  const loadServices = async () => {
    try {
      const data = await adminFetch<Service[]>("/api/admin/services");
      setServices(data || []);
    } catch { setServices([]); }
    finally { setLoading(false); }
  };

  useEffect(() => { loadServices(); }, []);

  const openCreate = () => {
    setFormData(emptyService); setEditing(null); setIsCreating(true); setError("");
  };

  const openEdit = (service: Service) => {
    setFormData({
      slug: service.slug, title: service.title, h1: service.h1,
      short_desc: service.short_desc, content: service.content,
      image: service.image, seo_title: service.seo_title,
      seo_description: service.seo_description,
      published: service.published, sort_order: service.sort_order,
    });
    setEditing(service); setIsCreating(false); setError("");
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
    const ok = await confirmDialog({
      title: "Удалить услугу?",
      message: "Это действие нельзя отменить.",
      confirmText: "Удалить",
      danger: true,
    });
    if (!ok) return;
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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5 sm:mb-8">
        <div>
          <h1 className="text-xl sm:text-3xl font-serif text-brand-900 mb-1 sm:mb-2">Услуги</h1>
          <p className="text-xs sm:text-base text-graphite/70">Направления деятельности центра</p>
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
        ) : services.length === 0 ? (
          <div className="p-8 sm:p-12 text-center text-gray-400 text-sm">
            Пока нет услуг. Нажмите «Добавить», чтобы создать первую.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[550px]">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-3 sm:px-6 py-2 sm:py-3 text-[10px] sm:text-xs font-medium text-gray-500 uppercase">Название</th>
                  <th className="text-left px-3 sm:px-6 py-2 sm:py-3 text-[10px] sm:text-xs font-medium text-gray-500 uppercase">URL</th>
                  <th className="text-left px-3 sm:px-6 py-2 sm:py-3 text-[10px] sm:text-xs font-medium text-gray-500 uppercase">Статус</th>
                  <th className="text-right px-3 sm:px-6 py-2 sm:py-3 text-[10px] sm:text-xs font-medium text-gray-500 uppercase">Действия</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {services.map((service) => (
                  <tr key={service.id} className="hover:bg-brand-milk transition-colors">
                    <td className="px-3 sm:px-6 py-2.5 sm:py-4 text-xs sm:text-sm font-medium text-graphite">{service.title}</td>
                    <td className="px-3 sm:px-6 py-2.5 sm:py-4 text-[10px] sm:text-sm text-gray-500 font-mono whitespace-nowrap">/services/{service.slug}</td>
                    <td className="px-3 sm:px-6 py-2.5 sm:py-4">
                      <span className={`inline-flex items-center gap-1 px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-medium ${
                        service.published ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"
                      }`}>
                        {service.published ? <Eye size={10} /> : <EyeOff size={10} />}
                        <span className="hidden sm:inline">{service.published ? "Опубликовано" : "Черновик"}</span>
                        <span className="sm:hidden">{service.published ? "Да" : "Нет"}</span>
                      </span>
                    </td>
                    <td className="px-3 sm:px-6 py-2.5 sm:py-4">
                      <div className="flex items-center justify-end gap-1 sm:gap-2">
                        <button onClick={() => openEdit(service)} className="p-1.5 sm:p-2 text-gray-400 hover:text-brand-500 hover:bg-brand-50 rounded-lg" title="Редактировать">
                          <Edit size={14} />
                        </button>
                        <button onClick={() => handleDelete(service.id)} disabled={deletingId === service.id}
                          className="p-1.5 sm:p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg disabled:opacity-50" title="Удалить">
                          {deletingId === service.id ? <Loader2 className="animate-spin" size={14} /> : <Trash2 size={14} />}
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

      {/* Модалка — БЕЗ закрытия по клику вне */}
      {(editing || isCreating) && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center p-2 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-xl sm:rounded-2xl max-w-full sm:max-w-3xl w-full p-4 sm:p-8 my-2 sm:my-8 relative">
            <button onClick={closeForm} className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1.5 sm:p-2 text-gray-400 hover:text-graphite">
              <X size={18} />
            </button>

            <h2 className="text-lg sm:text-2xl font-serif text-brand-900 mb-4 sm:mb-6 pr-8">
              {editing ? "Редактировать услугу" : "Новая услуга"}
            </h2>

            <form onSubmit={handleSave} className="space-y-4 sm:space-y-5">
              <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                <Input
                  label="Название *"
                  placeholder="Например: Физическая реабилитация"
                  required
                  value={formData.title}
                  onChange={(e) => {
                    const title = e.target.value;
                    setFormData({ ...formData, title, h1: formData.h1 || title, slug: editing ? formData.slug : slugify(title) });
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
                      className="flex-1 min-w-0 h-10 sm:h-12 px-3 sm:px-4 rounded-lg border border-gray-200 bg-white text-graphite focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 font-mono text-xs sm:text-sm"
                    />
                    <button
                      type="button"
                      onClick={regenerateSlug}
                      className="h-10 sm:h-12 px-2.5 sm:px-4 rounded-lg border border-brand-500 text-brand-500 hover:bg-brand-50 flex items-center gap-1 sm:gap-2 transition-colors text-xs sm:text-sm font-medium whitespace-nowrap"
                      title="Автоматически сгенерировать slug"
                    >
                      <RefreshCw size={14} />
                      <span className="hidden sm:inline">Сгенерировать</span>
                    </button>
                  </div>
                  <p className="text-[10px] sm:text-xs text-gray-400">
                    Часть URL после <code>/services/</code>.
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
                  className="w-full p-3 sm:p-4 rounded-lg border border-gray-200 bg-white text-graphite text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 min-h-[70px] sm:min-h-[80px] resize-y"
                  placeholder="Опишите услугу в 1–2 предложениях"
                  value={formData.short_desc}
                  onChange={(e) => setFormData({ ...formData, short_desc: e.target.value })}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-graphite">Полное описание</label>
                <textarea
                  className="w-full p-3 sm:p-4 rounded-lg border border-gray-200 bg-white text-graphite text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 min-h-[120px] sm:min-h-[160px] resize-y"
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

              <div className="pt-3 sm:pt-4 border-t border-gray-100">
                <h3 className="text-sm font-semibold text-graphite mb-2 sm:mb-3">SEO</h3>
                <div className="space-y-3 sm:space-y-4">
                  <Input
                    label="SEO Title"
                    placeholder="Title для поисковых систем"
                    value={formData.seo_title}
                    onChange={(e) => setFormData({ ...formData, seo_title: e.target.value })}
                  />
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-graphite">SEO Description</label>
                    <textarea
                      className="w-full p-3 sm:p-4 rounded-lg border border-gray-200 bg-white text-graphite text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 min-h-[50px] sm:min-h-[60px] resize-y"
                      placeholder="Description (до 160 символов)"
                      value={formData.seo_description}
                      onChange={(e) => setFormData({ ...formData, seo_description: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-graphite">Порядок сортировки</label>
                  <input
                    type="number"
                    className="w-full h-10 sm:h-12 px-3 sm:px-4 rounded-lg border border-gray-200 bg-white text-graphite focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                    value={formData.sort_order}
                    onChange={(e) => setFormData({ ...formData, sort_order: parseInt(e.target.value) || 0 })}
                  />
                </div>
                <div className="flex items-end">
                  <label className="flex items-center gap-2.5 sm:gap-3 cursor-pointer p-2.5 sm:p-3 rounded-lg border border-gray-200 hover:bg-brand-milk transition-colors w-full">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-brand-500 rounded border-gray-300 focus:ring-brand-500"
                      checked={formData.published}
                      onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                    />
                    <span className="text-xs sm:text-sm font-medium text-graphite">Опубликовать</span>
                  </label>
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 p-3 rounded-lg">
                  <AlertCircle size={16} /><span>{error}</span>
                </div>
              )}

              <div className="flex flex-wrap gap-2 sm:gap-3 pt-3 sm:pt-4">
                <Button type="submit" disabled={saving} size="sm" className="sm:h-11 sm:px-6">
                  {saving ? <><Loader2 className="animate-spin mr-1.5" size={16} /> Сохранение...</> : <><Save size={16} className="mr-1.5" /> Сохранить</>}
                </Button>
                <Button type="button" variant="outline" onClick={closeForm} size="sm" className="sm:h-11 sm:px-6">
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