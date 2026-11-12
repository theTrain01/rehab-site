"use client";

import { useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Check, Loader2, AlertCircle, UserX, Phone } from "lucide-react";
import { useSettings } from "@/lib/settings-context";


const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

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
  const settings = useSettings();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.consent) {
      setStatus("error");
      setErrorMessage("Необходимо согласие на обработку персональных данных");
      return;
    }

    setIsLoading(true);
    setStatus("idle");

    try {
      const res = await fetch(`${API_URL}/api/leads`, {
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
    <section id="contact-form" className="py-8 sm:py-14 lg:py-20 bg-brand-milk">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="grid lg:grid-cols-5">
            {/* Левая часть: текст — только на десктопе */}
            <div className="hidden lg:flex lg:col-span-2 bg-brand-900 text-white p-8 lg:p-12 flex-col justify-between">
              <div>
                <h2 className="text-3xl lg:text-4xl font-serif mb-4">
                  Свяжитесь с нами
                </h2>
                <p className="text-brand-50/80 leading-relaxed mb-8">
                  Если у вас остались вопросы или вы хотите узнать больше о работе
                  центра, оставьте заявку. Представитель DeNAL свяжется с вами
                  по указанному номеру.
                </p>
                <div className="flex items-start gap-3 p-4 bg-white/5 rounded-lg border border-white/10">
                  <UserX size={20} className="text-brand-300 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-brand-50/80">
                    Если вы не готовы указывать имя — отметьте галочку «Оставить
                    заявку анонимно». Мы всё равно сможем связаться с вами по
                    телефону.
                  </p>
                </div>
              </div>
              <div className="space-y-2 mt-8">
                <p className="text-sm text-brand-50/60">Или свяжитесь напрямую:</p>
                <a
                  href={settings.phone_href}
                  className="block text-xl font-bold hover:text-brand-300 transition-colors"
                >
                  {settings.phone}
                </a>
              </div>
            </div>

            {/* Правая часть: форма */}
            <div className="lg:col-span-3 p-5 sm:p-8 lg:p-12">
              {status === "success" ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-3 sm:space-y-4 py-8 sm:py-12">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-2 sm:mb-4">
                    <Check size={28} className="sm:hidden" />
                    <Check size={32} className="hidden sm:block" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-serif text-brand-900">
                    Заявка отправлена!
                  </h3>
                  <p className="text-sm sm:text-base text-gray-500">
                    Мы свяжемся с вами в ближайшее время.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => setStatus("idle")}
                    className="mt-4 sm:mt-6"
                    size="sm"
                  >
                    Отправить ещё одну
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-5">
                  {/* Заголовок для мобилки (т.к. левый блок скрыт) */}
                  <div className="lg:hidden mb-1">
                    <h2 className="text-xl sm:text-2xl font-serif text-brand-900 mb-1">
                      Свяжитесь с нами
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-500">
                      Оставьте заявку — мы перезвоним.
                    </p>
                  </div>

                  <label className="flex items-center gap-2.5 cursor-pointer p-2.5 sm:p-3 rounded-lg border border-gray-200 hover:bg-brand-milk transition-colors">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-brand-500 rounded border-gray-300 focus:ring-brand-500"
                      checked={isAnonymous}
                      onChange={(e) => {
                        setIsAnonymous(e.target.checked);
                        if (e.target.checked) {
                          setFormData({ ...formData, name: "" });
                        }
                      }}
                    />
                    <span className="text-xs sm:text-sm font-medium text-graphite">
                      Оставить заявку анонимно
                    </span>
                  </label>

                  <div className="grid sm:grid-cols-2 gap-3 sm:gap-5">
                    {!isAnonymous && (
                      <Input
                        label="Ваше имя"
                        placeholder="Иван Иванов"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                      />
                    )}
                    <Input
                      label="Номер телефона *"
                      type="tel"
                      placeholder="+7 (999) 000-00-00"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className={isAnonymous ? "sm:col-span-2" : ""}
                    />
                  </div>

                  <Textarea
                    label="Ваш вопрос (необязательно)"
                    placeholder="Опишите вашу ситуацию или задайте вопрос..."
                    value={formData.comment}
                    onChange={(e) =>
                      setFormData({ ...formData, comment: e.target.value })
                    }
                  />

                  <div className="flex items-start gap-2 sm:gap-3">
                    <input
                      type="checkbox"
                      id="consent"
                      className="mt-0.5 sm:mt-1 w-4 h-4 text-brand-500 rounded border-gray-300 focus:ring-brand-500 flex-shrink-0"
                      checked={formData.consent}
                      onChange={(e) =>
                        setFormData({ ...formData, consent: e.target.checked })
                      }
                    />
                    <label
                      htmlFor="consent"
                      className="text-xs sm:text-sm text-gray-500 leading-tight"
                    >
                      Я согласен с{" "}
                      <Link href="/privacy" className="text-brand-500 hover:underline">
                        политикой конфиденциальности
                      </Link>{" "}
                      и даю{" "}
                      <Link href="/consent" className="text-brand-500 hover:underline">
                        согласие на обработку персональных данных
                      </Link>
                      .
                    </label>
                  </div>

                  {status === "error" && (
                    <div className="flex items-center gap-2 text-red-500 text-xs sm:text-sm bg-red-50 p-2.5 sm:p-3 rounded-lg">
                      <AlertCircle size={16} className="flex-shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full !h-11 sm:!h-12 text-sm sm:text-base"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="animate-spin mr-2" size={18} /> Отправка...
                      </>
                    ) : (
                      "Отправить заявку"
                    )}
                  </Button>

                  {/* Телефон для мобилки — под кнопкой */}
                  <div className="lg:hidden text-center pt-2">
                    <p className="text-xs text-gray-400 mb-1">
                      Или позвоните напрямую:
                    </p>
                    <a
                      href={settings.phone_href}
                      className="inline-flex items-center gap-1.5 text-base font-bold text-brand-900 hover:text-brand-500 transition-colors"
                    >
                      <Phone size={16} />
                      {settings.phone}
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}