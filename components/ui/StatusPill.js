"use client";

export function StatusPill({ status, className }) {
  const variants = {
    success: "bg-[#ECFDF5] text-[#10B981] border border-[#BBF7D0]",
    pending: "bg-[#FFFBEB] text-[#D97706] border border-[#FCD34D]",
    failed: "bg-[#FEF2F2] text-[#EF4444] border border-[#FECACA]",
    processing: "bg-[#EFF6FF] text-[#0C3D4C] border border-[#BFDBFE]",
    completed: "bg-[#ECFDF5] text-[#10B981] border border-[#BBF7D0]",
    cancelled: "bg-[#F3F4F6] text-[#6B7280] border border-[#E5E7EB]",
    verified: "bg-[#ECFDF5] text-[#10B981] border border-[#BBF7D0]",
    rejected: "bg-[#FEF2F2] text-[#EF4444] border border-[#FECACA]",
    held: "bg-[#FFFBEB] text-[#D97706] border border-[#FCD34D]",
    default: "bg-[#F3F4F6] text-[#6B7280] border border-[#E5E7EB]",
  };
  const variant = variants[status] || variants.default;
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${variant} ${className || ""}`}
    >
      {String(status).charAt(0).toUpperCase() + String(status).slice(1)}
    </span>
  );
}

export default StatusPill;
