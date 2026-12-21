"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { normalizeFaqs, toArray } from "./leadConstants";

export function FaqList({ faqList }) {
  const items = normalizeFaqs(toArray(faqList));
  const [open, setOpen] = useState(null);
  if (items.length === 0) return null;
  return (
    <section className="mt-8 bg-[#F8FAFC] rounded-3xl border border-[#E2E8F0] shadow-sm overflow-hidden">
      <div className="px-6 sm:px-8 py-5 border-b border-[#F1F5F9] bg-[#F1F5F9]">
        <h3 className="text-sm font-bold text-[#0C3D4C] uppercase tracking-wider">FAQs</h3>
      </div>
      <div className="space-y-2 p-4 sm:p-6">
        {items.map((item, i) => {
          const isOpen = open === i;
          return (
            <div
              key={i}
              className="rounded-xl border border-transparent overflow-hidden transition-all duration-200 group hover:border-[#E2E8F0] hover:bg-white"
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full flex items-center justify-between px-4 py-3 text-left bg-transparent hover:bg-transparent focus:outline-none"
              >
                <span className="text-sm text-[#374151]">{item.question}</span>
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-[#0C3D4C]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#6B7280]" />
                )}
              </button>
              {isOpen && (
                <div className="px-4 pb-3 border-t border-[#F1F5F9]">
                  <p className="text-sm text-slate-600 leading-relaxed">{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default FaqList;
