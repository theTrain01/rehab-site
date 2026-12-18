"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/admin-api";
import { Button } from "@/components/ui/Button";
import {
  Search, Trash2, X, Download, Loader2,
  Phone, User, Calendar, MessageSquare,
} from "lucide-react";
import { useConfirm } from "@/lib/confirm-context";

interface Lead {
  id: number;
  name: string;
  phone: string;
  comment: string;
  status: "new" | "in_progress" | "closed";
  created_at: string;
}

const statusLabels: Record<string, string> = {
  new: "Новая",
  in_progress: "В обработке",
  closed: "Обработана",
};

const statusColors: Record<string, string> = {
  new: "bg-amber-50 text-amber-700 border-amber-200",
  in_progress: "bg-blue-50 text-blue-700 border-blue-200",
  closed: "bg-green-50 text-green-700 border-green-200",
};

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "new" | "in_progress" | "closed">("all");
  const [search, setSearch] = useState("");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const confirmDialog = useConfirm();
  
  const loadLeads = async () => {
    try {
      const data = await adminFetch<Lead[]>("/api/admin/leads");
      setLeads(data);
    } catch {
      setLeads([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadLeads(); }, []);

  const changeStatus = async (id: number, status: string) => {
    try {
      const updated = await adminFetch<Lead>(`/api/admin/leads/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      setLeads((prev) => prev.map((l) => (l.id === id ? updated : l)));
    } catch {
      alert("Не удалось изменить статус");
    }
  };

  const deleteLead = async (id: number) => {
    const ok = await confirmDialog({
      title: "Удалить заявку?",
      message: "Это действие нельзя отменить.",
      confirmText: "Удалить",
      danger: true,
    });
    if (!ok) return;

    setDeletingId(id);
    try {
      await adminFetch(`/api/admin/leads/${id}`, { method: "DELETE" });
      setLeads((prev) => prev.filter((l) => l.id !== id));
      if (selectedLead?.id === id) setSelectedLead(null);
    } catch {
      alert("Не удалось удалить заявку");
    } finally {
      setDeletingId(null);
    }
  };
  
  const exportCSV = () => {
    const headers = ["ID", "Имя", "Телефон", "Комментарий", "Статус", "Дата"];
    const rows = leads.map((l) => [
      l.id,
      `"${l.name.replace(/"/g, '""')}"`,
      `"${l.phone}"`,
      `"${(l.comment || "").replace(/"/g, '""')}"`,
      statusLabels[l.status],
      new Date(l.created_at).toLocaleString("ru-RU"),
    ]);
    const csv = [headers, ...rows].map((row) => row.join(";")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredLeads = leads.filter((l) => {
    const matchStatus = filter === "all" || l.status === filter;
    const q = search.toLowerCase();
    const matchSearch =
      l.name.toLowerCase().includes(q) ||
      l.phone.toLowerCase().includes(q) ||
      (l.comment || "").toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  const counts = {
    all: leads.length,
    new: leads.filter((l) => l.status === "new").length,
    in_progress: leads.filter((l) => l.status === "in_progress").length,
    closed: leads.filter((l) => l.status === "closed").length,
  };

  return (
    <div>
      {/* Заголовок */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5 sm:mb-8">
        <div>
          <h1 className="text-xl sm:text-3xl font-serif text-brand-900 mb-1 sm:mb-2">Заявки</h1>
          <p className="text-xs sm:text-base text-graphite/70">Заявки с сайта и их статусы</p>
        </div>
        <Button variant="outline" size="sm" onClick={exportCSV} disabled={leads.length === 0} className="self-start sm:self-auto">
          <Download size={14} className="mr-1.5 sm:mr-2" />
          <span className="text-xs sm:text-sm">Экспорт CSV</span>
        </Button>
      </div>

      {/* Фильтры и поиск */}
      <div className="flex flex-col gap-3 mb-4 sm:mb-6">
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {(["all", "new", "in_progress", "closed"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg text-[11px] sm:text-sm font-medium transition-colors ${
                filter === f
                  ? "bg-brand-500 text-white"
                  : "bg-white text-graphite hover:bg-brand-50 border border-gray-200"
              }`}
            >
              {f === "all" ? "Все" : statusLabels[f]}
              <span className={`ml-1 sm:ml-2 ${filter === f ? "text-white/70" : "text-gray-400"}`}>
                ({counts[f]})
              </span>
            </button>
          ))}
        </div>
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Поиск по имени или телефону..."
            className="w-full h-9 sm:h-10 pl-9 sm:pl-10 pr-4 rounded-lg border border-gray-200 bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Таблица */}
      <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-8 sm:p-12 text-center text-gray-400 flex items-center justify-center gap-2 text-sm">
            <Loader2 className="animate-spin" size={18} /> Загрузка...
          </div>
        ) : filteredLeads.length === 0 ? (
          <div className="p-8 sm:p-12 text-center text-gray-400 text-sm">
            {leads.length === 0 ? "Заявок пока нет" : "Ничего не найдено"}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-3 sm:px-6 py-2 sm:py-3 text-[10px] sm:text-xs font-medium text-gray-500 uppercase">Дата</th>
                  <th className="text-left px-3 sm:px-6 py-2 sm:py-3 text-[10px] sm:text-xs font-medium text-gray-500 uppercase">Имя</th>
                  <th className="text-left px-3 sm:px-6 py-2 sm:py-3 text-[10px] sm:text-xs font-medium text-gray-500 uppercase">Телефон</th>
                  <th className="text-left px-3 sm:px-6 py-2 sm:py-3 text-[10px] sm:text-xs font-medium text-gray-500 uppercase">Статус</th>
                  <th className="text-right px-3 sm:px-6 py-2 sm:py-3 text-[10px] sm:text-xs font-medium text-gray-500 uppercase">Действия</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredLeads.map((lead) => (
                  <tr
                    key={lead.id}
                    onClick={() => setSelectedLead(lead)}
                    className="hover:bg-brand-milk cursor-pointer transition-colors"
                  >
                    <td className="px-3 sm:px-6 py-2.5 sm:py-4 text-[11px] sm:text-sm text-gray-500 whitespace-nowrap">
                      {new Date(lead.created_at).toLocaleDateString("ru-RU", {
                        day: "2-digit", month: "2-digit", year: "numeric",
                      })}
                    </td>
                    <td className="px-3 sm:px-6 py-2.5 sm:py-4 text-xs sm:text-sm font-medium text-graphite">{lead.name}</td>
                    <td className="px-3 sm:px-6 py-2.5 sm:py-4 text-xs sm:text-sm text-graphite whitespace-nowrap">{lead.phone}</td>
                    <td className="px-3 sm:px-6 py-2.5 sm:py-4">
                      <select
                        value={lead.status}
                        onChange={(e) => changeStatus(lead.id, e.target.value)}
                        onClick={(e) => e.stopPropagation()}
                        className={`text-[10px] sm:text-xs font-medium px-1.5 sm:px-2.5 py-1 sm:py-1.5 rounded-full border cursor-pointer focus:outline-none ${statusColors[lead.status]}`}
                      >
                        <option value="new">Новая</option>
                        <option value="in_progress">В обработке</option>
                        <option value="closed">Обработана</option>
                      </select>
                    </td>
                    <td className="px-3 sm:px-6 py-2.5 sm:py-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => deleteLead(lead.id)}
                        disabled={deletingId === lead.id}
                        className="p-1.5 sm:p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                        title="Удалить заявку"
                      >
                        {deletingId === lead.id ? <Loader2 className="animate-spin" size={14} /> : <Trash2 size={14} />}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Модалка с деталями — БЕЗ закрытия по клику вне */}
      {selectedLead && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-start sm:items-center justify-center p-2 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-xl sm:rounded-2xl max-w-lg w-full p-4 sm:p-8 my-2 sm:my-0 relative">
            <button
              onClick={() => setSelectedLead(null)}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1.5 sm:p-2 text-gray-400 hover:text-graphite"
            >
              <X size={18} className="sm:hidden" />
              <X size={20} className="hidden sm:block" />
            </button>

            <h2 className="text-lg sm:text-2xl font-serif text-brand-900 mb-4 sm:mb-6 pr-8">Детали заявки</h2>

            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-start gap-2.5 sm:gap-3">
                <User size={16} className="text-brand-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] sm:text-xs text-gray-500 mb-0.5">Имя</p>
                  <p className="text-sm sm:text-base text-graphite font-medium">{selectedLead.name}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 sm:gap-3">
                <Phone size={16} className="text-brand-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] sm:text-xs text-gray-500 mb-0.5">Телефон</p>
                  <a href={`tel:${selectedLead.phone}`} className="text-sm sm:text-base text-graphite font-medium hover:text-brand-500">
                    {selectedLead.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5 sm:gap-3">
                <Calendar size={16} className="text-brand-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] sm:text-xs text-gray-500 mb-0.5">Дата заявки</p>
                  <p className="text-sm sm:text-base text-graphite">
                    {new Date(selectedLead.created_at).toLocaleString("ru-RU")}
                  </p>
                </div>
              </div>

              {selectedLead.comment && (
                <div className="flex items-start gap-2.5 sm:gap-3">
                  <MessageSquare size={16} className="text-brand-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] sm:text-xs text-gray-500 mb-0.5">Комментарий</p>
                    <p className="text-sm sm:text-base text-graphite whitespace-pre-wrap">{selectedLead.comment}</p>
                  </div>
                </div>
              )}

              <div className="pt-3 sm:pt-4 border-t border-gray-100">
                <p className="text-[10px] sm:text-xs text-gray-500 mb-1.5 sm:mb-2">Статус</p>
                <select
                  value={selectedLead.status}
                  onChange={(e) => {
                    changeStatus(selectedLead.id, e.target.value);
                    setSelectedLead({ ...selectedLead, status: e.target.value as Lead["status"] });
                  }}
                  className={`text-xs sm:text-sm font-medium px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg border cursor-pointer focus:outline-none ${statusColors[selectedLead.status]}`}
                >
                  <option value="new">Новая</option>
                  <option value="in_progress">В обработке</option>
                  <option value="closed">Обработана</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}