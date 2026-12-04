"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Download, Loader2 } from "lucide-react";
import RechargeHistoryFilters from "../../../../components/payments/RechargeHistoryFilters";
import RechargeHistorySummary from "../../../../components/payments/RechargeHistorySummary";
import RechargeHistoryRow from "../../../../components/payments/RechargeHistoryRow";
import RechargeHistoryDrawer from "../../../../components/payments/RechargeHistoryDrawer";
import Pagination from "../../../../components/Pagination";
import { apiFetch, normalizeList, toErrorMessage } from "../../../../components/payments/rechargeShared";
import { clearClientSession } from "../../../../components/auth/sessionClient";

const TABS = ["All", "Mobile", "DTH", "Refunds"];
const STATUS_VALUES = new Set(["", "success", "pending", "failed", "refunded", "not_completed"]);
const SORT_VALUES = new Set(["newest", "oldest", "amount_high", "amount_low"]);
const LIMIT_VALUES = new Set([10, 20, 50]);
const DEFAULTS = { tab: "All", status: "", q: "", from: "", to: "", sort: "newest", page: 1, limit: 10 };

function parseFilters(sp) {
  const type = String(sp.get("type") || "").toLowerCase();
  const tab = type === "mobile" ? "Mobile" : type === "dth" ? "DTH" : String(sp.get("tab") || "").toLowerCase() === "refunds" || String(sp.get("status") || "").toLowerCase() === "refunded" && sp.get("tab") === "Refunds" ? "Refunds" : "All";
  const rawStatus = String(sp.get("status") || "").toLowerCase();
  const status = STATUS_VALUES.has(rawStatus) ? rawStatus : "";
  const sort = SORT_VALUES.has(String(sp.get("sort") || "")) ? String(sp.get("sort")) : "newest";
  const rawPage = parseInt(sp.get("page") || "1", 10);
  const rawLimit = parseInt(sp.get("limit") || "10", 10);
  const page = Number.isFinite(rawPage) && rawPage >= 1 ? rawPage : 1;
  const limit = LIMIT_VALUES.has(rawLimit) ? rawLimit : 10;
  const q = String(sp.get("q") || sp.get("search") || sp.get("number") || "").replace(/\D/g, "");
  return { tab, status: tab === "Refunds" ? "refunded" : status, q, from: sp.get("from") || "", to: sp.get("to") || "", sort, page, limit };
}
function buildParams(f) {
  const p = new URLSearchParams();
  if (f.tab === "Mobile") p.set("type", "mobile");
  if (f.tab === "DTH") p.set("type", "dth");
  if (f.tab === "Refunds") { p.set("tab", "Refunds"); p.set("status", "refunded"); }
  else if (f.status) p.set("status", f.status);
  if (f.q) p.set("q", f.q);
  if (f.from) p.set("from", f.from);
  if (f.to) p.set("to", f.to);
  if (f.sort && f.sort !== "newest") p.set("sort", f.sort);
  if (f.limit && f.limit !== 10) p.set("limit", String(f.limit));
  if (f.page > 1) p.set("page", String(f.page));
  return p;
}
function txKey(tx) { return String(tx.referenceId || tx._id || ""); }

function HistoryContent() {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const spKey = sp.toString();
  const [filters, setFilters] = useState(() => parseFilters(new URLSearchParams(spKey)));
  const [debouncedQ, setDebouncedQ] = useState(filters.q);
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 1, hasNext: false, hasPrev: false });
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState("");
  const [summaryError, setSummaryError] = useState("");
  const [exportError, setExportError] = useState("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [detail, setDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState("");
  const [receiptLoading, setReceiptLoading] = useState(false);
  const [receiptError, setReceiptError] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [favSaving, setFavSaving] = useState("");
  const listAbort = useRef(null);
  const summaryAbort = useRef(null);

  useEffect(() => { const parsed = parseFilters(new URLSearchParams(spKey)); setFilters(parsed); setDebouncedQ(parsed.q); }, [spKey]);
  useEffect(() => { const t = setTimeout(() => setDebouncedQ(filters.q), 400); return () => clearTimeout(t); }, [filters.q]);
  useEffect(() => { const next = buildParams(filters).toString(); if (next !== spKey) router.replace(next ? `${pathname}?${next}` : pathname, { scroll: false }); }, [filters, pathname, router, spKey]);

  const handleAuth = useCallback(async (err) => {
    if (err?.status === 401) { try { await fetch("/api/auth/logout", { method: "POST" }); } catch {} clearClientSession(); router.push("/login?returnTo=/service-payment/recharge-history"); return true; }
    return false;
  }, [router]);

  const queryString = useCallback((p, limit) => {
    const q = new URLSearchParams();
    q.set("page", String(p)); q.set("limit", String(limit || filters.limit || 10));
    if (filters.tab === "Mobile") q.set("type", "mobile");
    if (filters.tab === "DTH") q.set("type", "dth");
    const status = filters.tab === "Refunds" ? "refunded" : filters.status;
    if (status) q.set("status", status);
    if (filters.from) q.set("from", filters.from);
    if (filters.to) q.set("to", filters.to);
    if (debouncedQ) q.set("q", debouncedQ);
    if (filters.sort) q.set("sort", filters.sort);
    return q.toString();
  }, [filters.tab, filters.status, filters.from, filters.to, filters.sort, debouncedQ, filters.limit]);

  const dateError = filters.from && filters.to && filters.from > filters.to ? "From date cannot be after To date." : "";

  const loadList = useCallback(async (p = 1) => {
    if (dateError) { setError(dateError); setItems([]); setTotal(0); setPagination((pg)=>({ ...pg, page: p, total: 0, totalPages: 1, hasNext: false, hasPrev: p > 1 })); return; }
    listAbort.current?.abort();
    const ctrl = new AbortController();
    listAbort.current = ctrl;
    setLoading(true);
    setError("");
    try {
      const endpoint = `/api/recharge/transactions?${queryString(p, filters.limit)}`;
      const data = await apiFetch(endpoint, { signal: ctrl.signal });
      const list = normalizeList(data, ["data.items", "items", "data.transactions", "transactions", "data"]);
      const pg = data?.data?.pagination || data?.pagination || {};
      if (ctrl.signal.aborted) return;
      const totalPages = Math.max(1, Number(pg.totalPages || 1));
      const totalCount = Number(pg.total || 0);
      if (p > totalPages && totalPages >= 1) {
        setFilters((prev) => (prev.page === totalPages ? prev : { ...prev, page: totalPages }));
        return;
      }
      setItems(Array.isArray(list) ? list : []);
      setTotal(totalCount);
      setPagination({ page: Number(pg.page || p), limit: Number(pg.limit || filters.limit || 10), total: totalCount, totalPages, hasNext: !!pg.hasNext, hasPrev: !!pg.hasPrev });
    } catch (e) {
      if (e?.name === "AbortError" || ctrl.signal.aborted) return;
      if (!(await handleAuth(e))) setError(toErrorMessage(e?.data?.message || e?.message, "Unable to load recharge history."));
    } finally {
      if (!ctrl.signal.aborted) setLoading(false);
    }
  }, [queryString, dateError, handleAuth, filters.limit]);

  const loadSummary = useCallback(async () => {
    if (dateError) { setSummary(null); setSummaryError(dateError); return; }
    summaryAbort.current?.abort();
    const ctrl = new AbortController(); summaryAbort.current = ctrl;
    setSummaryLoading(true); setSummaryError("");
    try {
      const data = await apiFetch(`/api/recharge/transactions/summary?${queryString(1)}`, { signal: ctrl.signal });
      if (!ctrl.signal.aborted) setSummary(data?.data || data || null);
    } catch (e) {
      if (e?.name === "AbortError" || ctrl.signal.aborted) return;
      if (!(await handleAuth(e))) setSummaryError(toErrorMessage(e?.data?.message || e?.message, "Unable to load summary."));
    } finally { if (!ctrl.signal.aborted) setSummaryLoading(false); }
  }, [queryString, dateError, handleAuth]);

  const loadFavorites = useCallback(async () => {
    try { const data = await apiFetch("/api/recharge/favorites"); setFavorites(normalizeList(data, ["data.items", "data.favorites", "items", "favorites", "data"])); } catch {}
  }, []);

  useEffect(() => { loadFavorites(); }, [loadFavorites]);
  const listTopRef = useRef(null);
  const lastFilterKey = useRef("");
  const filterKey = `${filters.tab}|${filters.status}|${filters.from}|${filters.to}|${filters.sort}|${debouncedQ}|${filters.limit}`;
  useEffect(() => {
    if (lastFilterKey.current !== filterKey) {
      lastFilterKey.current = filterKey;
      if (filters.page !== 1) { setFilters((p) => ({ ...p, page: 1 })); return; }
      loadList(1);
      loadSummary();
    }
  }, [filterKey]); // eslint-disable-line
  useEffect(() => { if (lastFilterKey.current === filterKey) loadList(filters.page); }, [filters.page]); // eslint-disable-line

  // reset page on filter changes except page itself
  const setFiltersAndReset = useCallback((updater) => {
    setFilters((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      if (next.page === prev.page && (next.tab !== prev.tab || next.status !== prev.status || next.from !== prev.from || next.to !== prev.to || next.sort !== prev.sort || next.q !== prev.q || next.limit !== prev.limit)) return { ...next, page: 1 };
      return next;
    });
  }, []);

  const activeFilterLabels = useMemo(() => {
    const labels = [];
    if (filters.tab !== "All") labels.push(`Tab: ${filters.tab}`);
    if (filters.status && filters.tab !== "Refunds") labels.push(`Status: ${filters.status.replace("_", " ")}`);
    if (debouncedQ) labels.push(`Number: ${debouncedQ}`);
    if (filters.from) labels.push(`From: ${filters.from}`);
    if (filters.to) labels.push(`To: ${filters.to}`);
    if (filters.sort !== "newest") labels.push(`Sort: ${filters.sort.replace(/_/g, " ")}`);
    return labels;
  }, [filters, debouncedQ]);

  const clearFilters = () => { setDebouncedQ(""); setFilters({ ...DEFAULTS }); setMobileFiltersOpen(false); };
  const showingFrom = total === 0 ? 0 : (pagination.page - 1) * pagination.limit + 1;
  const showingTo = total === 0 ? 0 : Math.min(showingFrom + items.length - 1, total);

  const openDetail = async (tx) => {
    setSelected(tx); setDetail(null); setDetailError(""); setReceiptError(""); setDetailLoading(true);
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
      const blob = await res.blob(); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = `SaveDost-Receipt-${referenceId}.pdf`; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
    } catch (e) { setReceiptError(toErrorMessage(e?.message, "Unable to download receipt.")); }
    finally { setReceiptLoading(false); }
  };
  const exportCsv = async () => {
    setExporting(true); setExportError("");
    try {
      const qs = queryString(1);
      const res = await fetch(`/api/recharge/transactions/export?${qs}`, { credentials: "include" });
      if (res.status === 401) { await handleAuth({ status: 401 }); return; }
      if (!res.ok) { let msg = "Unable to export CSV."; try { const j = await res.json(); msg = j?.message || j?.error || msg; } catch {} throw new Error(msg); }
      const blob = await res.blob(); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = "SaveDost-Recharge-History.csv"; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
    } catch (e) { setExportError(toErrorMessage(e?.message, "Unable to export CSV.")); }
    finally { setExporting(false); }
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

  const isSaved = (tx) => {
    const num = String(tx.mobileNumber || tx.accountNumber || tx.subscriberId || tx.number || "").replace(/\D/g, "");
    const type = String(tx.serviceType || tx.type || "mobile").toLowerCase() === "dth" ? "dth" : "mobile";
    return favorites.find((f) => String(f.number || "").replace(/\D/g, "") === num && String(f.type) === type);
  };
  const toggleFavorite = async (tx) => {
    const existing = isSaved(tx);
    const key = txKey(tx); setFavSaving(key);
    try {
      if (existing) { await apiFetch(`/api/recharge/favorites/${existing._id || existing.id}`, { method: "DELETE" }); }
      else {
        const num = String(tx.mobileNumber || tx.accountNumber || tx.subscriberId || tx.number || "").replace(/\D/g, "");
        const type = String(tx.serviceType || tx.type || "mobile").toLowerCase() === "dth" ? "dth" : "mobile";
        await apiFetch("/api/recharge/favorites", { method: "POST", body: { name: (tx.operator || "Saved") + " " + num.slice(-4), number: num, type, operatorCode: tx.operatorCode || tx.operator || "", circleCode: tx.circleCode || tx.circle || "" } });
      }
      await loadFavorites();
    } catch (e) { if (!(await handleAuth(e))) setError(toErrorMessage(e?.data?.message || e?.message, "Unable to update favorite.")); }
    finally { setFavSaving(""); }
  };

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
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">{TABS.map((t) => <button key={t} type="button" onClick={() => setFiltersAndReset((p) => ({ ...p, tab: t, status: t === "Refunds" ? "refunded" : p.status === "refunded" ? "" : p.status, page: 1 }))} className={`rounded-full px-4 py-2 text-sm font-semibold ${filters.tab===t?"bg-[#026381] text-white":"bg-[#eef7fa] text-[#026381] hover:bg-[#dff0f5]"}`}>{t}</button>)}</div>
            <button type="button" onClick={exportCsv} disabled={exporting} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#cfe5eb] px-4 text-sm font-semibold text-[#026381] hover:bg-[#f7fafb] disabled:opacity-60">{exporting ? <Loader2 size={15} className="animate-spin" /> : <Download size={15} />} Export CSV</button>
          </div>
          {exportError ? <p className="mt-2 text-sm text-red-600">{exportError}</p> : null}

          <RechargeHistorySummary summary={summary} loading={summaryLoading} />
          {summaryError ? <p className="mt-2 text-xs text-red-600">{summaryError}</p> : null}

          <RechargeHistoryFilters filters={filters} setFilters={setFiltersAndReset} onClear={clearFilters} mobileOpen={mobileFiltersOpen} setMobileOpen={setMobileFiltersOpen} activeChips={activeFilterLabels} />

          {error ? <div className="mt-4 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">{error} <button type="button" onClick={() => { loadList(filters.page, false); loadSummary(); }} className="ml-2 font-semibold underline">Retry</button></div> : null}

          <div ref={listTopRef} className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-xs text-slate-500">{`Showing ${showingFrom} to ${showingTo} of ${total}`}</div>
            <label className="flex items-center gap-2 text-xs text-slate-500">
              <span>Rows per page</span>
              <div className="native-select-wrap">
                <select value={String(filters.limit)} onChange={(e) => setFiltersAndReset((p) => ({ ...p, limit: Number(e.target.value) || 10, page: 1 }))} className="h-9 appearance-none rounded-lg border border-[#cfe5eb] bg-white px-3 pr-9 text-xs font-medium text-[#0C3D4C] outline-none focus:border-[#00a8e8]">
                  {[10, 20, 50].map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
            </label>
          </div>

          <div className="mt-3 space-y-3" aria-busy={loading ? "true" : "false"}>
            {loading && items.length === 0 ? Array.from({ length: Math.min(filters.limit, 5) }).map((_, i) => <div key={i} className="h-24 animate-pulse rounded-xl bg-[#eef7fa]" />) : !loading && items.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#cfe5eb] p-8 text-center">
                <p className="text-sm font-medium text-slate-600">No recharge records found.</p>
                {activeFilterLabels.length ? <p className="mt-1 text-xs text-slate-500">Active filters: {activeFilterLabels.join(", ")}</p> : null}
                <button type="button" onClick={clearFilters} className="mt-3 rounded-xl border border-[#cfe5eb] px-4 py-2 text-sm font-semibold text-[#026381]">Clear filters</button>
              </div>
            ) : (
              <div className={loading ? "space-y-3 opacity-60 transition-opacity" : "space-y-3 transition-opacity"}>
                {items.map((tx) => (
                  <RechargeHistoryRow key={txKey(tx)} tx={tx} isSaved={!!isSaved(tx)} savingFavorite={favSaving === txKey(tx)} onToggleFavorite={toggleFavorite} onDetails={openDetail} repeatHref={repeatHref} />
                ))}
              </div>
            )}
          </div>

          <div className="mt-5 flex flex-col items-center gap-3">
            <Pagination page={pagination.page} totalPages={pagination.totalPages} disabled={loading} onPageChange={(nextPage) => { setFilters((p) => ({ ...p, page: nextPage })); requestAnimationFrame(() => listTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })); }} />
          </div>
        </div>
      </section>

      {selected ? <RechargeHistoryDrawer tx={selected} detail={detail} loading={detailLoading} error={detailError} receiptLoading={receiptLoading} receiptError={receiptError} onClose={() => setSelected(null)} onReceipt={downloadReceipt} repeatHref={repeatHref} /> : null}
    </main>
  );
}

export default function RechargeHistoryPage() {
  return <Suspense fallback={<main className="min-h-screen bg-[#f4f7fb]"><div className="mx-auto max-w-6xl px-4 py-10"><div className="h-24 animate-pulse rounded-xl bg-[#eef7fa]" /></div></main>}><HistoryContent /></Suspense>;
}
