"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import PaymentStatusScreen from "./PaymentStatusScreen";
import { EmptyState, ErrorNotice, LoadingSkeleton } from "./WalletBillShared";
import { clearIdempotencyKey, formatMoney, formatPaymentDate, isTerminalPaymentStatus, makeIdempotencyKey, mapPaymentError, paymentApi } from "./walletBillApi";
import { Card, FeaturePage, buttonClass, ServiceModeNotice, StatusBadge } from "./PartTwoShared";
import { useServiceMode } from "./useServiceMode";

export default function CollectionPayPage() {
  const params = useParams();
  const token = String(params?.token || "");
  const { config, loading: modeLoading, error: modeError } = useServiceMode();
  const mode = config?.services?.collections?.mode;
  const active = config?.services?.collections?.active;
  const mock = mode === "mock" && active !== false;
  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const actionLock = useRef(false);

  const loadOrder = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError("");
    try {
      const response = await paymentApi(`collections/pay/${encodeURIComponent(token)}`);
      setOrder(response?.data || null);
    } catch (requestError) {
      setOrder(null);
      setError(mapPaymentError(requestError));
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => { loadOrder(); }, [loadOrder]);

  const simulatePayment = async () => {
    if (actionLock.current) return;
    actionLock.current = true;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const response = await paymentApi(`collections/pay/${encodeURIComponent(token)}`, {
        method: "POST",
        body: { idempotencyKey: makeIdempotencyKey(`collection-pay:${token}`) },
      });
      if (isTerminalPaymentStatus(response?.status || response?.data?.status)) {
        clearIdempotencyKey(`collection-pay:${token}`);
      }
      setResult({
        status: response?.status === "paid" ? "success" : response?.status || "pending",
        amount: Number(response?.data?.amount || order?.amount || 0),
        referenceId: response?.data?.externalRef || order?.externalRef,
        createdAt: new Date().toISOString(),
      });
      setNotice("Simulated payment recorded. No payment was collected from the payer.");
      await loadOrder();
    } catch (requestError) {
      if (requestError.status === 402) {
        setResult({
          status: "failed",
          amount: Number(order?.amount || 0),
          referenceId: order?.externalRef,
          createdAt: new Date().toISOString(),
        });
        setNotice("The simulated payment did not complete.");
        await loadOrder();
      } else if (requestError.status === 410) {
        setOrder((current) => ({ ...current, status: "expired" }));
      } else {
        setError(mapPaymentError(requestError));
      }
    } finally {
      actionLock.current = false;
      setBusy(false);
    }
  };

  const checkStatus = () => loadOrder();
  const orderAvailable = order?.status === "created" && (!order?.expiresAt || new Date(order.expiresAt).getTime() > Date.now());

  return (
    <FeaturePage title="Payment request" description="Review the request details before continuing.">
      {!modeLoading && modeError ? <ErrorNotice>{modeError}</ErrorNotice> : null}
      {!modeLoading && mode ? <ServiceModeNotice mode={mode} active={active} unavailableMessage={mode === "live" ? "Live collection checkout is not available for this request." : undefined} /> : null}
      {notice ? <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">{notice}</p> : null}
      {error ? <ErrorNotice onRetry={loadOrder}>{error}</ErrorNotice> : null}
      {loading ? <Card><LoadingSkeleton rows={3} /></Card> : order ? (
        <div className="mx-auto max-w-xl">
          <Card title="Request details">
            <div className="flex items-start justify-between gap-4 rounded-xl bg-[#f3f9fa] p-4">
              <div><p className="text-sm text-slate-500">Requested amount</p><p className="mt-1 text-2xl font-extrabold text-[#0C3D4C]">{formatMoney(order.amount)}</p></div>
              <StatusBadge status={result?.status || order.status} />
            </div>
            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div><dt className="text-slate-500">Reference</dt><dd className="mt-1 break-all font-semibold text-[#0C3D4C]">{order.externalRef || "—"}</dd></div>
              <div><dt className="text-slate-500">Expires</dt><dd className="mt-1 font-semibold text-[#0C3D4C]">{formatPaymentDate(order.expiresAt)}</dd></div>
            </dl>
            <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm leading-6 text-sky-900">
              This public page uses the configured service mode. In simulation mode, no money is collected from the payer; a successful simulation may credit the receiving wallet.
            </div>
            {result ? (
              <div className="mt-4">
                <PaymentStatusScreen order={result} title="Collection receipt" onCheckStatus={checkStatus} checking={loading} />
              </div>
            ) : orderAvailable ? (
              <button type="button" onClick={simulatePayment} disabled={!mock || modeLoading || busy} className={`${buttonClass} mt-5 w-full`}>
                {busy ? "Processing…" : mock ? "Simulate payment" : "Payment unavailable"}
              </button>
            ) : (
              <div className="mt-5"><EmptyState title="This request is not payable" description="It may have expired or already been processed. Refresh the page or contact the sender." /></div>
            )}
          </Card>
        </div>
      ) : !loading && !error ? <EmptyState title="Payment request unavailable" description="The link may be invalid or expired. Ask the sender to check its status." /> : null}
    </FeaturePage>
  );
}
