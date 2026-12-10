"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Copy, Loader2 } from "lucide-react";
import { apiFetch, formatDate, formatINR, formatRechargeNumber } from "./rechargeShared";
import { clearIdempotencyKey, makeIdempotencyKey } from "./walletBillApi";
import { useServiceMode } from "./useServiceMode";

function Step({ label, state }) {
  const active = state === "active";
  const done = state === "done";
  return (
    <div className="flex flex-1 flex-col items-center gap-1.5 text-center">
      <div className={`flex h-7 w-7 items-center justify-center rounded-full border text-[11px] font-bold transition-colors duration-300 ${done ? "border-emerald-500 bg-emerald-500 text-white" : active ? "border-amber-400 bg-amber-50 text-amber-700 motion-safe:animate-pulse" : "border-slate-200 bg-white text-slate-400"}`}>{done ? "✓" : "•"}</div>
      <span className={`text-[10px] leading-tight sm:text-[11px] ${done ? "text-emerald-700" : active ? "text-amber-700" : "text-slate-400"}`}>{label}</span>
    </div>
  );
}

function StatusIcon({ kind }) {
  if (kind === "success") {
    return (
      <span className="status-pop grid h-14 w-14 place-items-center rounded-full bg-white text-emerald-600 shadow-sm">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle className="status-circle" cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path className="status-draw" d="M7.5 12.3l3 3 6-6.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    );
  }
  if (kind === "failed") {
    return (
      <span className="status-shake grid h-14 w-14 place-items-center rounded-full bg-white text-red-600 shadow-sm">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle className="status-circle" cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path className="status-cross" d="M8.2 8.2 15.8 15.8M15.8 8.2 8.2 15.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </span>
    );
  }
  return (
    <span className="status-pop grid h-14 w-14 place-items-center rounded-full bg-white text-amber-600 shadow-sm">
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <g className="status-hand"><line x1="12" y1="12" x2="12" y2="8.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></g>
      </svg>
    </span>
  );
}

export default function RechargeStatusScreen({ result, type = "mobile", formNumber, formAmount, pollTimedOut, checking, onCheckStatus, onTryAgain, onNewRecharge, canRetry }) {
  const { config } = useServiceMode();
  const [copied, setCopied] = useState(false);
  const [mockBusy, setMockBusy] = useState("");
  const [mockError, setMockError] = useState("");
  const rawStatus = String(result?.status || "").toLowerCase();
  const isSuccess = rawStatus === "success";
  const isRefunded = rawStatus === "refunded";
  const paymentMethod = String(result?.paymentMethod || "wallet").toLowerCase();
  const isGateway = ["upi", "card", "netbanking"].includes(paymentMethod);
  const rawPaymentStatus = String(result?.paymentStatus || "").toLowerCase();
  const paymentStatus = ["paid", "pending", "failed", "expired"].includes(rawPaymentStatus)
    ? rawPaymentStatus
    : (isGateway ? "pending" : "paid");
  const paymentPending = isGateway && paymentStatus === "pending";
  const paymentFailed = isGateway && (paymentStatus === "failed" || paymentStatus === "expired");
  const isPending = !paymentFailed && (paymentPending || rawStatus === "pending" || rawStatus === "initiated");
  const isFailed = paymentFailed || (!isPending && !isSuccess);
  const verifyingPayment = paymentPending;
  const serviceKey = ({ mobile: "mobile_recharge", dth: "dth", postpaid: "postpaid", fastag: "fastag" })[type] || type;
  const isMockMode = config?.services?.[serviceKey]?.mode === "mock" && config?.services?.[serviceKey]?.active === true;

  useEffect(() => { if (!copied) return; const t = setTimeout(() => setCopied(false), 1500); return () => clearTimeout(t); }, [copied]);

  const title = isSuccess
    ? "Recharge successful"
    : isRefunded
      ? "Recharge refunded"
      : verifyingPayment
        ? "Waiting for payment"
        : isPending
          ? "Recharge in progress"
          : "Recharge failed";
  const body = isSuccess
    ? `Your ${type === "dth" ? "DTH" : "mobile"} recharge has been completed.`
    : verifyingPayment
      ? "Complete the payment to continue. We will start your recharge as soon as the payment is confirmed."
      : isPending
        ? (pollTimedOut ? "This is taking longer than usual. You do not need to wait here. We will update the status in your recharge history." : "We are sending your recharge to the operator. This usually takes less than a minute.")
        : "The recharge could not be completed. Any amount deducted will be handled according to the payment status.";

  const step1 = isSuccess ? "done" : verifyingPayment ? "active" : isPending ? "done" : isFailed ? "done" : "done";
  const step2 = isSuccess ? "done" : verifyingPayment ? "todo" : isPending ? "active" : "todo";
  const step3 = isSuccess ? "done" : "todo";

  const number = formatRechargeNumber(
    result?.mobileNumber || result?.accountNumber || result?.subscriberId || result?.number || result?.vehicleNumber || result?.customerNumber || result?.consumerNumber || formNumber,
    type
  );
  const amount = result?.amount ?? formAmount;
  const ref = result?.referenceId || "";
  const rs = String(result?.refund?.status || (isRefunded ? "completed" : "")).toLowerCase();
  const showRefund = ["completed", "initiated", "pending"].includes(rs) || isRefunded;

  const copyRef = async () => {
    if (!ref) return;
    try { await navigator.clipboard.writeText(ref); setCopied(true); } catch { setCopied(false); }
  };

  const runMockVerify = async (status) => {
    if (!ref || mockBusy) return;
    setMockBusy(status);
    setMockError("");
    try {
      const scope = `recharge-payment:${ref}`;
      await apiFetch(`/api/recharge/transactions/${encodeURIComponent(ref)}/verify-payment`, {
        method: "POST",
        body: { status, idempotencyKey: makeIdempotencyKey(scope) },
      });
      clearIdempotencyKey(scope);
      await onCheckStatus?.();
    } catch (e) {
      setMockError("We could not update the payment status. Please try again.");
    } finally {
      setMockBusy("");
    }
  };

  return (
    <div className="mt-5 space-y-4 motion-safe:animate-[fadeSlideIn_.25s_ease-out]">
      <style>{`@keyframes fadeSlideIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}@keyframes statusPop{0%{transform:scale(.6);opacity:.4}70%{transform:scale(1.06);opacity:1}100%{transform:scale(1);opacity:1}}@keyframes statusDraw{to{stroke-dashoffset:0}}@keyframes statusShake{0%,100%{transform:translateX(0)}20%{transform:translateX(-3px)}40%{transform:translateX(3px)}60%{transform:translateX(-2px)}80%{transform:translateX(2px)}}@keyframes statusSpin{to{transform:rotate(360deg)}}.status-pop{animation:statusPop .35s ease-out both}.status-circle{stroke-dasharray:72;stroke-dashoffset:72;animation:statusDraw .5s .1s ease forwards}.status-draw{stroke-dasharray:20;stroke-dashoffset:20;animation:statusDraw .45s .35s ease forwards}.status-cross{stroke-dasharray:24;stroke-dashoffset:24;animation:statusDraw .35s .35s ease forwards}.status-shake{animation:statusPop .35s ease-out both, statusShake .35s .45s ease-in-out}.status-hand{transform-origin:12px 12px;animation:statusSpin 6s linear infinite}@media (prefers-reduced-motion: reduce){.motion-safe\\:animate-[fadeSlideIn_.25s_ease-out],.status-pop,.status-circle,.status-draw,.status-cross,.status-shake,.status-hand{animation:none!important;stroke-dashoffset:0!important;transform:none!important;opacity:1!important}}`}</style>
      <div className={`rounded-2xl border p-4 text-center sm:p-5 ${isSuccess ? "border-emerald-200 bg-emerald-50" : isPending ? "border-amber-200 bg-amber-50" : "border-red-200 bg-red-50"}`}>
        <div className="mx-auto mb-3 flex items-center justify-center">
          <StatusIcon kind={isSuccess ? "success" : isPending ? "pending" : "failed"} />
        </div>
        <h2 className={`text-lg font-extrabold ${isSuccess ? "text-emerald-800" : isPending ? "text-amber-800" : "text-red-800"}`}>{title}</h2>
        <p className={`mt-1 text-sm ${isSuccess ? "text-emerald-700" : isPending ? "text-amber-700" : "text-red-700"}`}>{body}</p>
        {isPending && pollTimedOut ? <Link href="/service-payment/recharge-history" className="mt-2 inline-block text-sm font-semibold text-[#026381] underline">View history</Link> : null}

        {isPending ? (
          <div className="mt-4 flex items-start gap-2 rounded-xl bg-white/70 px-3 py-3">
            <Step label={verifyingPayment ? "Payment pending" : "Payment received"} state={step1} />
            <div className={`mt-3 h-px flex-1 ${step2 !== "todo" ? "bg-amber-300" : "bg-slate-200"}`} />
            <Step label="Sending to operator" state={step2} />
            <div className={`mt-3 h-px flex-1 ${step3 === "done" ? "bg-emerald-300" : "bg-slate-200"}`} />
            <Step label="Recharge confirmed" state={step3} />
          </div>
        ) : null}

        {isPending && isGateway && isMockMode && verifyingPayment ? (
          <div className="mt-3 rounded-xl border border-violet-200 bg-violet-50 p-3 text-left text-sm text-violet-900">
            <p className="font-semibold">Simulation mode</p>
            <p className="mt-1 text-[12px] text-violet-800">Use these buttons to simulate the payment result for this reference.</p>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <button type="button" onClick={() => runMockVerify("success")} disabled={!!mockBusy || !ref} className="inline-flex h-10 min-h-[44px] items-center justify-center rounded-lg bg-emerald-600 px-3 text-sm font-semibold text-white disabled:opacity-60">{mockBusy === "success" ? "Processing..." : "Simulate success"}</button>
              <button type="button" onClick={() => runMockVerify("failed")} disabled={!!mockBusy || !ref} className="inline-flex h-10 min-h-[44px] items-center justify-center rounded-lg border border-red-200 bg-white px-3 text-sm font-semibold text-red-700 disabled:opacity-60">{mockBusy === "failed" ? "Processing..." : "Simulate failed"}</button>
            </div>
            {mockError ? <p className="mt-2 text-[12px] text-red-700">{mockError}</p> : null}
          </div>
        ) : null}

        {showRefund ? (
          <div className="mt-3 rounded-xl border border-blue-200 bg-blue-50 p-3 text-left text-sm text-blue-800">
            <p className="font-semibold">Refund to wallet</p>
            <p>Status: {rs === "pending" ? "initiated" : (rs || "completed")}</p>
            {result?.refund?.amount ?? result?.amount ? <p>Amount: {formatINR(result?.refund?.amount ?? result?.amount)}</p> : null}
            {result?.refund?.refundedAt ? <p>Date: {formatDate(result.refund.refundedAt)}</p> : null}
          </div>
        ) : isFailed ? <p className="mt-2 text-sm text-red-700">If payment was deducted, refund will be processed as per server status.</p> : null}
      </div>

      <div className="rounded-2xl border border-[#d9edf2] bg-[#f7fafb] p-4 text-sm">
        {number && number !== "-" ? <div className="flex items-center justify-between gap-3"><span className="text-slate-500">{type === "dth" ? "Subscriber ID" : type === "fastag" ? "Vehicle / FASTag" : "Mobile"}</span><span className="font-semibold text-[#0C3D4C]">{number}</span></div> : null}
        {result?.operator ? <div className="mt-2 flex items-center justify-between gap-3"><span className="text-slate-500">Operator</span><span className="text-right font-semibold text-[#0C3D4C]">{result.operator}</span></div> : null}
        {amount !== undefined && amount !== null && amount !== "" ? <div className="mt-2 flex items-center justify-between gap-3"><span className="text-slate-500">Amount</span><span className="font-semibold text-[#0C3D4C]">{formatINR(amount)}</span></div> : null}
        {paymentMethod ? <div className="mt-2 flex items-center justify-between gap-3"><span className="text-slate-500">Payment method</span><span className="font-semibold text-[#0C3D4C]">{paymentMethod.toUpperCase()}</span></div> : null}
        {result?.createdAt || result?.created_at || result?.createdOn || result?.paymentCreatedAt || result?.timestamps?.createdAt || result?.timestamps?.created_at ? <div className="mt-2 flex items-center justify-between gap-3"><span className="text-slate-500">Date & time</span><span className="text-right font-semibold text-[#0C3D4C]">{formatDate(result.createdAt || result.created_at || result.createdOn || result.paymentCreatedAt || result.timestamps?.createdAt || result.timestamps?.created_at)}</span></div> : null}
        {ref ? <div className="mt-2 flex items-center justify-between gap-3"><span className="text-slate-500">Reference ID</span><span className="flex items-center gap-2 font-semibold text-[#0C3D4C]"><span className="max-w-[140px] truncate sm:max-w-[220px]">{ref}</span><button type="button" onClick={copyRef} aria-label="Copy reference ID" className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#cfe5eb] text-[#026381] hover:bg-white"><Copy size={14} /></button></span></div> : null}
        {copied ? <p className="mt-1 text-right text-[11px] text-emerald-600">Copied</p> : null}
      </div>

      <div className="flex flex-col gap-3">
        {isPending ? (
          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={onCheckStatus} disabled={checking} className="inline-flex h-11 min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00a8e8] to-[#026381] px-4 text-sm font-bold text-white disabled:opacity-70 sm:flex-1">{checking ? <Loader2 size={15} className="animate-spin" /> : null}{checking ? "Checking..." : "Check status"}</button>
            <button type="button" onClick={onNewRecharge} className="inline-flex h-11 min-h-[44px] w-full items-center justify-center whitespace-nowrap rounded-xl border border-[#cfe5eb] px-3 text-[13px] font-semibold text-[#026381] hover:bg-[#f7fafb] sm:flex-1 sm:px-4 sm:text-sm">Recharge another number</button>
          </div>
        ) : isFailed || isRefunded ? (
          <div className="flex flex-col gap-3 sm:flex-row">
            {canRetry ? <button type="button" onClick={onTryAgain} className="inline-flex h-11 min-h-[44px] w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#00a8e8] to-[#026381] px-4 text-sm font-bold text-white sm:flex-1">Try again</button> : null}
            <button type="button" onClick={onNewRecharge} className="inline-flex h-11 min-h-[44px] w-full items-center justify-center whitespace-nowrap rounded-xl border border-[#cfe5eb] px-3 text-[13px] font-semibold text-[#026381] hover:bg-[#f7fafb] sm:flex-1 sm:px-4 sm:text-sm">Recharge another number</button>
          </div>
        ) : (
          <button type="button" onClick={onNewRecharge} className="inline-flex h-11 min-h-[44px] w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#00a8e8] to-[#026381] px-4 text-sm font-bold text-white">Recharge another number</button>
        )}
        <Link href="/" className="inline-flex min-h-[44px] items-center justify-center text-sm font-semibold text-slate-500 hover:text-[#026381]">Back to home</Link>
      </div>
    </div>
  );
}
