"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { normalizeFaqs, toArray } from "./leadConstants";

export function FaqList({ faqList }) {
  const items = normalizeFaqs(toArray(faqList));
  if (items.length === 0) return null;
  const [open, setOpen] = useState(null);
  return (
    <div className="mt-6">
      <h3 className="text-sm font-bold text-[#0C3D4C] uppercase tracking-wider mb-3">FAQs</h3>
      <div className="space-y-2">
        {items.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={i} className="rounded-xl border border-[#E2E8F0] bg-white overflow-hidden">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full flex items-center justify-between px-4 py-3 text-left bg-[#F8FAFC] hover:bg-[#F1F5F9] transition-colors focus:outline-none"
              >
                <span className="text-sm text-[#374151]">{item.question}</span>
                {isOpen ? <ChevronUp className="w-4 h-4 text-[#0C3D4C]" /> : <ChevronDown className="w-4 h-4 text-[#6B7280]" />}
              </button>
              {isOpen && (
                <div className="px-4 pb-3">
                  <p className="text-sm text-slate-600">{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default FaqList;
