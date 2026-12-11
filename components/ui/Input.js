"use client";

import { Eye, EyeOff } from "lucide.react";
import { useState } from "react";

export function Input({
  id,
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required = false,
  error,
  helperText,
  disabled = false,
  readOnly = false,
  mask = false,
  maxLength,
  minLength,
  autoComplete = "off",
  className,
  showMaskToggle = false,
}) {
  const [show, setShow] = useState(false);
  const isMasked = mask && type === "password" && !show;
  const displayValue = isMasked ? "•".repeat(String(value || "").length) : value;

  const handleChange = (e) => {
    if (readOnly) return;
    onChange(e);
  };

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-semibold text-[#374151] mb-1">
          {label} {required && <span className="text-[#EF4444] ml-0.5">*</span>}
        </label>
      )}
      <div className="relative">
        <input
          id={id}
          type={isMasked ? "text" : type}
          value={displayValue}
          onChange={handleChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          autoComplete={autoComplete}
          maxLength={maxLength}
          minLength={minLength}
          className={`w-full rounded-xl border px-4 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0C3D4C] focus:border-transparent transition-colors disabled:bg-[#F9FAFB] ${className || ""} ${error ? "border-[#EF4444]" : "border-[#CBD5E1]"}`}
        />
        {showMaskToggle && type === "password" && (
          <button
            type="button"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#0C3D4C] transition-colors"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? "Hide password" : "Show password"}
          >
            {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
      {error && <p className="text-xs text-[#EF4444] font-medium">{error}</p>}
      {helperText && !error && <p className="text-xs text-[#6B7280]">{helperText}</p>}
    </div>
  );
}

export default Input;
