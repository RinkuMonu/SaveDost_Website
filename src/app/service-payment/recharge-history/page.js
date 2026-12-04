"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Download, Loader2, RotateCcw, Search, X } from "lucide-react";
import RechargeStatusBadge from "../../../../components/payments/RechargeStatusBadge";
import { apiFetch, formatDate, formatINR, normalizeList, toErrorMessage } from "../../../../components/payments/rechargeShared";
import { clearClientSession } from "../../../../components/auth/sessionClient";

const TABS = ["All", "Mobile", "DTH", "Refunds"];
const STATUS_OPTIONS = ["", "success", "pending", "failed", "refunded"];

export default function RechargeHistoryPage() {
  const router = useRouter();
  const sp = useSearchParams();
  const initialType = sp.get("type") === "dth" ? "DTH" : sp.get("type") === "mobile" ? "Mobile" : "All";
  const [tab, setTab] = useState(initialType);
  const [status, setStatus] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [search, setSearch] = useState("");
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);
  const [detail, setDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState("");
  const [receiptLoading, setReceiptLoading] = useState(false);
  const [receiptError, setReceiptError] = useState("");

  const handleAuth = useCallback(async (err) => {
    if (err?.status === 401) { try { await fetch("/api/auth/logout", { method: "POST" }); } catch {} clearClientSession(); router.push("/login?returnTo=/service-payment/recharge-history"); return true; }
    return false;
  }, [router]);

  const buildQuery = useCallback((p) => {
    const q = new URLSearchParams();
    q.set("page", String(p));
    q.set("limit", "10");
    if (tab === "Mobile") q.set("type", "mobile");
    if (tab === "DTH") q.set("type", "dth");
    if (status && tab !== "Refunds") q.set("status", status);
    if (from) q.set("from", from);
    if (to) q.set("to", to);
    if (search.replace(/\D/g, "")) q.set("search", search.replace(/\D/g, ""));
    return q.toString();
  }, [tab, status, from, to, search]);

  const load = useCallback(async (p = 1, append = false) => {
    append ? setLoadingMore(true) : setLoading(true);
    setError("");
    try {
      const endpoint = tab === "Refunds" ? `/api/recharge/refunds?${buildQuery(p)}` : `/api/recharge/transactions?${buildQuery(p)}`;
      const data = await apiFetch(endpoint);
      const list = normalizeList(data, ["data.items", "items", "data.transactions", "transactions", "data"]);
      const pg = data?.data?.pagination || data?.pagination || {};
      if (append) setItems((prev) => [...prev, ...(Array.isArray(list) ? list : [])]);
      else setItems(Array.isArray(list) ? list : []);
      setTotal(Number(pg.total || 0));
      setPage(p);
    } catch (e) { if (!(await handleAuth(e))) setError(toErrorMessage(e?.data?.message || e?.message, "Unable to load recharge history.")); }
    finally { setLoading(false); setLoadingMore(false); }
  }, [tab, buildQuery, handleAuth]);

  useEffect(() => { load(1, false); }, [tab]); // eslint-disable-line

  const hasMore = items.length < total;
  const openDetail = async (tx) => {
    setSelected(tx); setDetail(null); setDetailError(""); setReceiptError("");
    setDetailLoading(true);
    try { const data = await apiFetch(`/api/recharge/transactions/${encodeURIComponent(tx.referenceId)}`); setDetail(data?.data || data); }
    catch (e) { if (!(await handleAuth(e))) setDetailError(toErrorMessage(e?.data?.message || e?.message, "Unable to load details.")); }
    finally { setDetailLoading(false); }
  };

  const downloadReceipt = async (referenceId) => {
    setReceiptLoading(true); setReceiptError("");
    try {
      const res = await fetch(`/api/recharge/transactions/${encodeURIComponent(referenceId)}/receipt`, { credentials: "include" });
      if (res.status === 401) { await handleAuth({ status: 401 }); return; }
      if (!res.ok) { let msg = "Unable to download receipt."; try { const j = await res.json(); msg = j?.message || j?.error || msg; } catch {} throw new Error(msg); }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a"); a.href = url; a.download = `SaveDost-Receipt-${referenceId}.pdf`; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
    } catch (e) { setReceiptError(toErrorMessage(e?.message, "Unable to download receipt.")); }
    finally { setReceiptLoading(false); }
  };

  const repeatHref = (tx) => {
    const t = String(tx?.serviceType || tx?.type || "mobile").toLowerCase() === "dth" ? "dth" : "mobile";
    const q = new URLSearchParams();
    const num = tx?.number || tx?.accountNumber || tx?.mobileNumber || tx?.subscriberId || "";
    if (num) q.set("number", String(num));
    if (tx?.operatorCode || tx?.operator) q.set("operator", String(tx.operatorCode || tx.operator));
    if (tx?.circle || tx?.circleCode) q.set("circle", String(tx.circleCode || tx.circle));
    if (tx?.amount) q.set("amount", String(tx.amount));
    if (tx?.type) q.set("rtype", String(tx.type));
    return `/service-payment/${t}?${q.toString()}`;
  };

  const detailRow = (label, value) => (
    <div className="flex items-start justify-between gap-4 border-b border-[#edf5f7] py-2 text-sm"><span className="text-slate-500">{label}</span><span className="text-right font-medium text-[#0C3D4C] break-all">{value || "-"}</span></div>
  );

  return (
    <main className="min-h-screen bg-[#f4f7fb]">
      <section className="bg-[#026381] px-4 pb-16 pt-6 text-white sm:px-6">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/70">SaveDost Payments</p>
          <h1 className="mt-1 text-2xl font-extrabold">Recharge History</h1>
          <p className="mt-1 text-sm text-white/80">Track recharges, refunds, and receipts.</p>
        </div>
      </section>

      <section className="mx-auto -mt-10 max-w-6xl px-4 pb-12 sm:px-6">
        <div className="rounded-[24px] border border-[#d9edf2] bg-white p-4 shadow-[0_16px_38px_rgba(12,61,76,0.08)] sm:p-6">
          <div className="flex flex-wrap gap-2">{TABS.map((t) => <button key={t} type="button" onClick={() => setTab(t)} className={`rounded-full px-4 py-2 text-sm font-semibold ${tab===t?"bg-[#026381] text-white":"bg-[#eef7fa] text-[#026381] hover:bg-[#dff0f5]"}`}>{t}</button>)}</div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <label className="block"><span className="mb-1 block text-xs font-medium text-slate-500">Search number</span><div className="relative"><Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(e)=>setSearch(e.target.value.replace(/\D/g,""))} inputMode="numeric" placeholder="Number" className="h-11 w-full rounded-xl border border-[#cfe5eb] pl-9 pr-3 text-sm outline-none focus:border-[#00a8e8]" /></div></label>
            <label className="block"><span className="mb-1 block text-xs font-medium text-slate-500">Status</span><select value={status} onChange={(e)=>setStatus(e.target.value)} disabled={tab==="Refunds"} className="h-11 w-full rounded-xl border border-[#cfe5eb] px-3 text-sm outline-none focus:border-[#00a8e8] disabled:bg-slate-100"><option value="">All statuses</option>{STATUS_OPTIONS.filter(Boolean).map(s=><option key={s} value={s}>{s.charAt(0).toUpperCase()+s.slice(1)}</option>)}</select></label>
            <label className="block"><span className="mb-1 block text-xs font-medium text-slate-500">From</span><input type="date" value={from} onChange={(e)=>setFrom(e.target.value)} className="h-11 w-full rounded-xl border border-[#cfe5eb] px-3 text-sm outline-none focus:border-[#00a8e8]" /></label>
            <label className="block"><span className="mb-1 block text-xs font-medium text-slate-500">To</span><input type="date" value={to} onChange={(e)=>setTo(e.target.value)} className="h-11 w-full rounded-xl border border-[#cfe5eb] px-3 text-sm outline-none focus:border-[#00a8e8]" /></label>
            <div className="flex items-end"><button type="button" onClick={()=>load(1,false)} className="h-11 w-full rounded-xl bg-gradient-to-r from-[#00a8e8] to-[#026381] px-4 text-sm font-bold text-white">Apply</button></div>
          </div>

          {error ? <div className="mt-4 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">{error} <button type="button" onClick={()=>load(1,false)} className="ml-2 font-semibold underline">Retry</button></div> : null}

          <div className="mt-5 space-y-3">
            {loading ? Array.from({length:5}).map((_,i)=><div key={i} className="h-20 animate-pulse rounded-xl bg-[#eef7fa]" />) : items.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#cfe5eb] p-8 text-center text-sm text-slate-500">No recharge records found for these filters.</div>
            ) : items.map((tx) => {
              const number = tx.mobileNumber || tx.accountNumber || tx.subscriberId || tx.number || "-";
              const isRefundTab = tab === "Refunds";
              return (
                <div key={tx.referenceId} className="rounded-xl border border-[#e6f0f3] bg-[#fbfdfe] p-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <button type="button" onClick={() => openDetail(tx)} className="min-w-0 flex-1 text-left">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="truncate text-sm font-bold text-[#0C3D4C]">{number}</p>
                        <RechargeStatusBadge status={tx.status} createdAt={tx.createdAt} />
                        {isRefundTab ? <span className="text-[11px] font-medium text-blue-700">Refund: {tx.refundStatus || tx.refund?.status || "completed"}</span> : null}
                      </div>
                      <p className="mt-1 text-xs text-slate-500">{tx.operator || "Operator"} • {formatDate(tx.createdAt)}{isRefundTab ? ` • Refund ${formatINR(tx.refundAmount || tx.refund?.amount || tx.amount)}` : ""}</p>
                    </button>
                    <div className="flex items-center justify-between gap-3 sm:justify-end">
                      <p className="text-base font-extrabold text-[#0C3D4C]">{formatINR(tx.amount)}</p>
                      <Link href={repeatHref(tx)} className="inline-flex items-center gap-1 rounded-lg border border-[#cfe5eb] px-3 py-2 text-xs font-semibold text-[#026381] hover:bg-white"><RotateCcw size={13} /> Repeat</Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {hasMore ? <div className="mt-5 flex justify-center"><button type="button" disabled={loadingMore} onClick={()=>load(page+1,true)} className="rounded-xl border border-[#cfe5eb] px-5 py-2.5 text-sm font-semibold text-[#026381] disabled:opacity-60">{loadingMore ? <span className="inline-flex items-center gap-2"><Loader2 size={14} className="animate-spin" /> Loading...</span> : "Load more"}</button></div> : null}
        </div>
      </section>

      {selected ? (
        <div className="fixed inset-0 z-[1200] flex justify-end bg-[#132238]/55" onMouseDown={(e)=>e.target===e.currentTarget&&setSelected(null)}>
          <div className="h-full w-full max-w-xl overflow-y-auto bg-white p-5 shadow-2xl sm:p-6" role="dialog" aria-modal="true">
            <div className="flex items-center justify-between gap-3"><h2 className="text-lg font-extrabold text-[#0C3D4C]">Recharge details</h2><button type="button" onClick={()=>setSelected(null)} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-600"><X size={18} /></button></div>
            {detailLoading ? <div className="mt-6 flex items-center gap-2 text-sm text-slate-500"><Loader2 size={16} className="animate-spin" /> Loading details...</div> : detailError ? <p className="mt-4 text-sm text-red-600">{detailError}</p> : detail ? (
              <div className="mt-4">
                {detailRow("Reference ID", detail.referenceId)}
                {detailRow("Status", String(detail.status || "").toUpperCase())}
                {detailRow("Number", detail.number || detail.accountNumber || detail.mobileNumber || detail.subscriberId)}
                {detailRow("Operator", detail.operator)}
                {detailRow("Circle", detail.circle || detail.circleCode)}
                {detailRow("Type", detail.serviceType || detail.type)}
                {detailRow("Amount", formatINR(detail.amount))}
                {detailRow("Payment method", detail.paymentMethod || "wallet")}
                {detailRow("Date & time", formatDate(detail.timestamps?.createdAt || detail.createdAt))}
                {detail.failureReason ? detailRow("Failure reason", detail.failureReason) : null}
                {(detail.refund?.status && detail.refund.status !== "none") || detail.status === "refunded" ? (
                  <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50 p-3 text-sm text-blue-800">
                    <p className="font-semibold">Refund information</p>
                    <p>Status: {detail.refund?.status || "completed"}</p>
                    <p>Amount: {formatINR(detail.refund?.amount || detail.amount)}</p>
                    {detail.refund?.refundedAt ? <p>Time: {formatDate(detail.refund.refundedAt)}</p> : null}
                    {detail.refund?.reference ? <p className="break-all">Reference: {detail.refund.reference}</p> : null}
                  </div>
                ) : null}
                {receiptError ? <p className="mt-3 text-sm text-red-600">{receiptError}</p> : null}
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <button type="button" onClick={()=>downloadReceipt(detail.referenceId)} disabled={receiptLoading || !["success","pending","refunded"].includes(String(detail.status).toLowerCase())} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#026381] px-4 text-sm font-semibold text-white disabled:opacity-60">{receiptLoading ? <Loader2 size={15} className="animate-spin" /> : <Download size={15} />} Download Receipt</button>
                  <Link href={repeatHref(detail)} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#cfe5eb] px-4 text-sm font-semibold text-[#026381]"><RotateCcw size={15} /> Repeat</Link>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </main>
  );
}
