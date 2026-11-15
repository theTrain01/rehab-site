"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/admin-api";
import { Inbox, Clock, CheckCircle2, TrendingUp } from "lucide-react";

interface Lead {
  id: number;
  name: string;
  phone: string;
  status: "new" | "in_progress" | "closed";
  created_at: string;
}

const statusLabels: Record<string, string> = {
  new: "Новая",
  in_progress: "В обработке",
  closed: "Обработана",
};

// Короткие версии для мобилки
const statusLabelsShort: Record<string, string> = {
  new: "Новая",
  in_progress: "В работе",
  closed: "Готово",
};

const statusStyles: Record<string, string> = {
  new: "bg-amber-50 text-amber-600",
  in_progress: "bg-blue-50 text-blue-600",
  closed: "bg-green-50 text-green-600",
};

export default function AdminDashboardPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminFetch<Lead[]>("/api/admin/leads")
      .then((data) => setLeads(data))
      .catch(() => setLeads([]))
      .finally(() => setLoading(false));
  }, []);

  const total = leads.length;
  const newLeads = leads.filter((l) => l.status === "new").length;
  const inProgress = leads.filter((l) => l.status === "in_progress").length;
  const closed = leads.filter((l) => l.status === "closed").length;
  const recent = leads.slice(0, 5);

  return (
    <div>
      <div className="mb-5 sm:mb-8">
        <h1 className="text-xl sm:text-3xl font-serif text-brand-900 mb-1 sm:mb-2">Дашборд</h1>
        <p className="text-xs sm:text-base text-graphite/70">Обзор активности сайта</p>
      </div>

      {/* Карточки — на мобилке 2×2 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-6 mb-6 sm:mb-10">
        <div className="bg-white rounded-lg sm:rounded-2xl p-3 sm:p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-2 sm:mb-4">
            <span className="text-[11px] sm:text-sm font-medium text-gray-500">Всего</span>
            <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-brand-50 text-brand-500 flex items-center justify-center">
              <Inbox size={14} className="sm:hidden" />
              <Inbox size={20} className="hidden sm:block" />
            </div>
          </div>
          <p className="text-xl sm:text-4xl font-serif text-brand-900">
            {loading ? "…" : total}
          </p>
        </div>

        <div className="bg-white rounded-lg sm:rounded-2xl p-3 sm:p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-2 sm:mb-4">
            <span className="text-[11px] sm:text-sm font-medium text-gray-500">Новые</span>
            <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock size={14} className="sm:hidden" />
              <Clock size={20} className="hidden sm:block" />
            </div>
          </div>
          <p className="text-xl sm:text-4xl font-serif text-amber-600">
            {loading ? "…" : newLeads}
          </p>
        </div>

        <div className="bg-white rounded-lg sm:rounded-2xl p-3 sm:p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-2 sm:mb-4">
            <span className="text-[11px] sm:text-sm font-medium text-gray-500">В работе</span>
            <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
              <TrendingUp size={14} className="sm:hidden" />
              <TrendingUp size={20} className="hidden sm:block" />
            </div>
          </div>
          <p className="text-xl sm:text-4xl font-serif text-blue-600">
            {loading ? "…" : inProgress}
          </p>
        </div>

        <div className="bg-white rounded-lg sm:rounded-2xl p-3 sm:p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-2 sm:mb-4">
            <span className="text-[11px] sm:text-sm font-medium text-gray-500">Готово</span>
            <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-green-50 text-green-600 flex items-center justify-center">
              <CheckCircle2 size={14} className="sm:hidden" />
              <CheckCircle2 size={20} className="hidden sm:block" />
            </div>
          </div>
          <p className="text-xl sm:text-4xl font-serif text-green-600">
            {loading ? "…" : closed}
          </p>
        </div>
      </div>

      {/* Последние заявки */}
      <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-gray-100">
          <h2 className="text-sm sm:text-lg font-semibold text-graphite">Последние заявки</h2>
        </div>
        {loading ? (
          <div className="p-6 sm:p-8 text-center text-gray-400 text-sm">Загрузка...</div>
        ) : recent.length === 0 ? (
          <div className="p-6 sm:p-8 text-center text-gray-400 text-sm">Пока нет заявок</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px]">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left px-3 sm:px-6 py-2 sm:py-3 text-[10px] sm:text-xs font-medium text-gray-500 uppercase">Имя</th>
                  <th className="text-left px-3 sm:px-6 py-2 sm:py-3 text-[10px] sm:text-xs font-medium text-gray-500 uppercase">Телефон</th>
                  <th className="text-left px-3 sm:px-6 py-2 sm:py-3 text-[10px] sm:text-xs font-medium text-gray-500 uppercase">Статус</th>
                  <th className="text-left px-3 sm:px-6 py-2 sm:py-3 text-[10px] sm:text-xs font-medium text-gray-500 uppercase">Дата</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recent.map((lead) => (
                  <tr key={lead.id}>
                    <td className="px-3 sm:px-6 py-2.5 sm:py-4 text-xs sm:text-sm text-graphite whitespace-nowrap">{lead.name}</td>
                    <td className="px-3 sm:px-6 py-2.5 sm:py-4 text-xs sm:text-sm text-graphite whitespace-nowrap">{lead.phone}</td>
                    <td className="px-3 sm:px-6 py-2.5 sm:py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center whitespace-nowrap px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-medium ${
                          statusStyles[lead.status] || "bg-gray-100 text-gray-500"
                        }`}
                      >
                        <span className="hidden sm:inline">{statusLabels[lead.status] || lead.status}</span>
                        <span className="sm:hidden">{statusLabelsShort[lead.status] || lead.status}</span>
                      </span>
                    </td>
                    <td className="px-3 sm:px-6 py-2.5 sm:py-4 text-[11px] sm:text-sm text-gray-500 whitespace-nowrap">
                      {new Date(lead.created_at).toLocaleDateString("ru-RU")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}