"use client";

import Link from "next/link";
import { RotateCcw } from "lucide-react";
import RechargeStatusBadge from "./RechargeStatusBadge";
import { formatDate, formatINR, formatRechargeNumber } from "./rechargeShared";

export default function RecentRecharges({ items = [], loading, error, onRetry, onRepeat, type = "mobile" }) {
  const label = type === "dth" ? "Recent DTH Recharges" : "Recent Recharges";
  const visible = (Array.isArray(items) ? items : []).slice(0, 3);
  return (
    <div className="mt-6 border-t border-[#e6f0f3] pt-4">
      <div className="mb-2 flex items-center justify-between gap-3">
        <h3 className="text-sm font-bold text-[#0C3D4C]">{label}</h3>
        <div className="flex items-center gap-3">
          <button type="button" onClick={onRetry} className="text-xs font-semibold text-[#026381] hover:text-[#00a8e8]">Refresh</button>
          <Link href={`/service-payment/recharge-history?type=${type}`} className="text-xs font-semibold text-[#026381] hover:text-[#00a8e8]">View all</Link>
        </div>
      </div>
      {loading ? (
        <div className="space-y-2">{[1, 2, 3].map((i) => <div key={i} className="h-[68px] animate-pulse rounded-xl bg-[#eef7fa]" />)}</div>
      ) : error ? (
        <div className="rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">
          <p>{error}</p>
          <button type="button" onClick={onRetry} className="mt-2 font-semibold text-[#026381] underline">Retry</button>
        </div>
      ) : visible.length === 0 ? (
        <p className="py-2 text-sm text-slate-500">No recent recharges yet.</p>
      ) : (
        <div className="space-y-2">
          {visible.map((tx) => {
            const serviceType = String(tx.serviceType || tx.type || type || "mobile").toLowerCase();
            const number = formatRechargeNumber(tx.mobileNumber || tx.accountNumber || tx.subscriberId || tx.number || tx.vehicleNumber || tx.customerNumber || tx.consumerNumber, serviceType);
            return (
              <div key={tx.referenceId || tx._id || tx.createdAt} className="flex min-h-[68px] items-center justify-between gap-3 rounded-xl border border-[#e6f0f3] bg-[#fbfdfe] px-3 py-2">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-[#0C3D4C]">{number} <span className="text-slate-400">•</span> {tx.operator || "Operator"}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                    <RechargeStatusBadge status={tx.status} createdAt={tx.createdAt} />
                    <span>{formatDate(tx.createdAt)}</span>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-[13px] font-bold text-[#0C3D4C]">{formatINR(tx.amount)}</p>
                  <button type="button" onClick={() => onRepeat?.(tx)} className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#026381] hover:text-[#00a8e8]"><RotateCcw size={12} /> Repeat</button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
