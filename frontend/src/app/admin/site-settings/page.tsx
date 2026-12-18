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
    e.preventDefault(); setStatus("idle"); setSaving(true);
    try {
      await adminFetch<Record<string, string>>("/api/admin/settings", {
        method: "PUT", body: JSON.stringify(settings),
      });
      setStatus("success");
      setMessage("Настройки сохранены.");
    } catch (err: any) {
      setStatus("error");
      setMessage(err.message || "Ошибка сохранения");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-8 sm:p-12 text-center text-gray-400 flex items-center justify-center gap-2 text-sm"><Loader2 className="animate-spin" size={18} /> Загрузка...</div>;
  }

  return (
    <div>
      <div className="mb-5 sm:mb-8">
        <h1 className="text-xl sm:text-3xl font-serif text-brand-900 mb-1 sm:mb-2">Настройки сайта</h1>
        <p className="text-xs sm:text-base text-graphite/70">Контактная информация для всего сайта</p>
      </div>

      <form onSubmit={handleSave} className="space-y-4 sm:space-y-8 max-w-3xl">
        <section className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 p-4 sm:p-8 space-y-4 sm:space-y-5">
          <h2 className="text-base sm:text-xl font-serif text-brand-900 mb-2 sm:mb-4">Основное</h2>
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
            <Input label="Название центра" value={settings.center_name}
              onChange={(e) => update("center_name", e.target.value)} />
            <Input label="Подпись под названием" value={settings.center_subname}
              onChange={(e) => update("center_subname", e.target.value)} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-graphite">Краткое описание</label>
            <textarea className="w-full p-3 sm:p-4 rounded-lg border border-gray-200 bg-white text-graphite text-sm min-h-[70px] sm:min-h-[80px] resize-y focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
              value={settings.center_description}
              onChange={(e) => update("center_description", e.target.value)} />
          </div>
        </section>

        <section className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 p-4 sm:p-8 space-y-4 sm:space-y-5">
          <h2 className="text-base sm:text-xl font-serif text-brand-900 mb-2 sm:mb-4">Контакты</h2>
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
            <Input label="Телефон" placeholder="+7 (999) 000-00-00" value={settings.phone}
              onChange={(e) => update("phone", e.target.value)} />
            <Input label="Ссылка для звонка (tel:)" placeholder="tel:+79990000000" value={settings.phone_href}
              onChange={(e) => update("phone_href", e.target.value)} />
          </div>
          <p className="text-[10px] sm:text-xs text-gray-400 -mt-1 sm:-mt-3">
            Если телефон +7 (999) 123-45-67, то ссылка: <code>tel:+79991234567</code>
          </p>
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
            <Input label="Email" type="email" placeholder="info@denal.ru" value={settings.email}
              onChange={(e) => update("email", e.target.value)} />
            <Input label="Режим работы" placeholder="Пн-Вс: 08:00 - 20:00" value={settings.work_hours}
              onChange={(e) => update("work_hours", e.target.value)} />
          </div>
          <Input label="Адрес" placeholder="г. Москва, ул. Примерная, д. 1" value={settings.address}
            onChange={(e) => update("address", e.target.value)} />
        </section>

        <section className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 p-4 sm:p-8 space-y-4 sm:space-y-5">
          <h2 className="text-base sm:text-xl font-serif text-brand-900 mb-1 sm:mb-4">Реквизиты организации</h2>
          <p className="text-[10px] sm:text-xs text-gray-400 -mt-1 sm:-mt-3 sm:mb-2">
            Отображаются в подвале сайта. Оставьте пустым, если не нужно показывать.
          </p>
          <Input
            label="Юридическое название"
            placeholder='ООО "Название"'
            value={settings.legal_name}
            onChange={(e) => update("legal_name", e.target.value)}
          />
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
            <Input
              label="ИНН"
              placeholder="0000000000"
              value={settings.inn}
              onChange={(e) => update("inn", e.target.value)}
            />
            <Input
              label="КПП"
              placeholder="000000000"
              value={settings.kpp}
              onChange={(e) => update("kpp", e.target.value)}
            />
          </div>
          <Input
            label="Юридический адрес"
            placeholder="Индекс, регион, город, улица, дом"
            value={settings.legal_address}
            onChange={(e) => update("legal_address", e.target.value)}
          />
        </section>

        <section className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 p-4 sm:p-8 space-y-4 sm:space-y-5">
          <h2 className="text-base sm:text-xl font-serif text-brand-900 mb-1 sm:mb-4">Мессенджеры (необязательно)</h2>
          <p className="text-[10px] sm:text-xs text-gray-400 -mt-1 sm:-mt-3 sm:mb-2">
            Оставьте пустым, если не используется — не будет отображаться на сайте.
          </p>
          <Input label="Ссылка на Telegram" placeholder="https://t.me/your_channel" value={settings.telegram}
            onChange={(e) => update("telegram", e.target.value)} />
          <Input label="Ссылка на WhatsApp" placeholder="https://wa.me/79990000000" value={settings.whatsapp}
            onChange={(e) => update("whatsapp", e.target.value)} />
        </section>

        {status === "success" && (
          <div className="flex items-start gap-2 text-green-600 text-sm bg-green-50 p-3 sm:p-4 rounded-lg">
            <Check size={16} className="flex-shrink-0 mt-0.5" /><span>{message}</span>
          </div>
        )}
        {status === "error" && (
          <div className="flex items-start gap-2 text-red-500 text-sm bg-red-50 p-3 sm:p-4 rounded-lg">
            <AlertCircle size={16} className="flex-shrink-0 mt-0.5" /><span>{message}</span>
          </div>
        )}

        <Button type="submit" size="sm" disabled={saving} className="sm:h-11 sm:px-6">
          {saving ? <><Loader2 className="animate-spin mr-1.5" size={16} /> Сохранение...</> : <><Save size={16} className="mr-1.5" /> Сохранить</>}
        </Button>
      </form>
    </div>
  );
}