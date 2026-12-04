"use client";

import { CheckCircle2, Clock3, XCircle, RotateCcw, MinusCircle } from "lucide-react";

function getDisplay(status, createdAt) {
  const key = String(status || "").toLowerCase();
  if (key === "success") return { label: "Success", cls: "text-emerald-700 bg-emerald-50 border-emerald-200", Icon: CheckCircle2 };
  if (key === "pending") return { label: "Pending", cls: "text-amber-700 bg-amber-50 border-amber-200", Icon: Clock3 };
  if (key === "failed") return { label: "Failed", cls: "text-red-700 bg-red-50 border-red-200", Icon: XCircle };
  if (key === "refunded") return { label: "Refunded", cls: "text-blue-700 bg-blue-50 border-blue-200", Icon: RotateCcw };
  if (key === "cancelled") return { label: "Cancelled", cls: "text-slate-600 bg-slate-100 border-slate-200", Icon: MinusCircle };
  if (key === "expired") return { label: "Not completed", cls: "text-slate-600 bg-slate-100 border-slate-200", Icon: MinusCircle };
  if (key === "initiated") {
    const age = Date.now() - new Date(createdAt || 0).getTime();
    if (Number.isFinite(age) && age < 15 * 60 * 1000) return { label: "In progress", cls: "text-amber-700 bg-amber-50 border-amber-200", Icon: Clock3 };
    return { label: "Not completed", cls: "text-slate-600 bg-slate-100 border-slate-200", Icon: MinusCircle };
  }
  return { label: "Not completed", cls: "text-slate-600 bg-slate-100 border-slate-200", Icon: MinusCircle };
}

export default function RechargeStatusBadge({ status, createdAt }) {
  const { label, cls, Icon } = getDisplay(status, createdAt);
  return <span className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${cls}`}><Icon size={12} aria-hidden="true" />{label}</span>;
}
