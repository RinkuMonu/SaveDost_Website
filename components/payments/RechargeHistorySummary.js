"use client";

import { formatINR } from "./rechargeShared";

function Card({ label, value, loading, tone = "text-[#0C3D4C]" }) {
  return (
    <div className="rounded-2xl border border-[#dceef2] bg-white/90 p-4 shadow-sm backdrop-blur">
      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">{label}</p>
      {loading ? <div className="mt-3 h-8 w-28 animate-pulse rounded-lg bg-[#e8f3f7]" /> : <p className={`mt-2 text-2xl font-extrabold ${tone}`}>{value}</p>}
    </div>
  );
}

export default function RechargeHistorySummary({ summary, loading }) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <Card label="Total recharge amount" value={formatINR(summary?.totalSuccessfulAmount ?? 0)} loading={loading} tone="text-[#026381]" />
      <Card label="Successful" value={summary?.successCount ?? 0} loading={loading} tone="text-emerald-700" />
      <Card label="Failed" value={summary?.failedCount ?? 0} loading={loading} tone="text-red-600" />
    </div>
  );
}
