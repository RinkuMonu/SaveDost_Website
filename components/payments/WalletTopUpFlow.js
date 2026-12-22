"use client";

import PaymentAppModal from "./PaymentAppModal";

import { useCallback, useEffect, useRef, useState } from "react";
import { LoaderCircle } from "lucide-react";
import PaymentStatusScreen from "./PaymentStatusScreen";
import { ErrorNotice } from "./WalletBillShared";
import { clearIdempotencyKey, isTerminalPaymentStatus, makeIdempotencyKey, mapPaymentError, paymentApi } from "./walletBillApi";

const PRESETS = [100, 500, 1000, 2000];
const POLL_DELAY_MS = 5000;

function openZaakPayCheckout(order) {
  let action;
  try {
    action = new URL(order.checkoutAction);
  } catch {
    throw new Error("Checkout could not be opened.");
  }
  if (
    action.protocol !== "https:"
    || action.hostname !== "api.zaakpay.com"
    || action.pathname !== "/api/paymentTransact/V14"
  ) {
    throw new Error("Checkout could not be opened.");
  }

  const form = document.createElement("form");
  form.method = "POST";
  form.action = action.toString();
  form.style.display = "none";
  for (const [name, value] of Object.entries(order.checkoutFields || {})) {
    if (typeof value !== "string" && typeof value !== "number") continue;
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = String(value);
    form.appendChild(input);
  }
  document.body.appendChild(form);
  form.submit();
}

function statusOrder(order) {
  return {
    ...order,
    referenceId: order.orderId,
    status: order.status === "expired" || order.status === "settling" ? "pending" : order.status,
  };
}

export default function WalletTopUpFlow({ config, loading, error, onRetry, onSuccess }) {
  const [amount, setAmount] = useState("");
  const [order, setOrder] = useState(null);
  const [busy, setBusy] = useState(false);
  const [showPaymentApp, setShowPaymentApp] = useState(false);
  const [checking, setChecking] = useState(false);
  const [requestError, setRequestError] = useState("");
  const busyLock = useRef(false);
  const completedOrder = useRef("");

  const topUpConfig = config?.walletTopUp;
  const limits = topUpConfig || { minimumAmount: 10, maximumAmount: 2000 };
  const amountValue = Number(amount);
  const amountValid = Number.isSafeInteger(amountValue)
    && amountValue >= Number(limits.minimumAmount)
    && amountValue <= Number(limits.maximumAmount);
  const isMock = topUpConfig?.mode === "mock";

  const handleUpdate = useCallback((updated) => {
    if (!updated) return;
    setOrder(updated);
    if (isTerminalPaymentStatus(updated.status)) clearIdempotencyKey("wallet-topup");
    if (updated.status === "success" && completedOrder.current !== updated.orderId) {
      completedOrder.current = updated.orderId;
      onSuccess?.(updated);
    }
  }, [onSuccess]);

  const checkStatus = useCallback(async () => {
    if (!order?.orderId || busyLock.current) return;
    busyLock.current = true;
    setChecking(true);
    setRequestError("");
    try {
      const response = await paymentApi(`wallet/topups/${encodeURIComponent(order.orderId)}`);
      handleUpdate(response?.data);
    } catch (requestErrorValue) {
      setRequestError(mapPaymentError(requestErrorValue));
    } finally {
      setChecking(false);
      busyLock.current = false;
    }
  }, [handleUpdate, order?.orderId]);

  useEffect(() => {
    if (!order?.orderId || !["pending", "expired", "settling"].includes(order.status) || isMock) return undefined;
    let active = true;
    let timer;
    const poll = async () => {
      try {
        const response = await paymentApi(`wallet/topups/${encodeURIComponent(order.orderId)}`);
        if (!active) return;
        handleUpdate(response?.data);
        const currentStatus = String(response?.data?.status || "").toLowerCase();
        if (!["success", "failed"].includes(currentStatus)) timer = setTimeout(poll, POLL_DELAY_MS);
      } catch (requestErrorValue) {
        if (!active) return;
        setRequestError(mapPaymentError(requestErrorValue));
        timer = setTimeout(poll, POLL_DELAY_MS);
      }
    };
    timer = setTimeout(poll, POLL_DELAY_MS);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [handleUpdate, isMock, order?.orderId, order?.status]);

  const beginTopUp = async (event) => {
    event.preventDefault();
    if (
      busyLock.current
      || !amountValid
      || loading
      || !topUpConfig?.active
    ) return;
    busyLock.current = true;
    setBusy(true);
    setRequestError("");
    try {
      const response = await paymentApi("wallet/topups", {
        method: "POST",
        body: { amount: amountValue, idempotencyKey: makeIdempotencyKey("wallet-topup") },
      });
      const created = response?.data;
      if (!created?.orderId) throw new Error("Wallet top-up could not be started.");
      handleUpdate(created);
      if (created.mode === "live") openZaakPayCheckout(created);
    } catch (requestErrorValue) {
      setRequestError(
        requestErrorValue.status
          ? mapPaymentError(requestErrorValue)
          : "Wallet top-up could not be started. Please try again."
      );
    } finally {
      setBusy(false);
      busyLock.current = false;
    }
  };

  const beginTopUpApp = (event) => {
    event?.preventDefault();
    if (busy || !amountValid) return;
    setRequestError("");
    setShowPaymentApp(true);
  };

  const simulate = async (status) => {
    if (!order?.orderId || !isMock || busyLock.current) return;
    busyLock.current = true;
    setBusy(true);
    setRequestError("");
    try {
      const response = await paymentApi(
        `wallet/topups/${encodeURIComponent(order.orderId)}/simulate`,
        {
          method: "POST",
          body: {
            status,
            idempotencyKey: makeIdempotencyKey(`wallet-topup-simulate:${order.orderId}`),
          },
        }
      );
      if (isTerminalPaymentStatus(response?.data?.status)) {
        clearIdempotencyKey(`wallet-topup-simulate:${order.orderId}`);
      }
      handleUpdate(response?.data);
    } catch (requestErrorValue) {
      setRequestError(mapPaymentError(requestErrorValue));
    } finally {
      setBusy(false);
      busyLock.current = false;
    }
  };

  return (
    <div className="mt-4 space-y-4">
      {error ? <ErrorNotice onRetry={onRetry}>{error}</ErrorNotice> : null}
      {requestError ? <ErrorNotice>{requestError}</ErrorNotice> : null}
      {loading ? (
        <div className="h-12 animate-pulse rounded-xl bg-[#edf5f6]" />
      ) : null}
      {!loading && !order ? (
        <form onSubmit={beginTopUpApp} className="space-y-4">
      <PaymentAppModal
        open={showPaymentApp}
        onClose={() => setShowPaymentApp(false)}
        service="Wallet Top Up"
      />
          <div className="flex flex-wrap gap-2">
            {PRESETS.filter((preset) => preset <= Number(limits.maximumAmount)).map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setAmount(String(preset))}
                className={`min-h-10 rounded-xl border px-3 text-sm font-semibold ${
                  amountValue === preset
                    ? "border-[#008bb5] bg-[#edf9fb] text-[#026381]"
                    : "border-[#d9edf2] text-slate-700 hover:bg-[#f6fafb]"
                }`}
              >
                ₹{preset.toLocaleString("en-IN")}
              </button>
            ))}
          </div>
          <label className="block text-sm font-medium text-slate-600">
            Amount
            <input
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              type="number"
              min={limits.minimumAmount}
              max={limits.maximumAmount}
              step="1"
              inputMode="numeric"
              placeholder="Enter whole rupees"
              className="mt-1.5 h-12 w-full rounded-xl border border-[#cfe5eb] bg-[#f7fafb] px-4 text-sm text-slate-900 outline-none focus:border-[#00a8e8] focus:ring-2 focus:ring-[#00a8e8]/15"
            />
          </label>
          <p className="text-xs text-slate-500">
            Add between ₹{Number(limits.minimumAmount).toLocaleString("en-IN")} and ₹{Number(limits.maximumAmount).toLocaleString("en-IN")}.
          </p>
          <button
            type="submit"
            disabled={busy || !amountValid}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00a8e8] to-[#026381] px-4 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {busy ? <LoaderCircle size={17} className="animate-spin" /> : null}
            {busy ? "Starting checkout…" : "Continue securely"}
          </button>
          {!topUpConfig?.active && topUpConfig?.mode !== "unavailable" ? (
            <p className="text-xs text-amber-800">Continue in the finUnique app to add money.</p>
          ) : null}
          {topUpConfig?.mode === "unavailable" ? (
            <p className="text-xs text-amber-800">Website payments are unavailable. Continue in the app.</p>
          ) : null}
        </form>
      ) : null}

      {order ? (
        <div className="space-y-3">
          <PaymentStatusScreen
            order={statusOrder(order)}
            title="Wallet addition"
            onCheckStatus={checkStatus}
            checking={checking}
          />
          {isMock && order.status === "pending" ? (
            <div className="rounded-xl border border-violet-200 bg-violet-50 p-4">
              <p className="text-sm font-bold text-violet-900">Simulation mode</p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => simulate("success")}
                  disabled={busy}
                  className="min-h-11 rounded-xl bg-emerald-600 px-4 text-sm font-bold text-white disabled:opacity-50"
                >
                  {busy ? "Updating…" : "Simulate success"}
                </button>
                <button
                  type="button"
                  onClick={() => simulate("failed")}
                  disabled={busy}
                  className="min-h-11 rounded-xl border border-rose-200 bg-white px-4 text-sm font-bold text-rose-700 disabled:opacity-50"
                >
                  Simulate failure
                </button>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
