"use client";

import Link from "next/link";
import { RotateCcw, Star } from "lucide-react";
import RechargeStatusBadge from "./RechargeStatusBadge";
import { formatDate, formatINR } from "./rechargeShared";

function maskNumber(value) {
  const s = String(value || "").replace(/\D/g, "");
  if (!s) return "-";
  if (s.length <= 4) return s;
  return `${"*".repeat(Math.max(0, s.length - 4))}${s.slice(-4)}`;
}

export default function RechargeHistoryRow({ tx, isSaved, savingFavorite, onToggleFavorite, onDetails, repeatHref }) {
  const number = maskNumber(tx.mobileNumber || tx.accountNumber || tx.subscriberId || tx.number);
  const type = String(tx.serviceType || tx.type || "mobile").toLowerCase() === "dth" ? "DTH" : "Mobile";
  const status = String(tx.status || "").toLowerCase();
  const refundStatus = String(tx.refundStatus || tx.refund?.status || "").toLowerCase();
  const showRefund = status === "refunded" || ["initiated", "completed", "pending"].includes(refundStatus);

  return (
    <div className="rounded-xl border border-[#e6f0f3] bg-[#fbfdfe] p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-bold text-[#0C3D4C]">{number}</p>
            <span className="text-xs text-slate-400">•</span>
            <p className="text-sm text-slate-600">{tx.operator || "Operator"}</p>
            <span className="rounded-full bg-[#eef7fa] px-2 py-0.5 text-[10px] font-semibold text-[#026381]">{type}</span>
            <RechargeStatusBadge status={tx.status} createdAt={tx.createdAt} />
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {formatDate(tx.createdAt || tx.timestamps?.createdAt)}{tx.paymentMethod ? ` • ${String(tx.paymentMethod).toUpperCase()}` : ""}
            {showRefund ? ` • Refund: ${refundStatus || "completed"}` : ""}
          </p>
        </div>
        <div className="flex items-center justify-between gap-3 sm:shrink-0 sm:flex-col sm:items-end sm:justify-start">
          <p className="text-base font-extrabold text-[#0C3D4C]">{formatINR(tx.amount)}</p>
          <div className="flex items-center gap-2">
            <button type="button" aria-label={isSaved ? "Remove favorite" : "Save favorite"} disabled={savingFavorite} onClick={() => onToggleFavorite(tx)} className="grid h-9 w-9 place-items-center rounded-lg border border-[#cfe5eb] text-slate-500 hover:bg-white disabled:opacity-60"><Star size={15} className={isSaved ? "fill-[#f0b429] text-[#f0b429]" : ""} /></button>
            <button type="button" onClick={() => onDetails(tx)} className="rounded-lg border border-[#cfe5eb] px-3 py-2 text-xs font-semibold text-[#026381] hover:bg-white">Details</button>
            <Link href={repeatHref(tx)} className="inline-flex items-center gap-1 rounded-lg border border-[#cfe5eb] px-3 py-2 text-xs font-semibold text-[#026381] hover:bg-white"><RotateCcw size={13} /> Repeat</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
