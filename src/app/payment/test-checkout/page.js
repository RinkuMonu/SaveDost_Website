"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertTriangle, BadgeCheck, Banknote, CheckCircle2, ChevronDown, Clock3, Copy, CreditCard, Landmark, Loader2, Lock, Mail, Phone, RefreshCw, ShieldCheck, Smartphone, Timer, X, XCircle } from "lucide-react";
import { apiFetch } from "../../../../components/payments/rechargeShared";
import saveDostData from "../../../../save_dost.json";

function maskLast4(value) {
  const raw = String(value || "").trim();
  const digits = raw.replace(/\D/g, "");
  const src = digits || raw;
  if (!src) return "-";
  if (src.length <= 4) return src;
  return `${"*".repeat(Math.max(0, src.length - 4))}${src.slice(-4)}`;
}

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
  if (lower.includes("mock mode") || lower.includes("payment verification is only available") || lower.includes("test payment is currently unavailable")) {
    return { message: "Payment verification is currently unavailable. Please try again later or return to the payment page.", kind: "unavailable" };
  }
  if (e?.status === 401) return { message: "Your session has expired. Please sign in again to continue.", kind: "auth" };
  if (e?.status === 403) return { message: "You do not have access to this payment request. Please return to the payment page.", kind: "forbidden" };
  if (e?.status === 404) return { message: "We could not find this payment request. It may be invalid or expired. Please return to the payment page.", kind: "missing" };
  if (lower.includes("expired")) return { message: "This payment session has expired. Please return to the payment page and try again.", kind: "expired" };
  if (e?.status >= 500) return { message: "Something went wrong on our side. Please try again in a moment.", kind: "transient" };
  if (raw && !lower.includes("stack") && !lower.includes("exception") && raw.length < 160) return { message: raw, kind: e?.status >= 400 && e?.status < 500 ? "invalid" : "transient" };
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

function TestCheckoutInner() {
  const router = useRouter();
  const sp = useSearchParams();
  const isMock = process.env.NEXT_PUBLIC_PAYMENT_MODE === "mock";
  const ref = String(sp.get("ref") || sp.get("referenceId") || sp.get("verifyRef") || "").trim();
  const returnTo = safeReturnTo(sp.get("returnTo"));
  const [tx, setTx] = useState(null);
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
  const supportEmail = saveDostData?.contact_us?.customer_support_email || "help@savedost.com";
  const supportPhone = saveDostData?.contact_us?.customer_support_phone || "8503886688";

  useEffect(() => {
    if (!isMock) { router.replace("/"); }
  }, [isMock, router]);

  const loadTx = async (cancelledRef) => {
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
  };

  useEffect(() => {
    const cancelledRef = { current: false };
    loadTx(cancelledRef);
    return () => { cancelledRef.current = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMock, ref]);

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
    if (busyRef.current || !ref || expired || mockUnavailable) return;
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

  if (!isMock) return null;

  const pm = methodMeta(tx?.paymentMethod);
  const PmIcon = pm.Icon;
  const amount = tx?.amount ?? tx?.data?.amount;
  const number = tx?.mobileNumber || tx?.accountNumber || tx?.subscriberId || tx?.number || "";
  const requestInvalid = ["missing","notfound","invalid","forbidden","expired"].includes(errorKind);
  const canAct = !!tx && !loading && !result && !expired && !mockUnavailable && !requestInvalid;
  const canRetryLoad = !!ref && !loading && !tx && ["transient"].includes(errorKind);
  const payStatus = result === "success" ? "Success" : result === "failed" ? "Failed" : expired ? "Expired" : mockUnavailable ? "Unavailable" : requestInvalid ? "Unavailable" : "Pending";
  const payTone = result === "success" ? "green" : result === "failed" ? "red" : (expired || requestInvalid) ? "red" : mockUnavailable ? "slate" : "amber";

  return (
    <main className="min-h-[calc(100vh-80px)] bg-[linear-gradient(180deg,#eef8fb_0%,#f7fbfc_45%,#f3f8fa_100%)] px-4 py-6 sm:py-10">
      <style>{`
        @keyframes tcFadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        @keyframes tcPop{0%{transform:scale(.6);opacity:.4}70%{transform:scale(1.06);opacity:1}100%{transform:scale(1);opacity:1}}
        @keyframes tcDraw{to{stroke-dashoffset:0}}
        @keyframes tcShake{0%,100%{transform:translateX(0)}20%{transform:translateX(-3px)}40%{transform:translateX(3px)}60%{transform:translateX(-2px)}80%{transform:translateX(2px)}}
        @keyframes tcPulse{0%,100%{box-shadow:0 0 0 0 rgba(2,99,129,.18)}50%{box-shadow:0 0 0 6px rgba(2,99,129,0)}}
        .tc-enter{animation:tcFadeUp .4s ease-out both}
        .tc-card{transform:perspective(1000px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)); transition:transform 180ms ease, box-shadow 280ms ease}
        @media (hover:hover) and (pointer:fine){ .tc-card:hover{transition:transform 90ms linear, box-shadow 280ms ease} }
        @media (hover:none), (pointer:coarse){ .tc-card{transform:none !important} }
        .tc-pop{animation:tcPop .35s ease-out both}
        .tc-circle{stroke-dasharray:72;stroke-dashoffset:72;animation:tcDraw .5s .1s ease forwards}
        .tc-draw{stroke-dasharray:20;stroke-dashoffset:20;animation:tcDraw .45s .35s ease forwards}
        .tc-cross{stroke-dasharray:24;stroke-dashoffset:24;animation:tcDraw .35s .35s ease forwards}
        .tc-shake{animation:tcPop .35s ease-out both, tcShake .35s .45s ease-in-out}
        .tc-pulse{animation:tcPulse 1.8s ease-in-out infinite}
        @media (prefers-reduced-motion: reduce){ .tc-enter,.tc-pop,.tc-circle,.tc-draw,.tc-cross,.tc-shake,.tc-pulse{animation:none!important;stroke-dashoffset:0!important;transform:none!important;opacity:1!important} .tc-card,.tc-card:hover{transition:none!important;transform:none!important} }
      `}</style>
      <div className="mx-auto w-full max-w-2xl tc-enter">
        <div className="mb-5 flex flex-col items-center gap-3 text-center">
          <Image src="/image/SaveDost logo.png" alt="SaveDost Logo" width={150} height={44} className="h-10 w-auto" priority />
          <div className="flex flex-wrap items-center justify-center gap-2">
            <StatusPill tone="blue"><ShieldCheck size={13} /> Secure checkout</StatusPill>
          </div>
        </div>

        <div className="tc-card overflow-hidden rounded-[28px] border border-[#d7eaf0] bg-white shadow-[0_20px_60px_rgba(12,61,76,0.10)]"
          onMouseMove={(e) => { if (typeof window === "undefined" || !window.matchMedia("(hover:hover) and (pointer:fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; const r = e.currentTarget.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5; const y = (e.clientY - r.top) / r.height - 0.5; e.currentTarget.style.setProperty("--rx", `${(-y * 5).toFixed(2)}deg`); e.currentTarget.style.setProperty("--ry", `${(x * 5).toFixed(2)}deg`); }}
          onMouseLeave={(e) => { e.currentTarget.style.setProperty("--rx", "0deg"); e.currentTarget.style.setProperty("--ry", "0deg"); }}>
          <div className="border-b border-[#dceff4] bg-[linear-gradient(135deg,#0c5f7a_0%,#0284a8_55%,#12a9c7_100%)] px-5 py-5 text-white sm:px-7 sm:py-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80">SaveDost Checkout</p>
                <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-[30px]">Complete your payment</h1>
                <p className="mt-2 max-w-xl text-sm text-white/85">Complete your payment to verify the payment flow.</p>
                <p className="mt-2 text-[11px] text-white/75">Demo mode: no real money will be charged.</p>
              </div>
              <div className="shrink-0 rounded-2xl bg-white/12 px-4 py-3 ring-1 ring-white/20 backdrop-blur-sm">
                <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-white/75">Amount payable</p>
                <p className="mt-1 text-2xl font-extrabold text-white">{"\u20B9"}{Number(amount || 0).toLocaleString("en-IN")}</p>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-7">
            {loading ? (
              <div className="flex flex-col items-center justify-center gap-3 py-14 text-sm text-slate-500">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[#f0f9fb] text-[#026381]"><Loader2 size={22} className="animate-spin" /></span>
                <p className="font-medium text-[#0C3D4C]">Loading secure checkout</p>
                <p className="text-xs text-slate-500">Fetching your payment details...</p>
              </div>
            ) : error && !tx ? (
              <div className="space-y-4 py-4">
                <div className="rounded-2xl border border-red-200 bg-red-50 p-4">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-red-600 ring-1 ring-red-100"><AlertTriangle size={18} /></span>
                    <div>
                      <p className="text-sm font-semibold text-red-800">Unable to load payment request</p>
                      <p className="mt-1 text-sm leading-6 text-red-700">{error}</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  {canRetryLoad ? <button type="button" onClick={() => loadTx({ current: false })} className="inline-flex h-11 min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#cfe3ea] bg-white px-4 text-sm font-semibold text-[#0C3D4C] hover:bg-[#f7fbfc]"><RefreshCw size={16} /> Try again</button> : null}
                  <button type="button" onClick={goBack} className="inline-flex h-11 min-h-[44px] items-center justify-center rounded-xl bg-gradient-to-r from-[#00a8e8] to-[#026381] px-5 text-sm font-bold text-white">Return to payment page</button>
                </div>
              </div>
            ) : result ? (
              <div className="py-10 text-center">
                <div className="mx-auto mb-4 flex items-center justify-center">
                  {result === "success" ? (
                    <span className="tc-pop grid h-20 w-20 place-items-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/70">
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle className="tc-circle" cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" /><path className="tc-draw" d="M7.5 12.3l3 3 6-6.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </span>
                  ) : (
                    <span className="tc-shake grid h-20 w-20 place-items-center rounded-full bg-red-50 text-red-600 ring-8 ring-red-50/70">
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle className="tc-circle" cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" /><path className="tc-cross" d="M8.2 8.2 15.8 15.8M15.8 8.2 8.2 15.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                    </span>
                  )}
                </div>
                <StatusPill tone={result === "success" ? "green" : "red"}>{result === "success" ? <CheckCircle2 size={13} /> : <XCircle size={13} />}{result === "success" ? "Payment confirmed" : "Payment failed"}</StatusPill>
                <h2 className={`mt-4 text-2xl font-extrabold ${result === "success" ? "text-emerald-700" : "text-red-700"}`}>{result === "success" ? "Payment successful" : "Payment failed"}</h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">{result === "success" ? "Your payment was confirmed. We are taking you back to complete your recharge status." : "The payment was marked as failed. We are taking you back to the payment page."}</p>
                <p className="mt-5 text-xs font-medium text-slate-500">Redirecting you back...</p>
              </div>
            ) : expired ? (
              <div className="py-8 text-center">
                <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-amber-50 text-amber-600 ring-8 ring-amber-50/70"><Timer size={30} /></div>
                <StatusPill tone="red"><Clock3 size={13} /> Session expired</StatusPill>
                <h2 className="mt-4 text-2xl font-extrabold text-[#0C3D4C]">Payment session expired</h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">This payment session timed out for your security. No payment was confirmed. You can return to the payment page and try again.</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <button type="button" onClick={goBack} className="inline-flex h-11 min-h-[44px] items-center justify-center rounded-xl bg-gradient-to-r from-[#00a8e8] to-[#026381] px-6 text-sm font-bold text-white">Return to payment page</button>
                </div>
              </div>
            ) : (
              <>
                <div className="grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
                  <div className="space-y-5">
                    <div className="rounded-2xl border border-[#dceef2] bg-[linear-gradient(180deg,#fbfeff_0%,#f4fafc_100%)] p-5">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Payment summary</p>
                          <p className="mt-3 text-sm text-slate-500">Total amount</p>
                          <p className="mt-1 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-[34px]">{"\u20B9"}{Number(amount || 0).toLocaleString("en-IN")}</p>
                        </div>
                        <div className="rounded-2xl bg-white px-4 py-3 text-right shadow-sm ring-1 ring-[#dbecef]">
                          <p className="flex items-center justify-end gap-1.5 text-[11px] font-medium text-slate-500"><Timer size={13} /> Session timer</p>
                          <p className={`mt-1 text-lg font-extrabold tabular-nums ${remaining <= 60 ? "text-red-600" : "text-[#026381]"}`}>{timeText}</p>
                          <p className="mt-1 text-[11px] text-slate-500">{remaining <= 60 ? "Expiring soon" : "Complete within 5:00"}</p>
                        </div>
                      </div>
                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        <div className="rounded-xl bg-white p-4 ring-1 ring-[#e3eff3]">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">Payment method</p>
                          <div className="mt-2 flex items-center gap-3">
                            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#eef8fb] text-[#026381]"><PmIcon size={18} /></span>
                            <div>
                              <p className="text-sm font-bold text-[#0C3D4C]">{pm.label}</p>
                              <p className="text-xs text-slate-500">{pm.hint}</p>
                            </div>
                          </div>
                        </div>
                        <div className="rounded-xl bg-white p-4 ring-1 ring-[#e3eff3]">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">Payment status</p>
                          <div className="mt-3 flex flex-wrap items-center gap-2">
                            <StatusPill tone={payTone}>{payTone === "amber" ? <span className="h-1.5 w-1.5 rounded-full bg-amber-500 tc-pulse" /> : null}{payStatus}</StatusPill>
                            <span className="text-xs text-slate-500">{mockUnavailable ? "Verification unavailable" : "Awaiting confirmation"}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-[#dceef2] bg-white p-5">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-sm font-bold text-[#0C3D4C]">Payment details</p>
                          <p className="mt-1 text-xs text-slate-500">Review the details before confirming this payment.</p>
                        </div>
                        <StatusPill tone="blue"><Lock size={12} /> Secure</StatusPill>
                      </div>
                      <dl className="mt-4 divide-y divide-[#edf3f6] text-sm">
                        <div className="flex items-center justify-between gap-4 py-3"><dt className="text-slate-500">Mobile / Account</dt><dd className="font-semibold text-[#0C3D4C]">{maskLast4(number)}</dd></div>
                        <div className="flex items-center justify-between gap-4 py-3"><dt className="text-slate-500">Operator / Biller</dt><dd className="text-right font-semibold text-[#0C3D4C]">{tx?.operator || "-"}</dd></div>
                        <div className="flex items-center justify-between gap-4 py-3"><dt className="text-slate-500">Reference ID</dt><dd className="flex items-center gap-2 font-semibold text-[#0C3D4C]"><span className="max-w-[140px] truncate sm:max-w-[240px]" title={ref || "-"}>{ref || "-"}</span><button type="button" onClick={copyRef} aria-label="Copy reference ID" className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#d7e8ee] text-[#026381] transition hover:bg-[#f4fafc]"><Copy size={14} /></button></dd></div>
                      </dl>
                      {copied ? <p className="mt-1 text-right text-[11px] font-medium text-emerald-600">Reference ID copied</p> : null}
                      <button type="button" onClick={() => setShowDetails((v) => !v)} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#026381] hover:text-[#0C3D4C]">
                        <ChevronDown size={16} className={`transition-transform ${showDetails ? "rotate-180" : ""}`} />
                        {showDetails ? "Hide order details" : "View order details"}
                      </button>
                      {showDetails ? (
                        <div className="mt-3 rounded-xl bg-[#f7fbfc] p-4 ring-1 ring-[#e6f0f3]">
                          <dl className="grid gap-3 text-sm sm:grid-cols-2">
                            <div><dt className="text-xs text-slate-500">Service</dt><dd className="mt-1 font-medium text-[#0C3D4C]">{tx?.serviceType === "dth" ? "DTH Recharge" : "Mobile Recharge"}</dd></div>
                            <div><dt className="text-xs text-slate-500">Order status</dt><dd className="mt-1 font-medium text-[#0C3D4C]">{String(tx?.status || "initiated")}</dd></div>
                            <div><dt className="text-xs text-slate-500">Payment method</dt><dd className="mt-1 font-medium text-[#0C3D4C]">{pm.label}</dd></div>
                            <div><dt className="text-xs text-slate-500">Amount</dt><dd className="mt-1 font-medium text-[#0C3D4C]">{"\u20B9"}{Number(amount || 0).toLocaleString("en-IN")}</dd></div>
                          </dl>
                        </div>
                      ) : null}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-2xl border border-[#dceef2] bg-white p-5 shadow-[0_8px_24px_rgba(12,61,76,0.04)]">
                      <p className="text-sm font-bold text-[#0C3D4C]">Confirm payment action</p>
                      <p className="mt-1 text-xs leading-5 text-slate-500">Choose an outcome to simulate this payment. No real money will be charged.</p>
                      {mockUnavailable ? (
                        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3">
                          <div className="flex items-start gap-2.5">
                            <AlertTriangle size={16} className="mt-0.5 shrink-0 text-amber-700" />
                            <p className="text-sm leading-6 text-amber-800">Payment verification is currently unavailable. Please try again later or return to the payment page.</p>
                          </div>
                        </div>
                      ) : null}
                      {error ? (
                        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3">
                          <div className="flex items-start gap-2.5">
                            <AlertTriangle size={16} className="mt-0.5 shrink-0 text-red-600" />
                            <p className="text-sm leading-6 text-red-700">{error}</p>
                          </div>
                        </div>
                      ) : null}
                      {notice ? <p className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">{notice}</p> : null}
                      <div className="mt-5 space-y-3">
                        <button type="button" onClick={() => doVerify("success")} disabled={!canAct || !!busy} className="inline-flex h-12 min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 text-sm font-bold text-white shadow-[0_8px_18px_rgba(5,150,105,0.22)] transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-55 disabled:shadow-none">
                          {busy === "success" ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle2 size={16} />}
                          {busy === "success" ? "Processing payment..." : "Pay"}
                        </button>
                        <button type="button" onClick={() => doVerify("failed")} disabled={!canAct || !!busy} className="inline-flex h-12 min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-red-300 bg-white px-4 text-sm font-bold text-red-700 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-55">
                          {busy === "failed" ? <Loader2 size={16} className="animate-spin" /> : <XCircle size={16} />}
                          {busy === "failed" ? "Processing..." : "Fail"}
                        </button>
                        <button type="button" onClick={() => { setError(""); setErrorKind(""); setNotice("You can try the action again."); }} disabled={!canAct || !!busy} className="inline-flex h-11 min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#cfe3ea] bg-white px-4 text-sm font-semibold text-[#0C3D4C] transition hover:bg-[#f7fbfc] disabled:cursor-not-allowed disabled:opacity-55">
                          <RefreshCw size={15} /> Retry
                        </button>
                        <button type="button" onClick={() => setConfirmCancel(true)} disabled={!!busy || !!result} className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl px-4 text-sm font-semibold text-slate-500 transition hover:bg-slate-50 hover:text-[#026381] disabled:cursor-not-allowed disabled:opacity-55">
                          Cancel
                        </button>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-[#e3eff3] bg-[#f8fcfd] p-4">
                      <p className="text-sm font-semibold text-[#0C3D4C]">Secure demo environment</p>
                      <ul className="mt-3 space-y-2 text-xs leading-5 text-slate-600">
                        <li className="flex items-start gap-2"><ShieldCheck size={14} className="mt-0.5 shrink-0 text-[#026381]" /><span>No real money is collected in demo mode.</span></li>
                        <li className="flex items-start gap-2"><Lock size={14} className="mt-0.5 shrink-0 text-[#026381]" /><span>Do not enter real card, UPI PIN, or bank credentials here.</span></li>
                        <li className="flex items-start gap-2"><BadgeCheck size={14} className="mt-0.5 shrink-0 text-[#026381]" /><span>Payment outcome is confirmed only through backend verification.</span></li>
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-[#e3eff3] bg-white p-4">
                      <p className="text-sm font-semibold text-[#0C3D4C]">Need help?</p>
                      <p className="mt-1 text-xs leading-5 text-slate-500">If your payment is stuck or you need assistance, our support team can help.</p>
                      <div className="mt-3 space-y-2 text-sm">
                        <a href={`mailto:${supportEmail}`} className="flex items-center gap-2 font-semibold text-[#026381] hover:text-[#0C3D4C]"><Mail size={14} /> {supportEmail}</a>
                        <a href={`tel:${supportPhone}`} className="flex items-center gap-2 font-semibold text-[#026381] hover:text-[#0C3D4C]"><Phone size={14} /> +91 {supportPhone}</a>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-3">
                        <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-[#026381]">Contact page</Link>
                        <Link href={returnTo} className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-[#026381]">Return to payment page</Link>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        <p className="mt-4 text-center text-[11px] text-slate-500">Powered by SaveDost secure checkout</p>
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
              <button type="button" onClick={() => setConfirmCancel(false)} className="inline-flex h-11 min-h-[44px] items-center justify-center rounded-xl border border-[#d7e5ea] px-4 text-sm font-semibold text-[#0C3D4C] hover:bg-[#f7fbfc]">Stay on checkout</button>
              <button type="button" onClick={() => { setConfirmCancel(false); goBack(); }} className="inline-flex h-11 min-h-[44px] items-center justify-center rounded-xl bg-[#0C3D4C] px-4 text-sm font-bold text-white hover:bg-[#12384a]">Cancel payment</button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}

export default function TestCheckoutPage() {
  return (
    <Suspense fallback={<main className="min-h-[calc(100vh-80px)] bg-[#f3f8fa]" />}>
      <TestCheckoutInner />
    </Suspense>
  );
}
