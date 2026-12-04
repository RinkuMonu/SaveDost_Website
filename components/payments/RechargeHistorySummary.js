"use client";

import { formatINR } from "./rechargeShared";

function Card({ label, value, loading }) {
  return (
    <div className="rounded-xl border border-[#e6f0f3] bg-[#fbfdfe] p-4">
      <p className="text-xs font-medium text-slate-500">{label}</p>
      {loading ? <div className="mt-2 h-7 w-20 animate-pulse rounded bg-[#e8f3f7]" /> : <p className="mt-1 text-xl font-extrabold text-[#0C3D4C]">{value}</p>}
    </div>
  );
}

export default function RechargeHistorySummary({ summary, loading }) {
  return (
    <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <Card label="Total recharges" value={summary?.totalRecharges ?? 0} loading={loading} />
      <Card label="Amount recharged" value={formatINR(summary?.totalSuccessfulAmount ?? 0)} loading={loading} />
      <Card label="Failed" value={summary?.failedCount ?? 0} loading={loading} />
      <Card label="Refunded" value={summary?.refundedCount ?? 0} loading={loading} />
    </div>
  );
}
