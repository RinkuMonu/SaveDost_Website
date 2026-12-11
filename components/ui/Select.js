"use client";

import { ChevronDown } from "lucide.react";
import { useState } from "react";

export function Select({ id, label, value, onChange, options, placeholder = "Select an option", required = false, error, disabled = false, className }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-semibold text-[#374151] mb-1">
          {label} {required && <span className="text-[#EF4444] ml-0.5">*</span>}
        </label>
      )}
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          disabled={disabled}
          className={`w-full rounded-xl border px-4 py-2.5 text-sm text-[#111827] bg-white focus:outline-none focus:ring-2 focus:ring-[#0C3D4C] transition-colors disabled:bg-[#F9FAFB] ${className || ""} ${error ? "border-[#EF4444]" : "border-[#CBD5E1]"}`}
          aria-expanded={isOpen}
        >
          <span>{value ? options.find((o) => o.value === value)?.label : placeholder}</span>
          <ChevronDown className={`w-4 h-4 text-[#6B7280] ml-auto transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
        </button>
        {isOpen && (
          <div className="absolute z-50 mt-1 w-full rounded-xl border border-[#CBD5E1] bg-white shadow-lg max-h-60 overflow-y-auto">
            {options.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-2 text-sm transition-colors ${opt.value === value ? "bg-[#EFF6FF] text-[#0C3D4C] font-medium" : "text-[#374151] hover:bg-[#F8FAFC]"}`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}
      </div>
      {error && <p className="text-xs text-[#EF4444] font-medium">{error}</p>}
    </div>
  );
}

export default Select;
