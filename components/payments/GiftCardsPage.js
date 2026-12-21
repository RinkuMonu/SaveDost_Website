"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Checkout from "./Checkout";
import PaymentAppModal from "./PaymentAppModal";
import {
  Card,
  Field,
  FeaturePage,
  inputClass,
  buttonClass,
  secondaryButtonClass,
  ServiceModeNotice,
  StatusBadge,
  Tabs,
} from "./PartTwoShared";
import { ConfirmDialog, EmptyState, ErrorNotice, HistoryTable, LoadingSkeleton } from "./WalletBillShared";
import { clearIdempotencyKey, formatMoney, formatPaymentDate, isTerminalPaymentStatus, makeIdempotencyKey, mapPaymentError, paymentApi } from "./walletBillApi";
import { useServiceMode } from "./useServiceMode";

const cardCategories = [
  { value: "all", label: "All cards" },
  { value: "brand", label: "Brand cards" },
  { value: "bank", label: "Bank cards" },
];

export default function GiftCardsPage() {
  const { config, loading: modeLoading, error: modeError } = useServiceMode();
  const service = config?.services?.gift_cards;
  const gateway = config?.paymentGateway;
  const [loading, setLoading] = useState(true);
  const [catalog, setCatalog] = useState([]);
  const [history, setHistory] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [selection, setSelection] = useState(null);
  const [amount, setAmount] = useState("500");
  const [quantity, setQuantity] = useState("1");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [showPaymentApp, setShowPaymentApp] = useState(false);
  const [checkoutDraft, setCheckoutDraft] = useState(null);
  const [revealed, setRevealed] = useState({});
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const actionLock = useRef(false);
  const completedCheckout = useRef("");
  const purchaseIdempotency = useRef({ referenceId: "", key: "" });
  const pendingPurchaseCheckout = useRef(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [catalogResponse, historyResponse] = await Promise.all([
        paymentApi("gift-cards/catalog"),
        paymentApi("gift-cards/history"),
      ]);
      const brandCards = Array.isArray(catalogResponse?.data?.brands)
        ? catalogResponse.data.brands
        : [];
      const bankCards = Array.isArray(catalogResponse?.data?.bankCards)
        ? catalogResponse.data.bankCards
        : [];
      setCatalog([
        ...brandCards.map((card) => ({ ...card, type: "brand" })),
        ...bankCards.map((name) => ({ name, type: "bank" })),
      ]);
      setHistory(Array.isArray(historyResponse?.data) ? historyResponse.data : []);
    } catch (requestError) {
      setError(mapPaymentError(requestError));
      setCatalog([]);
      setHistory([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const filteredCatalog = useMemo(() => catalog.filter((card) => {
    const matchesCategory = category === "all" || card.type === category;
    return matchesCategory && card.name.toLowerCase().includes(query.trim().toLowerCase());
  }), [catalog, category, query]);
  const total = Number(amount) * Number(quantity);
  const minimum = Number(service?.minAmount ?? 100);
  const maximum = Number(service?.maxAmount ?? 10000);
  const canCheckout = service?.mode === "mock"
    && service?.active === true
    && gateway?.mode === "mock"
    && gateway?.active === true;

  const startPurchase = () => {
    if (!selection || !Number.isFinite(total) || total < minimum || total > maximum || Number(quantity) < 1 || Number(quantity) > 10) {
      setError(`Choose an amount between ${formatMoney(minimum)} and ${formatMoney(maximum)} total, and a quantity from 1 to 10.`);
      return;
    }
    if (!canCheckout) return;
    setError("");
    setConfirmOpen(true);
  };

  const startPurchaseApp = () => {
    if (!selection || !Number.isFinite(total) || total < minimum || total > maximum || Number(quantity) < 1 || Number(quantity) > 10) {
      setError(`Choose an amount between ${formatMoney(minimum)} and ${formatMoney(maximum)} total, and a quantity from 1 to 10.`);
      return;
    }
    if (!Number.isSafeInteger(Number(quantity)) || !Number.isSafeInteger(Number(amount)) || Number(amount) <= 0) {
      setError("Enter a valid amount and quantity.");
      return;
    }
    setError("");
    setConfirmOpen(true);
  };

  const confirmPurchase = () => {
    setConfirmOpen(false);
    setCheckoutDraft({ ...selection, amount: Number(amount), quantity: Number(quantity), total });
    setNotice("");
  };

  const confirmPurchaseApp = () => {
    setConfirmOpen(false);
    setShowPaymentApp(true);
    setNotice("");
  };

  const finishPurchase = async (checkoutOrder) => {
    if (checkoutOrder?.status !== "success" || completedCheckout.current === checkoutOrder.referenceId) return;
    if (actionLock.current) return;
    pendingPurchaseCheckout.current = checkoutOrder;
    if (purchaseIdempotency.current.referenceId !== checkoutOrder.referenceId) {
      purchaseIdempotency.current = {
        referenceId: checkoutOrder.referenceId,
        key: makeIdempotencyKey(`gift-card-purchase:${checkoutOrder.referenceId}`),
      };
    }
    actionLock.current = true;
    setBusy("purchase");
    setError("");
    try {
      const response = await paymentApi("gift-cards/orders", {
        method: "POST",
        body: {
          brand: checkoutDraft.name,
          amount: checkoutDraft.amount,
          quantity: checkoutDraft.quantity,
          cardType: checkoutDraft.type,
          idempotencyKey: purchaseIdempotency.current.key,
        },
      });
      if (isTerminalPaymentStatus(response?.status || response?.data?.status)) {
        clearIdempotencyKey(`gift-card-purchase:${checkoutOrder.referenceId}`);
      }
      setNotice(response?.status === "pending"
        ? "The order is pending. Check your voucher history for updates."
        : "Your voucher order is complete.");
      completedCheckout.current = checkoutOrder.referenceId;
      setCheckoutDraft(null);
      setSelection(null);
      await loadData();
    } catch (requestError) {
      setError(mapPaymentError(requestError));
    } finally {
      actionLock.current = false;
      setBusy("");
    }
  };

  const retrieveVoucher = async (order, reveal = false) => {
    if (actionLock.current) return;
    actionLock.current = true;
    setBusy(order._id);
    setError("");
    try {
      const response = await paymentApi(`gift-cards/orders/${encodeURIComponent(order._id)}/resend`, { method: "POST" });
      const returned = response?.data || {};
      setHistory((current) => current.map((item) => item._id === order._id
        ? { ...item, voucherCode: returned.voucherCode, pin: returned.pin }
        : item));
      if (reveal) setRevealed((current) => ({ ...current, [order._id]: true }));
      setNotice("Voucher details are ready.");
    } catch (requestError) {
      setError(mapPaymentError(requestError));
    } finally {
      actionLock.current = false;
      setBusy("");
    }
  };

  const revealVoucher = (order) => {
    if (revealed[order._id]) {
      setRevealed((current) => ({ ...current, [order._id]: false }));
      return;
    }
    return retrieveVoucher(order, true);
  };

  const resendVoucher = (order) => retrieveVoucher(order, true);

  const columns = [
    { label: "Card", render: (row) => <span className="font-semibold">{row.brand}</span> },
    { label: "Type", render: (row) => row.cardType === "bank" ? "Bank" : "Brand" },
    { label: "Amount", render: (row) => formatMoney(Number(row.amount) * Number(row.quantity || 1)) },
    { label: "Status", render: (row) => <StatusBadge status={row.status} /> },
    { label: "Ordered", render: (row) => formatPaymentDate(row.createdAt) },
    {
      label: "Voucher",
      render: (row) => row.status === "success" ? (
        <div className="space-y-2">
          {revealed[row._id] ? (
            <div className="rounded-lg bg-[#f3f9fa] p-2 text-xs">
              <p>Code: <span className="break-all font-bold">{row.voucherCode || "Unavailable"}</span></p>
              <p className="mt-1">PIN: <span className="font-bold">{row.pin || "Unavailable"}</span></p>
            </div>
          ) : <span className="text-slate-500">Hidden</span>}
          <div className="flex flex-wrap gap-2">
            <button type="button" className={secondaryButtonClass} onClick={() => revealVoucher(row)} disabled={busy === row._id}>
              {revealed[row._id] ? "Hide details" : "Reveal"}
            </button>
            <button type="button" className={secondaryButtonClass} onClick={() => resendVoucher(row)} disabled={busy === row._id}>
              {busy === row._id ? "Sending…" : "Resend"}
            </button>
          </div>
        </div>
      ) : "—",
    },
  ];

  return (
    <FeaturePage title="Gift Cards" description="Browse available cards, review the amount, and complete checkout before retrieving voucher details.">
      {!modeLoading && modeError ? <ErrorNotice>{modeError}</ErrorNotice> : null}
      {!modeLoading && service ? (
        <ServiceModeNotice
          mode={service.mode}
          active={service.active}
          unavailableMessage={!canCheckout ? "Website checkout is unavailable. Continue in the finUnique app." : undefined}
        />
      ) : null}
      {error ? <ErrorNotice onRetry={loadData}>{error}</ErrorNotice> : null}
      {notice ? <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">{notice}</p> : null}

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)]">
        <Card title="Available cards" description="Search the catalog or choose a card category.">
          {loading ? <LoadingSkeleton rows={5} /> : (
            <>
              <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                <Field label="Search cards">
                  <input value={query} onChange={(event) => setQuery(event.target.value)} className={inputClass} placeholder="Search by name" />
                </Field>
                <div className="sm:pt-6">
                  <Tabs items={cardCategories} value={category} onChange={setCategory} />
                </div>
              </div>
              {filteredCatalog.length ? (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {filteredCatalog.map((card) => (
                    <button
                      type="button"
                      key={`${card.type}-${card.name}`}
                      onClick={() => { setSelection(card); setError(""); }}
                      className={`min-h-24 rounded-xl border p-4 text-left transition hover:border-[#00a8e8] hover:bg-[#f5fbfc] ${
                        selection?.name === card.name && selection?.type === card.type
                          ? "border-[#00a8e8] bg-[#eff9fb] ring-2 ring-[#00a8e8]/20"
                          : "border-[#d9edf2] bg-white"
                      }`}
                    >
                      <span className="text-xs font-bold uppercase tracking-wide text-[#0284a8]">{card.type === "bank" ? "Bank card" : "Brand card"}</span>
                      <span className="mt-2 block font-extrabold text-[#0C3D4C]">{card.name}</span>
                    </button>
                  ))}
                </div>
              ) : <div className="mt-4"><EmptyState title="No cards found" description="Try another search or category." /></div>}
            </>
          )}
        </Card>

        <Card title="Order details" description="Review your order details and continue in the finUnique app.">
          {!selection ? <EmptyState title="Choose a card" description="Select a card from the catalog to review its order details." /> : (
            <div className="space-y-4">
              <div className="rounded-xl bg-[#f3f9fa] p-4">
                <p className="text-xs font-bold uppercase text-slate-500">{selection.type === "bank" ? "Bank card" : "Brand card"}</p>
                <p className="mt-1 text-lg font-extrabold text-[#0C3D4C]">{selection.name}</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Amount per card">
                  <input type="number" min={minimum} max={maximum} step="1" value={amount} onChange={(event) => setAmount(event.target.value)} className={inputClass} inputMode="decimal" />
                </Field>
                <Field label="Quantity">
                  <input type="number" min="1" max="10" step="1" value={quantity} onChange={(event) => setQuantity(event.target.value)} className={inputClass} inputMode="numeric" />
                </Field>
              </div>
              <div className="flex justify-between rounded-xl border border-[#d9edf2] p-4 text-sm">
                <span className="text-slate-600">Order total</span>
                <strong className="text-[#0C3D4C]">{formatMoney(total)}</strong>
              </div>
              <button type="button" className={`${buttonClass} w-full`} onClick={startPurchaseApp} disabled={busy === "purchase"}>
                Continue to checkout
              </button>
            </div>
          )}
        </Card>
      </div>

      {checkoutDraft ? (
        <Card title="Secure checkout" description="After payment confirmation, the voucher order is placed from your wallet.">
          <Checkout kind="wallet_topup" amount={checkoutDraft.total} onComplete={finishPurchase} />
          {pendingPurchaseCheckout.current && completedCheckout.current !== pendingPurchaseCheckout.current.referenceId ? (
            <button type="button" className={`${buttonClass} mt-3`} onClick={() => finishPurchase(pendingPurchaseCheckout.current)} disabled={busy === "purchase"}>Retry voucher order request</button>
          ) : null}
          {busy === "purchase" ? <div className="mt-3"><LoadingSkeleton rows={2} /></div> : null}
        </Card>
      ) : null}

      <Card title="My vouchers" description="Voucher codes and PINs stay hidden until you reveal them.">
        <HistoryTable
          columns={columns}
          rows={history}
          loading={loading}
          emptyTitle="No vouchers yet"
          emptyDescription="Completed gift card orders will appear here."
        />
      </Card>

      <ConfirmDialog
        open={confirmOpen}
        title="Review gift card order"
        description={`Continue to checkout for ${quantity} × ${selection?.name || "this card"} totaling ${formatMoney(total)}?`}
        confirmLabel="Continue"
        busy={busy === "purchase"}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={confirmPurchaseApp}
      />
      <PaymentAppModal
        open={showPaymentApp}
        onClose={() => setShowPaymentApp(false)}
        service="Gift Cards"
      />
    </FeaturePage>
  );
}
