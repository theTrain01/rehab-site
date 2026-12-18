"use client";

import { useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Check, Loader2, AlertCircle, UserX } from "lucide-react";
import { siteConfig } from "@/lib/config";

// ===== Утилиты валидации =====

function countDigits(str: string): number {
  return (str.match(/\d/g) || []).length;
}

function validatePhone(phone: string): string | null {
  if (!phone.trim()) return "Введите номер телефона";
  const digits = countDigits(phone);
  if (digits < 10) return "Слишком короткий номер (минимум 10 цифр)";
  if (digits > 15) return "Слишком длинный номер (максимум 15 цифр)";
  return null;
}

function validateName(name: string, isAnonymous: boolean): string | null {
  if (isAnonymous) return null; // для анонимной заявки имя не нужно
  const trimmed = name.trim();
  if (!trimmed) return "Введите имя";
  if (trimmed.length < 2) return "Слишком короткое имя";
  if (trimmed.length > 100) return "Слишком длинное имя (максимум 100 символов)";
  // Буквы (кириллица/латиница), пробел, дефис, апостроф
  if (!/^[А-Яа-яЁёA-Za-z\s'\-]+$/.test(trimmed)) {
    return "Имя может содержать только буквы, пробел и дефис";
  }
  return null;
}

export function ContactForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    comment: "",
    consent: false,
  });
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    phone?: string;
  }>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("idle");
    setErrorMessage("");

    // Валидация
    const nameError = validateName(formData.name, isAnonymous);
    const phoneError = validatePhone(formData.phone);

    if (nameError || phoneError) {
      setFieldErrors({
        name: nameError || undefined,
        phone: phoneError || undefined,
      });
      return;
    }

    if (!formData.consent) {
      setStatus("error");
      setErrorMessage("Необходимо согласие на обработку персональных данных");
      return;
    }

    setFieldErrors({});
    setIsLoading(true);

    try {
      const res = await fetch("http://localhost:8080/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: isAnonymous ? "" : formData.name,
          phone: formData.phone,
          comment: formData.comment,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Ошибка сервера");
      }

      setStatus("success");
      setFormData({ name: "", phone: "", comment: "", consent: false });
      setIsAnonymous(false);
    } catch (err: any) {
      setStatus("error");
      setErrorMessage(err.message || "Не удалось отправить заявку. Попробуйте позже.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact-form" className="py-20 bg-brand-milk">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="grid md:grid-cols-5">
            
            {/* Левая часть: текст */}
            <div className="md:col-span-2 bg-brand-900 text-white p-8 md:p-12 flex flex-col justify-between">
              <div>
                <h2 className="text-3xl md:text-4xl font-serif mb-4">Свяжитесь с нами</h2>
                <p className="text-brand-50/80 leading-relaxed mb-8">
                  Если у вас остались вопросы или вы хотите узнать больше о работе центра, оставьте заявку. Представитель DeNAL свяжется с вами по указанному номеру.
                </p>
                <div className="flex items-start gap-3 p-4 bg-white/5 rounded-lg border border-white/10">
                  <UserX size={20} className="text-brand-300 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-brand-50/80">
                    Если вы не готовы указывать имя — отметьте галочку «Оставить заявку анонимно». Мы всё равно сможем связаться с вами по телефону.
                  </p>
                </div>
              </div>
              <div className="space-y-2 mt-8">
                <p className="text-sm text-brand-50/60">Или свяжитесь напрямую:</p>
                <a href={siteConfig.phoneHref} className="block text-xl font-bold hover:text-brand-300 transition-colors">
                  {siteConfig.phone}
                </a>
              </div>
            </div>

            {/* Правая часть: форма */}
            <div className="md:col-span-3 p-8 md:p-12">
              {status === "success" ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12 animate-success-pop">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                    <Check size={32} />
                  </div>
                  <h3 className="text-2xl font-serif text-brand-900">Заявка отправлена!</h3>
                  <p className="text-gray-500">Мы свяжемся с вами в ближайшее время.</p>
                  <Button variant="outline" onClick={() => setStatus("idle")} className="mt-6">
                    Отправить еще одну
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {/* Чекбокс "Анонимно" */}
                  <label className="flex items-center gap-3 cursor-pointer p-3 rounded-lg border border-gray-200 hover:bg-brand-milk transition-colors">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-brand-500 rounded border-gray-300 focus:ring-brand-500"
                      checked={isAnonymous}
                      onChange={(e) => {
                        setIsAnonymous(e.target.checked);
                        if (e.target.checked) {
                          setFormData({ ...formData, name: "" });
                          setFieldErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                    />
                    <span className="text-sm font-medium text-graphite">
                      Оставить заявку анонимно
                    </span>
                  </label>

                  <div className="grid md:grid-cols-2 gap-5">
                    {!isAnonymous && (
                      <Input
                        label="Ваше имя"
                        placeholder="Иван Иванов"
                        value={formData.name}
                        error={fieldErrors.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (fieldErrors.name) {
                            setFieldErrors((prev) => ({ ...prev, name: undefined }));
                          }
                        }}
                      />
                    )}
                    <Input
                      label="Номер телефона *"
                      type="tel"
                      placeholder="+7 (999) 000-00-00"
                      value={formData.phone}
                      error={fieldErrors.phone}
                      onChange={(e) => {
                        setFormData({ ...formData, phone: e.target.value });
                        if (fieldErrors.phone) {
                          setFieldErrors((prev) => ({ ...prev, phone: undefined }));
                        }
                      }}
                      className={isAnonymous ? "md:col-span-2" : ""}
                    />
                  </div>

                  <Textarea
                    label="Ваш вопрос (необязательно)"
                    placeholder="Опишите вашу ситуацию или задайте вопрос..."
                    value={formData.comment}
                    onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                  />

                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="consent"
                      className="mt-1 w-4 h-4 text-brand-500 rounded border-gray-300 focus:ring-brand-500"
                      checked={formData.consent}
                      onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                    />
                    <label htmlFor="consent" className="text-sm text-gray-500 leading-tight">
                      Я согласен с <Link href="/privacy" className="text-brand-500 hover:underline">политикой конфиденциальности</Link> и даю <Link href="/consent" className="text-brand-500 hover:underline">согласие на обработку персональных данных</Link>.
                    </label>
                  </div>

                  {status === "error" && (
                    <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 p-3 rounded-lg">
                      <AlertCircle size={18} />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
                    {isLoading ? (
                      <><Loader2 className="animate-spin mr-2" size={20} /> Отправка...</>
                    ) : (
                      "Отправить заявку"
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}