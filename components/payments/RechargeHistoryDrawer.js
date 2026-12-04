"use client";

import Link from "next/link";
import { Download, Loader2, RotateCcw, X } from "lucide-react";
import { formatDate, formatINR } from "./rechargeShared";

function Row({ label, value }) {
  if (value === undefined || value === null || value === "") return null;
  return <div className="flex items-start justify-between gap-4 border-b border-[#edf5f7] py-2 text-sm"><span className="text-slate-500">{label}</span><span className="break-all text-right font-medium text-[#0C3D4C]">{String(value)}</span></div>;
}

export default function RechargeHistoryDrawer({ tx, detail, loading, error, receiptLoading, receiptError, onClose, onReceipt, repeatHref }) {
  const d = detail || tx || {};
  const status = String(d.status || "").toLowerCase();
  const refund = d.refund || {};
  const showRefund = (refund.status && refund.status !== "none") || status === "refunded" || ["initiated", "completed", "pending"].includes(String(d.refundStatus || "").toLowerCase());
  const canReceipt = ["success", "pending", "refunded"].includes(status);

  return (
    <div className="fixed inset-0 z-[1200] flex justify-end bg-[#132238]/55" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="h-full w-full max-w-xl overflow-y-auto bg-white p-5 shadow-2xl sm:p-6" role="dialog" aria-modal="true" aria-label="Recharge details">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold text-[#0C3D4C]">Recharge details</h2>
          <button type="button" onClick={onClose} aria-label="Close details" className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-600"><X size={18} /></button>
        </div>
        {loading ? <div className="mt-6 flex items-center gap-2 text-sm text-slate-500"><Loader2 size={16} className="animate-spin" /> Loading details...</div> : error ? <p className="mt-4 text-sm text-red-600">{error}</p> : (
          <div className="mt-4">
            <Row label="Reference ID" value={d.referenceId} />
            <Row label="Status" value={String(d.status || "").toUpperCase()} />
            <Row label="Number" value={d.number || d.accountNumber || d.mobileNumber || d.subscriberId} />
            <Row label="Operator" value={d.operator} />
            <Row label="Circle" value={d.circle || d.circleCode} />
            <Row label="Type" value={d.serviceType || d.type} />
            <Row label="Amount" value={formatINR(d.amount)} />
            <Row label="Payment method" value={String(d.paymentMethod || "wallet").toUpperCase()} />
            <Row label="Date & time" value={formatDate(d.timestamps?.createdAt || d.createdAt)} />
            <Row label="Failure reason" value={d.failureReason} />
            {showRefund ? (
              <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50 p-3 text-sm text-blue-800">
                <p className="font-semibold">Refund information</p>
                <p>Status: {refund.status || d.refundStatus || "completed"}</p>
                <p>Amount: {formatINR(refund.amount ?? d.refundAmount ?? d.amount)}</p>
                {refund.refundedAt || d.refundedAt ? <p>Time: {formatDate(refund.refundedAt || d.refundedAt)}</p> : null}
                {refund.reference || d.refundReference ? <p className="break-all">Reference: {refund.reference || d.refundReference}</p> : null}
              </div>
            ) : null}
            {receiptError ? <p className="mt-3 text-sm text-red-600">{receiptError}</p> : null}
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => onReceipt(d.referenceId)} disabled={receiptLoading || !canReceipt} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#026381] px-4 text-sm font-semibold text-white disabled:opacity-60">{receiptLoading ? <Loader2 size={15} className="animate-spin" /> : <Download size={15} />} Download Receipt</button>
              <Link href={repeatHref(d)} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#cfe5eb] px-4 text-sm font-semibold text-[#026381]"><RotateCcw size={15} /> Repeat</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
