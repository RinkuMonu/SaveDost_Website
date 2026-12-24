"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  BadgePercent,
<<<<<<< HEAD
  Briefcase,
  Building2,
  CalendarClock,
  CheckCircle2,
  Gift,
  HeartHandshake,
  LockKeyhole,
  Send,
  ShieldCheck,
  Sparkles,
=======
  Building2,
  Gift,
  HeartHandshake,
  ShieldCheck,
>>>>>>> ae6139874a53df0bcad21eda7b3a3c576282bcf0
  UsersRound,
} from "lucide-react";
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
import {
  ConfirmDialog,
  EmptyState,
  ErrorNotice,
  HistoryTable,
  LoadingSkeleton,
} from "./WalletBillShared";
import {
  clearIdempotencyKey,
  cachedPaymentGet,
  formatMoney,
  formatPaymentDate,
  isTerminalPaymentStatus,
  makeIdempotencyKey,
  mapPaymentError,
  paymentApi,
} from "./walletBillApi";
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

  const loadData = useCallback(async (signal) => {
    const requestSignal = signal && typeof signal.aborted === "boolean" ? signal : null;
    setLoading(true);
    setError("");
    try {
      const [catalogResponse, historyResponse] = await Promise.all([
        cachedPaymentGet("gift-cards/catalog"),
        paymentApi("gift-cards/history", { signal: requestSignal }),
      ]);
      if (requestSignal?.aborted) return;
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
      if (requestSignal?.aborted) return;
      setError(mapPaymentError(requestError));
      setCatalog([]);
      setHistory([]);
    } finally {
      if (!requestSignal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadData(controller.signal);
    return () => controller.abort();
  }, [loadData]);

  const filteredCatalog = useMemo(
    () =>
      catalog.filter((card) => {
        const matchesCategory = category === "all" || card.type === category;
        return matchesCategory && card.name.toLowerCase().includes(query.trim().toLowerCase());
      }),
    [catalog, category, query]
  );
  const total = Number(amount) * Number(quantity);
  const minimum = Number(service?.minAmount ?? 100);
  const maximum = Number(service?.maxAmount ?? 10000);
  const canCheckout =
    service?.mode === "mock" &&
    service?.active === true &&
    gateway?.mode === "mock" &&
    gateway?.active === true;

  const startPurchase = () => {
    if (
      !selection ||
      !Number.isFinite(total) ||
      total < minimum ||
      total > maximum ||
      Number(quantity) < 1 ||
      Number(quantity) > 10
    ) {
      setError(
        `Choose an amount between ${formatMoney(minimum)} and ${formatMoney(maximum)} total, and a quantity from 1 to 10.`
      );
      return;
    }
    if (!canCheckout) return;
    setError("");
    setConfirmOpen(true);
  };

  const startPurchaseApp = () => {
<<<<<<< HEAD
    if (
      !selection ||
      !Number.isFinite(total) ||
      total < minimum ||
      total > maximum ||
      Number(quantity) < 1 ||
      Number(quantity) > 10
    ) {
      setError(
        `Choose an amount between ${formatMoney(minimum)} and ${formatMoney(maximum)} total, and a quantity from 1 to 10.`
      );
=======
    if (!selection || !Number.isFinite(total) || total < minimum || total > maximum || Number(quantity) < 1 || Number(quantity) > 10) {
      setError(`Choose an amount between ${formatMoney(minimum)} and ${formatMoney(maximum)} total, and a quantity from 1 to 10.`);
      return;
    }
    if (!Number.isSafeInteger(Number(quantity)) || !Number.isSafeInteger(Number(amount)) || Number(amount) <= 0) {
      setError("Enter a valid amount and quantity.");
>>>>>>> ae6139874a53df0bcad21eda7b3a3c576282bcf0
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
    if (
      checkoutOrder?.status !== "success" ||
      completedCheckout.current === checkoutOrder.referenceId
    )
      return;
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
      setNotice(
        response?.status === "pending"
          ? "The order is pending. Check your voucher history for updates."
          : "Your voucher order is complete."
      );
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
      const response = await paymentApi(
        `gift-cards/orders/${encodeURIComponent(order._id)}/resend`,
        { method: "POST" }
      );
      const returned = response?.data || {};
      setHistory((current) =>
        current.map((item) =>
          item._id === order._id
            ? { ...item, voucherCode: returned.voucherCode, pin: returned.pin }
            : item
        )
      );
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
    { label: "Type", render: (row) => (row.cardType === "bank" ? "Bank" : "Brand") },
    {
      label: "Amount",
      render: (row) => formatMoney(Number(row.amount) * Number(row.quantity || 1)),
    },
    { label: "Status", render: (row) => <StatusBadge status={row.status} /> },
    { label: "Ordered", render: (row) => formatPaymentDate(row.createdAt) },
    {
      label: "Voucher",
      render: (row) =>
        row.status === "success" ? (
          <div className="space-y-2">
            {revealed[row._id] ? (
              <div className="rounded-lg bg-[#f3f9fa] p-2 text-xs">
                <p>
                  Code:{" "}
                  <span className="break-all font-bold">{row.voucherCode || "Unavailable"}</span>
                </p>
                <p className="mt-1">
                  PIN: <span className="font-bold">{row.pin || "Unavailable"}</span>
                </p>
              </div>
            ) : (
              <span className="text-slate-500">Hidden</span>
            )}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className={secondaryButtonClass}
                onClick={() => revealVoucher(row)}
                disabled={busy === row._id}
              >
                {revealed[row._id] ? "Hide details" : "Reveal"}
              </button>
              <button
                type="button"
                className={secondaryButtonClass}
                onClick={() => resendVoucher(row)}
                disabled={busy === row._id}
              >
                {busy === row._id ? "Sending…" : "Resend"}
              </button>
            </div>
          </div>
        ) : (
          "—"
        ),
    },
  ];

  return (
    <FeaturePage
      title="Gift Cards"
      description="Browse available cards, review the amount, and complete checkout before retrieving voucher details."
    >
      {!modeLoading && modeError ? <ErrorNotice>{modeError}</ErrorNotice> : null}
      {!modeLoading && service ? (
        <ServiceModeNotice
          mode={service.mode}
          active={service.active}
<<<<<<< HEAD
          unavailableMessage={
            !canCheckout
              ? "Checkout is unavailable for the current service configuration."
=======
unavailableMessage={
            !canCheckout
              ? "Website checkout is unavailable. Continue in the finUnique app."
>>>>>>> ae6139874a53df0bcad21eda7b3a3c576282bcf0
              : undefined
          }
        />
      ) : null}
      {error ? <ErrorNotice onRetry={loadData}>{error}</ErrorNotice> : null}
      {notice ? (
        <p
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm font-semibold text-emerald-800"
        >
          {notice}
        </p>
      ) : null}

      <Card
        title="Digital gifting made simple"
        description="Choose a brand or bank card for personal gifting, celebrations, rewards, and employee incentives."
        className="overflow-hidden"
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Gift,
              title: "Brand gift cards",
              text: "Explore flexible digital vouchers for shopping, dining, entertainment, and everyday choices.",
            },
            {
              icon: Building2,
              title: "Bank gift cards",
              text: "Use eligible prepaid bank card options for convenient gifting and incentive distribution.",
            },
            {
              icon: UsersRound,
              title: "Rewards and incentives",
              text: "Recognise employees, partners, customers, and channel teams with a thoughtful digital reward.",
            },
            {
              icon: HeartHandshake,
              title: "Everyday occasions",
              text: "Send a digital gift for birthdays, festivals, appreciation moments, and special milestones.",
            },
          ].map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="rounded-2xl border border-[#d9edf2] bg-[#f7fcfd] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#9dcad5] hover:shadow-md"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#e3f3f6] text-[#026381]">
                <Icon size={21} />
              </span>
              <h3 className="mt-4 font-extrabold text-[#0C3D4C]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)]">
        <Card title="Available cards" description="Search the catalog or choose a card category.">
          {loading ? (
            <LoadingSkeleton rows={5} />
          ) : (
            <>
              <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                <Field label="Search cards">
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    className={inputClass}
                    placeholder="Search by name"
                  />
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
                      onClick={() => {
                        setSelection(card);
                        setError("");
                      }}
                      className={`min-h-24 rounded-xl border p-4 text-left transition hover:border-[#00a8e8] hover:bg-[#f5fbfc] ${
                        selection?.name === card.name && selection?.type === card.type
                          ? "border-[#00a8e8] bg-[#eff9fb] ring-2 ring-[#00a8e8]/20"
                          : "border-[#d9edf2] bg-white"
                      }`}
                    >
                      <span className="text-xs font-bold uppercase tracking-wide text-[#0284a8]">
                        {card.type === "bank" ? "Bank card" : "Brand card"}
                      </span>
                      <span className="mt-2 block font-extrabold text-[#0C3D4C]">{card.name}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="mt-4">
                  <EmptyState
                    title="No cards found"
                    description="Try another search or category."
                  />
                </div>
              )}
            </>
          )}
        </Card>

<<<<<<< HEAD
        <Card
=======
<Card
>>>>>>> ae6139874a53df0bcad21eda7b3a3c576282bcf0
          title="Order details"
          description="Checkout funding is added to your wallet before the voucher order is submitted."
        >
          {!selection ? (
            <EmptyState
              title="Choose a card"
              description="Select a card from the catalog to review its order details."
            />
          ) : (
            <div className="space-y-4">
              <div className="rounded-xl bg-[#f3f9fa] p-4">
                <p className="text-xs font-bold uppercase text-slate-500">
                  {selection.type === "bank" ? "Bank card" : "Brand card"}
                </p>
                <p className="mt-1 text-lg font-extrabold text-[#0C3D4C]">{selection.name}</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Amount per card">
                  <input
                    type="number"
                    min={minimum}
                    max={maximum}
                    step="1"
                    value={amount}
                    onChange={(event) => setAmount(event.target.value)}
                    className={inputClass}
                    inputMode="decimal"
                  />
                </Field>
                <Field label="Quantity">
                  <input
                    type="number"
                    min="1"
                    max="10"
                    step="1"
                    value={quantity}
                    onChange={(event) => setQuantity(event.target.value)}
                    className={inputClass}
                    inputMode="numeric"
                  />
                </Field>
              </div>
              <div className="flex justify-between rounded-xl border border-[#d9edf2] p-4 text-sm">
                <span className="text-slate-600">Order total</span>
                <strong className="text-[#0C3D4C]">{formatMoney(total)}</strong>
              </div>
<<<<<<< HEAD
              <button
=======
<button
>>>>>>> ae6139874a53df0bcad21eda7b3a3c576282bcf0
                type="button"
                className={`${buttonClass} w-full`}
                onClick={canCheckout ? startPurchase : startPurchaseApp}
                disabled={modeLoading || busy === "purchase"}
              >
                Continue to checkout
              </button>
            </div>
          )}
        </Card>
      </div>

      {checkoutDraft ? (
        <Card
          title="Secure checkout"
          description="After payment confirmation, the voucher order is placed from your wallet."
        >
          <Checkout kind="wallet_topup" amount={checkoutDraft.total} onComplete={finishPurchase} />
          {pendingPurchaseCheckout.current &&
          completedCheckout.current !== pendingPurchaseCheckout.current.referenceId ? (
            <button
              type="button"
              className={`${buttonClass} mt-3`}
              onClick={() => finishPurchase(pendingPurchaseCheckout.current)}
              disabled={busy === "purchase"}
            >
              Retry voucher order request
            </button>
          ) : null}
          {busy === "purchase" ? (
            <div className="mt-3">
              <LoadingSkeleton rows={2} />
            </div>
          ) : null}
        </Card>
      ) : null}

      <Card
        title="My vouchers"
        description="Voucher codes and PINs stay hidden until you reveal them."
      >
        <HistoryTable
          columns={columns}
          rows={history}
          loading={loading}
          emptyTitle="No vouchers yet"
          emptyDescription="Completed gift card orders will appear here."
        />
      </Card>

      <Card
        title="Gift card guidance"
<<<<<<< HEAD
        description="Everything you need to know about selecting, gifting, redeeming, and protecting digital vouchers."
      >
        {/* Dedicated Digital Gift Cards Introduction */}
        <div className="mb-6 grid items-center gap-6 rounded-2xl border border-[#d7e9ed] bg-[linear-gradient(135deg,#eaf8fb_0%,#f8fcfd_65%,#eff8ec_100%)] p-6 sm:p-8 lg:grid-cols-[1.25fr_.75fr]">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#027f9f] ring-1 ring-[#cce4ea]">
              <Gift size={13} aria-hidden="true" />
              Digital Gift Cards &amp; E-Vouchers
            </span>
            <h3 className="mt-3 text-2xl font-extrabold text-[#0C3D4C]">
              Simple, thoughtful gifting for everyday moments &amp; teams
            </h3>
            <p className="mt-2.5 text-sm leading-7 text-slate-600">
              A digital gift card (e-voucher) stores a chosen prepaid value that recipients redeem
              for eligible products, meals, entertainment, travel, or everyday essentials—without
              physical packaging, courier delays, or guessing the right size or colour. Available
              catalog cards, denominations, and order limits appear dynamically in the selector above.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              ["No Shipping Wait", "Stored inside My vouchers right after order completion"],
              ["Flexible Choice", "Recipients pick exactly what they need from eligible items"],
              ["Controlled Budget", "Choose exact card value and quantity (1–10 per order)"],
              ["Hidden Until Needed", "Codes & PINs stay masked until you click Reveal"],
            ].map(([title, text]) => (
              <div key={title} className="rounded-xl border border-white bg-white/90 p-3.5 shadow-sm">
                <p className="text-xs font-extrabold text-[#0C3D4C]">{title}</p>
                <p className="mt-1 text-[11px] leading-4 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits of Sending vs Receiving */}
        <div className="mb-6 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-5">
            <h3 className="flex items-center gap-2 text-base font-extrabold text-[#0C3D4C]">
              <Send size={17} className="text-[#0289ad]" aria-hidden="true" />
              Benefits of sending gift cards
            </h3>
            <ul className="mt-3 space-y-2 text-xs leading-5 text-slate-600">
              <li className="flex items-start gap-2"><CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#65ae31]" aria-hidden="true" /><span>Ideal for last-minute birthdays, anniversaries, festivals, or thank-you notes.</span></li>
              <li className="flex items-start gap-2"><CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#65ae31]" aria-hidden="true" /><span>Eliminates the risk of duplicate gifts, wrong sizes, or shipping delays.</span></li>
              <li className="flex items-start gap-2"><CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#65ae31]" aria-hidden="true" /><span>Keeps spending predictable with clear per-card values shown before checkout.</span></li>
              <li className="flex items-start gap-2"><CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#65ae31]" aria-hidden="true" /><span>Organises past orders cleanly inside My vouchers with Reveal/Resend control.</span></li>
            </ul>
          </article>
          <article className="rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-5">
            <h3 className="flex items-center gap-2 text-base font-extrabold text-[#0C3D4C]">
              <Sparkles size={17} className="text-[#65ae31]" aria-hidden="true" />
              Benefits of receiving gift cards
            </h3>
            <ul className="mt-3 space-y-2 text-xs leading-5 text-slate-600">
              <li className="flex items-start gap-2"><CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#65ae31]" aria-hidden="true" /><span>Freedom to pick preferred products, meals, shows, or essentials at your convenience.</span></li>
              <li className="flex items-start gap-2"><CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#65ae31]" aria-hidden="true" /><span>Easy digital storage—no torn paper vouchers or lost plastic cards in drawers.</span></li>
              <li className="flex items-start gap-2"><CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#65ae31]" aria-hidden="true" /><span>Bank prepaid cards can offer broader merchant flexibility than single-brand cards.</span></li>
              <li className="flex items-start gap-2"><CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#65ae31]" aria-hidden="true" /><span>Many e-commerce vouchers allow using stored value across multiple purchases until expiry.</span></li>
            </ul>
          </article>
        </div>

=======
        description="Keep your order and voucher details accurate and easy to manage."
      >
>>>>>>> ae6139874a53df0bcad21eda7b3a3c576282bcf0
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: BadgePercent,
              title: "Review the value",
              text: "Check the amount per card and quantity before continuing. The order total is displayed before checkout.",
            },
            {
              icon: ShieldCheck,
              title: "Keep vouchers secure",
              text: "Voucher codes and PINs remain hidden in history. Reveal or resend them only when needed.",
            },
            {
              icon: HeartHandshake,
              title: "Choose the right occasion",
              text: "Brand cards suit preferred purchases, while bank cards can offer wider flexibility for the recipient.",
            },
          ].map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="flex gap-3 rounded-2xl border border-[#d9edf2] bg-white p-4"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#eff8fa] text-[#026381]">
                <Icon size={19} />
              </span>
              <div>
                <h3 className="font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["Shopping & Fashion", "Apparel, footwear, electronics, and multi-brand e-commerce vouchers."],
            ["Food & Dining", "Restaurant chains, food-delivery apps, and coffee-shop digital cards."],
            ["Travel & Experiences", "Flight, hotel, holiday, and mobility vouchers for business or family trips."],
            ["Entertainment & Gaming", "Streaming passes, cinema tickets, and digital gaming credit vouchers."],
            ["Groceries & Essentials", "Everyday supermarket and quick-commerce vouchers for household budgeting."],
            ["Corporate & Team Rewards", "Prepaid bank or brand cards suited for employee recognition and incentives."],
          ].map(([cat, desc]) => (
            <div key={cat} className="rounded-xl border border-[#d9edf2] bg-[#f7fbfc] p-4">
              <p className="text-sm font-extrabold text-[#0C3D4C]">{cat}</p>
              <p className="mt-1 text-xs leading-5 text-slate-600">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-[#d9edf2]">
          <div className="border-b border-[#d9edf2] bg-[#f3f9fb] px-5 py-3.5">
            <h3 className="text-base font-extrabold text-[#0C3D4C]">
              Brand gift card vs bank prepaid card
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-[#0C3D4C] text-white">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">Feature</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Brand Gift Card</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Bank Prepaid Card</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e3f0f3]">
                {[
                  ["Where it works", "Specific brand app, website, or retail store", "Eligible merchant terminals/sites per issuer network"],
                  ["Best use case", "Tailored gifting for a favourite brand", "Flexible employee rewards & broad spending"],
                  ["Partial redemption", "Depends on issuer/brand terms", "Typically usable until balance ends"],
                  ["Validity & expiry", "Check issuer terms (commonly 6–12 months)", "Per prepaid issuer rules & card expiry"],
                ].map(([f, brand, bank]) => (
                  <tr key={f} className="hover:bg-[#f7fbfc]">
                    <th scope="row" className="px-5 py-3 font-bold text-[#0C3D4C]">{f}</th>
                    <td className="px-5 py-3 text-slate-600">{brand}</td>
                    <td className="px-5 py-3 text-slate-600">{bank}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-5">
          <h3 className="text-base font-extrabold text-[#0C3D4C]">
            How to buy, share &amp; redeem a digital voucher
          </h3>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["01 · Select Card", "Search the catalog by brand or bank card type."],
              ["02 · Choose Value & Qty", "Pick an eligible denomination (₹100–₹10,000) and quantity (1–10)."],
              ["03 · Complete Checkout", "Confirm total and finish checkout to issue the voucher order."],
              ["04 · Reveal & Redeem", "Open My vouchers to reveal Code/PIN and apply it on the issuer's checkout."],
            ].map(([title, text]) => (
              <li key={title} className="rounded-xl border border-[#d9edf2] bg-white p-4">
                <p className="text-xs font-extrabold uppercase tracking-wide text-[#0289ad]">{title}</p>
                <p className="mt-1.5 text-xs leading-5 text-slate-600">{text}</p>
              </li>
            ))}
          </ol>
        </div>

<<<<<<< HEAD
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-[#d9edf2] bg-white p-5 shadow-sm">
            <h3 className="flex items-center gap-2 text-base font-extrabold text-[#0C3D4C]">
              <UsersRound size={17} className="text-[#0289ad]" aria-hidden="true" />
              Personal gifting occasions
            </h3>
            <p className="mt-1.5 text-xs leading-5 text-slate-600">
              Digital vouchers fit seamlessly into celebrations where choice and timing matter:
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-600">
              {["Birthdays & milestones", "Weddings & anniversaries", "Diwali & festive gifting", "Graduation & housewarming", "Student allowances", "Thank-you gestures"].map((item) => (
                <li key={item} className="rounded-lg bg-[#f3f9fb] px-3 py-2 font-semibold text-[#28515e]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-[#d9edf2] bg-white p-5 shadow-sm">
            <h3 className="flex items-center gap-2 text-base font-extrabold text-[#0C3D4C]">
              <Briefcase size={17} className="text-[#57932d]" aria-hidden="true" />
              Business &amp; corporate gifting
            </h3>
            <p className="mt-1.5 text-xs leading-5 text-slate-600">
              Teams use eligible brand or bank prepaid cards to reward performance without logistics:
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-600">
              {["Employee recognition", "Quarterly sales incentives", "Client appreciation", "Festival team bonuses", "Survey / referral perks", "Partner milestones"].map((item) => (
                <li key={item} className="rounded-lg bg-[#eff8ec] px-3 py-2 font-semibold text-[#3f6f1d]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#dff3f7] text-[#026381]">
              <CalendarClock size={18} aria-hidden="true" />
            </span>
            <h3 className="mt-3 text-sm font-extrabold text-[#0C3D4C]">Validity &amp; Expiry</h3>
            <p className="mt-1.5 text-xs leading-5 text-slate-600">
              Each brand or issuing bank defines its own validity window (commonly 6–12 months).
              Encourage recipients to check and redeem cards well before expiry—expired value may
              not be revalidated.
            </p>
          </div>
          <div className="rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#dff3f7] text-[#026381]">
              <LockKeyhole size={18} aria-hidden="true" />
            </span>
            <h3 className="mt-3 text-sm font-extrabold text-[#0C3D4C]">Delivery &amp; Resend</h3>
            <p className="mt-1.5 text-xs leading-5 text-slate-600">
              Completed orders appear inside <strong>My vouchers</strong>. Codes and PINs remain
              hidden for safety until you explicitly click <strong>Reveal</strong> or{" "}
              <strong>Resend</strong> when sharing with your recipient.
            </p>
          </div>
          <div className="rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#dff3f7] text-[#026381]">
              <ShieldCheck size={18} aria-hidden="true" />
            </span>
            <h3 className="mt-3 text-sm font-extrabold text-[#0C3D4C]">Usage Restrictions</h3>
            <p className="mt-1.5 text-xs leading-5 text-slate-600">
              Verify online vs in-store acceptance, single-use vs partial balance rules, and
              excluded categories (some brands exclude gold coins, wallets, or bills) before buying.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-5">
            <h3 className="text-base font-extrabold text-[#0C3D4C]">
              Where &amp; how to redeem vouchers safely
            </h3>
            <ul className="mt-3 space-y-2 text-xs leading-5 text-slate-600">
              <li>• Always apply voucher codes only inside the official brand app, website, or participating store checkout.</li>
              <li>• Check whether the card applies online-only, in-store-only, or both before purchasing for a recipient.</li>
              <li>• Some e-commerce cards add value to a wallet balance, while others deduct directly during final payment.</li>
              <li>• Keep your order reference ready if a code or PIN needs to be re-revealed from My vouchers.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5">
            <h3 className="text-base font-extrabold text-amber-900">
              Important gifting &amp; scam-safety reminders
            </h3>
            <ul className="mt-3 space-y-2 text-xs leading-5 text-amber-900/90">
              <li>• Never share revealed gift card codes or PINs with unknown callers claiming prizes, KYC holds, or refunds.</li>
              <li>• Confirm denomination limits and expiry date terms before purchasing multiple vouchers in one order.</li>
              <li>• Issued digital vouchers are typically treated as cash equivalents—keep codes private until gifting.</li>
              <li>• Review brand exclusions (for example, gold/coin purchases or utility bills) inside issuer terms.</li>
            </ul>
          </div>
        </div>

=======
>>>>>>> ae6139874a53df0bcad21eda7b3a3c576282bcf0
        <div className="mt-5 grid gap-2 rounded-2xl bg-[#f3f9fa] p-4 text-sm text-slate-600">
          {[
            [
              "What is a gift card?",
              "A digital voucher with a selected value that can be redeemed for eligible purchases, experiences, or recipient rewards according to the issuer's terms.",
            ],
            [
              "Can I buy multiple cards in one order?",
              "You can place a quantity of 1 to 10 cards per order, subject to available catalog items and configured order limits.",
            ],
            [
              "Where do I find my voucher code and PIN?",
              "Open My vouchers after the order completes. Codes and PINs stay hidden for safety until you click Reveal or Resend.",
            ],
            [
              "Are gift cards refundable or cancellable once issued?",
              "Issued digital gift cards and vouchers are generally non-refundable and non-cancellable once generated or delivered, subject to issuer policy and applicable law.",
            ],
            [
              "Can a gift card be used multiple times until balance hits zero?",
              "Many e-commerce and bank prepaid cards allow partial redemption until the stored value or expiry date runs out, while some retail vouchers require single-use redemption. Check the brand's instructions before redeeming.",
            ],
            [
              "How long are digital gift cards valid?",
              "Validity periods vary by brand or bank issuer (often 6 to 12 months from issuance). Always confirm the expiry date before gifting or redeeming.",
            ],
<<<<<<< HEAD
            [
              "What is the difference between a Brand Card and a Bank Prepaid Card?",
              "A brand card works only at that specific merchant or app, whereas a bank prepaid card works across a wider set of eligible merchants supported by the issuing card network.",
            ],
            [
              "Can I combine two gift cards on the same purchase?",
              "Stacking rules depend entirely on the redeeming brand—some e-commerce platforms allow combining multiple vouchers into one wallet, while retail stores may limit cards per bill.",
            ],
            [
              "What should I do if a revealed voucher code shows invalid on the brand site?",
              "Verify there are no extra spaces or look-alike characters (0 vs O, 1 vs I), confirm you are redeeming in the right category/region, and contact support with your order ID if the issue persists.",
            ],
            [
              "Can gift cards be used for corporate or team gifting orders?",
              "Yes—you can select between 1 and 10 cards per order within configured total limits, making it convenient for small team rewards, client thank-you gifts, or festive bonuses. Check the catalog above for active options.",
            ],
=======
>>>>>>> ae6139874a53df0bcad21eda7b3a3c576282bcf0
          ].map(([question, answer]) => (
            <details
              key={question}
              className="rounded-xl border border-transparent px-3 py-2 open:border-[#d9edf2] open:bg-white"
            >
              <summary className="cursor-pointer py-1 font-bold text-[#0C3D4C]">{question}</summary>
              <p className="pb-2 pt-1 leading-6">{answer}</p>
            </details>
          ))}
        </div>
      </Card>

      <ConfirmDialog
        open={confirmOpen}
        title="Review gift card order"
        description={`Continue to checkout for ${quantity} × ${selection?.name || "this card"} totaling ${formatMoney(total)}?`}
        confirmLabel="Continue"
        busy={busy === "purchase"}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={canCheckout ? confirmPurchase : confirmPurchaseApp}
      />
      <PaymentAppModal
        open={showPaymentApp}
        onClose={() => setShowPaymentApp(false)}
        service="Gift Cards"
      />
    </FeaturePage>
  );
}
