"use client";

import { ChevronDown } from "lucide-react";

function optValue(opt) {
  return opt != null && typeof opt === "object" && !Array.isArray(opt) ? opt.value : opt?.[0];
}

function optLabel(opt) {
  return opt != null && typeof opt === "object" && !Array.isArray(opt) ? opt.label : opt?.[1] ?? String(opt);
}

export function Select({ id, label, value, onChange, options, placeholder = "Select an option", required = false, error, disabled = false, className }) {
  const handleChange = (e) => {
    const val = e.target.value;
    onChange(val === "" ? null : val);
  };

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-semibold text-[#374151] mb-1">
          {label} {required && <span className="text-[#EF4444] ml-0.5">*</span>}
        </label>
      )}
      <div className="relative w-full min-w-[200px]">
        <select
          id={id}
          value={value == null ? "" : String(value)}
          onChange={handleChange}
          disabled={disabled}
          required={required}
          className={`w-full min-w-[200px] rounded-xl border px-4 py-2.5 text-sm text-[#111827] bg-white focus:outline-none focus:ring-2 focus:ring-[#0C3D4C] transition-colors disabled:bg-[#F9FAFB] appearance-none cursor-pointer ${className || ""} ${error ? "border-[#EF4444]" : "border-[#CBD5E1]"}`}
        >
          {options.map((opt, index) => {
            const val = optValue(opt);
            const lbl = optLabel(opt);
            return (
              <option key={`${index}-${val}`} value={val == null ? "" : val}>
                {lbl}
              </option>
            );
          })}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280] pointer-events-none" />
      </div>
      {error && <p className="text-xs text-[#EF4444] font-medium">{error}</p>}
    </div>
  );
}

export default Select;
