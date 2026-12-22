"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Check, Clipboard, Download, Link2, Plus, ShieldCheck, Trash2 } from "lucide-react";
import { ConfirmDialog, EmptyState, ErrorNotice, HistoryTable, LoadingSkeleton } from "./WalletBillShared";
import { downloadCsv } from "./paymentDownloads";
import { clearIdempotencyKey, formatMoney, formatPaymentDate, makeIdempotencyKey, mapPaymentError, paymentApi } from "./walletBillApi";
import { Card, Field, FeaturePage, inputClass, buttonClass, secondaryButtonClass, ServiceModeNotice, StatusBadge, Tabs, rowsInRange } from "./PartTwoShared";
import { useServiceMode } from "./useServiceMode";

const pageTabs = [
  { value: "overview", label: "Static QR" },
  { value: "orders", label: "Collect orders" },
  { value: "banks", label: "Bank accounts" },
];

export default function CollectionsPage() {
  const { config, loading: modeLoading, error: modeError } = useServiceMode();
  const mode = config?.services?.collections?.mode;
  const active = config?.services?.collections?.active;
  const mock = mode === "mock" && active !== false;
  const [tab, setTab] = useState("overview");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState("");
  const [qr, setQr] = useState(null);
  const [orders, setOrders] = useState([]);
  const [banks, setBanks] = useState([]);
  const [amount, setAmount] = useState("");
  const [accountForm, setAccountForm] = useState({ account: "", ifsc: "", name: "", isDefault: false });
  const [confirmAction, setConfirmAction] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [refundTarget, setRefundTarget] = useState(null);
  const [orderStatus, setOrderStatus] = useState("");
  const [orderDuration, setOrderDuration] = useState("all");
  const [orderSearch, setOrderSearch] = useState("");
  const actionLock = useRef(false);

  const loadData = useCallback(async () => {
    setError("");
    try {
      const [qrResponse, orderResponse, bankResponse] = await Promise.all([
        paymentApi("collections/qr/settings"),
        paymentApi("collections/orders"),
        paymentApi("collections/bank-accounts"),
      ]);
      setQr(qrResponse?.data || null);
      setOrders(Array.isArray(orderResponse?.data) ? orderResponse.data : []);
      setBanks(Array.isArray(bankResponse?.data) ? bankResponse.data : []);
    } catch (requestError) {
      setError(mapPaymentError(requestError));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const runAction = async (label, action) => {
    if (actionLock.current) return;
    actionLock.current = true;
    setBusy(label);
    setError("");
    setNotice("");
    try {
      await action();
    } catch (requestError) {
      setError(mapPaymentError(requestError));
    } finally {
      actionLock.current = false;
      setBusy("");
    }
  };

  const createOrder = () => runAction("order-create", async () => {
    const response = await paymentApi("collections/orders", {
      method: "POST",
      body: { amount: Number(amount), idempotencyKey: makeIdempotencyKey("collection-order-create") },
    });
    clearIdempotencyKey("collection-order-create");
    setAmount("");
    setConfirmAction(null);
    setNotice("Simulated collection order created. No payment has been received.");
    await loadData();
    if (response?.data?.paymentToken) setNotice(`Simulated order created. Share /pay/${response.data.paymentToken} to open its public page.`);
  });

  const checkOrder = (order) => runAction(`order-${order._id}`, async () => {
    const response = await paymentApi(`collections/status/${encodeURIComponent(order.externalRef)}`);
    const updated = response?.data;
    if (updated) setOrders((current) => current.map((item) => item._id === order._id ? updated : item));
    setNotice("Order status refreshed.");
  });

  const refundOrder = () => runAction("refund", async () => {
    const scope = `collection-refund:${refundTarget._id}`;
    await paymentApi(`collections/orders/${encodeURIComponent(refundTarget._id)}/refund`, {
      method: "POST",
      body: { idempotencyKey: makeIdempotencyKey(scope) },
    });
    clearIdempotencyKey(scope);
    setRefundTarget(null);
    setNotice("Refund recorded.");
    await loadData();
  });

  const hideQr = () => runAction("qr-disable", async () => {
    await paymentApi("collections/qr/disable", { method: "POST" });
    setConfirmAction(null);
    setNotice("Static QR hidden in finUnique. Previously downloaded copies may still work.");
    await loadData();
  });

  const addBankAccount = (event) => {
    event.preventDefault();
    runAction("bank-add", async () => {
      await paymentApi("collections/bank-accounts", {
        method: "POST",
        body: {
          account: accountForm.account.trim(),
          ifsc: accountForm.ifsc.trim().toUpperCase(),
          name: accountForm.name.trim(),
          isDefault: accountForm.isDefault,
        },
      });
      setAccountForm({ account: "", ifsc: "", name: "", isDefault: false });
      setNotice("Bank account added with masked account details.");
      await loadData();
    });
  };

  const verifyBank = (account) => runAction(`bank-verify-${account._id}`, async () => {
    await paymentApi(`collections/bank-accounts/${encodeURIComponent(account._id)}/verify`, { method: "POST" });
    setNotice("Account verification simulated.");
    await loadData();
  });

  const setDefault = (account) => runAction(`bank-default-${account._id}`, async () => {
    await paymentApi(`collections/bank-accounts/${encodeURIComponent(account._id)}/default`, { method: "PATCH" });
    setNotice("Default settlement account updated.");
    await loadData();
  });

  const removeBankAccount = () => runAction("bank-delete", async () => {
    await paymentApi(`collections/bank-accounts/${encodeURIComponent(deleteTarget._id)}`, { method: "DELETE" });
    setDeleteTarget(null);
    setNotice("Bank account removed.");
    await loadData();
  });

  const copyPayLink = async (token) => {
    const url = `${window.location.origin}/pay/${encodeURIComponent(token)}`;
    try {
      await navigator.clipboard.writeText(url);
      setNotice("Payment link copied.");
    } catch {
      setError("Could not copy the link. Open it and copy the address from your browser.");
    }
  };

  const sharePayLink = async (token) => {
    const url = `${window.location.origin}/pay/${encodeURIComponent(token)}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "Payment request", url });
        setNotice("Payment link shared.");
      } catch (shareError) {
        if (shareError.name !== "AbortError") setError("The payment link could not be shared.");
      }
    } else {
      await copyPayLink(token);
    }
  };

  const visibleOrders = useMemo(() => rowsInRange(orders, orderDuration)
    .filter((order) => !orderStatus || order.status === orderStatus)
    .filter((order) => !orderSearch || `${order.externalRef} ${order.paymentToken}`.toLowerCase().includes(orderSearch.toLowerCase())), [orders, orderDuration, orderStatus, orderSearch]);

  const orderColumns = [
    { label: "Reference", key: "externalRef" },
    { label: "Amount", render: (order) => formatMoney(order.amount) },
    { label: "Status", render: (order) => <StatusBadge status={order.status} /> },
    { label: "Created", render: (order) => formatPaymentDate(order.createdAt) },
    {
      label: "Actions",
      render: (order) => (
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => copyPayLink(order.paymentToken)} className={secondaryButtonClass}><Clipboard size={14} /> Copy link</button>
          <button type="button" onClick={() => sharePayLink(order.paymentToken)} className={secondaryButtonClass}><Link2 size={14} /> Share</button>
          <button type="button" onClick={() => checkOrder(order)} disabled={busy === `order-${order._id}`} className={secondaryButtonClass}>Refresh</button>
          {order.status === "paid" && mock ? <button type="button" onClick={() => setRefundTarget(order)} className={secondaryButtonClass}>Reverse simulation</button> : null}
        </div>
      ),
    },
  ];

  return (
    <FeaturePage title="Collections" description="Show a static QR, create shareable payment requests, review order status, and manage settlement accounts.">
      {!modeLoading && modeError ? <ErrorNotice>{modeError}</ErrorNotice> : null}
      {!modeLoading && mode ? <ServiceModeNotice mode={mode} active={active} unavailableMessage={mode === "live" ? "Live collection checkout is not configured. Payment actions are unavailable." : undefined} /> : null}
      {notice ? <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">{notice}</p> : null}
      <ErrorNotice onRetry={loadData}>{error}</ErrorNotice>
      <Card><Tabs items={pageTabs} value={tab} onChange={(value) => { setTab(value); setError(""); setNotice(""); }} /></Card>

      {loading ? <Card><LoadingSkeleton rows={5} /></Card> : (
        <>
          {tab === "overview" ? (
            <div className="grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(300px,1.1fr)]">
              <Card title="Static QR" description="The QR is generated locally and is not sent to an external QR service.">
                {qr?.active && qr.image ? (
                  <div className="flex flex-col items-center rounded-xl bg-[#f7fbfc] p-5 text-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={qr.image} alt="Static collection QR code" className="h-56 w-56 rounded-xl bg-white p-2" />
                    <p className="mt-3 break-all text-xs text-slate-600">{qr.upi}</p>
                    <a href={qr.image} download="finunique-static-qr.png" className={`${secondaryButtonClass} mt-4`}><Download size={15} /> Download QR</a>
                  </div>
                ) : (
                  <EmptyState title="Static QR hidden" description="The QR is hidden in finUnique. Previously downloaded copies may still work." />
                )}
                {qr?.active ? <button type="button" onClick={() => setConfirmAction({ kind: "disable-qr" })} className={`${secondaryButtonClass} mt-4`}><ShieldCheck size={15} /> Hide static QR</button> : null}
              </Card>
              <Card title="Important QR notice">
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
                  Hiding the QR only removes it from finUnique. Anyone who saved or downloaded an earlier copy may still be able to use it. Contact support if you suspect misuse.
                </div>
              </Card>
            </div>
          ) : null}

          {tab === "orders" ? (
            <div className="space-y-5">
              <Card title="Create a collect order" description="When simulation mode is active, payments on the public page are simulated and may credit the account wallet.">
                <form onSubmit={(event) => { event.preventDefault(); setConfirmAction({ kind: "order" }); }} className="grid gap-3 sm:grid-cols-[minmax(180px,1fr)_auto] sm:items-end">
                  <Field label="Amount (INR)"><input type="number" min="1" max="500000" step="0.01" value={amount} onChange={(event) => setAmount(event.target.value)} className={inputClass} required /></Field>
                  {mock ? <button type="submit" disabled={busy === "order-create"} className={buttonClass}><Plus size={16} /> Review order</button> : <p className="text-sm text-slate-600">Order creation is unavailable for this service mode.</p>}
                </form>
              </Card>
              <Card title="Collect orders" description="Filter, refresh, share and export your recent order records.">
                <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <Field label="Duration"><select value={orderDuration} onChange={(event) => setOrderDuration(event.target.value)} className={inputClass}><option value="all">All time</option><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option></select></Field>
                  <Field label="Status"><select value={orderStatus} onChange={(event) => setOrderStatus(event.target.value)} className={inputClass}><option value="">All statuses</option><option value="created">Created</option><option value="paid">Paid</option><option value="failed">Failed</option><option value="expired">Expired</option><option value="refunded">Refunded</option></select></Field>
                  <Field label="Search"><input value={orderSearch} onChange={(event) => setOrderSearch(event.target.value)} className={inputClass} placeholder="Reference or token" /></Field>
                  <div className="flex items-end"><button type="button" onClick={() => downloadCsv(visibleOrders, "collection-orders.csv", ["externalRef", "amount", "status", "paymentToken", "createdAt"])} disabled={!visibleOrders.length} className={secondaryButtonClass}><Download size={15} /> Export CSV</button></div>
                </div>
                <div className="hidden sm:block">
                  <HistoryTable columns={orderColumns} rows={visibleOrders} emptyTitle="No collection orders" emptyDescription="Create an order to generate a public payment page." />
                </div>
                {visibleOrders.length ? (
                  <div className="mt-4 space-y-3 sm:hidden">
                    {visibleOrders.map((order) => (
                      <article key={order._id} className="rounded-xl border border-[#d9edf2] p-4">
                        <div className="flex justify-between gap-3"><strong>{formatMoney(order.amount)}</strong><StatusBadge status={order.status} /></div>
                        <p className="mt-1 break-all text-xs text-slate-500">{order.externalRef} · {formatPaymentDate(order.createdAt)}</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <button type="button" onClick={() => copyPayLink(order.paymentToken)} className={secondaryButtonClass}><Clipboard size={14} /> Copy link</button>
                          <button type="button" onClick={() => sharePayLink(order.paymentToken)} className={secondaryButtonClass}><Link2 size={14} /> Share</button>
                          <button type="button" onClick={() => checkOrder(order)} className={secondaryButtonClass}>Refresh</button>
                          {order.status === "paid" && mock ? <button type="button" onClick={() => setRefundTarget(order)} className={secondaryButtonClass}>Reverse simulation</button> : null}
                        </div>
                      </article>
                    ))}
                  </div>
                ) : null}
              </Card>
            </div>
          ) : null}

          {tab === "banks" ? (
            <div className="grid gap-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
              <Card title="Add settlement account" description="Only a masked account number is retained by the service.">
                <form onSubmit={addBankAccount} className="space-y-4">
                  <Field label="Account holder name"><input value={accountForm.name} onChange={(event) => setAccountForm((current) => ({ ...current, name: event.target.value }))} className={inputClass} autoComplete="name" maxLength={100} /></Field>
                  <Field label="Account number"><input value={accountForm.account} onChange={(event) => setAccountForm((current) => ({ ...current, account: event.target.value }))} className={inputClass} inputMode="numeric" autoComplete="off" maxLength={80} required /></Field>
                  <Field label="IFSC"><input value={accountForm.ifsc} onChange={(event) => setAccountForm((current) => ({ ...current, ifsc: event.target.value.toUpperCase() }))} className={inputClass} maxLength={20} required /></Field>
                  <label className="flex items-center gap-2 text-sm text-[#24444f]"><input type="checkbox" checked={accountForm.isDefault} onChange={(event) => setAccountForm((current) => ({ ...current, isDefault: event.target.checked }))} className="h-4 w-4 accent-[#026381]" /> Set as default account</label>
                  <button type="submit" disabled={busy === "bank-add"} className={buttonClass}><Plus size={16} /> Add account</button>
                </form>
              </Card>
              <Card title="Bank accounts" description="Set a default account, verify account details or remove an account.">
                {banks.length ? (
                  <div className="space-y-3">
                    {banks.map((account) => (
                      <article key={account._id} className="rounded-xl border border-[#d9edf2] p-4">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="font-bold text-[#0C3D4C]">{account.name || "Account holder"}</p>
                            <p className="mt-1 text-sm text-slate-600">{account.accountMasked} · {account.ifsc}</p>
                          </div>
                          <div className="flex flex-wrap gap-2">{account.isDefault ? <StatusBadge status="default" /> : null}<StatusBadge status={account.verified ? "verified" : "pending"} /></div>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {!account.isDefault ? <button type="button" onClick={() => setDefault(account)} disabled={busy === `bank-default-${account._id}`} className={secondaryButtonClass}>Set default</button> : null}
                          {!account.verified && mock ? <button type="button" onClick={() => verifyBank(account)} disabled={busy === `bank-verify-${account._id}`} className={secondaryButtonClass}><Check size={14} /> Simulate verification</button> : null}
                          {!account.verified && !mock ? <span className="self-center text-xs text-slate-500">Verification unavailable</span> : null}
                          <button type="button" onClick={() => setDeleteTarget(account)} className={secondaryButtonClass}><Trash2 size={14} /> Remove</button>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : <EmptyState title="No bank accounts" description="Add a masked settlement account to manage your collection settlement preferences." />}
              </Card>
            </div>
          ) : null}
        </>
      )}

      <ConfirmDialog
        open={Boolean(confirmAction)}
        title={confirmAction?.kind === "disable-qr" ? "Hide static QR?" : "Create collection order?"}
        description={confirmAction?.kind === "disable-qr"
          ? "This hides the QR only inside finUnique. Previously downloaded copies may still work."
          : `Create a ${formatMoney(amount)} collection order? Payments on its public page follow the current service mode.`}
        confirmLabel={confirmAction?.kind === "disable-qr" ? "Hide QR" : "Create order"}
        busy={Boolean(busy)}
        onCancel={() => !busy && setConfirmAction(null)}
        onConfirm={confirmAction?.kind === "disable-qr" ? hideQr : createOrder}
      />
      <ConfirmDialog
        open={Boolean(refundTarget)}
        title="Refund this collection?"
        description={`Reverse the simulated ${formatMoney(refundTarget?.amount)} wallet credit? This does not send money to an external payer.`}
        confirmLabel="Reverse simulated credit"
        busy={busy === "refund"}
        onCancel={() => !busy && setRefundTarget(null)}
        onConfirm={refundOrder}
      />
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Remove bank account?"
        description={`Remove ${deleteTarget?.accountMasked || "this account"} from settlement settings?`}
        confirmLabel="Remove account"
        busy={busy === "bank-delete"}
        onCancel={() => !busy && setDeleteTarget(null)}
        onConfirm={removeBankAccount}
      />
    </FeaturePage>
  );
}
