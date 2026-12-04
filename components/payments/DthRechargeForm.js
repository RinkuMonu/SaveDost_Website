"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { CheckCircle2, CircleUserRound, Clock3, Loader2, LockKeyhole, X, XCircle } from "lucide-react";
import { clearClientSession, getClientSession } from "../auth/sessionClient";
import RechargeTypeTabs from "./RechargeTypeTabs";
import { POLL_INTERVAL_MS, POLL_MAX_MS, apiFetch, formatDate, formatINR, genIdempotencyKey, normalizeList, sortOperatorsByGuide, statusTone, toErrorMessage } from "./rechargeShared";

export default function DthRechargeForm({ slug = "dth" }) {
  const router = useRouter();
  const [subscriberId, setSubscriberId] = useState("");
  const [operator, setOperator] = useState("");
  const [amount, setAmount] = useState("");
  const [operators, setOperators] = useState([]);
  const [opsLoading, setOpsLoading] = useState(false);
  const [opsError, setOpsError] = useState("");
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [formError, setFormError] = useState("");
  const [step, setStep] = useState("form");
  const [submitting, setSubmitting] = useState(false);
  const [validating, setValidating] = useState(false);
  const [result, setResult] = useState(null);
  const [pollTimedOut, setPollTimedOut] = useState(false);
  const [recent, setRecent] = useState([]);
  const [recentLoading, setRecentLoading] = useState(false);
  const [showSignin, setShowSignin] = useState(false);
  const [session, setSession] = useState(null);
  const idempotencyRef = useRef("");
  const pollRef = useRef(null);
  const pollStartRef = useRef(0);
  const mountedRef = useRef(true);
  useEffect(() => { mountedRef.current = true; return () => { mountedRef.current = false; }; }, []);
  const operatorOptions = useMemo(() => (Array.isArray(operators)?operators:[]).map((o)=>({value:String(o.code||o.operatorCode||o.operator_code||o.id||o.name||"").trim(),label:String(o.name||o.operatorName||o.operator_name||o.code||o.operatorCode||"").trim(),raw:o})).filter((o)=>o.value && o.label), [operators]);
  const selectedOperator = useMemo(() => operatorOptions.find((o)=>o.value===operator)||null, [operatorOptions,operator]);
  const handleAuthError = useCallback(async (err) => { if (err?.status === 401) { try { await fetch("/api/auth/logout", { method: "POST" }); } catch {} clearClientSession(); router.push(`/login?returnTo=/service-payment/${slug}`); return true; } return false; }, [router, slug]);
  const loadOperators = useCallback(async () => { setOpsLoading(true); setOpsError(""); try { const data = await apiFetch("/api/recharge/operators?type=dth"); const list = normalizeList(data, ["data.operators","operators","data.data","data"]); const sorted = sortOperatorsByGuide(Array.isArray(list)?list:[], "dth"); if (mountedRef.current) setOperators(sorted); } catch(e){ if(await handleAuthError(e)) return; if(mountedRef.current){ setOperators([]); setOpsError(toErrorMessage(e?.data?.message || e?.message, "Unable to load operators. Retry")); } } finally { if(mountedRef.current) setOpsLoading(false);} }, [handleAuthError]);
  const loadRecent = useCallback(async () => { setRecentLoading(true); try { const data = await apiFetch("/api/recharge/transactions?limit=5&page=1&type=dth"); const items = normalizeList(data, ["data.items","items","data.transactions","transactions","data.data","data"]); if (mountedRef.current) setRecent(Array.isArray(items)?items:[]); } catch(e){ if(!(await handleAuthError(e))&&mountedRef.current) setRecent([]);} finally { if(mountedRef.current) setRecentLoading(false);} }, [handleAuthError]);
  const showError = useCallback((field) => Boolean(errors[field] && (submitAttempted || touched[field])), [errors, submitAttempted, touched]);
  const touchField = useCallback((field) => setTouched((p) => (p[field] ? p : { ...p, [field]: true })), []);
  useEffect(()=>{ getClientSession().then(setSession); },[]);
  useEffect(()=>{ loadOperators(); loadRecent(); },[loadOperators,loadRecent]);
  useEffect(()=>()=>{ if(pollRef.current) clearInterval(pollRef.current); },[]);
  const validateSubscriberId = (v) => /^\d{6,15}$/.test(String(v || ""));

  const requireSignin = async () => {
    let cur = session; if (!cur) { cur = await getClientSession(); setSession(cur); }
    if (!cur?.authenticated) { setShowSignin(true); return false; }
    return true;
  };

  const fieldError = (field, value) => {  const fieldError = (field, value) => {
    if (field === "subscriberId") {
      if (!value) return "Subscriber / Customer ID is required.";
      if (!/^\d+$/.test(value)) return "Subscriber / Customer ID must contain digits only.";
      if (!validateSubscriberId(value)) return "Enter a valid Subscriber / Customer ID.";
    }
    if (field === "operator" && !value) return "Operator is required.";
    if (field === "amount") {
      if (!value) return "Amount is required.";
      if (!/^\d+$/.test(value) || Number(value) <= 0) return "Enter a valid amount.";
    }
    return "";
  };
  const setFieldError = (field, value) => setErrors((p) => ({ ...p, [field]: fieldError(field, value) }));
  const onSubscriberChange = (v) => {
    const digits = v.replace(/\D/g, "").slice(0, 15);
    setSubscriberId(digits);
    if (touched.subscriberId || submitAttempted) setFieldError("subscriberId", digits);
  };
  const onSubscriberBlur = () => { touchField("subscriberId"); setFieldError("subscriberId", subscriberId); };
  const onAmountChange = (v) => {
    const digits = v.replace(/\D/g, "").slice(0, 6);
    setAmount(digits);
    if (touched.amount || submitAttempted) setFieldError("amount", digits);
  };
  const onAmountBlur = () => { touchField("amount"); setFieldError("amount", amount); };
  const onOperatorChange = (v) => { setOperator(v); setErrors((p) => ({ ...p, operator: "" })); if (touched.operator || submitAttempted) setFieldError("operator", v); };
  const onOperatorBlur = () => { touchField("operator"); setFieldError("operator", operator); };

  const validateForm = () => {
    const e = {
      subscriberId: fieldError("subscriberId", subscriberId),
      operator: fieldError("operator", operator),
      amount: fieldError("amount", amount),
    };
    setErrors(e);
    return !Object.values(e).some(Boolean);
  };

  const doValidateAndReview = async (e) => {
    e.preventDefault();
    setFormError("");
    setSubmitAttempted(true);
    setTouched({ subscriberId: true, operator: true, amount: true });
    if (!validateForm()) return;
    if (!(await requireSignin())) return;
    setValidating(true);
    try {
      const op = selectedOperator?.raw || {};
      await apiFetch("/api/recharge/dth/validate", {
        method: "POST",
        body: { subscriberId, operator: op.code || op.name || operator, operatorCode: op.code || operator, amount: Number(amount), type: "dth" },
      });
      idempotencyRef.current = genIdempotencyKey();
      setStep("review");
    } catch (err) {
      if (await handleAuthError(err)) return;
      const msg = toErrorMessage(err?.data?.message || err?.data?.error || err?.message, "Validation failed.");
      if (err?.status === 400 || err?.status === 422) {
        const lower = String(msg).toLowerCase();
        const fieldErr = {};
        if (lower.includes("subscriber") || lower.includes("customer") || lower.includes("id")) fieldErr.subscriberId = msg;
        else if (lower.includes("operator")) fieldErr.operator = msg;
        else if (lower.includes("amount")) fieldErr.amount = msg;
        else setFormError(msg);
        if (Object.keys(fieldErr).length) setErrors((p) => ({ ...p, ...fieldErr }));
      } else if (err?.status === 503) {
        setFormError("Recharge service is temporarily unavailable. Please try again.");
      } else {
        setFormError(msg);
      }
    } finally { setValidating(false); }
  };

  const stopPolling = () => { if (pollRef.current) { clearInterval(pollRef.current); pollRef.current = null; } };

  const pollStatus = useCallback(async (referenceId) => {
    if (!referenceId) return;
    stopPolling();
    pollStartRef.current = Date.now();
    setPollTimedOut(false);
    const tick = async () => {
      if (Date.now() - pollStartRef.current > POLL_MAX_MS) { stopPolling(); setPollTimedOut(true); return; }
      try {
        const data = await apiFetch(`/api/recharge/transactions/${encodeURIComponent(referenceId)}/status`);
        const tx = data?.data || data;
        const st = String(tx?.status || "").toLowerCase();
        if (["success", "failed", "refunded"].includes(st)) {
          stopPolling();
          setResult((prev) => ({ ...(prev || {}), ...tx, status: tx.status }));
          loadRecent();
        }
      } catch (e) { if (await handleAuthError(e)) stopPolling(); }
    };
    await tick();
    pollRef.current = setInterval(tick, POLL_INTERVAL_MS);
  }, [handleAuthError, loadRecent]);

  const doPay = async () => {
    if (submitting) return;
    if (!(await requireSignin())) return;
    setSubmitting(true);
    setFormError("");
    try {
      const op = selectedOperator?.raw || {};
      const data = await apiFetch("/api/recharge/dth/pay", {
        method: "POST",
        headers: { "Idempotency-Key": idempotencyRef.current || genIdempotencyKey() },
        body: { subscriberId, operator: op.code || op.name || operator, operatorCode: op.code || operator, amount: Number(amount), type: "dth", idempotencyKey: idempotencyRef.current },
      });
      const tx = data?.data || data;
      setResult(tx);
      setStep("result");
      const st = String(tx?.status || "").toLowerCase();
      if (["pending", "initiated"].includes(st)) pollStatus(tx.referenceId);
      else loadRecent();
    } catch (err) {
      if (await handleAuthError(err)) return;
      const msg = toErrorMessage(err?.data?.message || err?.data?.error || err?.message, "Recharge failed.");
      if (err?.status === 400 && String(msg).toLowerCase().includes("insufficient")) {
        setFormError("INSUFFICIENT_BALANCE");
      } else if (err?.status === 409 || String(msg).toLowerCase().includes("duplicate")) {
        const tx = err?.data?.data || err?.data;
        if (tx?.referenceId) { setResult(tx); setStep("result"); loadRecent(); }
        else setFormError("This recharge request was already submitted. Please check recent recharges.");
      } else if (err?.status === 503) {
        setFormError("Recharge service is temporarily unavailable. Please try again later.");
      } else {
        setFormError(msg);
      }
    } finally { setSubmitting(false); }
  };

  useEffect(() => { if (step !== "result") stopPolling(); }, [step]);

  const refillFromRecent = (tx) => {
    const id = String(tx.subscriberId || tx.accountNumber || tx.customerId || "").replace(/\D/g, "").slice(0, 15);
    if (id) setSubscriberId(id);
    if (tx.operator) {
      const match = operatorOptions.find((o) => o.label.toLowerCase() === String(tx.operator).toLowerCase() || o.value.toLowerCase() === String(tx.operator).toLowerCase() || String(tx.operatorCode||"").toLowerCase()===o.value.toLowerCase());
      if (match) setOperator(match.value); else setOperator(tx.operatorCode || tx.operator);
    }
    if (tx.amount) setAmount(String(Math.round(Number(tx.amount))));
    setStep("form"); setResult(null); setFormError(""); setErrors({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetAll = () => { stopPolling(); setStep("form"); setResult(null); setFormError(""); setErrors({}); setTouched({}); setSubmitAttempted(false); setSubscriberId(""); setAmount(""); setOperator(""); idempotencyRef.current=""; setPollTimedOut(false); loadRecent(); };

  const status = String(result?.status || "").toLowerCase();
  const isSuccess = status === "success";
  const isPending = status === "pending" || status === "initiated";
  const isFailed = status === "failed" || status === "refunded";

  return (
    <>
      <div className="w-full max-w-[450px] rounded-[22px] border border-[#d9edf2] bg-white p-5 shadow-[0_16px_38px_rgba(12,61,76,0.12)] sm:p-6 lg:max-w-none lg:p-7">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#026381]">SaveDost Payments</p>
          <Image src="/image/bharat-logo.webp" alt="Bharat Connect" width={1280} height={512} className="h-auto w-20 shrink-0 object-contain sm:w-24" />
        </div>
        <h1 className="mt-2 text-xl font-extrabold tracking-tight text-[#0C3D4C]">
          {step === "review" ? "Review Recharge" : step === "result" ? "Recharge Status" : "Recharge Your DTH"}
        </h1>
        <p className="mt-1 text-sm text-slate-500">Recharge your phone and TV in a few taps.</p>
        <RechargeTypeTabs active="dth" />

        {step === "form" && (
          <>
            <form className="mt-5 space-y-4" onSubmit={doValidateAndReview}>
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-slate-500">Operator</span>
                <div className="native-select-wrap">
                  <select id="dth-operator" value={operator} onChange={(e) => onOperatorChange(e.target.value)} onBlur={onOperatorBlur} disabled={opsLoading}
                    className={`h-12 w-full rounded-xl border px-[14px] text-sm text-slate-700 outline-none transition focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-100 ${showError("operator") ? "border-red-400 bg-red-50/30 focus:border-red-400 focus:ring-red-100" : "border-[#cfe5eb] bg-[#f7fafb] focus:border-[#00a8e8] focus:ring-[#00a8e8]/15"}`}>
                    <option value="">{opsLoading ? "Loading..." : "Select operator"}</option>
                    {operatorOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </div>
                {showError("operator") ? <p className="mt-1 text-[11px] text-red-600">{errors.operator}</p> : null}
                {!opsLoading && opsError ? (
                  <div className="mt-1 flex items-center gap-2 text-[11px] text-red-600">
                    <span>Unable to load operators. Retry</span>
                    <button type="button" onClick={loadOperators} className="font-semibold text-[#026381] underline">Retry</button>
                  </div>
                ) : null}
                {!opsLoading && !opsError && operatorOptions.length === 0 ? <p className="mt-1 text-[11px] text-slate-500">No operators available.</p> : null}
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-slate-500">Subscriber / Customer ID</span>
                <input id="dth-subscriber-id" name="subscriberId" type="text" inputMode="numeric" maxLength={15} placeholder="Enter Subscriber / Customer ID" value={subscriberId} onChange={(e) => onSubscriberChange(e.target.value)} onBlur={onSubscriberBlur} onFocus={requireSignin}
                  className={`h-12 w-full rounded-xl border px-[14px] text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-2 ${showError("subscriberId") ? "border-red-400 bg-red-50/30 focus:border-red-400 focus:ring-red-100" : "border-[#cfe5eb] bg-[#f7fafb] focus:border-[#00a8e8] focus:ring-[#00a8e8]/15"}`} />
                {showError("subscriberId") ? <p className="mt-1 text-[11px] text-red-600">{errors.subscriberId}</p> : null}
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-slate-500">Amount</span>
                <div className="relative">
                  <span aria-hidden="true" className="pointer-events-none absolute left-[14px] top-1/2 -translate-y-1/2 text-sm text-slate-500">₹</span>
                  <input id="dth-amount" name="amount" type="text" inputMode="numeric" placeholder="Enter amount" value={amount} onChange={(e) => onAmountChange(e.target.value)} onBlur={onAmountBlur}
                    className={`h-12 w-full rounded-xl border pl-9 pr-[14px] text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-2 ${showError("amount") ? "border-red-400 bg-red-50/30 focus:border-red-400 focus:ring-red-100" : "border-[#cfe5eb] bg-[#f7fafb] focus:border-[#00a8e8] focus:ring-[#00a8e8]/15"}`} />
                </div>
                {showError("amount") ? <p className="mt-1 text-[11px] text-red-600">{errors.amount}</p> : null}
              </label>

              {formError && formError !== "INSUFFICIENT_BALANCE" ? <p className="text-sm text-red-600">{formError}</p> : null}
              {formError === "INSUFFICIENT_BALANCE" ? (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                  Insufficient balance. <Link href="/service-payment/add-money" className="font-semibold text-[#026381] underline">Add money</Link> to your wallet and try again.
                </div>
              ) : null}

              <button type="submit" disabled={validating} className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00a8e8] to-[#026381] px-5 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(2,99,129,0.24)] transition hover:-translate-y-0.5 hover:from-[#18b6ec] hover:to-[#0C3D4C] disabled:cursor-not-allowed disabled:opacity-70">
                {validating ? <><Loader2 size={16} className="animate-spin" /> Validating...</> : "Proceed to Recharge"}
              </button>
            </form>
          </>
        )}

        {step === "review" && (
          <div className="mt-5 space-y-4">
            <div className="rounded-2xl border border-[#d9edf2] bg-[#f7fafb] p-4">
              <dl className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-4"><dt className="text-slate-500">Subscriber / Customer ID</dt><dd className="font-semibold text-[#0C3D4C]">{subscriberId}</dd></div>
                <div className="flex items-center justify-between gap-4"><dt className="text-slate-500">Operator</dt><dd className="font-semibold text-[#0C3D4C]">{selectedOperator?.label || operator}</dd></div>
                <div className="flex items-center justify-between gap-4 border-t border-[#d9edf2] pt-3"><dt className="text-slate-500">Total Amount</dt><dd className="text-base font-extrabold text-[#026381]">{formatINR(amount)}</dd></div>
              </dl>
            </div>

            {formError && formError !== "INSUFFICIENT_BALANCE" ? <p className="text-sm text-red-600">{formError}</p> : null}
            {formError === "INSUFFICIENT_BALANCE" ? (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                Insufficient balance. <Link href="/service-payment/add-money" className="font-semibold text-[#026381] underline">Add money</Link> to your wallet and try again.
              </div>
            ) : null}

            <div className="grid grid-cols-2 gap-3">
              <button type="button" disabled={submitting} onClick={() => { setStep("form"); setFormError(""); }} className="h-12 rounded-xl border border-[#cfe5eb] px-4 text-sm font-semibold text-[#0C3D4C] transition hover:bg-[#f7fafb] disabled:cursor-not-allowed disabled:opacity-60">Back</button>
              <button type="button" disabled={submitting} onClick={doPay} className="flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00a8e8] to-[#026381] px-4 text-sm font-bold text-white shadow-[0_8px_20px_rgba(2,99,129,0.24)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70">
                {submitting ? <><Loader2 size={16} className="animate-spin" /> Processing...</> : "Pay"}
              </button>
            </div>
          </div>
        )}

        {step === "result" && result && (
          <div className="mt-5 space-y-4">
            <div className={`rounded-2xl border p-5 text-center ${isSuccess ? "border-emerald-200 bg-emerald-50" : isPending ? "border-amber-200 bg-amber-50" : "border-red-200 bg-red-50"}`}>
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm">
                {isSuccess ? <CheckCircle2 className="text-emerald-600" size={30} /> : isPending ? <Clock3 className="text-amber-600" size={30} /> : <XCircle className="text-red-600" size={30} />}
              </div>
              <h2 className={`text-lg font-extrabold ${isSuccess ? "text-emerald-800" : isPending ? "text-amber-800" : "text-red-800"}`}>
                {isSuccess ? "Recharge successful" : isPending ? "Recharge pending" : "Recharge failed"}
              </h2>
              <p className={`mt-1 text-sm ${isSuccess ? "text-emerald-700" : isPending ? "text-amber-700" : "text-red-700"}`}>
                {isSuccess ? "Your DTH recharge has been completed." : isPending ? (pollTimedOut ? "Status will update soon. Please check recent recharges." : "Your recharge is being processed. We are checking the status automatically.") : (toErrorMessage(result?.failureReason || result?.message, "The recharge could not be completed."))}
              </p>
              {isFailed && String(result?.status).toLowerCase() === "refunded" ? <p className="mt-2 text-sm font-medium text-red-700">The amount was refunded to your wallet.</p> : null}
              {result?.referenceId ? <p className="mt-3 text-xs text-slate-500">Reference ID: <span className="font-semibold text-slate-700">{result.referenceId}</span></p> : null}
            </div>

            <div className="rounded-2xl border border-[#d9edf2] bg-[#f7fafb] p-4 text-sm">
              <div className="flex items-center justify-between"><span className="text-slate-500">Subscriber ID</span><span className="font-semibold text-[#0C3D4C]">{subscriberId || result?.subscriberId || result?.accountNumber || "-"}</span></div>
              <div className="mt-2 flex items-center justify-between"><span className="text-slate-500">Amount</span><span className="font-semibold text-[#0C3D4C]">{formatINR(result?.amount || amount)}</span></div>
              <div className="mt-2 flex items-center justify-between"><span className="text-slate-500">Operator</span><span className="font-semibold text-[#0C3D4C]">{selectedOperator?.label || operator}</span></div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Link href="/" className="flex h-12 items-center justify-center rounded-xl border border-[#cfe5eb] px-4 text-sm font-semibold text-[#0C3D4C] transition hover:bg-[#f7fafb]">Back to home</Link>
              {isFailed ? (
                <button type="button" onClick={() => { idempotencyRef.current = genIdempotencyKey(); setStep("review"); setFormError(""); }} className="h-12 rounded-xl bg-gradient-to-r from-[#00a8e8] to-[#026381] px-4 text-sm font-bold text-white">Try again</button>
              ) : (
                <button type="button" onClick={resetAll} className="h-12 rounded-xl bg-gradient-to-r from-[#00a8e8] to-[#026381] px-4 text-sm font-bold text-white">New Recharge</button>
              )}
            </div>
          </div>
        )}

        <div className="mt-6 border-t border-[#e6f0f3] pt-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#0C3D4C]">Recent DTH Recharges</h3>
            <button type="button" onClick={loadRecent} className="text-xs font-semibold text-[#026381] hover:text-[#00a8e8]">Refresh</button>
          </div>
          {recentLoading ? (
            <div className="flex items-center gap-2 text-sm text-slate-500"><Loader2 size={14} className="animate-spin" /> Loading...</div>
          ) : recent.length === 0 ? (
            <p className="text-sm text-slate-500">No recent DTH recharges yet.</p>
          ) : (
            <div className="space-y-2">
              {recent.map((tx) => {
                const st = String(tx.status || "").toLowerCase();
                return (
                  <button key={tx.referenceId || tx.id || tx.createdAt} type="button" onClick={() => refillFromRecent(tx)} className="flex w-full items-center justify-between gap-3 rounded-xl border border-[#e6f0f3] bg-[#fbfdfe] px-3 py-2.5 text-left transition hover:border-[#bcdde6] hover:bg-white">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#0C3D4C]">{tx.mobileNumber || tx.mobile || "Mobile"} <span className="text-slate-400">•</span> {tx.operator || "Operator"}</p>
                      <p className="text-[11px] text-slate-500">{formatDate(tx.createdAt || tx.created_at)}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-sm font-bold text-[#0C3D4C]">{formatINR(tx.amount)}</p>
                      <span className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-semibold ${statusTone[tx.status] || statusTone[st] || "text-slate-600 bg-slate-50 border-slate-200"}`}>{tx.status || "Unknown"}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {showSignin && typeof document !== "undefined" && createPortal(
        <div className="fixed inset-0 z-[1100] flex items-center justify-center bg-[#132238]/75 p-4" role="dialog" aria-modal="true" aria-labelledby="signin-required-title" onMouseDown={(e)=>e.target===e.currentTarget&&setShowSignin(false)}>
          <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white p-7 text-center shadow-[0_28px_80px_rgba(0,0,0,.35)] sm:p-9">
            <button type="button" onClick={()=>setShowSignin(false)} aria-label="Close sign in popup" className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-[#e4f5f8] hover:text-[#026381]"><X size={18} /></button>
            <span className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-[linear-gradient(145deg,#e5f7fa,#ccecf3)] text-[#026381]"><CircleUserRound size={42} /></span>
            <p className="mt-5 text-xs font-bold uppercase tracking-[.17em] text-[#00a8e8]">Account required</p>
            <h2 id="signin-required-title" className="mt-2 text-2xl font-extrabold text-[#0C3D4C]">Please sign in first</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">Sign in with your registered mobile number before continuing with this payment service.</p>
            <Link href={`/login?returnTo=/service-payment/${slug}`} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[linear-gradient(90deg,#00a8e8,#026381)] px-5 py-3.5 text-sm font-bold text-white shadow-[0_9px_22px_rgba(2,99,129,.22)] transition hover:-translate-y-0.5 hover:shadow-xl"><LockKeyhole size={18} /> Sign In to Continue</Link>
            <button type="button" onClick={()=>setShowSignin(false)} className="mt-3 text-sm font-semibold text-slate-500 hover:text-[#026381]">Cancel</button>
          </div>
        </div>, document.body
      )}
    </>
  );
}
