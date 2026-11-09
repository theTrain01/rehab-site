"use client";

import { useState } from "react";
import { adminFetch } from "@/lib/admin-api";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { Button } from "@/components/ui/Button";
import { Check, AlertCircle, Loader2, Lock } from "lucide-react";

export default function AdminSettingsPage() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("idle");
    setMessage("");

    if (newPassword !== confirmPassword) {
      setStatus("error");
      setMessage("Новые пароли не совпадают");
      return;
    }

    if (newPassword.length < 6) {
      setStatus("error");
      setMessage("Пароль должен содержать минимум 6 символов");
      return;
    }

    setLoading(true);
    try {
      await adminFetch("/api/admin/change-password", {
        method: "POST",
        body: JSON.stringify({
          current_password: currentPassword,
          new_password: newPassword,
        }),
      });
      setStatus("success");
      setMessage("Пароль успешно изменён. Используйте новый при следующем входе.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err: any) {
      setStatus("error");
      setMessage(err.message || "Не удалось сменить пароль");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-serif text-brand-900 mb-2">Настройки</h1>
        <p className="text-graphite/70">Управление учётной записью</p>
      </div>

      <div className="max-w-xl">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-gray-100 p-8 space-y-5"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-brand-50 text-brand-500 flex items-center justify-center">
              <Lock size={20} />
            </div>
            <h2 className="text-xl font-semibold text-graphite">
              Смена пароля
            </h2>
          </div>

          <PasswordInput
            label="Текущий пароль"
            placeholder="••••••••"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />

          <PasswordInput
            label="Новый пароль"
            placeholder="Минимум 6 символов"
            required
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />

          <PasswordInput
            label="Повторите новый пароль"
            placeholder="••••••••"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          {status === "success" && (
            <div className="flex items-start gap-2 text-green-600 text-sm bg-green-50 p-3 rounded-lg">
              <Check size={18} className="flex-shrink-0 mt-0.5" />
              <span>{message}</span>
            </div>
          )}

          {status === "error" && (
            <div className="flex items-start gap-2 text-red-500 text-sm bg-red-50 p-3 rounded-lg">
              <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
              <span>{message}</span>
            </div>
          )}

          <Button type="submit" size="lg" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="animate-spin mr-2" size={20} /> Сохранение...
              </>
            ) : (
              "Сменить пароль"
            )}
          </Button>
        </form>

        <div className="mt-6 p-4 bg-brand-50 rounded-xl text-sm text-graphite/70">
          <p className="font-medium text-graphite mb-1">Совет по безопасности:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Используйте пароль длиной от 8 символов</li>
            <li>Добавьте цифры и специальные символы</li>
            <li>Не используйте один пароль для разных сервисов</li>
          </ul>
        </div>
      </div>
    </div>
  );
}