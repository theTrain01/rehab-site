"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { login, getToken } from "@/lib/admin-api";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { Button } from "@/components/ui/Button";
import { Loader2, AlertCircle, Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (getToken()) {
      router.replace("/admin");
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(email, password);
      router.push("/admin");
    } catch (err: any) {
      setError(err.message || "Ошибка входа");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-milk px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-serif font-bold text-brand-500">DeNAL</h1>
          <p className="text-xs tracking-widest text-gray-500 mt-1 uppercase">
            Панель администратора
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-5"
        >
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-brand-50 text-brand-500 mx-auto mb-2">
            <Lock size={24} />
          </div>

          <h2 className="text-xl font-semibold text-center text-graphite mb-2">
            Вход в систему
          </h2>

          <Input
            label="Email"
            type="email"
            placeholder="admin@denal.ru"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

            <PasswordInput
                label="Пароль"
                placeholder="••••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
          {error && (
            <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 p-3 rounded-lg">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="animate-spin mr-2" size={20} /> Вход...
              </>
            ) : (
              "Войти"
            )}
          </Button>
        </form>

        <p className="text-center text-xs text-gray-400 mt-6">
          Доступ только для администраторов центра DeNAL
        </p>
      </div>
    </div>
  );
}