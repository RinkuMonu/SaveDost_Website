"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Card,
  Field,
  FeaturePage,
  inputClass,
  buttonClass,
  secondaryButtonClass,
  ServiceModeNotice,
  StatusBadge,
} from "./PartTwoShared";
import { ConfirmDialog, EmptyState, ErrorNotice, HistoryTable, LoadingSkeleton } from "./WalletBillShared";
import { downloadCsv } from "./paymentDownloads";
import { clearIdempotencyKey, formatMoney, formatPaymentDate, makeIdempotencyKey, mapPaymentError, paymentApi } from "./walletBillApi";
import { useServiceMode } from "./useServiceMode";

const categories = ["Travel", "Meals", "Fuel", "Subscriptions", "Office", "Shopping", "Other"];
const emptyCardForm = {
  cardName: "",
  perTransactionLimit: "5000",
  dailyLimit: "10000",
  monthlyLimit: "50000",
  allowedCategories: ["Office"],
};

export default function ExpenseCardsPage() {
  const { config, loading: modeLoading, error: modeError } = useServiceMode();
  const service = config?.services?.expense_cards;
  const canManage = service?.mode === "mock" && service?.active === true;
  const [loading, setLoading] = useState(true);
  const [cards, setCards] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [form, setForm] = useState(emptyCardForm);
  const [actionRequest, setActionRequest] = useState(null);
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [kycRequired, setKycRequired] = useState(null);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState("");
  const [selectedCard, setSelectedCard] = useState("all");
  const actionLock = useRef(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    setKycRequired(null);
    try {
      const [cardsResponse, transactionResponse] = await Promise.all([
        paymentApi("expense-cards"),
        paymentApi("expense-cards/transactions"),
      ]);
      setCards(Array.isArray(cardsResponse?.data) ? cardsResponse.data : []);
      setTransactions(Array.isArray(transactionResponse?.data) ? transactionResponse.data : []);
    } catch (requestError) {
      setError(mapPaymentError(requestError));
      setKycRequired(requestError?.data?.code === "KYC_REQUIRED" ? requestError : null);
      setCards([]);
      setTransactions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const updateForm = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const toggleCategory = (category) => setForm((current) => ({
    ...current,
    allowedCategories: current.allowedCategories.includes(category)
      ? current.allowedCategories.filter((item) => item !== category)
      : [...current.allowedCategories, category],
  }));

  const createCard = async () => {
    if (actionLock.current) return;
    if (!form.cardName.trim() || !form.allowedCategories.length) {
      setError("Enter a card name and choose at least one spending category.");
      return;
    }
    actionLock.current = true;
    setBusy("create");
    setError("");
    setNotice("");
    try {
      await paymentApi("expense-cards", {
        method: "POST",
        body: {
          cardName: form.cardName.trim(),
          perTransactionLimit: Number(form.perTransactionLimit),
          dailyLimit: Number(form.dailyLimit),
          monthlyLimit: Number(form.monthlyLimit),
          allowedCategories: form.allowedCategories,
        },
      });
      setForm(emptyCardForm);
      setActionRequest(null);
      setNotice("Expense card created.");
      await loadData();
    } catch (requestError) {
      setError(mapPaymentError(requestError));
      setKycRequired(requestError?.data?.code === "KYC_REQUIRED" ? requestError : null);
    } finally {
      actionLock.current = false;
      setBusy("");
    }
  };

  const performAction = async () => {
    if (!actionRequest || actionLock.current) return;
    const { card, action } = actionRequest;
    if (["load", "unload"].includes(action) && (!Number.isFinite(Number(amount)) || Number(amount) <= 0)) {
      setError("Enter an amount greater than zero.");
      return;
    }
    actionLock.current = true;
    setBusy(`${action}-${card._id}`);
    setError("");
    setNotice("");
    try {
      if (action === "load" || action === "unload") {
        const idempotencyScope = `expense-card:${card._id}:${action}`;
        await paymentApi(`expense-cards/${encodeURIComponent(card._id)}/${action}`, {
          method: "POST",
          body: { amount: Number(amount), idempotencyKey: makeIdempotencyKey(idempotencyScope) },
        });
        clearIdempotencyKey(idempotencyScope);
      } else {
        await paymentApi(`expense-cards/${encodeURIComponent(card._id)}/${action}`, { method: "POST" });
      }
      setNotice(action === "load" ? "Funds added to the card balance." : action === "unload" ? "Funds returned to your wallet." : `Card ${action === "close" ? "closed" : action === "block" ? "blocked" : "unblocked"}.`);
      setActionRequest(null);
      setAmount("");
      await loadData();
    } catch (requestError) {
      setError(mapPaymentError(requestError));
      setKycRequired(requestError?.data?.code === "KYC_REQUIRED" ? requestError : null);
    } finally {
      actionLock.current = false;
      setBusy("");
    }
  };

  const visibleTransactions = selectedCard === "all"
    ? transactions
    : transactions.filter((item) => String(item.card) === selectedCard || String(item.card?._id) === selectedCard);
  const transactionColumns = [
    { label: "Date", render: (row) => formatPaymentDate(row.createdAt) },
    { label: "Card", render: (row) => cards.find((card) => String(card._id) === String(row.card?._id || row.card))?.maskedData || "••••" },
    { label: "Amount", render: (row) => formatMoney(row.amount) },
    { label: "Category", key: "category" },
    { label: "Status", render: (row) => <StatusBadge status={row.status} /> },
    { label: "Details", render: (row) => row.reason || "—" },
  ];

  return (
    <FeaturePage title="Expense Cards" description="Create and manage masked spending cards, balances, limits, and activity.">
      {!modeLoading && modeError ? <ErrorNotice>{modeError}</ErrorNotice> : null}
      {!modeLoading && service ? (
        <ServiceModeNotice
          mode={service.mode}
          active={service.active}
          unavailableMessage={!canManage ? "Card actions are unavailable for the current service configuration." : undefined}
        />
      ) : null}
      {error ? <ErrorNotice onRetry={loadData}>{error}</ErrorNotice> : null}
      {kycRequired ? <section className="flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between" role="status"><p className="font-semibold text-amber-950">Complete KYC to continue.</p><Link href="/identity-checks" className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#0b3d4b] px-4 font-bold text-white">Complete KYC</Link></section> : null}
      {notice ? <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">{notice}</p> : null}

      <div className="grid gap-5 lg:grid-cols-[minmax(300px,0.85fr)_minmax(0,1.15fr)]">
        <Card title="Create an expense card" description="Set per-transaction, daily, and monthly limits.">
          <div className="space-y-4">
            <Field label="Card name">
              <input value={form.cardName} onChange={(event) => updateForm("cardName", event.target.value)} className={inputClass} maxLength={60} placeholder="For example, Office expenses" disabled={!canManage} />
            </Field>
            <div className="grid gap-3 sm:grid-cols-3">
              <Field label="Per transaction">
                <input type="number" min="1" value={form.perTransactionLimit} onChange={(event) => updateForm("perTransactionLimit", event.target.value)} className={inputClass} disabled={!canManage} />
              </Field>
              <Field label="Daily limit">
                <input type="number" min="1" value={form.dailyLimit} onChange={(event) => updateForm("dailyLimit", event.target.value)} className={inputClass} disabled={!canManage} />
              </Field>
              <Field label="Monthly limit">
                <input type="number" min="1" value={form.monthlyLimit} onChange={(event) => updateForm("monthlyLimit", event.target.value)} className={inputClass} disabled={!canManage} />
              </Field>
            </div>
            <fieldset disabled={!canManage}>
              <legend className="text-sm font-semibold text-[#24444f]">Allowed categories</legend>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {categories.map((category) => (
                  <label key={category} className="flex min-h-11 items-center gap-2 rounded-lg border border-[#d9edf2] px-3 text-sm text-slate-700">
                    <input type="checkbox" checked={form.allowedCategories.includes(category)} onChange={() => toggleCategory(category)} className="accent-[#026381]" />
                    {category}
                  </label>
                ))}
              </div>
            </fieldset>
            <button type="button" className={`${buttonClass} w-full`} onClick={() => setActionRequest({ action: "create" })} disabled={!canManage || modeLoading || busy === "create"}>
              Create card
            </button>
          </div>
        </Card>

        <Card title="Your cards">
          {loading ? <LoadingSkeleton rows={4} /> : cards.length ? (
            <div className="grid gap-3 md:grid-cols-2">
              {cards.map((card) => (
                <article key={card._id} className="rounded-xl border border-[#d9edf2] bg-white p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-extrabold text-[#0C3D4C]">{card.cardName || "Expense card"}</p>
                      <p className="mt-1 text-sm font-semibold tracking-wider text-slate-600">{card.maskedData}</p>
                    </div>
                    <StatusBadge status={card.status} />
                  </div>
                  <p className="mt-4 text-xs text-slate-500">Available balance</p>
                  <p className="text-xl font-extrabold text-[#0C3D4C]">{formatMoney(card.balance)}</p>
                  <dl className="mt-4 grid grid-cols-3 gap-2 text-xs">
                    <div><dt className="text-slate-500">Per transaction</dt><dd className="mt-1 font-semibold">{formatMoney(card.perTransactionLimit)}</dd></div>
                    <div><dt className="text-slate-500">Daily</dt><dd className="mt-1 font-semibold">{formatMoney(card.dailyLimit)}</dd></div>
                    <div><dt className="text-slate-500">Monthly</dt><dd className="mt-1 font-semibold">{formatMoney(card.monthlyLimit)}</dd></div>
                  </dl>
                  <p className="mt-3 text-xs text-slate-500">Categories: {card.allowedCategories?.length ? card.allowedCategories.join(", ") : "None set"}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {card.status === "active" ? (
                      <>
                        <button type="button" className={secondaryButtonClass} onClick={() => setActionRequest({ card, action: "load" })} disabled={!canManage}>Load</button>
                        <button type="button" className={secondaryButtonClass} onClick={() => setActionRequest({ card, action: "unload" })} disabled={!canManage || Number(card.balance) <= 0}>Unload</button>
                        <button type="button" className={secondaryButtonClass} onClick={() => setActionRequest({ card, action: "block" })} disabled={!canManage}>Block</button>
                      </>
                    ) : null}
                    {card.status === "blocked" ? <button type="button" className={secondaryButtonClass} onClick={() => setActionRequest({ card, action: "unblock" })} disabled={!canManage}>Unblock</button> : null}
                    {card.status !== "closed" ? <button type="button" className={`${secondaryButtonClass} border-rose-200 text-rose-700`} onClick={() => setActionRequest({ card, action: "close" })} disabled={!canManage}>Close</button> : null}
                  </div>
                </article>
              ))}
            </div>
          ) : <EmptyState title="No expense cards" description="Create a card to start managing controlled spending." />}
        </Card>
      </div>

      <Card
        title="Card transactions"
        action={
          <div className="flex flex-wrap gap-2">
            <select aria-label="Filter by card" className={inputClass} value={selectedCard} onChange={(event) => setSelectedCard(event.target.value)}>
              <option value="all">All cards</option>
              {cards.map((card) => <option key={card._id} value={card._id}>{card.cardName || card.maskedData}</option>)}
            </select>
            <button type="button" className={secondaryButtonClass} disabled={!visibleTransactions.length} onClick={() => downloadCsv(visibleTransactions, "expense-card-transactions.csv", [
              { key: "createdAt", label: "Date", value: (row) => formatPaymentDate(row.createdAt) },
              { key: "card", label: "Masked card", value: (row) => cards.find((card) => String(card._id) === String(row.card?._id || row.card))?.maskedData || "••••" },
              "amount", "category", "status", "reason",
            ])}>Download CSV</button>
          </div>
        }
      >
        <HistoryTable
          columns={transactionColumns}
          rows={visibleTransactions}
          loading={loading}
          emptyTitle="No card transactions"
          emptyDescription="Card activity will appear here."
        />
      </Card>

      <ConfirmDialog
        open={Boolean(actionRequest)}
        title={actionRequest?.action === "create" ? "Create expense card?" : actionRequest?.action === "load" || actionRequest?.action === "unload" ? `${actionRequest?.action === "load" ? "Load" : "Unload"} card` : `${actionRequest?.action || "Confirm"} card?`}
        description={actionRequest?.action === "create"
          ? "Create a masked card using the selected limits and categories?"
          : actionRequest?.action === "load" || actionRequest?.action === "unload"
            ? `Enter the amount to ${actionRequest.action}.`
            : `Confirm ${actionRequest?.action} for ${actionRequest?.card?.cardName || "this card"}?`}
        confirmLabel={actionRequest?.action === "create" ? "Create card" : actionRequest?.action === "load" || actionRequest?.action === "unload" ? "Confirm amount" : "Confirm"}
        busy={Boolean(busy)}
        onCancel={() => !busy && setActionRequest(null)}
        onConfirm={actionRequest?.action === "create" ? createCard : performAction}
      >
        {actionRequest?.action === "load" || actionRequest?.action === "unload" ? (
          <Field label="Amount">
            <input type="number" min="1" max={actionRequest.action === "unload" ? actionRequest.card?.balance : undefined} value={amount} onChange={(event) => setAmount(event.target.value)} className={inputClass} inputMode="decimal" />
          </Field>
        ) : null}
      </ConfirmDialog>
    </FeaturePage>
  );
}
