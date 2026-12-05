"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ChevronDown, Download, FileSpreadsheet, Loader2 } from "lucide-react";
import RechargeHistoryFilters from "../../../../components/payments/RechargeHistoryFilters";
import RechargeHistorySummary from "../../../../components/payments/RechargeHistorySummary";
import RechargeHistoryRow from "../../../../components/payments/RechargeHistoryRow";
import RechargeHistoryDrawer from "../../../../components/payments/RechargeHistoryDrawer";
import Pagination from "../../../../components/Pagination";
import { apiFetch, normalizeList, toErrorMessage, sortOperatorsByGuide, copyText } from "../../../../components/payments/rechargeShared";
import { clearClientSession } from "../../../../components/auth/sessionClient";

const STATUS_VALUES = new Set(["", "success", "pending", "failed", "refunded", "not_completed"]);
const SORT_VALUES = new Set(["newest", "oldest", "amount_high", "amount_low"]);
const LIMIT_VALUES = new Set([10, 20, 50]);
const RANGE_VALUES = new Set(["", "today", "7d", "30d", "custom"]);
const PM_VALUES = new Set(["", "wallet", "upi", "card", "netbanking"]);
const DEFAULTS = { status: "", q: "", from: "", to: "", sort: "newest", page: 1, limit: 10, operator: "", paymentMethod: "", range: "" };

function parseFilters(sp) {
  const rawStatus = String(sp.get("status") || "").toLowerCase();
  const status = STATUS_VALUES.has(rawStatus) ? rawStatus : "";
  const sort = SORT_VALUES.has(String(sp.get("sort") || "")) ? String(sp.get("sort")) : "newest";
  const rawPage = parseInt(sp.get("page") || "1", 10);
  const rawLimit = parseInt(sp.get("limit") || "10", 10);
  const rangeRaw = String(sp.get("range") || "").toLowerCase();
  const range = RANGE_VALUES.has(rangeRaw) ? rangeRaw : (sp.get("from") || sp.get("to") ? "custom" : "");
  const paymentMethod = PM_VALUES.has(String(sp.get("paymentMethod") || "").toLowerCase()) ? String(sp.get("paymentMethod") || "").toLowerCase() : "";
  return {
    status,
    q: String(sp.get("q") || "").replace(/\D/g, ""),
    from: sp.get("from") || "",
    to: sp.get("to") || "",
    sort,
    page: Number.isFinite(rawPage) && rawPage >= 1 ? rawPage : 1,
    limit: LIMIT_VALUES.has(rawLimit) ? rawLimit : 10,
    operator: String(sp.get("operator") || "").trim(),
    paymentMethod,
    range,
  };
}
function buildParams(f) {
  const p = new URLSearchParams();
  if (f.status) p.set("status", f.status);
  if (f.q) p.set("q", f.q);
  if (f.operator) p.set("operator", f.operator);
  if (f.paymentMethod) p.set("paymentMethod", f.paymentMethod);
  if (f.range && f.range !== "custom") p.set("range", f.range);
  if (f.range === "custom") { if (f.from) p.set("from", f.from); if (f.to) p.set("to", f.to); }
  if (f.sort && f.sort !== "newest") p.set("sort", f.sort);
  if (f.limit && f.limit !== 10) p.set("limit", String(f.limit));
  if (f.page > 1) p.set("page", String(f.page));
  return p;
}
function txKey(tx) { return String(tx.referenceId || tx._id || ""); }
function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => { const mq = window.matchMedia("(prefers-reduced-motion: reduce)"); const on = () => setReduced(!!mq.matches); on(); mq.addEventListener?.("change", on); return () => mq.removeEventListener?.("change", on); }, []);
  return reduced;
}

function HeroIllustration({ reducedMotion }) {
  const wrapRef = useRef(null);
  const [par, setPar] = useState({ x: 0, y: 0, hover: false });
  const [coarse, setCoarse] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    const on = () => setCoarse(!!mq.matches);
    on();
    mq.addEventListener?.("change", on);
    return () => mq.removeEventListener?.("change", on);
  }, []);

  const onMove = (e) => {
    if (reducedMotion || coarse) return;
    const el = wrapRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setPar({ x: px, y: py, hover: true });
  };
  const onLeave = () => setPar({ x: 0, y: 0, hover: false });

  const still = reducedMotion;
  const t = (depth) => `translate3d(${par.x * depth}px, ${par.y * depth}px, 0)`;
  const tr = still ? "none" : "transform 180ms ease-out";
  const cardAnim = (name) => (still ? "none" : `${name} 6s cubic-bezier(.4,0,.2,1) infinite`);
  const dotAnim = (delay) => (still ? "none" : `rhDot 4.8s ${delay}s ease-in-out infinite`);

  return (
    <div ref={wrapRef} onMouseMove={onMove} onMouseLeave={onLeave} className="relative mx-auto w-[140px] sm:w-[200px] lg:w-[240px] select-none" aria-hidden="true">
      <div className="absolute left-[10%] right-[10%] bottom-[6%] h-[18%] rounded-full bg-[#6ee7c8]/25 blur-xl" style={{ transform: t(2), transition: tr }} />
      <svg viewBox="0 0 240 200" className="relative block h-auto w-full overflow-visible">
        <defs>
          <linearGradient id="rhCardG" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#eaf7fb" stopOpacity="0.96" />
          </linearGradient>
          <filter id="rhSoft" x="-10%" y="-10%" width="130%" height="140%">
            <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#063b4a" floodOpacity="0.18" />
          </filter>
        </defs>

        <g style={{ transform: t(4), transition: tr }}>
          <g style={{ transformOrigin: "120px 118px", animation: cardAnim("rhCardC") }}>
            <g transform="translate(58 78)" filter="url(#rhSoft)" opacity="0.72">
              <rect width="124" height="58" rx="12" fill="url(#rhCardG)" stroke="#cfe7ee" strokeWidth="1" />
              <circle cx="18" cy="20" r="8" fill="#d8eef4" />
              <rect x="34" y="14" width="52" height="5" rx="2.5" fill="#c9dfe7" />
              <rect x="34" y="24" width="34" height="4" rx="2" fill="#d7e8ee" />
              <rect x="86" y="38" width="26" height="6" rx="3" fill="#bcdbe6" />
            </g>
          </g>
          <g style={{ transformOrigin: "120px 100px", animation: cardAnim("rhCardB") }}>
            <g transform="translate(44 58)" filter="url(#rhSoft)" opacity="0.88">
              <rect width="132" height="62" rx="13" fill="url(#rhCardG)" stroke="#c6e2ea" strokeWidth="1" />
              <circle cx="20" cy="21" r="9" fill="#d2ebf1" />
              <rect x="38" y="14" width="58" height="5" rx="2.5" fill="#bfd8e2" />
              <rect x="38" y="25" width="38" height="4" rx="2" fill="#d2e5ec" />
              <rect x="92" y="40" width="28" height="7" rx="3.5" fill="#a9ceda" />
            </g>
          </g>
          <g style={{ transformOrigin: "120px 82px", animation: cardAnim("rhCardA") }}>
            <g transform="translate(30 36)" filter="url(#rhSoft)">
              <rect width="140" height="66" rx="14" fill="url(#rhCardG)" stroke="#bfe0e9" strokeWidth="1" />
              <circle cx="22" cy="22" r="10" fill="#dff4ee" />
              <path d="M18 22.5l3 3 6-7" stroke="#1aa36f" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <rect x="40" y="15" width="62" height="6" rx="3" fill="#b7d6e1" />
              <rect x="40" y="27" width="42" height="4" rx="2" fill="#ccdee6" />
              <rect x="98" y="42" width="30" height="8" rx="4" fill="#8fc6b4" />
              <g transform="translate(126 8)">
                <circle cx="12" cy="12" r="12" fill="#1fb07a" />
                <circle cx="12" cy="12" r="12" fill="none" stroke="#d7f7ea" strokeWidth="1" />
                <path d="M7.5 12.5l3 3 6.5-7" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" style={still ? undefined : { strokeDasharray: 18, strokeDashoffset: 18, animation: "rhDraw 6s ease infinite" }} />
              </g>
            </g>
          </g>
        </g>

        <g style={{ transform: t(10), transition: tr }}>
          <g style={{ transformOrigin: "188px 132px", animation: still ? "none" : "rhCoinFloat 5.2s ease-in-out infinite" }}>
            <g style={{ transformOrigin: "188px 132px", animation: still ? "none" : "rhCoinSpin 6s linear infinite" }}>
              <ellipse cx="188" cy="136" rx="18" ry="5" fill="#083f50" opacity="0.18" />
              <circle cx="188" cy="128" r="18" fill="url(#rhCoinG)" />
              <circle cx="188" cy="128" r="18" fill="none" stroke="#ffe8a3" strokeWidth="1.2" />
              <circle cx="188" cy="128" r="14" fill="none" stroke="#d79a1e" strokeWidth="1" opacity="0.55" />
              <text x="188" y="134" textAnchor="middle" fontSize="20" fontWeight="800" fill="#8a5a00" fontFamily="Arial, sans-serif">{"\u20B9"}</text>
            </g>
          </g>
        </g>

        <defs>
          <radialGradient id="rhCoinG" cx="35%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#fff0a8" />
            <stop offset="100%" stopColor="#f0b63d" />
          </radialGradient>
        </defs>

        <g style={{ transform: t(14), transition: tr }}>
          <circle cx="34" cy="52" r="2.5" fill="#d7fff1" opacity="0.9" style={{ animation: dotAnim(0) }} />
          <circle cx="210" cy="44" r="2" fill="#bff3df" opacity="0.85" style={{ animation: dotAnim(1.2) }} />
          <circle cx="26" cy="146" r="1.8" fill="#d2f6ea" opacity="0.8" style={{ animation: dotAnim(2.1) }} />
          <circle cx="218" cy="86" r="1.6" fill="#e8fff8" opacity="0.75" style={{ animation: dotAnim(0.7) }} />
          <circle cx="120" cy="18" r="1.5" fill="#c9efe2" opacity="0.7" style={{ animation: dotAnim(1.8) }} />
        </g>
      </svg>
      <style>{`@keyframes rhCardA{0%,8%{transform:translate(0,0) scale(1);opacity:1}22%{transform:translate(10px,-42px) scale(.98);opacity:0}23%{transform:translate(28px,42px) scale(.94);opacity:0}35%,100%{transform:translate(28px,42px) scale(.94);opacity:.72}}@keyframes rhCardB{0%,22%{transform:translate(0,0) scale(1);opacity:.88}35%,55%{transform:translate(-14px,-20px) scale(1.02);opacity:1}70%,100%{transform:translate(-14px,-20px) scale(1.02);opacity:1}}@keyframes rhCardC{0%,22%{transform:translate(0,0) scale(1);opacity:.72}35%,55%{transform:translate(-14px,-20px) scale(1.03);opacity:.88}70%,100%{transform:translate(-14px,-20px) scale(1.03);opacity:.88}}@keyframes rhCoinFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}@keyframes rhCoinSpin{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.84)}}@keyframes rhDot{0%{transform:translateY(0);opacity:0}15%{opacity:.9}100%{transform:translateY(-18px);opacity:0}}@keyframes rhDraw{0%,10%{stroke-dashoffset:18;opacity:.4}22%,78%{stroke-dashoffset:0;opacity:1}90%,100%{stroke-dashoffset:0;opacity:0}}`}</style>
    </div>
  );
}function HistoryContent() {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const spKey = sp.toString();
  const reducedMotion = useReducedMotion();
  const [filters, setFilters] = useState(() => parseFilters(new URLSearchParams(spKey)));
  const [debouncedQ, setDebouncedQ] = useState(filters.q);
  const [items, setItems] = useState([]);
  const [summary, setSummary] = useState(null);
  const [operators, setOperators] = useState([]);
  const [loading, setLoading] = useState(false);
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [exporting, setExporting] = useState("");
  const [error, setError] = useState("");
  const [summaryError, setSummaryError] = useState("");
  const [notice, setNotice] = useState("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [detail, setDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState("");
  const [receiptLoading, setReceiptLoading] = useState("");
  const detailTriggerRef = useRef(null);
  const [favorites, setFavorites] = useState([]);
  const [favSaving, setFavSaving] = useState("");
  const [complaintTarget, setComplaintTarget] = useState(null);
  const [complaintForm, setComplaintForm] = useState({ category: "recharge_not_received", description: "" });
  const [complaintBusy, setComplaintBusy] = useState(false);
  const [complaintError, setComplaintError] = useState("");
  const [cancelTarget, setCancelTarget] = useState(null);
  const [cancelBusy, setCancelBusy] = useState(false);
  const listAbort = useRef(null);
  const summaryAbort = useRef(null);
  const exportRef = useRef(null);
  const listTopRef = useRef(null);

  useEffect(() => { const parsed = parseFilters(new URLSearchParams(spKey)); setFilters(parsed); setDebouncedQ(parsed.q); }, [spKey]);
  useEffect(() => { const t = setTimeout(() => setDebouncedQ(filters.q), 400); return () => clearTimeout(t); }, [filters.q]);
  useEffect(() => { const next = buildParams(filters).toString(); if (next !== spKey) router.replace(next ? `${pathname}?${next}` : pathname, { scroll: false }); }, [filters, pathname, router, spKey]);
  useEffect(() => { if (!exportOpen) return; const onDoc = (e) => { if (exportRef.current && !exportRef.current.contains(e.target)) setExportOpen(false); }; document.addEventListener("mousedown", onDoc); return () => document.removeEventListener("mousedown", onDoc); }, [exportOpen]);

  const handleAuth = useCallback(async (err) => {
    if (err?.status === 401) { try { await fetch("/api/auth/logout", { method: "POST" }); } catch {} clearClientSession(); router.push("/login?returnTo=/service-payment/recharge-history"); return true; }
    return false;
  }, [router]);

  useEffect(() => {
    let alive = true;
    (async () => { try { const data = await apiFetch("/api/recharge/operators?type=mobile"); const list = normalizeList(data, ["data.operators", "operators", "data"]); if (alive) setOperators(sortOperatorsByGuide(Array.isArray(list)?list:[], "mobile")); } catch {} })();
    return () => { alive = false; };
  }, []);

  const loadFavorites = useCallback(async () => {
    try { const data = await apiFetch("/api/recharge/favorites"); setFavorites(normalizeList(data, ["data.items", "data.favorites", "items", "favorites", "data"])); } catch {}
  }, []);
  useEffect(() => { loadFavorites(); }, [loadFavorites]);

  const dateError = filters.range === "custom" && filters.from && filters.to && filters.from > filters.to ? "From date cannot be after To date." : "";

  const queryString = useCallback((p = 1, limitOverride) => {
    const q = new URLSearchParams();
    q.set("page", String(p)); q.set("limit", String(limitOverride || filters.limit || 10));
    if (filters.status) q.set("status", filters.status);
    if (filters.operator) q.set("operator", filters.operator);
    if (filters.paymentMethod) q.set("paymentMethod", filters.paymentMethod);
    if (filters.range && filters.range !== "custom") q.set("range", filters.range);
    if (filters.range === "custom") { if (filters.from) q.set("from", filters.from); if (filters.to) q.set("to", filters.to); }
    if (debouncedQ) q.set("q", debouncedQ);
    if (filters.sort) q.set("sort", filters.sort);
    return q.toString();
  }, [filters.status, filters.operator, filters.paymentMethod, filters.range, filters.from, filters.to, filters.sort, filters.limit, debouncedQ]);

  const loadList = useCallback(async (p = 1) => {
    if (dateError) { setError(dateError); setItems([]); return; }
    listAbort.current?.abort();
    const ctrl = new AbortController();
    listAbort.current = ctrl;
    setLoading(true); setError("");
    try {
      const data = await apiFetch(`/api/recharge/transactions?${queryString(p, filters.limit)}`, { signal: ctrl.signal });
      const list = normalizeList(data, ["data.items", "items", "data.transactions", "transactions", "data"]);
      const pg = data?.data?.pagination || data?.pagination || {};
      if (ctrl.signal.aborted) return;
      const totalPages = Math.max(1, Number(pg.totalPages || 1));
      if (p > totalPages && totalPages >= 1) { setFilters((prev) => (prev.page === totalPages ? prev : { ...prev, page: totalPages })); return; }
      setItems(Array.isArray(list) ? list : []);
      setPagination((prev) => ({ ...prev, page: Number(pg.page || p), limit: Number(pg.limit || filters.limit || 10), total: Number(pg.total || 0), totalPages, hasNext: !!pg.hasNext, hasPrev: !!pg.hasPrev }));
    } catch (e) {
      if (e?.name === "AbortError" || ctrl.signal.aborted) return;
      if (!(await handleAuth(e))) setError(toErrorMessage(e?.data?.message || e?.message, "Unable to load recharge history."));
    } finally { if (!ctrl.signal.aborted) setLoading(false); }
  }, [queryString, dateError, handleAuth, filters.limit]);

  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 1, hasNext: false, hasPrev: false });

  const loadSummary = useCallback(async () => {
    if (dateError) { setSummary(null); setSummaryError(dateError); return; }
    summaryAbort.current?.abort(); const ctrl = new AbortController(); summaryAbort.current = ctrl;
    setSummaryLoading(true); setSummaryError("");
    try {
      const q = new URLSearchParams();
      if (filters.status) q.set("status", filters.status);
      if (filters.operator) q.set("operator", filters.operator);
      if (filters.paymentMethod) q.set("paymentMethod", filters.paymentMethod);
      if (filters.range && filters.range !== "custom") q.set("range", filters.range);
      if (filters.range === "custom") { if (filters.from) q.set("from", filters.from); if (filters.to) q.set("to", filters.to); }
      if (debouncedQ) q.set("q", debouncedQ);
      const data = await apiFetch(`/api/recharge/transactions/summary?${q.toString()}`, { signal: ctrl.signal });
      if (!ctrl.signal.aborted) setSummary(data?.data || data || null);
    } catch (e) {
      if (e?.name === "AbortError" || ctrl.signal.aborted) return;
      if (!(await handleAuth(e))) setSummaryError(toErrorMessage(e?.data?.message || e?.message, "Unable to load summary."));
    } finally { if (!ctrl.signal.aborted) setSummaryLoading(false); }
  }, [filters.status, filters.operator, filters.paymentMethod, filters.range, filters.from, filters.to, debouncedQ, dateError, handleAuth]);

  const filterKey = `${filters.status}|${filters.operator}|${filters.paymentMethod}|${filters.range}|${filters.from}|${filters.to}|${filters.sort}|${debouncedQ}|${filters.limit}`;
  const listAnimKey = `${filterKey}|${filters.page}`;
  const lastFilterKey = useRef("");
  useEffect(() => {
    if (lastFilterKey.current !== filterKey) {
      lastFilterKey.current = filterKey;
      if (filters.page !== 1) { setFilters((p) => ({ ...p, page: 1 })); return; }
      loadList(1); loadSummary();
    }
  }, [filterKey]); // eslint-disable-line
  useEffect(() => { if (lastFilterKey.current === filterKey) loadList(filters.page); }, [filters.page]); // eslint-disable-line

  const setFiltersAndReset = useCallback((updater) => {
    setFilters((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      const changed = next.status !== prev.status || next.operator !== prev.operator || next.paymentMethod !== prev.paymentMethod || next.range !== prev.range || next.from !== prev.from || next.to !== prev.to || next.sort !== prev.sort || next.q !== prev.q || next.limit !== prev.limit;
      return changed ? { ...next, page: 1 } : next;
    });
  }, []);

  const clearFilters = () => { setDebouncedQ(""); setFilters({ ...DEFAULTS }); setMobileFiltersOpen(false); };
  const activeFilterLabels = useMemo(() => {
    const labels = [];
    if (filters.status) labels.push(`Status: ${filters.status.replace("_", " ")}`);
    if (filters.operator) labels.push(`Operator: ${filters.operator}`);
    if (filters.paymentMethod) labels.push(`Payment: ${filters.paymentMethod}`);
    if (filters.range && filters.range !== "custom") labels.push(`Range: ${filters.range === "7d" ? "7 Days" : filters.range === "30d" ? "30 Days" : "Today"}`);
    if (filters.range === "custom" && (filters.from || filters.to)) labels.push(`Date: ${filters.from || "..."} to ${filters.to || "..."}`);
    if (debouncedQ) labels.push(`Number: ${debouncedQ}`);
    return labels;
  }, [filters, debouncedQ]);

  const showingFrom = pagination.total === 0 ? 0 : (pagination.page - 1) * pagination.limit + 1;
  const showingTo = pagination.total === 0 ? 0 : Math.min(showingFrom + items.length - 1, pagination.total);

  const openDetail = async (tx, triggerEl) => {
    detailTriggerRef.current = triggerEl || (typeof document !== "undefined" ? document.activeElement : null);
    setSelected(tx); setDetail(null); setDetailError(""); setDetailLoading(true);
    try { const data = await apiFetch(`/api/recharge/transactions/${encodeURIComponent(tx.referenceId)}`); setDetail(data?.data || data); }
    catch (e) { if (!(await handleAuth(e))) setDetailError(toErrorMessage(e?.data?.message || e?.message, "Unable to load details.")); }
    finally { setDetailLoading(false); }
  };
  const closeDetail = () => {
    setSelected(null);
    const el = detailTriggerRef.current;
    if (el && typeof el.focus === "function") requestAnimationFrame(() => el.focus());
  };

  const downloadReceipt = async (tx) => {
    const referenceId = tx?.referenceId;
    if (!referenceId) return;
    setReceiptLoading(referenceId); setNotice("");
    try {
      const res = await fetch(`/api/recharge/transactions/${encodeURIComponent(referenceId)}/receipt`, { credentials: "include" });
      if (res.status === 401) { await handleAuth({ status: 401 }); return; }
      if (!res.ok) { let msg = "Unable to download receipt."; try { const j = await res.json(); msg = j?.message || j?.error || msg; } catch {} throw new Error(msg); }
      const blob = await res.blob(); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = `SaveDost-Receipt-${referenceId}.pdf`; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
    } catch (e) { setNotice(toErrorMessage(e?.message, "Unable to download receipt.")); }
    finally { setReceiptLoading(""); }
  };

  const shareReceipt = async (tx) => {
    const referenceId = tx?.referenceId; if (!referenceId) return;
    setNotice("");
    try {
      const data = await apiFetch(`/api/recharge/transactions/${encodeURIComponent(referenceId)}/share-link`, { method: "POST" });
      const url = data?.data?.url || data?.url;
      if (!url) throw new Error("Share link unavailable");
      const ok = await copyText(url);
      setNotice(ok ? "Receipt verification link copied." : url);
    } catch (e) { if (!(await handleAuth(e))) setNotice(toErrorMessage(e?.data?.message || e?.message, "Unable to create share link.")); }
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
    const key = txKey(tx); setFavSaving(key); setNotice("");
    try {
      if (existing) { await apiFetch(`/api/recharge/favorites/${existing._id || existing.id}`, { method: "DELETE" }); setNotice("Removed from favorites."); }
      else {
        const num = String(tx.mobileNumber || tx.accountNumber || tx.subscriberId || tx.number || "").replace(/\D/g, "");
        const type = String(tx.serviceType || tx.type || "mobile").toLowerCase() === "dth" ? "dth" : "mobile";
        await apiFetch("/api/recharge/favorites", { method: "POST", body: { name: (tx.operator || "Saved") + " " + num.slice(-4), number: num, type, operatorCode: tx.operatorCode || tx.operator || "", circleCode: tx.circleCode || tx.circle || "" } });
        setNotice("Saved as favorite.");
      }
      await loadFavorites();
    } catch (e) { if (!(await handleAuth(e))) setNotice(toErrorMessage(e?.data?.message || e?.message, "Unable to update favorite.")); }
    finally { setFavSaving(""); }
  };

  const submitComplaint = async () => {
    if (!complaintTarget?.referenceId) return;
    setComplaintBusy(true); setComplaintError("");
    try {
      await apiFetch("/api/recharge/complaints", { method: "POST", body: { referenceId: complaintTarget.referenceId, category: complaintForm.category, description: complaintForm.description } });
      setComplaintTarget(null); setComplaintForm({ category: "recharge_not_received", description: "" }); setNotice("Complaint submitted.");
      await loadList(filters.page);
    } catch (e) { if (!(await handleAuth(e))) setComplaintError(toErrorMessage(e?.data?.message || e?.message, "Unable to submit complaint.")); }
    finally { setComplaintBusy(false); }
  };

  const submitCancel = async () => {
    if (!cancelTarget?.referenceId) return;
    setCancelBusy(true); setNotice("");
    try {
      await apiFetch(`/api/recharge/transactions/${encodeURIComponent(cancelTarget.referenceId)}/cancel`, { method: "POST" });
      setCancelTarget(null); setNotice("Recharge cancelled.");
      await Promise.all([loadList(filters.page), loadSummary()]);
    } catch (e) { if (!(await handleAuth(e))) setNotice(toErrorMessage(e?.data?.message || e?.message, "Unable to cancel recharge.")); }
    finally { setCancelBusy(false); }
  };

  const exportFile = async (format) => {
    setExportOpen(false); setExporting(format); setNotice("");
    try {
      const q = new URLSearchParams();
      if (filters.status) q.set("status", filters.status);
      if (filters.operator) q.set("operator", filters.operator);
      if (filters.paymentMethod) q.set("paymentMethod", filters.paymentMethod);
      if (filters.range && filters.range !== "custom") q.set("range", filters.range);
      if (filters.range === "custom") { if (filters.from) q.set("from", filters.from); if (filters.to) q.set("to", filters.to); }
      if (debouncedQ) q.set("q", debouncedQ);
      if (filters.sort) q.set("sort", filters.sort);
      q.set("format", format);
      const res = await fetch(`/api/recharge/transactions/export?${q.toString()}`, { credentials: "include" });
      if (res.status === 401) { await handleAuth({ status: 401 }); return; }
      if (!res.ok) { let msg = "Unable to export."; try { const j = await res.json(); msg = j?.message || j?.error || msg; } catch {} throw new Error(msg); }
      const blob = await res.blob(); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = format === "xlsx" ? "SaveDost-Recharge-History.xlsx" : "SaveDost-Recharge-History.csv"; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
    } catch (e) { setNotice(toErrorMessage(e?.message, "Unable to export.")); }
    finally { setExporting(""); }
  };

  const rowStyle = (i) => {
    if (reducedMotion) return undefined;
    const n = Math.min(i, 9);
    return { animation: "rhFadeUp 450ms cubic-bezier(.2,.8,.2,1) both", animationDelay: `${n * 60}ms` };
  };

  return (
    <main className="rh-page min-h-screen overflow-x-hidden bg-[#f4f7fb]">
      <style>{`@keyframes rhFadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}@keyframes rhFloatA{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(0,-10px,0)}}@keyframes rhFloatB{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(0,-7px,0)}}@keyframes rhFloatC{0%,100%{transform:translate3d(0,0,0) rotate(0deg)}50%{transform:translate3d(0,-6px,0) rotate(-6deg)}}@keyframes rhCheckPulse{0%,100%{transform:scale(1);box-shadow:0 0 0 0 rgba(16,185,129,0)}50%{transform:scale(1.06);box-shadow:0 0 0 8px rgba(16,185,129,.12)}}@keyframes rhLogoIn{from{opacity:0;transform:scale(.82)}to{opacity:1;transform:scale(1)}}.rh-page .pg-btn,.rh-page button[aria-label^="Page"],.rh-page nav[aria-label="Pagination"] button,.rh-page nav[aria-label="Pagination"] a{transition:transform .18s ease,background-color .18s ease,color .18s ease,border-color .18s ease,box-shadow .18s ease}.rh-page nav[aria-label="Pagination"] button:active,.rh-page nav[aria-label="Pagination"] a:active{transform:scale(.97)}@media (prefers-reduced-motion: reduce){.rh-page,.rh-page *,.rh-page *::before,.rh-page *::after{animation-duration:0.01ms!important;animation-iteration-count:1!important;transition-duration:0.01ms!important;scroll-behavior:auto!important}}`}</style>
      <section className="bg-[linear-gradient(135deg,#026381_0%,#0a7a97_55%,#1389a3_100%)] px-4 pb-20 pt-5 text-white sm:px-6 sm:pb-24 sm:pt-6">
        <div className="mx-auto max-w-6xl">
          <Link href="/services" className="inline-flex items-center gap-2 rounded-lg px-1 py-1 text-sm font-medium text-white/85 transition hover:text-white focus:outline-none focus:ring-2 focus:ring-white/40">
            <ArrowLeft size={16} /> Back
          </Link>
          <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:items-end">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="shrink-0 self-center sm:self-start">
                <HeroIllustration reducedMotion={reducedMotion} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/70">SaveDost Payments</p>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">Recharge History</h1>
                <p className="mt-2 max-w-xl text-sm text-white/85 sm:text-base">Your recent recharge transactions</p>
              </div>
            </div>
            <div className="min-w-0 rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-sm sm:p-4 lg:min-w-[460px]">
              <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                <p className="text-sm font-semibold text-white">Summary</p>
                <p className="text-[11px] leading-4 text-white/75 sm:text-right">Based on current filters</p>
              </div>
              <RechargeHistorySummary summary={summary} loading={summaryLoading} reducedMotion={reducedMotion} />
              {summaryError ? <p className="mt-2 text-xs text-red-100">{summaryError}</p> : null}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto -mt-10 max-w-6xl px-4 pb-12 sm:px-6">
        <div className="rounded-[24px] border border-[#d9edf2] bg-[#fbfdfe] p-4 shadow-[0_16px_38px_rgba(12,61,76,0.08)] sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-base font-extrabold text-[#0C3D4C]">Transactions</h2>
              <p className="mt-1 text-sm text-slate-500">Filter, review, repeat, or download receipts.</p>
            </div>
            <div className="relative" ref={exportRef}>
              <button type="button" onClick={() => setExportOpen((v) => !v)} disabled={!!exporting} aria-haspopup="menu" aria-expanded={exportOpen} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#cfe5eb] bg-white px-4 text-sm font-semibold text-[#026381] transition duration-200 hover:bg-[#f7fafb] active:scale-[0.98] disabled:opacity-60">
                {exporting ? <Loader2 size={15} className="animate-spin" /> : <Download size={15} />} Export <ChevronDown size={15} />
              </button>
              {exportOpen ? (
                <div role="menu" className="absolute right-0 top-12 z-30 w-44 overflow-hidden rounded-xl border border-[#dceef2] bg-white py-1 shadow-[0_14px_30px_rgba(12,61,76,0.14)]">
                  <button type="button" role="menuitem" onClick={() => exportFile("csv")} className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-sm text-[#0C3D4C] hover:bg-[#f5fafb]"><Download size={15} />Export CSV</button>
                  <button type="button" role="menuitem" onClick={() => exportFile("xlsx")} className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-sm text-[#0C3D4C] hover:bg-[#f5fafb]"><FileSpreadsheet size={15} />Export Excel</button>
                </div>
              ) : null}
            </div>
          </div>

          <RechargeHistoryFilters filters={filters} setFilters={setFiltersAndReset} onClear={clearFilters} onSearch={() => { setMobileFiltersOpen(false); loadList(1); loadSummary(); }} mobileOpen={mobileFiltersOpen} setMobileOpen={setMobileFiltersOpen} activeChips={activeFilterLabels} operators={operators} />

          {notice ? <div className="mt-4 rounded-xl border border-[#d9edf2] bg-[#f4fbfd] px-4 py-3 text-sm text-[#0C3D4C]">{notice}</div> : null}
          {error ? <div className="mt-4 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">{error} <button type="button" onClick={() => { loadList(filters.page); loadSummary(); }} className="ml-2 font-semibold underline underline-offset-2">Retry</button></div> : null}

          <div ref={listTopRef} className="mt-5 flex flex-col gap-3 border-t border-[#e8f1f4] pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-xs text-slate-500">{`Showing ${showingFrom} to ${showingTo} of ${pagination.total}`}</div>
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
            {loading && items.length === 0 ? Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="rounded-2xl border border-[#dceef2] bg-white p-4">
                <div className="flex gap-3">
                  <div className="h-12 w-12 animate-pulse rounded-full bg-[#e8f3f7]" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-48 animate-pulse rounded bg-[#e8f3f7]" />
                    <div className="h-3 w-64 animate-pulse rounded bg-[#eef7fa]" />
                    <div className="h-3 w-40 animate-pulse rounded bg-[#eef7fa]" />
                  </div>
                  <div className="hidden w-28 space-y-2 sm:block">
                    <div className="ml-auto h-5 w-20 animate-pulse rounded bg-[#e8f3f7]" />
                    <div className="ml-auto h-6 w-24 animate-pulse rounded-full bg-[#eef7fa]" />
                  </div>
                </div>
              </div>
            )) : !loading && items.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#cfe5eb] bg-white px-6 py-12 text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#eef7fa] text-[#026381]"><FileSpreadsheet size={24} /></div>
                <p className="mt-4 text-base font-bold text-[#0C3D4C]">No recharge records found</p>
                <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">{activeFilterLabels.length ? "Try adjusting or clearing your filters to see more transactions." : "Your recharge transactions will appear here once you make one."}</p>
                {activeFilterLabels.length ? <button type="button" onClick={clearFilters} className="mt-4 inline-flex h-11 items-center justify-center rounded-xl border border-[#cfe5eb] px-5 text-sm font-semibold text-[#026381] transition hover:bg-[#f7fafb]">Clear filters</button> : null}
              </div>
            ) : (
              <div key={listAnimKey} className={loading ? "space-y-3 opacity-60 transition-opacity" : "space-y-3"}>
                {items.map((tx, i) => (
                  <RechargeHistoryRow key={txKey(tx)} tx={tx} style={rowStyle(i)} animateStatus={!reducedMotion && i < 10} isSaved={!!isSaved(tx)} savingFavorite={favSaving === txKey(tx)} onToggleFavorite={toggleFavorite} onDetails={openDetail} onReceipt={downloadReceipt} onShare={shareReceipt} onComplaint={(t) => { setComplaintError(""); setComplaintForm({ category: "recharge_not_received", description: "" }); setComplaintTarget(t); }} onCancel={(t) => setCancelTarget(t)} repeatHref={repeatHref} />
                ))}
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-col items-center gap-3">
            <Pagination page={pagination.page} totalPages={pagination.totalPages} disabled={loading} onPageChange={(nextPage) => { setFilters((p) => ({ ...p, page: nextPage })); requestAnimationFrame(() => listTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })); }} />
          </div>
        </div>
      </section>

      {selected ? <RechargeHistoryDrawer tx={selected} detail={detail} loading={detailLoading} error={detailError} receiptLoading={receiptLoading === selected.referenceId} onClose={closeDetail} onReceipt={(t) => downloadReceipt({ referenceId: t?.referenceId || t })} onShare={shareReceipt} repeatHref={repeatHref} reducedMotion={reducedMotion} /> : null}

      {complaintTarget ? (
        <div className="fixed inset-0 z-[1200] flex items-center justify-center bg-[#132238]/55 p-4" onMouseDown={(e) => e.target === e.currentTarget && setComplaintTarget(null)}>
          <div className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-2xl" role="dialog" aria-modal="true" aria-label="Raise complaint">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold text-[#0C3D4C]">Raise Complaint</h2>
                <p className="mt-1 text-xs text-slate-500">Transaction {complaintTarget.referenceId}</p>
              </div>
              <button type="button" onClick={() => setComplaintTarget(null)} className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-600"><span aria-hidden="true">×</span><span className="sr-only">Close</span></button>
            </div>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-xs font-semibold text-slate-500">Category</span>
              <div className="native-select-wrap">
                <select value={complaintForm.category} onChange={(e) => setComplaintForm((p) => ({ ...p, category: e.target.value }))} className="h-11 w-full appearance-none rounded-xl border border-[#cfe5eb] bg-white px-3 pr-10 text-sm outline-none focus:border-[#00a8e8]">
                  <option value="recharge_not_received">Recharge not received</option>
                  <option value="wrong_operator">Wrong operator</option>
                  <option value="amount_deducted_failed">Amount deducted but failed</option>
                  <option value="refund_not_received">Refund not received</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </label>
            <label className="mt-3 block">
              <span className="mb-1.5 block text-xs font-semibold text-slate-500">Description</span>
              <textarea value={complaintForm.description} onChange={(e) => setComplaintForm((p) => ({ ...p, description: e.target.value }))} rows={4} maxLength={500} placeholder="Describe the issue (10-500 characters)" className="w-full rounded-xl border border-[#cfe5eb] px-3 py-2.5 text-sm outline-none focus:border-[#00a8e8]" />
              <span className="mt-1 block text-right text-[11px] text-slate-400">{complaintForm.description.trim().length}/500</span>
            </label>
            {complaintError ? <p className="mt-2 text-sm text-red-600">{complaintError}</p> : null}
            <div className="mt-4 flex gap-3">
              <button type="button" onClick={() => setComplaintTarget(null)} className="inline-flex h-11 flex-1 items-center justify-center rounded-xl border border-[#cfe5eb] text-sm font-semibold text-[#026381]">Cancel</button>
              <button type="button" onClick={submitComplaint} disabled={complaintBusy || complaintForm.description.trim().length < 10} className="inline-flex h-11 flex-1 items-center justify-center rounded-xl bg-[#026381] text-sm font-semibold text-white disabled:opacity-60">{complaintBusy ? "Submitting..." : "Submit complaint"}</button>
            </div>
          </div>
        </div>
      ) : null}

      {cancelTarget ? (
        <div className="fixed inset-0 z-[1200] flex items-center justify-center bg-[#132238]/55 p-4" onMouseDown={(e) => e.target === e.currentTarget && !cancelBusy && setCancelTarget(null)}>
          <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl" role="dialog" aria-modal="true" aria-label="Cancel recharge">
            <h2 className="text-lg font-extrabold text-[#0C3D4C]">Cancel recharge?</h2>
            <p className="mt-2 text-sm text-slate-600">This will cancel transaction <span className="font-semibold text-[#0C3D4C]">{cancelTarget.referenceId}</span> if it is still eligible. Any wallet debit will be refunded automatically.</p>
            <div className="mt-5 flex gap-3">
              <button type="button" onClick={() => setCancelTarget(null)} disabled={cancelBusy} className="inline-flex h-11 flex-1 items-center justify-center rounded-xl border border-[#cfe5eb] text-sm font-semibold text-[#026381] disabled:opacity-60">Keep it</button>
              <button type="button" onClick={submitCancel} disabled={cancelBusy} className="inline-flex h-11 flex-1 items-center justify-center rounded-xl bg-red-600 text-sm font-semibold text-white disabled:opacity-60">{cancelBusy ? "Cancelling..." : "Cancel recharge"}</button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}

export default function RechargeHistoryPage() {
  return <Suspense fallback={<main className="rh-page min-h-screen overflow-x-hidden bg-[#f4f7fb]"><div className="mx-auto max-w-6xl px-4 py-10"><div className="h-24 animate-pulse rounded-xl bg-[#eef7fa]" /></div></main>}><HistoryContent /></Suspense>;
}
