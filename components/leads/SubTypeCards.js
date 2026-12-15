"use client";

import { FileText, Check } from "lucide-react";
import { normalizeSubTypes, toArray } from "./leadConstants";

export function SubTypeCards({ subTypes, selectedSubTypeValue, onSelect }) {
  const items = normalizeSubTypes(toArray(subTypes));
  if (items.length === 0) return null;

  const selectedValue = String(selectedSubTypeValue || "");

  return (
    <div className="mt-6">
      <h3 className="text-sm font-bold text-[#0C3D4C] uppercase tracking-wider mb-3">Choose service type</h3>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((st) => {
          const selected = selectedValue === String(st.value);
          return (
            <button
              key={st.value}
              type="button"
              role="checkbox"
              aria-checked={selected}
              aria-pressed={selected}
              onClick={() => onSelect(st.value)}
              className={`cursor-pointer rounded-xl border p-4 flex flex-col items-start transition-colors hover:border-[#0C3D4C] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C3D4C] focus-visible:ring-offset-2 ${selected ? "border-[#0C3D4C] bg-[#f0fafb]" : "border-transparent"}`}
            >
              <div className="flex items-center gap-2 mb-2 w-full">
                <FileText size={18} className="text-[#0C3D4C]" />
                <span className="font-semibold text-[#173558] truncate">{st.label}</span>
                {selected && <Check size={16} className="text-[#0C3D4C]" /> }
              </div>
              {st.description && (
                <p className="text-xs text-slate-600 truncate max-w-[200px]">{st.description}</p>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default SubTypeCards;
