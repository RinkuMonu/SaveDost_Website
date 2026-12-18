"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, WalletCards } from "lucide-react";
import PaymentStatusScreen from "./PaymentStatusScreen";
import { ErrorNotice, LoadingSkeleton } from "./WalletBillShared";
import { clearIdempotencyKey, formatMoney, isTerminalPaymentStatus, mapPaymentError, paymentApi } from "./walletBillApi";

const POLL_DELAY_MS = 5000;

function statusOrder(order) {
  return {
    ...order,
    referenceId: order.orderId,
    status: order.status === "expired" || order.status === "settling" ? "pending" : order.status,
  };
}

export default function WalletTopUpResult() {
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState(null);
  const [balance, setBalance] = useState(null);
  const [loading, setLoading] = useState(true);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState("");
  const requestLock = useRef(false);
  const balanceLoadedForOrder = useRef("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setOrderId(String(params.get("order_id") || ""));
  }, []);

  const checkStatus = useCallback(async () => {
    if (!orderId || requestLock.current) return "";
    requestLock.current = true;
    setChecking(true);
    setError("");
    try {
      const response = await paymentApi(`wallet/topups/${encodeURIComponent(orderId)}`);
      const updated = response?.data;
      if (updated?.orderId === orderId) {
        setOrder(updated);
        if (isTerminalPaymentStatus(updated.status)) clearIdempotencyKey("wallet-topup");
        if (updated.status === "success" && balanceLoadedForOrder.current !== orderId) {
          balanceLoadedForOrder.current = orderId;
          try {
            const summary = await paymentApi("wallet/summary");
            setBalance(Number(summary?.data?.balance || 0));
          } catch (summaryError) {
            setError(mapPaymentError(summaryError));
          }
        }
      }
      return String(updated?.status || "").toLowerCase();
    } catch (requestError) {
      setError(mapPaymentError(requestError));
      return "";
    } finally {
      setLoading(false);
      setChecking(false);
      requestLock.current = false;
    }
  }, [orderId]);

  useEffect(() => {
    if (!orderId) {
      setLoading(false);
      return undefined;
    }
    let active = true;
    let timer;
    const poll = async () => {
      const status = await checkStatus();
      if (!active || ["success", "failed"].includes(status)) return;
      timer = setTimeout(poll, POLL_DELAY_MS);
    };
    poll();
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [checkStatus, orderId]);

  const displayOrder = order ? statusOrder(order) : null;

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f1f8fa_0%,#f7fafb_38%,#ffffff_100%)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/wallet"
          className="mb-6 inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#cfe5eb] bg-white px-3 text-sm font-semibold text-[#026381] hover:bg-[#f1fafb]"
        >
          <ArrowLeft size={16} /> Back to wallet
        </Link>
        <section className="rounded-[26px] border border-[#d9edf2] bg-white p-5 shadow-sm sm:p-7">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#edf9fb] text-[#026381]">
              <WalletCards size={24} />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#00a8e8]">Wallet</p>
              <h1 className="text-2xl font-extrabold text-[#0C3D4C]">Payment status</h1>
            </div>
          </div>

          {!orderId ? (
            <div className="mt-5">
              <ErrorNotice>We could not find this wallet payment. Return to your wallet and check your statement.</ErrorNotice>
            </div>
          ) : null}
          {error ? <div className="mt-5"><ErrorNotice>{error}</ErrorNotice></div> : null}
          {loading && !displayOrder ? <div className="mt-5"><LoadingSkeleton rows={3} /></div> : null}
          {displayOrder ? (
            <div className="mt-5 space-y-4">
              <PaymentStatusScreen
                order={displayOrder}
                title="Wallet addition"
                onCheckStatus={checkStatus}
                checking={checking}
              />
              {displayOrder.status === "success" && balance !== null ? (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                  Updated wallet balance: <strong>{formatMoney(balance)}</strong>
                </div>
              ) : null}
              {displayOrder.status === "pending" ? (
                <p className="text-sm text-slate-600">We’ll keep checking until the payment status is confirmed.</p>
              ) : null}
            </div>
          ) : null}
        </section>
      </div>
    </main>
  );
}
