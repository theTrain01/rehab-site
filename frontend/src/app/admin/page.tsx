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
      <div className="mb-8">
        <h1 className="text-3xl font-serif text-brand-900 mb-2">Дашборд</h1>
        <p className="text-graphite/70">Обзор активности сайта</p>
      </div>

      {/* Карточки статистики — теперь 4 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-500">Всего заявок</span>
            <div className="w-10 h-10 rounded-full bg-brand-50 text-brand-500 flex items-center justify-center">
              <Inbox size={20} />
            </div>
          </div>
          <p className="text-4xl font-serif text-brand-900">
            {loading ? "…" : total}
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-500">Новые</span>
            <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock size={20} />
            </div>
          </div>
          <p className="text-4xl font-serif text-amber-600">
            {loading ? "…" : newLeads}
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-500">В обработке</span>
            <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
              <TrendingUp size={20} />
            </div>
          </div>
          <p className="text-4xl font-serif text-blue-600">
            {loading ? "…" : inProgress}
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-500">Обработаны</span>
            <div className="w-10 h-10 rounded-full bg-green-50 text-green-600 flex items-center justify-center">
              <CheckCircle2 size={20} />
            </div>
          </div>
          <p className="text-4xl font-serif text-green-600">
            {loading ? "…" : closed}
          </p>
        </div>
      </div>

      {/* Последние заявки */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-graphite">Последние заявки</h2>
        </div>
        {loading ? (
          <div className="p-8 text-center text-gray-400">Загрузка...</div>
        ) : recent.length === 0 ? (
          <div className="p-8 text-center text-gray-400">Пока нет заявок</div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Имя</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Телефон</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Статус</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Дата</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recent.map((lead) => (
                <tr key={lead.id}>
                  <td className="px-6 py-4 text-sm text-graphite">{lead.name}</td>
                  <td className="px-6 py-4 text-sm text-graphite">{lead.phone}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${
                        statusStyles[lead.status] || "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {statusLabels[lead.status] || lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {new Date(lead.created_at).toLocaleDateString("ru-RU")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}