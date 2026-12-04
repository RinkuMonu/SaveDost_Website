"use client";

import { CheckCircle2, Clock3, XCircle, RotateCcw, MinusCircle } from "lucide-react";

function getDisplay(status, createdAt) {
  const key = String(status || "").toLowerCase();
  if (key === "success") return { label: "Success", cls: "text-emerald-700 bg-emerald-50 border-emerald-200", kind: "success" };
  if (key === "pending") return { label: "Pending", cls: "text-amber-700 bg-amber-50 border-amber-200", kind: "pending" };
  if (key === "failed") return { label: "Failed", cls: "text-red-700 bg-red-50 border-red-200", kind: "failed" };
  if (key === "refunded") return { label: "Refunded", cls: "text-blue-700 bg-blue-50 border-blue-200", kind: "refund" };
  if (key === "cancelled") return { label: "Cancelled", cls: "text-slate-600 bg-slate-100 border-slate-200", kind: "neutral" };
  if (key === "expired") return { label: "Not completed", cls: "text-slate-600 bg-slate-100 border-slate-200", kind: "neutral" };
  if (key === "initiated") {
    const age = Date.now() - new Date(createdAt || 0).getTime();
    if (Number.isFinite(age) && age < 15 * 60 * 1000) return { label: "In progress", cls: "text-amber-700 bg-amber-50 border-amber-200", kind: "pending" };
    return { label: "Not completed", cls: "text-slate-600 bg-slate-100 border-slate-200", kind: "neutral" };
  }
  return { label: "Not completed", cls: "text-slate-600 bg-slate-100 border-slate-200", kind: "neutral" };
}

function StatusIcon({ kind, animate }) {
  const common = { width: 12, height: 12, "aria-hidden": true, focusable: false };
  if (kind === "success") {
    return (
      <svg {...common} viewBox="0 0 16 16" fill="none" className={animate ? "rh-status-success" : ""}>
        <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.5" />
        <path d="M5 8.2l2 2L11 6.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={animate ? { strokeDasharray: 12, strokeDashoffset: 12, animation: "rhDraw .45s .12s ease forwards" } : undefined} />
      </svg>
    );
  }
  if (kind === "failed") return <span className={animate ? "inline-grid rh-status-fail" : "inline-grid"} style={animate ? { animation: "rhShake .42s ease both" } : undefined}><XCircle size={12} aria-hidden="true" /></span>;
  if (kind === "pending") return <span className={animate ? "inline-grid rh-status-pending" : "inline-grid"} style={animate ? { animation: "rhPulse 1.8s ease-in-out infinite" } : undefined}><Clock3 size={12} aria-hidden="true" /></span>;
  if (kind === "refund") return <RotateCcw size={12} aria-hidden="true" />;
  return <MinusCircle size={12} aria-hidden="true" />;
}

export default function RechargeStatusBadge({ status, createdAt, animate = false }) {
  const { label, cls, kind } = getDisplay(status, createdAt);
  return (
    <span className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${cls}`}>
      <style>{`@keyframes rhDraw{to{stroke-dashoffset:0}}@keyframes rhShake{0%,100%{transform:translateX(0)}20%{transform:translateX(-2px)}40%{transform:translateX(2px)}60%{transform:translateX(-1px)}80%{transform:translateX(1px)}}@keyframes rhPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.55;transform:scale(.82)}}`}</style>
      <StatusIcon kind={kind} animate={animate} />
      {label}
    </span>
  );
}
