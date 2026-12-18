"use client";

import { X, AlertTriangle, Trash2 } from "lucide-react";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmText = "Подтвердить",
  cancelText = "Отмена",
  danger = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4"
      onClick={onCancel}
    >
      <div
        className="bg-white rounded-2xl max-w-md w-full p-5 sm:p-8 relative shadow-xl animate-dialog-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onCancel}
          className="absolute top-3 right-3 p-1.5 text-gray-400 hover:text-graphite"
          aria-label="Закрыть"
        >
          <X size={18} />
        </button>

        <div className="flex items-start gap-3 sm:gap-4 mb-5 pr-6">
          <div
            className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
              danger ? "bg-red-50 text-red-500" : "bg-amber-50 text-amber-500"
            }`}
          >
            <AlertTriangle size={20} className="sm:hidden" />
            <AlertTriangle size={24} className="hidden sm:block" />
          </div>
          <div className="min-w-0">
            <h3 className="text-base sm:text-lg font-semibold text-graphite mb-1">
              {title}
            </h3>
            {message && (
              <p className="text-sm text-gray-500 leading-relaxed">{message}</p>
            )}
          </div>
        </div>

        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2">
          <button
            onClick={onCancel}
            className="h-10 px-4 text-sm font-medium rounded-lg border border-gray-200 text-graphite hover:bg-gray-50 transition-colors"
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            className={`h-10 px-4 text-sm font-medium rounded-lg text-white transition-colors inline-flex items-center justify-center gap-2 ${
              danger
                ? "bg-red-500 hover:bg-red-600"
                : "bg-brand-500 hover:bg-brand-900"
            }`}
          >
            {danger && <Trash2 size={16} />}
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}