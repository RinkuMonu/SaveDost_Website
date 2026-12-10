"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Card,
  Field,
  FeaturePage,
  inputClass,
  buttonClass,
  secondaryButtonClass,
  StatusBadge,
  Tabs,
} from "./PartTwoShared";
import { ConfirmDialog, EmptyState, ErrorNotice, HistoryTable, LoadingSkeleton } from "./WalletBillShared";
import { clearIdempotencyKey, formatPaymentDate, makeIdempotencyKey, mapPaymentError, paymentApi } from "./walletBillApi";

export default function RewardsPage() {
  const [loading, setLoading] = useState(true);
  const [offers, setOffers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [redemptions, setRedemptions] = useState([]);
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [redeemTarget, setRedeemTarget] = useState(null);
  const [redeemResult, setRedeemResult] = useState(null);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const actionLock = useRef(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [offerResponse, categoryResponse, redemptionResponse] = await Promise.all([
        paymentApi("rewards/offers"),
        paymentApi("rewards/categories"),
        paymentApi("rewards/redemptions"),
      ]);
      setOffers(Array.isArray(offerResponse?.data) ? offerResponse.data : []);
      setCategories(Array.isArray(categoryResponse?.data) ? categoryResponse.data : []);
      setRedemptions(Array.isArray(redemptionResponse?.data) ? redemptionResponse.data : []);
    } catch (requestError) {
      setError(mapPaymentError(requestError));
      setOffers([]);
      setCategories([]);
      setRedemptions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const categoryTabs = useMemo(() => [
    { value: "all", label: "All rewards" },
    ...categories.map((item) => ({ value: item, label: item })),
  ], [categories]);
  const visibleOffers = useMemo(() => offers.filter((offer) => {
    const matchesCategory = category === "all" || offer.category === category;
    return matchesCategory && `${offer.name} ${offer.terms || ""}`.toLowerCase().includes(query.trim().toLowerCase());
  }), [category, offers, query]);

  const redeem = async () => {
    if (!redeemTarget || actionLock.current) return;
    actionLock.current = true;
    setBusy(redeemTarget._id);
    setError("");
    setNotice("");
    try {
      const scope = `reward-redemption:${redeemTarget._id}`;
      const response = await paymentApi(`rewards/offers/${encodeURIComponent(redeemTarget._id)}/redeem`, {
        method: "POST",
        body: { idempotencyKey: makeIdempotencyKey(scope) },
      });
      clearIdempotencyKey(scope);
      setRedeemResult({ offer: redeemTarget, data: response?.data || {} });
      setRedeemTarget(null);
      setNotice("Reward redeemed.");
      const historyResponse = await paymentApi("rewards/redemptions");
      setRedemptions(Array.isArray(historyResponse?.data) ? historyResponse.data : []);
    } catch (requestError) {
      setError(mapPaymentError(requestError));
    } finally {
      actionLock.current = false;
      setBusy("");
    }
  };

  const copyValue = async (value) => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setNotice("Copied to clipboard.");
    } catch {
      setError("Could not copy this reward. Select and copy the value instead.");
    }
  };

  const safeRewardUrl = (value) => {
    if (!value) return "";
    try {
      const url = new URL(value, window.location.origin);
      return ["http:", "https:"].includes(url.protocol) ? url.href : "";
    } catch {
      return "";
    }
  };

  const columns = [
    { label: "Reward", render: (row) => row.offer?.name || "Reward" },
    { label: "Category", render: (row) => row.offer?.category || "—" },
    { label: "Redeemed", render: (row) => formatPaymentDate(row.redeemedAt) },
    { label: "Coupon / link", render: (row) => row.offer?.coupon || row.offer?.redeemLink ? (
      <button type="button" className={secondaryButtonClass} onClick={() => copyValue(row.offer?.coupon || row.offer?.redeemLink)}>Copy details</button>
    ) : "—" },
  ];

  return (
    <FeaturePage title="Rewards" description="Explore available rewards, redeem an offer, and keep track of your claimed details.">
      {error ? <ErrorNotice onRetry={loadData}>{error}</ErrorNotice> : null}
      {notice ? <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">{notice}</p> : null}
      {redeemResult ? (
        <Card title="Reward details">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <div className="flex items-start justify-between gap-3"><h2 className="font-extrabold text-emerald-900">{redeemResult.offer.name}</h2><StatusBadge status="success" /></div>
            <p className="mt-2 text-sm text-emerald-900">{redeemResult.offer.terms || "Your reward is ready to use."}</p>
            {redeemResult.data.coupon ? <div className="mt-4 flex flex-wrap items-center gap-2"><code className="rounded-lg bg-white px-3 py-2 font-bold">{redeemResult.data.coupon}</code><button type="button" className={secondaryButtonClass} onClick={() => copyValue(redeemResult.data.coupon)}>Copy coupon</button></div> : null}
            {redeemResult.data.redeemLink ? (
              safeRewardUrl(redeemResult.data.redeemLink)
                ? <div className="mt-4 flex flex-wrap items-center gap-2"><a className="break-all font-semibold text-[#026381] underline" href={safeRewardUrl(redeemResult.data.redeemLink)} target="_blank" rel="noopener noreferrer">Open reward link</a><button type="button" className={secondaryButtonClass} onClick={() => copyValue(safeRewardUrl(redeemResult.data.redeemLink))}>Copy link</button></div>
                : <p className="mt-4 text-sm text-slate-600">This reward link is unavailable.</p>
            ) : null}
          </div>
        </Card>
      ) : null}

      <Card title="Explore rewards">
        {loading ? <LoadingSkeleton rows={5} /> : (
          <>
            <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto]">
              <Field label="Search rewards">
                <input value={query} onChange={(event) => setQuery(event.target.value)} className={inputClass} placeholder="Search by name or details" />
              </Field>
              <div className="md:pt-6"><Tabs items={categoryTabs} value={category} onChange={setCategory} /></div>
            </div>
            {visibleOffers.length ? (
              <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {visibleOffers.map((offer) => (
                  <article key={offer._id} className="flex min-h-52 flex-col rounded-2xl border border-[#d9edf2] bg-white p-4 shadow-sm">
                    <div className="flex items-start justify-between gap-3">
                      <div><p className="text-xs font-bold uppercase tracking-wide text-[#0284a8]">{offer.category}</p><h3 className="mt-1 font-extrabold text-[#0C3D4C]">{offer.name}</h3></div>
                      {offer.expiry ? <span className="text-right text-xs text-slate-500">Ends {formatPaymentDate(offer.expiry)}</span> : null}
                    </div>
                    <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{offer.terms || "Redeem this available reward."}</p>
                    <button type="button" className={`${buttonClass} mt-4 w-full`} onClick={() => setRedeemTarget(offer)} disabled={Boolean(busy)}>
                      Redeem reward
                    </button>
                  </article>
                ))}
              </div>
            ) : <div className="mt-4"><EmptyState title="No rewards found" description="Try a different search or category." /></div>}
          </>
        )}
      </Card>

      <Card title="My redemptions">
        <HistoryTable
          columns={columns}
          rows={redemptions}
          loading={loading}
          emptyTitle="No redemptions yet"
          emptyDescription="Your redeemed rewards will appear here."
        />
      </Card>

      <ConfirmDialog
        open={Boolean(redeemTarget)}
        title="Redeem this reward?"
        description={`Redeem ${redeemTarget?.name || "this offer"}? The available coupon or link will be shown after confirmation.`}
        confirmLabel="Redeem reward"
        busy={Boolean(busy)}
        onCancel={() => !busy && setRedeemTarget(null)}
        onConfirm={redeem}
      />
    </FeaturePage>
  );
}
