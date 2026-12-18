"use client";

export function Badge({ children, variant = "default", className }) {
  const variants = {
    default: "bg-[#F1F5F9] text-[#0C3D4C] border border-[#CBD5E1]",
    success: "bg-[#ECFDF5] text-[#10B981] border border-[#BBF7D0]",
    warning: "bg-[#FFFBEB] text-[#D97706] border border-[#FCD34D]",
    error: "bg-[#FEF2F2] text-[#EF4444] border border-[#FECACA]",
    info: "bg-[#EFF6FF] text-[#0C3D4C] border border-[#BFDBFE]",
    outline: "border border-[#CBD5E1] text-[#374151] bg-transparent",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${variants[variant]} ${className || ""}`}
    >
      {children}
    </span>
  );
}

export default Badge;
