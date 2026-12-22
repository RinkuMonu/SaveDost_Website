"use client";

import PaymentAppModal from "./PaymentAppModal";

import { useCallback, useEffect, useRef, useState } from "react";
import { LoaderCircle, LockKeyhole } from "lucide-react";
import PaymentStatusScreen from "./PaymentStatusScreen";
import { ErrorNotice, LoadingSkeleton } from "./WalletBillShared";
import { clearIdempotencyKey, isTerminalPaymentStatus, makeIdempotencyKey, mapPaymentError, paymentApi } from "./walletBillApi";
import { useServiceMode } from "./useServiceMode";

const POLL_DELAY_MS = 4000;
const MAX_POLL_MS = 120000;

function loadGatewaySdk() {
  if (typeof window === "undefined") return Promise.reject(new Error("Checkout is unavailable."));
  if (window.Cashfree) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const existing = document.querySelector('script[data-payment-sdk="cashfree"]');
    if (existing) {
      existing.addEventListener("load", resolve, { once: true });
      existing.addEventListener("error", () => reject(new Error("Checkout is temporarily unavailable.")), { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = "https://sdk.cashfree.com/js/v3/cashfree.js";
    script.async = true;
    script.dataset.paymentSdk = "cashfree";
    script.onload = resolve;
    script.onerror = () => reject(new Error("Checkout is temporarily unavailable."));
    document.head.appendChild(script);
  });
}

export default function Checkout({
  kind,
  amount,
  billDetails,
  resumeReference,
  onComplete,
}) {
  const { config, loading: modeLoading, error: modeError, refresh: refreshMode } = useServiceMode();
  const [paymentMethod, setPaymentMethod] = useState(kind === "bill_payment" ? "wallet" : "upi");
  const [order, setOrder] = useState(null);
  const [busy, setBusy] = useState(false);
  const [showPaymentApp, setShowPaymentApp] = useState(false);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState("");
  const [pollTimedOut, setPollTimedOut] = useState(false);
  const handledReference = useRef("");
  const busyLock = useRef(false);
  const statusLock = useRef(false);

  const gatewayMock = config?.paymentGateway?.mode === "mock";
  const gatewayActive = config?.paymentGateway?.active === true;
  const billMode = config?.services?.bill_payment?.mode;
  const billActive = config?.services?.bill_payment?.active === true;
  const canSimulate = paymentMethod !== "wallet" && gatewayMock && gatewayActive && (kind !== "bill_payment" || (billMode === "mock" && billActive));
  const billCommission = kind === "bill_payment" ? Number(config?.services?.bill_payment?.commission || 0) : 0;
  const checkoutAmount = Number(amount || 0) + billCommission;
  const billUnavailable = kind === "bill_payment" && (billMode !== "mock" || !billActive);
  const checkoutUnavailable = paymentMethod === "wallet"
    ? kind !== "bill_payment" || billUnavailable
    : !gatewayActive || (kind === "bill_payment" && (billUnavailable || !gatewayMock));

  const checkStatus = useCallback(async (referenceId) => {
    const result = await paymentApi(`gateway-checkout/orders/${encodeURIComponent(referenceId)}`);
    const updated = result?.data;
    if (updated) {
      setOrder(updated);
      if (isTerminalPaymentStatus(updated.status)) clearIdempotencyKey(`checkout:${kind}`);
      if (["success", "failed"].includes(String(updated.status).toLowerCase()) && handledReference.current !== referenceId) {
        handledReference.current = referenceId;
        onComplete?.(updated);
      }
    }
    return updated;
  }, [kind, onComplete]);

  useEffect(() => {
    if (!resumeReference) return undefined;
    setPollTimedOut(false);
    let active = true;
    let timer;
    const started = Date.now();
    const poll = async () => {
      try {
        const updated = await checkStatus(resumeReference);
        if (!active || !updated || ["success", "failed"].includes(String(updated.status).toLowerCase())) return;
      } catch (requestError) {
        if (requestError.status === 401) return;
      }
      if (!active) return;
      if (Date.now() - started >= MAX_POLL_MS) {
        setPollTimedOut(true);
        return;
      }
      timer = setTimeout(poll, POLL_DELAY_MS);
    };
    poll();
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [checkStatus, resumeReference]);

  const openGateway = async (sessionId, environment) => {
    if (!sessionId) throw new Error("Checkout session is missing.");
    await loadGatewaySdk();
    const cashfree = window.Cashfree({ mode: environment || "sandbox" });
    const result = await cashfree.checkout({ paymentSessionId: sessionId, redirectTarget: "_self" });
    if (result?.error) throw new Error("The payment screen could not be opened.");
  };

  const beginCheckout = async (event) => {
    event.preventDefault();
    if (busyLock.current || !Number(amount) || modeLoading || !config) return;
    busyLock.current = true;
    setBusy(true);
    setError("");
    setPollTimedOut(false);
    const payload = {
      kind,
      amount: Number(amount),
      paymentMethod,
      idempotencyKey: makeIdempotencyKey(`checkout:${kind}`),
      ...(kind === "bill_payment" ? billDetails : {}),
    };
    try {
      const response = await paymentApi("gateway-checkout/orders", { method: "POST", body: payload });
      const created = response?.data;
      if (!created?.referenceId) throw new Error("Checkout could not be started.");
      if (isTerminalPaymentStatus(created.status)) clearIdempotencyKey(`checkout:${kind}`);
      setOrder(created);
      if (paymentMethod !== "wallet" && !gatewayMock) {
        await openGateway(created.gatewaySessionId, created.checkoutEnvironment);
      }
      if (["success", "failed"].includes(String(created.status).toLowerCase())) {
        handledReference.current = created.referenceId;
        onComplete?.(created);
      }
    } catch (requestError) {
      setError(requestError.status ? mapPaymentError(requestError) : "Checkout could not be opened. Please try again.");
    } finally {
      setBusy(false);
      busyLock.current = false;
    }
  };

  const beginCheckoutApp = (event) => {
    event?.preventDefault();
    if (busy || !Number.isFinite(Number(amount)) || Number(amount) <= 0) return;
    setShowPaymentApp(true);
  };

  const simulate = async (status) => {
    if (!order?.referenceId || busyLock.current) return;
    busyLock.current = true;
    setBusy(true);
    setError("");
    try {
      const response = await paymentApi(
        `gateway-checkout/orders/${encodeURIComponent(order.referenceId)}/simulate`,
        { method: "POST", body: { status } }
      );
      const updated = response?.data;
      if (updated) {
        setOrder(updated);
        if (["success", "failed"].includes(String(updated.status).toLowerCase())) {
          handledReference.current = updated.referenceId;
          onComplete?.(updated);
        }
      }
    } catch (requestError) {
      setError(mapPaymentError(requestError));
    } finally {
      setBusy(false);
      busyLock.current = false;
    }
  };

  const checkManually = async () => {
    if (!order?.referenceId || statusLock.current) return;
    statusLock.current = true;
    setChecking(true);
    setError("");
    try {
      await checkStatus(order.referenceId);
      setPollTimedOut(false);
    } catch (requestError) {
      setError(mapPaymentError(requestError));
    } finally {
      setChecking(false);
      statusLock.current = false;
    }
  };

  const status = String(order?.status || "").toLowerCase();
  const methods = kind === "wallet_topup"
    ? [["upi", "UPI, Card or Net Banking"]]
    : [["wallet", "Wallet"], ["upi", "UPI, Card or Net Banking"]];

  return (
    <section className="rounded-2xl border border-[#d9edf2] bg-white p-4 sm:p-5">
      <div className="flex items-center gap-2 text-[#0C3D4C]">
        <LockKeyhole size={18} className="text-[#026381]" />
        <h3 className="font-bold">Secure checkout</h3>
      </div>
      {modeLoading ? <div className="mt-4 h-10 animate-pulse rounded-xl bg-[#edf5f6]" /> : null}
      {modeError ? <ErrorNotice onRetry={refreshMode}>{modeError}</ErrorNotice> : null}
      {error ? <div className="mt-4"><ErrorNotice>{error}</ErrorNotice></div> : null}

      {!order && resumeReference ? <div className="mt-4"><LoadingSkeleton rows={2} /></div> : null}
      {!order && !resumeReference ? (
        <form onSubmit={beginCheckoutApp} className="mt-4 space-y-4">
      <PaymentAppModal
        open={showPaymentApp}
        onClose={() => setShowPaymentApp(false)}
        service="Checkout"
      />
          <fieldset disabled={busy || modeLoading || !config}>
            <legend className="mb-2 text-sm font-medium text-slate-600">Choose how you’d like to pay</legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {methods.map(([value, label]) => (
                <label key={value} className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 text-sm font-semibold transition ${paymentMethod === value ? "border-[#008bb5] bg-[#edf9fb] text-[#026381]" : "border-[#d9edf2] text-slate-600 hover:bg-[#f7fbfc]"}`}>
                  <input type="radio" name="payment-method" value={value} checked={paymentMethod === value} onChange={() => setPaymentMethod(value)} className="accent-[#026381]" />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
          <button type="submit" disabled={busy || !Number.isFinite(Number(amount)) || Number(amount) <= 0} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00a8e8] to-[#026381] px-4 text-sm font-bold text-white shadow-[0_8px_20px_rgba(2,99,129,0.2)] disabled:cursor-not-allowed disabled:opacity-60">
            {busy ? <LoaderCircle size={17} className="animate-spin" /> : null}
            {busy ? "Starting checkout…" : `Continue · ₹${checkoutAmount.toLocaleString("en-IN")}`}
          </button>
          {(kind === "wallet_topup" && gatewayActive) || (kind === "bill_payment" && !checkoutUnavailable) ? (
            <p className="text-xs leading-5 text-slate-500">
              {paymentMethod === "wallet" && canSimulate
                ? "Simulation mode: this option does not use a live wallet payment."
                : paymentMethod === "wallet"
                  ? "Payment will use your wallet balance."
                  : "UPI, cards and net banking are available on the secure payment screen."}
            </p>
          ) : (
            <p className="text-xs leading-5 text-amber-800">Checkout is unavailable for the current service mode.</p>
          )}
        </form>
      ) : null}

      {order ? (
        <div className="mt-4 space-y-4">
          <PaymentStatusScreen
            order={{ ...order, status: status === "settling" ? "pending" : status }}
            title={kind === "wallet_topup" ? "Wallet addition" : "Bill payment"}
            onCheckStatus={checkManually}
            checking={checking}
          />
          {canSimulate && status === "pending" ? (
            <div className="rounded-xl border border-violet-200 bg-violet-50 p-4">
              <p className="text-sm font-bold text-violet-900">Simulation mode</p>
              <p className="mt-1 text-xs leading-5 text-violet-800">Choose a simulated result. No external payment screen will open.</p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <button type="button" onClick={() => simulate("success")} disabled={busy} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 text-sm font-bold text-white disabled:opacity-50">
                  {busy ? <LoaderCircle size={16} className="animate-spin" /> : null} Simulate success
                </button>
                <button type="button" onClick={() => simulate("failed")} disabled={busy} className="min-h-11 rounded-xl border border-rose-200 bg-white px-4 text-sm font-bold text-rose-700 disabled:opacity-50">
                  Simulate failure
                </button>
              </div>
            </div>
          ) : null}
          {pollTimedOut && status === "pending" ? (
            <p className="text-sm text-amber-800">This is taking longer than usual. Your status is still pending; check again before retrying.</p>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
