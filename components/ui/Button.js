"use client";

import { RefreshCw } from "lucide-react";

export function Button({
  children,
  className,
  disabled = false,
  loading = false,
  variant = "primary",
  size = "md",
  type = "button",
  onClick,
  fullWidth = false,
  icon,
  iconPosition = "left",
}) {
  const base = "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#0C3D4C] focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  const variants = {
    primary: "bg-[#0C3D4C] text-white hover:bg-[#0A3044] shadow-sm hover:shadow-md",
    secondary: "bg-[#F1F5F9] text-[#0C3D4C] hover:bg-[#E2E8F0]",
    outline: "border border-[#CBD5E1] text-[#0C3D4C] hover:bg-[#F8FAFC]",
    ghost: "text-[#6B7280] hover:bg-[#F1F5F9]",
    danger: "bg-[#EF4444] text-white hover:bg-[#DC2626]",
  };
  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };
  const spinner = loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : null;

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${sizes[size]} ${fullWidth ? "w-full" : ""} ${className || ""}`}
    >
      {iconPosition === "left" && icon && <span>{icon}</span>}
      {loading && spinner && !icon ? spinner : null}
      {children}
      {iconPosition === "right" && icon && <span>{icon}</span>}
    </button>
  );
}

export default Button;
