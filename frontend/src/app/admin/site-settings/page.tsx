"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/admin-api";
import { DEFAULT_SETTINGS, type SiteSettings } from "@/lib/api-settings";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Check, AlertCircle, Loader2, Save } from "lucide-react";

export default function AdminSiteSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    adminFetch<Record<string, string>>("/api/admin/settings")
      .then((data) => setSettings({ ...DEFAULT_SETTINGS, ...data }))
      .catch(() => setSettings(DEFAULT_SETTINGS))
      .finally(() => setLoading(false));
  }, []);

  const update = (key: keyof SiteSettings, value: string) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("idle");
    setSaving(true);

    try {
      await adminFetch<Record<string, string>>("/api/admin/settings", {
        method: "PUT",
        body: JSON.stringify(settings),
      });
      setStatus("success");
      setMessage("Настройки сохранены. Обновите главную страницу через минуту, чтобы увидеть изменения.");
    } catch (err: any) {
      setStatus("error");
      setMessage(err.message || "Ошибка сохранения");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-12 text-center text-gray-400 flex items-center justify-center gap-2">
        <Loader2 className="animate-spin" size={20} /> Загрузка...
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-serif text-brand-900 mb-2">Настройки сайта</h1>
        <p className="text-graphite/70">
          Контактная информация и данные, которые отображаются по всему сайту
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-8 max-w-3xl">
        {/* Блок: Основное */}
        <section className="bg-white rounded-2xl border border-gray-100 p-8 space-y-5">
          <h2 className="text-xl font-serif text-brand-900 mb-4">Основное</h2>

          <div className="grid md:grid-cols-2 gap-5">
            <Input
              label="Название центра"
              value={settings.center_name}
              onChange={(e) => update("center_name", e.target.value)}
            />
            <Input
              label="Подпись под названием"
              value={settings.center_subname}
              onChange={(e) => update("center_subname", e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-graphite">Краткое описание</label>
            <textarea
              className="w-full p-4 rounded-lg border border-gray-200 bg-white text-graphite min-h-[80px] resize-y focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
              value={settings.center_description}
              onChange={(e) => update("center_description", e.target.value)}
            />
          </div>
        </section>

        {/* Блок: Контакты */}
        <section className="bg-white rounded-2xl border border-gray-100 p-8 space-y-5">
          <h2 className="text-xl font-serif text-brand-900 mb-4">Контакты</h2>

          <div className="grid md:grid-cols-2 gap-5">
            <Input
              label="Телефон (для отображения)"
              placeholder="+7 (999) 000-00-00"
              value={settings.phone}
              onChange={(e) => update("phone", e.target.value)}
            />
            <Input
              label="Ссылка для звонка (tel:)"
              placeholder="tel:+79990000000"
              value={settings.phone_href}
              onChange={(e) => update("phone_href", e.target.value)}
            />
          </div>

          <p className="text-xs text-gray-400 -mt-3">
            Ссылка для звонка — это технический формат. Если телефон +7 (999) 123-45-67, то ссылка: <code>tel:+79991234567</code> (без пробелов и скобок).
          </p>

          <div className="grid md:grid-cols-2 gap-5">
            <Input
              label="Email"
              type="email"
              placeholder="info@denal.ru"
              value={settings.email}
              onChange={(e) => update("email", e.target.value)}
            />
            <Input
              label="Режим работы"
              placeholder="Пн-Вс: 08:00 - 20:00"
              value={settings.work_hours}
              onChange={(e) => update("work_hours", e.target.value)}
            />
          </div>

          <Input
            label="Адрес"
            placeholder="г. Москва, ул. Примерная, д. 1"
            value={settings.address}
            onChange={(e) => update("address", e.target.value)}
          />
        </section>

        {/* Блок: Соцсети */}
        <section className="bg-white rounded-2xl border border-gray-100 p-8 space-y-5">
          <h2 className="text-xl font-serif text-brand-900 mb-4">Мессенджеры (необязательно)</h2>
          <p className="text-xs text-gray-400 -mt-3 mb-2">
            Оставьте поле пустым, если мессенджер не используется — он не будет отображаться на сайте.
          </p>

          <Input
            label="Ссылка на Telegram"
            placeholder="https://t.me/your_channel"
            value={settings.telegram}
            onChange={(e) => update("telegram", e.target.value)}
          />
          <Input
            label="Ссылка на WhatsApp"
            placeholder="https://wa.me/79990000000"
            value={settings.whatsapp}
            onChange={(e) => update("whatsapp", e.target.value)}
          />
        </section>

        {status === "success" && (
          <div className="flex items-start gap-2 text-green-600 text-sm bg-green-50 p-4 rounded-lg">
            <Check size={18} className="flex-shrink-0 mt-0.5" />
            <span>{message}</span>
          </div>
        )}

        {status === "error" && (
          <div className="flex items-start gap-2 text-red-500 text-sm bg-red-50 p-4 rounded-lg">
            <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
            <span>{message}</span>
          </div>
        )}

        <Button type="submit" size="lg" disabled={saving}>
          {saving ? (
            <><Loader2 className="animate-spin mr-2" size={20} /> Сохранение...</>
          ) : (
            <><Save size={18} className="mr-2" /> Сохранить настройки</>
          )}
        </Button>
      </form>
    </div>
  );
}