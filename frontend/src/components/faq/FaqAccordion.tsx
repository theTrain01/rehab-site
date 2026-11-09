"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import type { FaqItem } from "@/lib/api-faq";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (items.length === 0) {
    return <p className="text-gray-500">Пока нет вопросов в этой категории.</p>;
  }

  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={item.id}
            className={`border rounded-xl transition-colors duration-300 ${
              isOpen ? "border-brand-500 bg-brand-milk" : "border-gray-200 bg-white hover:border-brand-300"
            }`}
          >
            <button
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="w-full flex items-center justify-between p-6 text-left"
            >
              <span className={`text-lg font-medium transition-colors ${isOpen ? "text-brand-900" : "text-graphite"}`}>
                {item.question}
              </span>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ml-4 transition-colors ${
                isOpen ? "bg-brand-500 text-white" : "bg-gray-100 text-graphite"
              }`}>
                {isOpen ? <Minus size={16} /> : <Plus size={16} />}
              </div>
            </button>

            <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden">
                <p className="p-6 pt-0 text-graphite/70 leading-relaxed whitespace-pre-wrap">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}