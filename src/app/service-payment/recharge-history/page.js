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
import OperatorLogo from "../../../../components/payments/OperatorLogo";
import { apiFetch, normalizeList, toErrorMessage, sortOperatorsByGuide, copyText } from "../../../../components/payments/rechargeShared";
import { clearClientSession } from "../../../../components/auth/sessionClient";

const UTILITY_LOGIN_URL =
  process.env.NEXT_PUBLIC_UTILITY_LOGIN_URL ||
  "https://utility.finuniques.in/login";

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
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const rafRef = useRef(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [coarse, setCoarse] = useState(false);
  const [entered, setEntered] = useState(false);

  useEffect(() => { const t = setTimeout(() => setEntered(true), 30); return () => clearTimeout(t); }, []);
  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    const on = () => setCoarse(!!mq.matches);
    on();
    mq.addEventListener?.("change", on);
    return () => mq.removeEventListener?.("change", on);
  }, []);

  useEffect(() => {
    if (reducedMotion) { target.current = { x: 0, y: 0 }; current.current = { x: 0, y: 0 }; setTilt({ x: 0, y: 0 }); return; }
    let t = 0;
    const tick = () => {
      if (coarse) {
        t += 0.016;
        target.current = { x: Math.sin(t * (Math.PI * 2 / 8)) * 0.35, y: Math.cos(t * (Math.PI * 2 / 8)) * 0.25 };
      }
      current.current.x += (target.current.x - current.current.x) * 0.08;
      current.current.y += (target.current.y - current.current.y) * 0.08;
      setTilt({ x: current.current.x, y: current.current.y });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [coarse, reducedMotion]);

  const onMove = (e) => {
    if (reducedMotion || coarse) return;
    const el = wrapRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    target.current = { x: ((e.clientX - r.left) / r.width - 0.5) * 2, y: ((e.clientY - r.top) / r.height - 0.5) * 2 };
  };
  const onLeave = () => { target.current = { x: 0, y: 0 }; };

  const still = reducedMotion;
  const ry = tilt.x * 8;
  const rx = -tilt.y * 8;
  const layer = (d) => ({ transform: `translate3d(${tilt.x * d}px, ${tilt.y * d}px, 0)`, transition: "transform 80ms linear" });
  const show = (delay, y = 18) => ({
    opacity: entered ? 1 : 0,
    transform: entered ? "translateY(0) scale(1)" : `translateY(${y}px) scale(0.96)`,
    transition: still ? "none" : `opacity 520ms cubic-bezier(.2,.8,.2,1) ${delay}ms, transform 520ms cubic-bezier(.2,.8,.2,1) ${delay}ms`,
  });

  return (
    <div ref={wrapRef} onMouseMove={onMove} onMouseLeave={onLeave} className="rh-hero-scene relative mx-auto w-[240px] sm:w-[300px] lg:w-[360px] select-none" aria-hidden="true" style={{ perspective: "1000px" }}>
      <div className="pointer-events-none absolute inset-x-[10%] bottom-[2%] top-[10%] rounded-full bg-cyan-300/20 blur-3xl" style={layer(2)} />
      <div className="relative mx-auto" style={{ transformStyle: "preserve-3d", transform: `rotateX(${rx}deg) rotateY(${ry}deg)`, transition: "transform 120ms ease-out" }}>

        <div className="absolute left-1/2 top-[70%] h-[72px] w-[78%] -translate-x-1/2 -translate-y-1/2 sm:h-[90px]" style={{ ...layer(2), ...show(0, 10) }}>
          <div className="absolute inset-x-[8%] bottom-0 top-[28%] rounded-[999px] bg-[radial-gradient(ellipse_at_center,#67e8f9_0%,#0ea5c6_40%,#075f78_100%)] shadow-[0_18px_40px_rgba(0,0,0,0.28)]" />
          <div className="absolute inset-x-[16%] bottom-[18%] top-[44%] rounded-[999px] bg-[radial-gradient(ellipse_at_center,#a5f3fc_0%,#22b8d6_55%,transparent_100%)] opacity-80" />
          <div className="absolute left-1/2 top-[24%] h-[74%] w-[86%] -translate-x-1/2 rounded-full border border-cyan-200/60" style={{ animation: still ? "none" : "rhRingPulse 3.2s ease-in-out infinite" }} />
          <div className="absolute left-1/2 top-[30%] h-[56%] w-[68%] -translate-x-1/2 rounded-full border border-white/35" style={{ animation: still ? "none" : "rhRingPulse 3.2s ease-in-out 1.2s infinite" }} />
        </div>

        <div className="absolute left-[-6%] top-[22%] hidden h-[118px] w-[84px] sm:block" style={{ ...layer(8), ...show(260, 24), transform: `${layer(8).transform} rotate(-14deg)` }}>
          <div className="rh-receipt h-full w-full rounded-[10px] border border-white/80 bg-white/95 p-2.5 shadow-[0_12px_28px_rgba(2,20,35,0.25)]" style={{ animation: still ? "none" : "rhFloat 5.8s ease-in-out infinite" }}>
            <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-slate-200" />
            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded bg-slate-200" />
              <div className="h-1.5 w-[78%] rounded bg-slate-100" />
              <div className="h-1.5 w-[88%] rounded bg-slate-100" />
              <div className="mt-2 border-t border-dashed border-slate-200 pt-2">
                <div className="flex items-center justify-between text-[10px] font-bold text-slate-400"><span>Paid</span><span className="text-[#0f9f6e]">{"\u20B9"}</span></div>
              </div>
              <div className="h-1.5 w-[60%] rounded bg-slate-100" />
            </div>
          </div>
        </div>

        <div className="relative mx-auto h-[250px] w-[220px] sm:h-[290px] sm:w-[260px] lg:h-[320px] lg:w-[290px]" style={{ transformStyle: "preserve-3d" }}>
          <div className="absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 sm:h-[260px] sm:w-[260px]" style={{ ...layer(4), transform: `${layer(4).transform} translateZ(10px) rotateX(72deg)` }}>
            <div style={{ width: "100%", height: "100%", animation: still ? "none" : "rhOrbitSpin 16s linear infinite" }}>
              <svg viewBox="0 0 260 260" className="h-full w-full overflow-visible">
                <defs>
                  <linearGradient id="rhOrbitG" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#a5f3fc" stopOpacity="0.95" />
                    <stop offset="50%" stopColor="#67e8f9" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.9" />
                  </linearGradient>
                </defs>
                <ellipse cx="130" cy="130" rx="118" ry="52" fill="none" stroke="url(#rhOrbitG)" strokeWidth="1.6" />
                <ellipse cx="130" cy="130" rx="118" ry="52" fill="none" stroke="#cffafe" strokeWidth="0.8" opacity="0.45" />
                <circle cx="248" cy="130" r="3" fill="#a5f3fc" opacity="0.9" />
                <circle cx="12" cy="130" r="2" fill="#67e8f9" opacity="0.7" />
              </svg>
            </div>
          </div>

          <div className="absolute left-1/2 top-1/2" style={{ ...show(120, 30), transform: `${show(120, 30).transform} translateZ(40px)`, transformStyle: "preserve-3d" }}>
            <div className="absolute" style={{ width: 126, height: 228, marginLeft: -63, marginTop: -118, transformStyle: "preserve-3d" }}>
              <div className="absolute left-1/2 top-1/2" style={{ width: 126, height: 228, transform: "translate(-50%,-50%) rotateY(-12deg) rotateX(8deg)", transformStyle: "preserve-3d" }}>
                <div className="relative h-full w-full rounded-[28px] border border-slate-300/80 bg-[linear-gradient(180deg,#f8fafc_0%,#dbe4ee_100%)] p-[7px] shadow-[0_26px_50px_rgba(1,20,35,0.42)]">
                  <div className="absolute left-1/2 top-[10px] z-10 h-[10px] w-[44px] -translate-x-1/2 rounded-full bg-slate-800" />
                  <div className="relative h-full w-full overflow-hidden rounded-[22px] bg-[linear-gradient(180deg,#0f7ea0_0%,#0a607f_100%)] px-3 pt-8 pb-3">
                    <div className="mx-auto grid h-[68px] w-[68px] place-items-center rounded-full bg-emerald-500/20 ring-4 ring-emerald-300/25" style={{ animation: still ? "none" : "rhCheckPulse 2.8s ease-in-out infinite" }}>
                      <div className="grid h-[46px] w-[46px] place-items-center rounded-full bg-emerald-500 shadow-[0_8px_18px_rgba(16,185,129,0.45)]">
                        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
                          <path d="M5.5 12.5l4.2 4.2 8.8-9" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ strokeDasharray: 24, strokeDashoffset: still ? 0 : 24, animation: still ? "none" : "rhCheckDraw 8s ease-in-out infinite" }} />
                        </svg>
                      </div>
                    </div>
                    <p className="mt-4 text-center text-[10px] font-semibold uppercase tracking-[0.14em] text-cyan-100/80">finUnique</p>
                    <p className="mt-1 text-center text-[15px] font-extrabold leading-tight text-white">Recharge<br />Successful</p>
                    <div className="mx-auto mt-3 h-1.5 w-16 rounded-full bg-white/20" />
                    <div className="mx-auto mt-2 h-1.5 w-10 rounded-full bg-white/10" />
                    <div className="absolute -right-5 -bottom-6 h-20 w-20 rounded-full bg-cyan-300/10 blur-2xl" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute left-1/2 top-1/2" style={{ width: 0, height: 0, transformStyle: "preserve-3d", transform: `${layer(10).transform} translateZ(70px)` }}>
            <div style={{ position: "absolute", left: -114, top: -24, ...show(220) }}>
              <div style={{ animation: still ? "none" : "rhFloat 4.6s ease-in-out infinite" }}>
                <div className="rounded-full bg-white/10 p-1 shadow-[0_10px_24px_rgba(0,0,0,0.2)] backdrop-blur-[2px]" style={{ transform: "translateZ(30px)" }}>
                  <OperatorLogo code="jio" name="Jio" size={56} className="shadow-[0_8px_18px_rgba(0,0,0,0.18)]" />
                </div>
              </div>
            </div>
            <div style={{ position: "absolute", left: 56, top: -78, ...show(300) }}>
              <div style={{ animation: still ? "none" : "rhFloat 5.2s ease-in-out 0.6s infinite" }}>
                <div className="rounded-full bg-white/10 p-1 shadow-[0_10px_24px_rgba(0,0,0,0.2)] backdrop-blur-[2px]" style={{ transform: "translateZ(52px)" }}>
                  <OperatorLogo code="airtel" name="Airtel" size={56} className="shadow-[0_8px_18px_rgba(0,0,0,0.18)]" />
                </div>
              </div>
            </div>
            <div style={{ position: "absolute", left: 58, top: 58, ...show(380) }}>
              <div style={{ animation: still ? "none" : "rhFloat 4.2s ease-in-out 1s infinite" }}>
                <div className="rounded-full bg-white/10 p-1 shadow-[0_10px_24px_rgba(0,0,0,0.2)] backdrop-blur-[2px]" style={{ transform: "translateZ(18px)" }}>
                  <OperatorLogo code="bsnl" name="BSNL" size={56} className="shadow-[0_8px_18px_rgba(0,0,0,0.18)]" />
                </div>
              </div>
            </div>

            <div style={{ position: "absolute", left: -104, top: -92, ...show(260) }}>
              <div style={{ animation: still ? "none" : "rhCoinSpin 5.5s linear infinite" }}>
                <Coin size={40} />
              </div>
            </div>
            <div className="hidden sm:block" style={{ position: "absolute", left: 92, top: -12, ...show(340) }}>
              <div style={{ animation: still ? "none" : "rhCoinSpin 6.5s linear 0.8s infinite" }}>
                <Coin size={34} />
              </div>
            </div>
          </div>

          <div className="absolute left-[10%] top-[16%] h-2 w-2 rounded-full bg-cyan-100/90 shadow-[0_0_10px_rgba(165,243,252,0.9)]" style={{ ...layer(16), animation: still ? "none" : "rhTwinkle 2.8s ease-in-out infinite" }} />
          <div className="absolute right-[12%] top-[26%] h-1.5 w-1.5 rounded-full bg-white/90 shadow-[0_0_10px_rgba(255,255,255,0.9)]" style={{ ...layer(14), animation: still ? "none" : "rhTwinkle 3.4s ease-in-out 0.7s infinite" }} />
          <div className="absolute left-[22%] bottom-[18%] h-1.5 w-1.5 rounded-full bg-amber-100/90 shadow-[0_0_10px_rgba(253,230,138,0.9)]" style={{ ...layer(12), animation: still ? "none" : "rhTwinkle 3s ease-in-out 1.2s infinite" }} />
          <div className="absolute right-[24%] bottom-[24%] h-2 w-2 rounded-full bg-cyan-50/90 shadow-[0_0_10px_rgba(207,250,254,0.9)]" style={{ ...layer(18), animation: still ? "none" : "rhTwinkle 2.6s ease-in-out 0.3s infinite" }} />
        </div>
      </div>
    </div>
  );
}

function Coin({ size = 40 }) {
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff3a6_0%,#f6c84e_35%,#d9961e_100%)] shadow-[0_8px_16px_rgba(0,0,0,0.22)]" />
      <div className="absolute inset-[3px] rounded-full border border-[#ffe9a8]/80" />
      <div className="absolute inset-[7px] rounded-full border border-[#b87412]/35" />
      <div className="absolute inset-0 grid place-items-center text-[18px] font-extrabold text-[#8a5600]" style={{ fontSize: size * 0.48 }}>{"\u20B9"}</div>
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
  const [summaryLoading, setSummaryLoading] = useState(true);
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
    if (err?.status === 401) { try { await fetch("/api/auth/logout", { method: "POST" }); } catch {} clearClientSession(); window.location.assign(UTILITY_LOGIN_URL); return true; }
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

  const buildFilterParams = useCallback(() => {
    const q = new URLSearchParams();
    if (filters.status) q.set("status", filters.status);
    if (filters.operator) q.set("operator", filters.operator);
    if (filters.paymentMethod) q.set("paymentMethod", filters.paymentMethod);
    if (filters.range && filters.range !== "custom") q.set("range", filters.range);
    if (filters.range === "custom") { if (filters.from) q.set("from", filters.from); if (filters.to) q.set("to", filters.to); }
    if (debouncedQ) q.set("q", debouncedQ);
    return q;
  }, [filters.status, filters.operator, filters.paymentMethod, filters.range, filters.from, filters.to, debouncedQ]);

  const queryString = useCallback((p = 1, limitOverride) => {
    const q = buildFilterParams();
    q.set("page", String(p));
    q.set("limit", String(limitOverride || filters.limit || 10));
    if (filters.sort) q.set("sort", filters.sort);
    return q.toString();
  }, [buildFilterParams, filters.sort, filters.limit]);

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
    if (dateError) { setSummaryError(dateError); return; }
    summaryAbort.current?.abort(); const ctrl = new AbortController(); summaryAbort.current = ctrl;
    setSummaryLoading(true); setSummaryError("");
    try {
      const q = buildFilterParams();
      const data = await apiFetch(`/api/recharge/transactions/summary?${q.toString()}`, { signal: ctrl.signal });
      if (ctrl.signal.aborted) return;
      const s = data?.data || data || {};
      const totalAmountRaw = s.totalAmount ?? s.totalSuccessfulAmount;
      const successRaw = s.successCount;
      const failedRaw = s.failedCount;
      setSummary({
        totalAmount: Number(totalAmountRaw || 0),
        totalSuccessfulAmount: Number(totalAmountRaw || 0),
        successCount: Number(successRaw || 0),
        failedCount: Number(failedRaw || 0),
      });
    } catch (e) {
      if (e?.name === "AbortError" || ctrl.signal.aborted) return;
      if (!(await handleAuth(e))) setSummaryError(toErrorMessage(e?.data?.message || e?.message, "Unable to load summary."));
    } finally { if (!ctrl.signal.aborted) setSummaryLoading(false); }
  }, [buildFilterParams, dateError, handleAuth]);

  const summaryFilterKey = `${filters.status}|${filters.operator}|${filters.paymentMethod}|${filters.range}|${filters.from}|${filters.to}|${debouncedQ}`;
  const filterKey = `${summaryFilterKey}|${filters.sort}|${filters.limit}`;
  const listAnimKey = `${filterKey}|${filters.page}`;
  const lastFilterKey = useRef("");
  const lastSummaryKey = useRef("");
  useEffect(() => {
    if (lastSummaryKey.current !== summaryFilterKey) {
      lastSummaryKey.current = summaryFilterKey;
      loadSummary();
    }
  }, [summaryFilterKey, loadSummary]);
  useEffect(() => {
    if (lastFilterKey.current !== filterKey) {
      lastFilterKey.current = filterKey;
      if (filters.page !== 1) { setFilters((p) => ({ ...p, page: 1 })); return; }
      loadList(1);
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

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) router.back();
    else router.push("/service-payment/mobile-recharge");
  };

  const downloadReceipt = async (tx) => {
    const referenceId = tx?.referenceId;
    if (!referenceId || receiptLoading) return;
    setReceiptLoading(referenceId); setNotice("");
    let resStatus;
    let resContentType = "";
    const safeReason = (value, fallback) => {
      let reason = typeof value === "string" ? value.trim() : "";
      if (!reason) reason = fallback;
      if (reason.startsWith("%PDF")) reason = fallback;
      return reason.slice(0, 120);
    };
    try {
      const response = await fetch(`/api/recharge/transactions/${encodeURIComponent(referenceId)}/receipt`, {
        method: "GET",
        credentials: "include",
        headers: { Accept: "application/pdf" },
        cache: "no-store",
      });
      resStatus = response.status;
      resContentType = String(response.headers.get("content-type") || "");
      if (response.status === 401) { await handleAuth({ status: 401 }); return; }

      if (!response.ok) {
        const text = await response.text();
        let message = "";
        try {
          const parsed = JSON.parse(text);
          message = toErrorMessage(parsed?.message || parsed?.error || parsed, "");
        } catch {
          message = "";
        }
        console.error("[receipt-download]", { status: resStatus, contentType: resContentType });
        if (message) {
          setNotice(`Unable to download receipt: ${safeReason(message, `error ${response.status}`)}`);
        } else {
          setNotice(`Unable to download receipt (error ${response.status})`);
        }
        return;
      }

      const arrayBuffer = await response.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);
      const isPdf = bytes.length >= 4 && bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46;
      if (!isPdf) {
        console.error("[receipt-download]", { status: resStatus, contentType: resContentType });
        setNotice("Unable to download receipt: unexpected file");
        return;
      }

      const pdfBlob = new Blob([arrayBuffer], { type: "application/pdf" });
      const disposition = String(response.headers.get("content-disposition") || "");
      const match = disposition.match(/filename\*?=(?:UTF-8''|"?)([^";\n]+)/i);
      const fileName = match ? decodeURIComponent(match[1].replace(/"/g, "").trim()) : `finUnique-Receipt-${referenceId}.pdf`;
      const url = URL.createObjectURL(pdfBlob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName || `finUnique-Receipt-${referenceId}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (e) {
      const reason = !resStatus ? "network error" : safeReason(e?.message, "network error");
      console.error("[receipt-download]", { status: resStatus, contentType: resContentType });
      setNotice(`Unable to download receipt: ${reason}`);
    }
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
      const blob = await res.blob(); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = format === "xlsx" ? "finUnique-Recharge-History.xlsx" : "finUnique-Recharge-History.csv"; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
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
      <style>{`@keyframes rhFadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}@keyframes rhWaveDrift{0%{transform:translateX(0)}50%{transform:translateX(-3%)}100%{transform:translateX(0)}}@keyframes rhWaveDriftB{0%{transform:translateX(0)}50%{transform:translateX(2.5%)}100%{transform:translateX(0)}}@keyframes rhTitleUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}@keyframes rhPanelIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}@keyframes rhSpark{0%,100%{opacity:.45;transform:scale(.92)}50%{opacity:1;transform:scale(1)}}@keyframes rhRingPulse{0%,100%{transform:scale(1);opacity:.75}50%{transform:scale(1.06);opacity:1}}@keyframes rhFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}@keyframes rhCoinSpin{0%{transform:rotateY(0deg)}100%{transform:rotateY(360deg)}}@keyframes rhOrbitSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}@keyframes rhCheckPulse{0%,100%{transform:scale(1);box-shadow:0 0 0 0 rgba(16,185,129,0)}50%{transform:scale(1.05);box-shadow:0 0 0 10px rgba(16,185,129,.12)}}@keyframes rhCheckDraw{0%,8%{stroke-dashoffset:24;opacity:.35}18%,72%{stroke-dashoffset:0;opacity:1}88%,100%{stroke-dashoffset:0;opacity:.35}}@keyframes rhTwinkle{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:1;transform:scale(1.25)}}@keyframes rhLogoIn{from{opacity:0;transform:scale(.82)}to{opacity:1;transform:scale(1)}}.rh-page .pg-btn,.rh-page button[aria-label^="Page"],.rh-page nav[aria-label="Pagination"] button,.rh-page nav[aria-label="Pagination"] a{transition:transform .18s ease,background-color .18s ease,color .18s ease,border-color .18s ease,box-shadow .18s ease}.rh-page nav[aria-label="Pagination"] button:active,.rh-page nav[aria-label="Pagination"] a:active{transform:scale(.97)}@media (prefers-reduced-motion: reduce){.rh-page,.rh-page *,.rh-page *::before,.rh-page *::after{animation-duration:0.01ms!important;animation-iteration-count:1!important;transition-duration:0.01ms!important;scroll-behavior:auto!important}}`}</style>
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#042f52_0%,#0a5f86_45%,#0ea5b7_100%)] px-4 pb-20 pt-5 text-white sm:px-6 sm:pb-24 sm:pt-6">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 420" preserveAspectRatio="none">
            <defs>
              <linearGradient id="rhWaveA" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#67e8f9" stopOpacity="0.04" />
              </linearGradient>
              <linearGradient id="rhWaveB" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#a5f3fc" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <g style={{ animation: reducedMotion ? "none" : "rhWaveDrift 20s ease-in-out infinite", transformOrigin: "center" }}>
              <path d="M-40 280 C 180 220, 320 360, 560 300 C 800 240, 980 120, 1220 190 C 1360 230, 1440 210, 1520 180 L 1520 460 L -40 460 Z" fill="url(#rhWaveA)" />
            </g>
            <g style={{ animation: reducedMotion ? "none" : "rhWaveDriftB 20s ease-in-out infinite", transformOrigin: "center" }}>
              <path d="M-40 360 C 160 320, 360 400, 620 340 C 860 285, 1040 330, 1260 290 C 1380 268, 1460 300, 1520 285 L 1520 460 L -40 460 Z" fill="url(#rhWaveB)" />
            </g>
          </svg>
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-cyan-300/10 blur-3xl" />
          <div className="absolute right-[10%] top-8 h-48 w-48 rounded-full bg-sky-200/10 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-6xl">
          <button type="button" onClick={handleBack} className="relative z-10 inline-flex items-center gap-2 rounded-lg px-1 py-1 text-sm font-medium text-white/85 transition hover:text-white focus:outline-none focus:ring-2 focus:ring-white/40">
            <ArrowLeft size={16} /> Back
          </button>
          <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:items-end">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="shrink-0 self-center sm:self-start">
                <HeroIllustration reducedMotion={reducedMotion} />
              </div>
              <div className="min-w-0" style={{ animation: reducedMotion ? "none" : "rhTitleUp 700ms cubic-bezier(.2,.8,.2,1) both" }}>
                <p className="inline-flex flex-col items-start text-xs font-bold uppercase tracking-[0.18em] text-cyan-100/85">
                  <span>finUnique Payments</span>
                  <span className="mt-2 h-[2px] w-20 rounded-full bg-[linear-gradient(90deg,#fb923c_0%,#fbbf24_45%,rgba(251,191,36,0)_100%)]" />
                </p>
                <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Recharge History</h1>
                <p className="mt-2 max-w-xl text-sm text-cyan-50/85 sm:text-base">Your recent recharge transactions</p>
              </div>
            </div>
            <div className="relative min-w-0 rounded-[24px] border border-white/25 bg-white/[0.14] p-4 shadow-[0_12px_34px_rgba(2,20,35,0.18)] backdrop-blur-md sm:min-w-[540px] sm:p-5 lg:min-w-0 xl:min-w-[540px]" style={{ animation: reducedMotion ? "none" : "rhPanelIn 560ms cubic-bezier(.2,.8,.2,1) both" }}>
              <div className="pointer-events-none absolute -left-1 -top-1" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" style={{ animation: reducedMotion ? "none" : "rhSpark 2.8s ease-in-out infinite" }}>
                  <path d="M2 14L14 2" stroke="#fb923c" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M7 18L18 7" stroke="#fbbf24" strokeWidth="1.4" strokeLinecap="round" opacity="0.9" />
                  <path d="M1 8L8 1" stroke="#fdba74" strokeWidth="1.2" strokeLinecap="round" opacity="0.75" />
                </svg>
              </div>
              <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                <p className="text-[15px] font-bold tracking-tight text-white">Summary</p>
                <div className="flex items-center gap-2 sm:justify-end">
                  <p className="text-[11px] leading-4 text-white/75 sm:text-right">Based on current filters</p>
                  {summaryError ? <button type="button" onClick={() => loadSummary()} className="text-[11px] font-semibold text-white/95 underline underline-offset-2">Retry</button> : null}
                </div>
              </div>
              <RechargeHistorySummary summary={summary} loading={summaryLoading} error={summaryError} reducedMotion={reducedMotion} />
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
