"use client";

function getDisplay(status, createdAt) {
  const key = String(status || "").toLowerCase();
  if (key === "success") return { label: "Success", cls: "text-emerald-700 bg-emerald-50 border-emerald-200" };
  if (key === "pending") return { label: "Pending", cls: "text-amber-700 bg-amber-50 border-amber-200" };
  if (key === "failed") return { label: "Failed", cls: "text-red-700 bg-red-50 border-red-200" };
  if (key === "refunded") return { label: "Refunded", cls: "text-blue-700 bg-blue-50 border-blue-200" };
  if (key === "expired") return { label: "Not completed", cls: "text-slate-600 bg-slate-100 border-slate-200" };
  if (key === "initiated") {
    const age = Date.now() - new Date(createdAt || 0).getTime();
    if (Number.isFinite(age) && age < 15 * 60 * 1000) return { label: "In progress", cls: "text-amber-700 bg-amber-50 border-amber-200" };
    return { label: "Not completed", cls: "text-slate-600 bg-slate-100 border-slate-200" };
  }
  return { label: "Not completed", cls: "text-slate-600 bg-slate-100 border-slate-200" };
}

export default function RechargeStatusBadge({ status, createdAt }) {
  const { label, cls } = getDisplay(status, createdAt);
  return <span className={`inline-flex shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${cls}`}>{label}</span>;
}
