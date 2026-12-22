"use client";

import { CheckCircle2, Clock3, Download, XCircle } from "lucide-react";
import { downloadReceiptPdf } from "./paymentDownloads";
import { formatMoney, formatPaymentDate } from "./walletBillApi";

export default function PaymentStatusScreen({ order, title, onCheckStatus, checking }) {
  const status = String(order?.status || "pending").toLowerCase();
  const success = status === "success";
  const failed = status === "failed";
  const Icon = success ? CheckCircle2 : failed ? XCircle : Clock3;
  const tone = success
    ? "border-emerald-200 bg-emerald-50 text-emerald-800"
    : failed
      ? "border-rose-200 bg-rose-50 text-rose-800"
      : "border-amber-200 bg-amber-50 text-amber-800";
  const downloadReceipt = () => {
    downloadReceiptPdf(
      title || (order?.kind === "wallet_topup" ? "Wallet addition receipt" : "Bill payment receipt"),
      [
        ["Status", success ? "Successful" : failed ? "Failed" : "Pending"],
        ["Amount", formatMoney(order?.amount)],
        ...(order?.billAmount ? [["Bill amount", formatMoney(order.billAmount)], ["Fee", formatMoney(order.commission)]] : []),
        ["Reference", order?.referenceId || "—"],
        ["Bill number", order?.billNumber || "—"],
        ["Date", formatPaymentDate(order?.createdAt)],
      ],
      `finunique-receipt-${order?.referenceId || "payment"}.pdf`
    );
  };

  return (
    <section className={`rounded-2xl border p-5 sm:p-6 ${tone}`} aria-live="polite">
      <div className="flex items-start gap-3">
        <Icon size={28} className="mt-0.5 shrink-0" />
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-extrabold">
            {success ? "Payment successful" : failed ? "Payment not completed" : "Payment pending"}
          </h3>
          <p className="mt-1 text-sm leading-6">
            {success
              ? "Your request has been completed."
              : failed
                ? "No further action was taken. If your account was charged, please check your statement before retrying."
                : "We are waiting for confirmation. You can safely check the status again."}
          </p>
        </div>
      </div>
      <dl className="mt-5 grid gap-3 rounded-xl bg-white/75 p-4 text-sm sm:grid-cols-2">
        <div><dt className="text-slate-500">Amount</dt><dd className="mt-0.5 font-bold text-[#0C3D4C]">{formatMoney(order?.amount)}</dd></div>
        {order?.billAmount ? <div><dt className="text-slate-500">Bill amount</dt><dd className="mt-0.5 font-semibold text-[#0C3D4C]">{formatMoney(order.billAmount)}</dd></div> : null}
        {order?.billAmount && order?.commission ? <div><dt className="text-slate-500">Fee</dt><dd className="mt-0.5 font-semibold text-[#0C3D4C]">{formatMoney(order.commission)}</dd></div> : null}
        <div><dt className="text-slate-500">Reference</dt><dd className="mt-0.5 break-all font-semibold text-[#0C3D4C]">{order?.referenceId || "—"}</dd></div>
        {order?.billNumber ? <div><dt className="text-slate-500">Bill number</dt><dd className="mt-0.5 font-semibold text-[#0C3D4C]">{order.billNumber}</dd></div> : null}
        <div><dt className="text-slate-500">Date</dt><dd className="mt-0.5 font-semibold text-[#0C3D4C]">{formatPaymentDate(order?.createdAt)}</dd></div>
      </dl>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        {!success && !failed ? (
          <button type="button" onClick={onCheckStatus} disabled={checking} className="min-h-11 rounded-xl bg-[#026381] px-4 text-sm font-bold text-white disabled:opacity-60">
            {checking ? "Checking status…" : "Check status"}
          </button>
        ) : null}
        {success ? (
          <button type="button" onClick={downloadReceipt} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-current px-4 text-sm font-bold">
            <Download size={16} /> Download receipt
          </button>
        ) : null}
      </div>
    </section>
  );
}
