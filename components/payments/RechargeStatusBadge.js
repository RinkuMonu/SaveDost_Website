"use client";

const tones = {
  success: "text-emerald-700 bg-emerald-50 border-emerald-200",
  pending: "text-amber-700 bg-amber-50 border-amber-200",
  initiated: "text-amber-700 bg-amber-50 border-amber-200",
  failed: "text-red-700 bg-red-50 border-red-200",
  refunded: "text-blue-700 bg-blue-50 border-blue-200",
};

export default function RechargeStatusBadge({ status }) {
  const key = String(status || "").toLowerCase();
  const label = key ? key.charAt(0).toUpperCase() + key.slice(1) : "Unknown";
  return <span className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-semibold ${tones[key] || "text-slate-600 bg-slate-50 border-slate-200"}`}>{label}</span>;
}
