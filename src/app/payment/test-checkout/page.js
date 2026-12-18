"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertTriangle, Banknote, ChevronDown, CheckCircle2, Clock3, Copy, CreditCard, Landmark, Loader2, Lock, Mail, Phone, RefreshCw, ShieldCheck, Smartphone, Timer, XCircle, X } from "lucide-react";
import { apiFetch, formatDate } from "../../../../components/payments/rechargeShared";
import { useServiceMode } from "../../../../components/payments/useServiceMode";

function safeReturnTo(v) {
  const s = String(v || "").trim();
  if (s.startsWith("/") && !s.startsWith("//")) return s;
  return "/service-payment/mobile";
}

function methodMeta(method) {
  const m = String(method || "").toLowerCase();
  if (m === "upi") return { label: "UPI", Icon: Smartphone, hint: "Pay using your UPI app" };
  if (m === "card") return { label: "Card", Icon: CreditCard, hint: "Debit or credit card" };
  if (m === "netbanking") return { label: "Net Banking", Icon: Landmark, hint: "Pay from your bank account" };
  return { label: m ? m.toUpperCase() : "Payment", Icon: Banknote, hint: "Secure payment" };
}

function friendlyError(e, fallback) {
  const isNetwork = e instanceof TypeError || /failed to fetch|networkerror|network request failed|load failed|abort/i.test(String(e?.message || ""));
  if (isNetwork) return { message: "Check your internet connection and try again.", kind: "transient" };
  const raw = String(e?.data?.message || e?.data?.error || e?.message || "").trim();
  const lower = raw.toLowerCase();
  if (lower.includes("mock mode") || lower.includes("payment verification is only available") || lower.includes("simulation payment is currently unavailable")) {
    return { message: "Payment verification is currently unavailable. Please try again later or return to the payment page.", kind: "unavailable" };
  }
  if (e?.status === 401) return { message: "Your session has expired. Please sign in again to continue.", kind: "auth" };
  if (e?.status === 403) return { message: "You do not have access to this payment request. Please return to the payment page.", kind: "forbidden" };
  if (e?.status === 404) return { message: "We could not find this payment request. It may be invalid or expired. Please return to the payment page.", kind: "missing" };
  if (lower.includes("expired")) return { message: "This payment session has expired. Please return to the payment page and try again.", kind: "expired" };
  if (e?.status === 409) return { message: "This payment request is already being processed. Check its status before trying again.", kind: "invalid" };
  if (e?.status === 422) return { message: "Please review the payment details and try again.", kind: "invalid" };
  if (e?.status === 429) return { message: "Too many requests. Please wait a moment and try again.", kind: "transient" };
  if (e?.status >= 500) return { message: "Something went wrong on our side. Please try again in a moment.", kind: "transient" };
  return { message: fallback || "Something went wrong. Please try again.", kind: "transient" };
}

function isMockUnavailableError(e) {
  const raw = String(e?.data?.message || e?.data?.error || e?.message || "").toLowerCase();
  return raw.includes("mock mode") || raw.includes("payment verification is only available") || raw.includes("currently unavailable");
}

function StatusPill({ tone, children }) {
  const tones = {
    amber: "bg-amber-50 text-amber-700 ring-amber-200",
    green: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    red: "bg-red-50 text-red-700 ring-red-200",
    slate: "bg-slate-100 text-slate-600 ring-slate-200",
    blue: "bg-sky-50 text-[#026381] ring-sky-200",
  };
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ring-1 ${tones[tone] || tones.slate}`}>{children}</span>;
}

function serviceKeyFromPath(value) {
  const service = String(value || "").split("?")[0].split("/").filter(Boolean).pop();
  return ({
    mobile: "mobile_recharge",
    dth: "dth",
    postpaid: "postpaid",
    fastag: "fastag",
  })[service] || "mobile_recharge";
}

function serviceKeyFromTransaction(value, fallback) {
  const service = String(value || "").toLowerCase();
  return ({
    mobile: "mobile_recharge",
    mobile_recharge: "mobile_recharge",
    dth: "dth",
    postpaid: "postpaid",
    fastag: "fastag",
  })[service] || fallback;
}

function CheckoutConfirmationInner() {
  const router = useRouter();
  const sp = useSearchParams();
  const { config, loading: modeLoading } = useServiceMode();
  const ref = String(sp.get("ref") || sp.get("referenceId") || sp.get("verifyRef") || "").trim();
  const returnTo = safeReturnTo(sp.get("returnTo"));
  const serviceKey = serviceKeyFromPath(returnTo);
  const serviceMode = config?.services?.[serviceKey];
  const gatewayMock = config?.paymentGateway?.mode === "mock" && config?.paymentGateway?.active === true;
  const isMock = gatewayMock && serviceMode?.mode === "mock" && serviceMode?.active === true;
  const [tx, setTx] = useState(null);
  const transactionService = config?.services?.[serviceKeyFromTransaction(tx?.serviceType || tx?.type, serviceKey)];
  const isMockForTransaction = gatewayMock && transactionService?.mode === "mock" && transactionService?.active === true;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [errorKind, setErrorKind] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState("");
  const [result, setResult] = useState("");
  const [copied, setCopied] = useState(false);
  const [remaining, setRemaining] = useState(5 * 60);
  const [showDetails, setShowDetails] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [mockUnavailable, setMockUnavailable] = useState(false);
  const busyRef = useRef(false);
  const expired = remaining <= 0 && !result;
  const supportEmail = "help@savedost.com";
  const supportPhone = "8503886688";

  useEffect(() => {
    if (!modeLoading && !isMock) router.replace("/");
  }, [isMock, modeLoading, router]);

  const loadTx = useCallback(async (cancelledRef) => {
    if (modeLoading) return;
    if (!isMock || !ref) { setLoading(false); if (!ref) { setError("Missing payment reference. Please return to the payment page."); setErrorKind("missing"); } return; }
    setLoading(true); setError(""); setErrorKind("");
    try {
      const data = await apiFetch(`/api/recharge/transactions/${encodeURIComponent(ref)}`);
      const t = data?.data || data || {};
      if (cancelledRef?.current) return;
      const method = String(t?.paymentMethod || "").toLowerCase();
      const st = String(t?.status || "").toLowerCase();
      const ps = String(t?.paymentStatus || "").toLowerCase();
      if (method === "wallet") {
        setError("This payment was completed using wallet balance. Please return to the payment page to view its status.");
        setErrorKind("invalid");
        setTx(t);
        return;
      }
      if (["success", "failed", "refunded"].includes(st) || ["failed", "expired"].includes(ps)) {
        const expiredState = ps === "expired" || st === "expired";
        setError(expiredState ? "This payment session has expired. Please return to the payment page and try again." : "This payment request is no longer awaiting confirmation. Please return to the payment page to view its status.");
        setErrorKind(expiredState ? "expired" : "invalid");
        setTx(t);
        return;
      }
      setTx(t);
    } catch (e) {
      if (cancelledRef?.current) return;
      if (e?.status === 401) { router.replace(`/login?returnTo=${encodeURIComponent(`/payment/test-checkout?ref=${encodeURIComponent(ref)}&returnTo=${encodeURIComponent(returnTo)}`)}`); return; }
      const info = friendlyError(e, "Unable to load payment details. Please try again.");
      if (info.kind === "unavailable" || isMockUnavailableError(e)) setMockUnavailable(true);
      setError(info.message); setErrorKind(info.kind);
    } finally { if (!cancelledRef?.current) setLoading(false); }
  }, [isMock, modeLoading, ref, returnTo, router]);

  useEffect(() => {
    if (modeLoading) return undefined;
    const cancelledRef = { current: false };
    loadTx(cancelledRef);
    return () => { cancelledRef.current = true; };
  }, [loadTx, modeLoading]);

  useEffect(() => {
    if (!isMock || !tx || result || expired || mockUnavailable) return;
    const t = setInterval(() => setRemaining((r) => (r <= 1 ? 0 : r - 1)), 1000);
    return () => clearInterval(t);
  }, [isMock, tx, result, expired, mockUnavailable]);

  useEffect(() => { if (!copied) return; const t = setTimeout(() => setCopied(false), 1800); return () => clearTimeout(t); }, [copied]);

  const timeText = useMemo(() => {
    const m = Math.floor(Math.max(0, remaining) / 60);
    const s = Math.max(0, remaining) % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }, [remaining]);

  const goBack = () => {
    const url = `${returnTo}${returnTo.includes("?") ? "&" : "?"}ref=${encodeURIComponent(ref)}`;
    router.push(url);
  };

  const doVerify = async (status) => {
    if (busyRef.current || !ref || expired || mockUnavailable || !isMockForTransaction) return;
    busyRef.current = true;
    setBusy(status); setError(""); setErrorKind(""); setNotice("");
    try {
      await apiFetch(`/api/recharge/transactions/${encodeURIComponent(ref)}/verify-payment`, { method: "POST", body: { status, referenceId: ref } });
      setResult(status);
      setTimeout(() => {
        const url = `${returnTo}${returnTo.includes("?") ? "&" : "?"}ref=${encodeURIComponent(ref)}`;
        router.push(url);
      }, 1400);
    } catch (e) {
      if (e?.status === 401) { router.replace(`/login?returnTo=${encodeURIComponent(`/payment/test-checkout?ref=${encodeURIComponent(ref)}&returnTo=${encodeURIComponent(returnTo)}`)}`); return; }
      const info = friendlyError(e, "Something went wrong. Please try again.");
      if (info.kind === "unavailable" || isMockUnavailableError(e)) setMockUnavailable(true);
      if (info.kind === "expired") setRemaining(0);
      setError(info.message); setErrorKind(info.kind);
      setBusy("");
      busyRef.current = false;
    }
  };

  const copyRef = async () => {
    if (!ref) return;
    try { await navigator.clipboard.writeText(ref); setCopied(true); } catch { setCopied(false); }
  };

  if (modeLoading) {
    return <main className="min-h-[calc(100vh-80px)] bg-white px-4 py-10"><div className="mx-auto max-w-lg animate-pulse space-y-4"><div className="mx-auto h-12 w-40 rounded bg-slate-100" /><div className="h-80 rounded-2xl bg-slate-100" /></div></main>;
  }
  if (!isMock) return null;

  const pm = methodMeta(tx?.paymentMethod);
  const PmIcon = pm.Icon;
  const amount = tx?.amount ?? tx?.data?.amount;
  const number = tx?.mobileNumber || tx?.accountNumber || tx?.subscriberId || tx?.number || "";
  const requestInvalid = ["missing","notfound","invalid","forbidden","expired"].includes(errorKind);
  const canAct = !!tx && isMockForTransaction && !loading && !result && !expired && !mockUnavailable && !requestInvalid;
  const canRetryLoad = !!ref && !loading && !tx && ["transient"].includes(errorKind);
  const payStatus = result === "success" ? "Success" : result === "failed" ? "Failed" : expired ? "Expired" : mockUnavailable ? "Unavailable" : requestInvalid ? "Unavailable" : "Pending";
  const payTone = result === "success" ? "green" : result === "failed" ? "red" : (expired || requestInvalid) ? "red" : mockUnavailable ? "slate" : "amber";

  return (
    <main className="min-h-[calc(100vh-80px)] bg-white px-4 py-6 sm:py-10">
      <div className="mx-auto w-full max-w-lg">
        {/* Header: logo centered */}
        <div className="flex flex-col items-center gap-4 text-center mb-6">
          <Image src="/image/SaveDost logo.png" alt="finUnique Logo" width={1686} height={933} className="h-auto w-32 object-contain sm:w-40" priority />
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Lock size={12} />
            <span>Secure checkout</span>
          </div>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-6 sm:p-8 shadow-sm">

          {/* Loading */}
          {loading ? (
            <div className="flex flex-col items-center justify-center gap-3 py-16 text-sm text-slate-500">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[#f0f9fb] text-[#026381]"><Loader2 size={22} className="animate-spin" /></span>
              <p className="font-medium text-[#0C3D4C]">Loading secure checkout</p>
              <p className="text-xs text-slate-500">Fetching your payment details...</p>
            </div>
          ) : error && !tx ? (
            <div className="space-y-4 py-10">
              <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-center">
                <AlertTriangle size={24} className="mx-auto mb-3 shrink-0 text-red-600 ring-1 ring-red-100" />
                <p className="text-sm font-semibold text-red-800">Unable to load payment request</p>
                <p className="mt-1 text-sm leading-6 text-red-700">{error}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                {canRetryLoad ? <button type="button" onClick={() => loadTx({ current: false })} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#cfe3ea] bg-white px-4 text-sm font-semibold text-[#0C3D4C] hover:bg-[#f7fbfc]"><RefreshCw size={16} /> Try again</button> : null}
                <button type="button" onClick={goBack} className="inline-flex h-11 items-center justify-center rounded-xl bg-[#026381] px-5 text-sm font-bold text-white">Return to payment page</button>
              </div>
            </div>
          ) : result ? (
            <div className="py-12 text-center">
              <div className="mx-auto mb-4 flex items-center justify-center">
                {result === "success" ? (
                  <span className="grid h-20 w-20 place-items-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/70">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" /><path d="M7.5 12.3l3 3 6-6.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </span>
                ) : (
                  <span className="grid h-20 w-20 place-items-center rounded-full bg-red-50 text-red-600 ring-8 ring-red-50/70">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" /><path d="M8.2 8.2 15.8 15.8M15.8 8.2 8.2 15.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                  </span>
                )}
              </div>
              <StatusPill tone={result === "success" ? "green" : "red"}>{result === "success" ? <CheckCircle2 size={13} /> : <XCircle size={13} />}{result === "success" ? "Payment confirmed" : "Payment failed"}</StatusPill>
              <h2 className={`mt-4 text-2xl font-extrabold ${result === "success" ? "text-emerald-700" : "text-red-700"}`}>{result === "success" ? "Payment successful" : "Payment failed"}</h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">{result === "success" ? "Your payment was confirmed. We are taking you back to complete your recharge status." : "The payment was marked as failed. We are taking you back to the payment page."}</p>
              <p className="mt-5 text-xs font-medium text-slate-500">Redirecting you back...</p>
            </div>
          ) : expired ? (
            <div className="py-10 text-center">
              <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-amber-50 text-amber-600 ring-8 ring-amber-50/70"><Timer size={30} /></div>
              <StatusPill tone="red"><Clock3 size={13} /> Session expired</StatusPill>
              <h2 className="mt-4 text-2xl font-extrabold text-[#0C3D4C]">Payment session expired</h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">This payment session timed out for your security. No payment was confirmed. You can return to the payment page and try again.</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <button type="button" onClick={goBack} className="inline-flex h-11 items-center justify-center rounded-xl bg-[#026381] px-6 text-sm font-bold text-white">Return to payment page</button>
              </div>
            </div>
          ) : (
            <>
              {/* Payment form */}
              <div className="space-y-5">
                <div className="rounded-2xl border border-[#e2e8f0] bg-[#fafbfc] p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Payment summary</p>
                      <p className="mt-3 text-sm text-slate-500">Total amount</p>
                      <p className="mt-1 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-[34px]">{"\u20B9"}{Number(amount || 0).toLocaleString("en-IN")}</p>
                    </div>
                    <div className="rounded-xl bg-white p-4 text-right shadow-sm ring-1 ring-[#e2e8f0]">
                      <p className="flex items-center justify-end gap-1.5 text-[11px] font-medium text-slate-500"><Timer size={13} /> Session timer</p>
                      <p className={`mt-1 text-lg font-extrabold tabular-nums ${remaining <= 60 ? "text-red-600" : "text-[#026381]"}`}>{timeText}</p>
                      <p className="mt-1 text-[11px] text-slate-500">{remaining <= 60 ? "Expiring soon" : "Complete within 5:00"}</p>
                    </div>
                  </div>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl bg-white p-4 ring-1 ring-[#e2e8f0]">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">Payment method</p>
                      <div className="mt-2 flex items-center gap-3">
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#f0f9fb] text-[#026381]"><PmIcon size={18} /></span>
                        <div>
                          <p className="text-sm font-bold text-[#0C3D4C]">{pm.label}</p>
                          <p className="text-xs text-slate-500">{pm.hint}</p>
                        </div>
                      </div>
                    </div>
                    <div className="rounded-xl bg-white p-4 ring-1 ring-[#e2e8f0]">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">Payment status</p>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <StatusPill tone={payTone}>{payTone === "amber" ? <span className="h-1.5 w-1.5 rounded-full bg-amber-500" /> : null}{payStatus}</StatusPill>
                        <span className="text-xs text-slate-500">{mockUnavailable ? "Verification unavailable" : "Awaiting confirmation"}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-[#0C3D4C]">Order details</p>
                      <p className="mt-1 text-xs text-slate-500">Review the details before confirming this payment.</p>
                    </div>
                    <StatusPill tone="blue"><Lock size={12} /> Secure</StatusPill>
                  </div>
                  <dl className="mt-4 divide-y divide-[#f1f5f9] text-sm">
                    <div className="flex items-center justify-between gap-4 py-3"><dt className="text-slate-500">Mobile Number</dt><dd className="font-semibold text-[#0C3D4C]">{number}</dd></div>
                    <div className="flex items-center justify-between gap-4 py-3"><dt className="text-slate-500">Operator</dt><dd className="text-right font-semibold text-[#0C3D4C]">{tx?.operator || "-"}</dd></div>
                    <div className="flex items-center justify-between gap-4 py-3"><dt className="text-slate-500">Circle</dt><dd className="text-right font-semibold text-[#0C3D4C]">{tx?.circle || "-"}</dd></div>
                    <div className="flex items-center justify-between gap-4 py-3"><dt className="text-slate-500">Plan Type</dt><dd className="text-right font-semibold text-[#0C3D4C]">{tx?.type ? String(tx.type).charAt(0).toUpperCase() + String(tx.type).slice(1) : "-"}</dd></div>
                    <div className="flex items-center justify-between gap-4 py-3"><dt className="text-slate-500">Plan Validity</dt><dd className="text-right font-semibold text-[#0C3D4C]">{tx?.planDetails?.validity || "-"}</dd></div>
                    <div className="flex items-center justify-between gap-4 py-3 border-t border-[#f1f5f9] pt-3"><dt className="text-slate-500">Recharge Amount</dt><dd className="text-right font-semibold text-[#0C3D4C]">{"\u20B9"}{Number(amount || 0).toLocaleString("en-IN")}</dd></div>
                    {tx?.offerName ? (
                      <div className="flex items-center justify-between gap-4 py-3"><dt className="text-slate-500">Offer Name</dt><dd className="text-right font-semibold text-[#026381]">{String(tx.offerName || "")}</dd></div>
                    ) : null}
                    {tx?.discountAmount && tx.discountAmount > 0 ? (
                      <div className="flex items-center justify-between gap-4 py-3"><dt className="text-slate-500">Discount</dt><dd className="text-right font-semibold text-[#026381]">- {"\u20B9"}{Number(tx.discountAmount || 0).toLocaleString("en-IN")}</dd></div>
                    ) : null}
                    <div className="flex items-center justify-between gap-4 py-3 border-t border-[#f1f5f9] pt-3"><dt className="text-slate-500">Total Payable</dt><dd className="text-right text-lg font-extrabold text-[#026381]">{"\u20B9"}{Number(tx?.totalPayable || amount || 0).toLocaleString("en-IN")}</dd></div>
                    <div className="flex items-center justify-between gap-4 py-3"><dt className="text-slate-500">Payment Method</dt><dd className="text-right font-semibold text-[#0C3D4C]">{pm.label}</dd></div>
                    <div className="flex items-center justify-between gap-4 py-3"><dt className="text-slate-500">Date & Time</dt><dd className="text-right font-semibold text-[#0C3D4C]">{formatDate(tx?.createdAt || tx?.created_at || tx?.createdOn || tx?.paymentCreatedAt || tx?.timestamps?.createdAt) || "-"}</dd></div>
                    <div className="flex items-center justify-between gap-4 py-3"><dt className="text-slate-500">Reference ID</dt><dd className="flex items-center gap-2 font-semibold text-[#0C3D4C]"><span className="max-w-[140px] truncate sm:max-w-[240px]" title={ref || "-"}>{ref || "-"}</span><button type="button" onClick={copyRef} aria-label="Copy reference ID" className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#cbd5e1] text-[#026381] transition hover:bg-[#f8fafc]"><Copy size={14} /></button></dd></div>
                  </dl>
                  {copied ? <p className="mt-1 text-right text-[11px] font-medium text-emerald-600">Reference ID copied</p> : null}
                  <button type="button" onClick={() => setShowDetails((v) => !v)} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#026381] hover:text-[#0C3D4C]">
                    <ChevronDown size={16} className={`transition-transform ${showDetails ? "rotate-180" : ""}`} />
                    {showDetails ? "Hide order details" : "View order details"}
                  </button>
                  {showDetails ? (
                    <div className="mt-3 rounded-xl bg-[#f8fafc] p-4 ring-1 ring-[#e2e8f0]">
                      <dl className="grid gap-3 text-sm sm:grid-cols-2">
                        <div><dt className="text-xs text-slate-500">Service</dt><dd className="mt-1 font-medium text-[#0C3D4C]">{tx?.serviceType === "dth" ? "DTH Recharge" : "Mobile Recharge"}</dd></div>
                        <div><dt className="text-xs text-slate-500">Order Status</dt><dd className="mt-1 font-medium text-[#0C3D4C]">{String(tx?.status || "initiated")}</dd></div>
                        <div><dt className="text-xs text-slate-500">Reference ID</dt><dd className="mt-1 font-medium text-[#0C3D4C]">{ref || "-"}</dd></div>
                      </dl>
                    </div>
                  ) : null}
                </div>
              </div>

              {/* Action buttons */}
              <div className="space-y-3">
                {isMockForTransaction ? (
                  <button type="button" onClick={() => doVerify("success")} disabled={!canAct || !!busy} className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#059669] px-4 text-sm font-bold text-white shadow-[0_8px_18px_rgba(5,150,105,0.22)] transition hover:bg-[#047857] disabled:cursor-not-allowed disabled:opacity-55 disabled:shadow-none">
                    {busy === "success" ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle2 size={16} />}
                    {busy === "success" ? "Processing payment..." : `Simulate payment · \u20B9${Number(tx?.totalPayable || amount || 0).toLocaleString("en-IN")}`}
                  </button>
                ) : (
                  <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-center text-sm text-amber-800">Payment confirmation is unavailable for this service.</p>
                )}
                <button type="button" onClick={goBack} disabled={!!busy || !!result} className="inline-flex h-11 w-full items-center justify-center rounded-xl border border-[#cbd5e1] px-4 text-sm font-semibold text-slate-600 transition hover:bg-[#f8fafc] disabled:cursor-not-allowed disabled:opacity-55">
                  Cancel
                </button>
              </div>

              {/* Simulation options are shown only for services in mock mode. */}
              {isMockForTransaction && (
                <div className="mt-6 rounded-xl border border-[#f1f5f9] bg-[#f8fafc] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Simulation options</p>
                  <div className="mt-3 space-y-2">
                    <button type="button" onClick={() => doVerify("failed")} disabled={!canAct || !!busy} className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-red-300 bg-white px-3 text-sm font-bold text-red-700 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-55">
                      {busy === "failed" ? <Loader2 size={14} className="animate-spin" /> : <XCircle size={14} />}
                      Simulate failure
                    </button>
                    <button type="button" onClick={() => { setError(""); setErrorKind(""); setNotice("You can try the action again."); }} disabled={!canAct || !!busy} className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-[#cbd5e1] bg-white px-3 text-sm font-semibold text-slate-600 transition hover:bg-[#f8fafc] disabled:cursor-not-allowed disabled:opacity-55">
                      <RefreshCw size={14} /> Retry
                    </button>
                  </div>
                  {mockUnavailable ? (
                    <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-center">
                      <div className="flex items-center gap-2 justify-center">
                        <AlertTriangle size={14} className="text-amber-700" />
                        <p className="text-sm leading-6 text-amber-800">Payment verification is currently unavailable.</p>
                      </div>
                    </div>
                  ) : null}
                  {error ? (
                    <div className="mt-3 rounded-xl border border-red-200 bg-red-50 p-3 text-center">
                      <div className="flex items-center gap-2 justify-center">
                        <AlertTriangle size={14} className="text-red-700" />
                        <p className="text-sm leading-6 text-red-700">{error}</p>
                      </div>
                    </div>
                  ) : null}
                  {notice ? <p className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-center text-sm text-emerald-700">{notice}</p> : null}
                </div>
              )}

              <p className="mt-5 text-center text-[11px] text-slate-500">Simulation mode: no money will be charged.</p>
            </>
          )}
        </div>

        {/* Support */}
        <div className="mt-6 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4 sm:p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Need help?</p>
          <div className="mt-2 space-y-2 text-sm">
            <a href={`mailto:${supportEmail}`} className="flex items-center gap-2 font-semibold text-[#026381] hover:text-[#0C3D4C]"><Mail size={14} /> {supportEmail}</a>
            <a href={`tel:${supportPhone}`} className="flex items-center gap-2 font-semibold text-[#026381] hover:text-[#0C3D4C]"><Phone size={14} /> +91 {supportPhone}</a>
          </div>
          <div className="mt-3 flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-[#026381]">Contact page</Link>
            <Link href={returnTo} className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-[#026381]">Return to payment page</Link>
          </div>
        </div>
      </div>

      {confirmCancel ? (
        <div className="fixed inset-0 z-[1200] flex items-center justify-center bg-[#132238]/60 p-4" role="dialog" aria-modal="true" aria-label="Cancel payment confirmation" onMouseDown={(e) => { if (e.target === e.currentTarget && !busy) setConfirmCancel(false); }}>
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-[0_24px_70px_rgba(0,0,0,0.28)]">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-amber-50 text-amber-700"><AlertTriangle size={18} /></span>
                <div>
                  <h2 className="text-lg font-extrabold text-[#0C3D4C]">Cancel this payment?</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">You will return to the payment page. No payment will be confirmed, and the pending request may expire if not completed.</p>
                </div>
              </div>
              <button type="button" onClick={() => setConfirmCancel(false)} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"><X size={16} /></button>
            </div>
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button type="button" onClick={() => setConfirmCancel(false)} className="inline-flex h-11 items-center justify-center rounded-xl border border-[#d7e5ea] px-4 text-sm font-semibold text-[#0C3D4C] hover:bg-[#f7fbfc]">Stay on checkout</button>
              <button type="button" onClick={() => { setConfirmCancel(false); goBack(); }} className="inline-flex h-11 items-center justify-center rounded-xl bg-[#0C3D4C] px-4 text-sm font-bold text-white hover:bg-[#12384a]">Cancel payment</button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}

export default function CheckoutConfirmationPage() {
  return (
    <Suspense fallback={<main className="min-h-[calc(100vh-80px)] bg-white px-4 py-10"><div className="mx-auto max-w-lg animate-pulse space-y-4"><div className="mx-auto h-12 w-40 rounded bg-slate-100" /><div className="h-80 rounded-2xl bg-slate-100" /></div></main>}>
      <CheckoutConfirmationInner />
    </Suspense>
  );
}
