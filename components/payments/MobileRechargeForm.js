"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { BarChart2, Calendar, ChevronDown, CheckCircle2, CircleUserRound, Clock3, Filter, Infinity, Loader2, LockKeyhole, Phone, Search, Star, X, XCircle } from "lucide-react";
import { clearClientSession, getClientSession } from "../auth/sessionClient";
import RechargeTypeTabs from "./RechargeTypeTabs";
import RecentRecharges from "./RecentRecharges";
import RechargeStatusScreen from "./RechargeStatusScreen";
import FavoriteNumbers from "./FavoriteNumbers";
import RechargeOffers from "./RechargeOffers";
import { POLL_MAX_MS, apiFetch, formatDate, formatINR, genIdempotencyKey, getVerifyRef, normalizeList, setVerifyRef, sortOperatorsByGuide, statusTone, toErrorMessage } from "./rechargeShared";

const CATEGORY_MAP = { Popular: "popular", Unlimited: "unlimited", Data: "data", Validity: "validity", Talktime: "talktime" };

export default function MobileRechargeForm({ slug = "mobile" }) {
  const router = useRouter();
  const [mode, setMode] = useState("Prepaid");
  const [mobile, setMobile] = useState("");
  const [operator, setOperator] = useState("");
  const [circle, setCircle] = useState("");
  const [amount, setAmount] = useState("");
  const [operators, setOperators] = useState([]);
  const [circles, setCircles] = useState([]);
  const [opsLoading, setOpsLoading] = useState(false);
  const [circlesLoading, setCirclesLoading] = useState(false);
  const [opsError, setOpsError] = useState("");
  const [circlesError, setCirclesError] = useState("");
  const [detecting, setDetecting] = useState(false);
  const [plansOpen, setPlansOpen] = useState(false);
  const [plans, setPlans] = useState([]);
  const [plansLoading, setPlansLoading] = useState(false);
  const [plansError, setPlansError] = useState("");
  const [activePlanTab, setActivePlanTab] = useState("Popular");
  const [selectedPlanId, setSelectedPlanId] = useState("");
  const [expandedPlanId, setExpandedPlanId] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [priceFilter, setPriceFilter] = useState("");
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [formError, setFormError] = useState("");
  const [step, setStep] = useState("form");
  const [submitting, setSubmitting] = useState(false);
  const [validating, setValidating] = useState(false);
  const [result, setResult] = useState(null);
  const [pollTimedOut, setPollTimedOut] = useState(false);
  const [checking, setChecking] = useState(false);
  const [recent, setRecent] = useState([]);
  const [recentLoading, setRecentLoading] = useState(false);
  const [recentError, setRecentError] = useState("");
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("wallet");
  const [walletBalance, setWalletBalance] = useState(null);
  const [walletBalanceLoading, setWalletBalanceLoading] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [showSignin, setShowSignin] = useState(false);
const [selectedOperatorCard, setSelectedOperatorCard] = useState("");
  const [session, setSession] = useState(null);
  const idempotencyRef = useRef("");
  const pollRef = useRef(null);
  const pollStartRef = useRef(0);
  const payInFlightRef = useRef(false);
  const detectAbortRef = useRef(null);
  const mountedRef = useRef(true);
  useEffect(() => { mountedRef.current = true; return () => { mountedRef.current = false; }; }, []);
  const operatorOptions = useMemo(() => (Array.isArray(operators)?operators:[]).map((o)=>({value:String(o.code||o.operatorCode||o.operator_code||o.id||o.name||"").trim(),label:String(o.name||o.operatorName||o.operator_name||o.code||o.operatorCode||"").trim(),raw:o})).filter((o)=>o.value && o.label), [operators]);
  const circleOptions = useMemo(() => (Array.isArray(circles)?circles:[]).map((c)=>({value:String(c.code||c.circleCode||c.circle_code||c.id||c.name||"").trim(),label:String(c.name||c.circleName||c.circle_name||c.code||c.circleCode||"").trim(),raw:c})).filter((c)=>c.value && c.label), [circles]);
  const selectedOperator = useMemo(() => operatorOptions.find((o)=>o.value===operator)||null, [operatorOptions,operator]);
  const selectedCircle = useMemo(() => circleOptions.find((c)=>c.value===circle)||null, [circleOptions,circle]);
  const handleAuthError = useCallback(async (err) => { if (err?.status === 401) { try { await fetch("/api/auth/logout", { method: "POST" }); } catch {} clearClientSession(); router.push(`/login?returnTo=/service-payment/${slug}`); return true; } return false; }, [router, slug]);
  const loadOperators = useCallback(async () => { setOpsLoading(true); setOpsError(""); try { const data = await apiFetch("/api/recharge/operators?type=mobile"); const list = normalizeList(data, ["data.operators","operators","data.data","data"]); const sorted = sortOperatorsByGuide(Array.isArray(list)?list:[], "mobile"); if (mountedRef.current) setOperators(sorted); } catch(e){ if(await handleAuthError(e)) return; if(mountedRef.current){ setOperators([]); setOpsError(toErrorMessage(e?.data?.message || e?.message, "Unable to load operators. Retry")); } } finally { if(mountedRef.current) setOpsLoading(false);} }, [handleAuthError]);
  const loadCircles = useCallback(async () => { setCirclesLoading(true); setCirclesError(""); try { const data = await apiFetch("/api/recharge/circles"); const list = normalizeList(data, ["data.circles","circles","data.data","data"]); if (mountedRef.current) setCircles(Array.isArray(list)?list:[]); } catch(e){ if(await handleAuthError(e)) return; if(mountedRef.current){ setCircles([]); setCirclesError(toErrorMessage(e?.data?.message || e?.message, "Unable to load circles. Retry")); } } finally { if(mountedRef.current) setCirclesLoading(false);} }, [handleAuthError]);
  const loadRecent = useCallback(async () => { setRecentLoading(true); setRecentError(""); try { const data = await apiFetch("/api/recharge/transactions?limit=3&page=1&type=mobile"); const items = normalizeList(data, ["data.items","items","data.transactions","transactions","data.data","data"]); if (mountedRef.current) setRecent(Array.isArray(items)?items:[]); } catch(e){ if(await handleAuthError(e)) return; if(mountedRef.current){ setRecent([]); setRecentError(toErrorMessage(e?.data?.message || e?.message, "Unable to load recent recharges.")); } } finally { if(mountedRef.current) setRecentLoading(false);} }, [handleAuthError]);
  const showError = useCallback((field) => Boolean(errors[field] && (submitAttempted || touched[field])), [errors, submitAttempted, touched]);
  const touchField = useCallback((field) => setTouched((p) => (p[field] ? p : { ...p, [field]: true })), []);
  useEffect(()=>{ getClientSession().then(setSession); },[]);
  const loadWalletBalance = useCallback(async () => {
    setWalletBalanceLoading(true);
    try {
      const data = await apiFetch("/api/wallet/balance");
      const d = data?.data || data || {};
      const bal = d.balance ?? d.walletBalance ?? d.eWallet ?? d.amount ?? d.availableBalance;
      if (mountedRef.current) setWalletBalance(Number.isFinite(Number(bal)) ? Number(bal) : null);
    } catch (e) { if (!(await handleAuthError(e)) && mountedRef.current) setWalletBalance(null); }
    finally { if (mountedRef.current) setWalletBalanceLoading(false); }
  }, [handleAuthError]);

  const loadPlans = useCallback(async () => {
    if (!operator) { setErrors((p) => ({ ...p, operator: "Select an operator to browse plans." })); return; }
    if (!(await requireSignin())) return;
    setSearchQuery(""); setPriceFilter(""); setSortBy("");
    setPlansOpen(true); setPlansLoading(true); setPlansError(""); setPlans([]);
    try {
      const op = selectedOperator?.raw || {};
      const opCode = op.code || op.operatorCode || operator;
      const ci = selectedCircle?.raw || {};
      const ciCode = ci.code || ci.circleCode || circle || "";
      const qs = new URLSearchParams({ operator: opCode });
      if (ciCode) qs.set("circle", ciCode);
      const cat = CATEGORY_MAP[activePlanTab];
      if (cat) qs.set("category", cat);
      if (searchQuery.trim()) qs.set("search", searchQuery.trim());
      if (priceFilter === "0-300") { qs.set("minPrice", "0"); qs.set("maxPrice", "300"); }
      else if (priceFilter === "301-500") { qs.set("minPrice", "301"); qs.set("maxPrice", "500"); }
      else if (priceFilter === "501-800") { qs.set("minPrice", "501"); qs.set("maxPrice", "800"); }
      else if (priceFilter === "800-plus") { qs.set("minPrice", "801"); }
      if (sortBy) qs.set("sort", sortBy);
      const data = await apiFetch(`/api/recharge/plans?${qs.toString()}`);
      const raw = data?.data?.plans || data?.plans || data?.data || [];
      let list = [];
      if (Array.isArray(raw)) list = raw;
      else if (raw && typeof raw === "object") {
        list = Object.entries(raw).flatMap(([c, arr]) => (Array.isArray(arr) ? arr : []).map((p) => ({ ...p, category: p.category || c })));
      }
      const norm = list.map((p, i) => ({ id: p.id || p.planId || String(i), amount: p.amount || p.price || p.rs || "", validity: p.validity || p.validityPeriod || "", data: p.data || p.dataBenefit || p.benefit || "", description: p.description || p.desc || p.shortDescription || "", category: p.category || p.planCategory || p.type || "Plans" }));
      setPlans(norm);
      const cats = [...new Set(norm.map((p) => p.category).filter(Boolean))];
      setActivePlanTab(cats[0] || "Popular");
    } catch (e) {
      if (!(await handleAuthError(e))) {
        const raw = String(e?.message || "");
        const isHtml = /<[a-z][\s>]/i.test(raw) || raw.includes("<!DOCTYPE") || raw.includes("<html");
        setPlansError(isHtml ? "Plans are not available right now. Please try again." : (raw || "Plans are not available right now. Please try again."));
      }
    } finally { setPlansLoading(false); }
  }, [operator, selectedOperator, selectedCircle, circle, activePlanTab, searchQuery, priceFilter, sortBy, setPlansOpen, setPlansLoading, setPlansError, setPlans, setActivePlanTab, handleAuthError]);
  useEffect(()=>{ loadOperators(); loadCircles(); loadRecent(); loadWalletBalance(); },[loadOperators,loadCircles,loadRecent,loadWalletBalance]);

  // Auto-load plans when operator and circle are both selected so we can validate amounts
  useEffect(() => {
    if (operator && circle && !plansLoading && !plansError && plans.length === 0) {
      loadPlans();
    }
  }, [operator, circle, plansLoading, plansError, plans.length, loadPlans]);
  useEffect(()=>{
    if (typeof window === "undefined") return;
    const sp = new URLSearchParams(window.location.search);
    const num = sp.get("number") || sp.get("mobile") || ""; const op = sp.get("operator") || sp.get("operatorCode") || ""; const ci = sp.get("circle") || sp.get("circleCode") || ""; const am = sp.get("amount") || ""; const rt = sp.get("rtype") || sp.get("type") || "";
    if (num) setMobile(num.replace(/\D/g,"").slice(-10));
    if (op) setOperator(op);
    if (ci) setCircle(ci);
    if (am) setAmount(String(am).replace(/\D/g,"").slice(0,6));
    if (rt && ["prepaid","postpaid"].includes(rt.toLowerCase())) setMode(rt.toLowerCase()==="postpaid"?"Postpaid":"Prepaid");
  }, []);
  useEffect(()=>{ if(!plansOpen) return undefined; const onEsc=(e)=>e.key==="Escape"&&setPlansOpen(false); document.addEventListener("keydown",onEsc); document.body.style.overflow="hidden"; return ()=>{document.removeEventListener("keydown",onEsc); document.body.style.overflow="";}; },[plansOpen]);
  useEffect(()=>()=>{ if(pollRef.current) clearInterval(pollRef.current); if(detectAbortRef.current) detectAbortRef.current.abort(); },[]);
  const validateMobile = (v) => /^[6-9]\d{9}$/.test(v);

  const requireSignin = async () => {
    let cur = session; if (!cur) { cur = await getClientSession(); setSession(cur); }
    if (!cur?.authenticated) { setShowSignin(true); return false; }
    return true;
  };

  useEffect(() => {
    if (!validateMobile(mobile)) return;
    let cancelled = false;
    const ctrl = new AbortController();
    detectAbortRef.current = ctrl;
    setDetecting(true);
    apiFetch(`/api/recharge/mobile/detect?number=${mobile}`, { signal: ctrl.signal })
      .then((data) => {
        if (cancelled) return;
        const d = data?.data || data || {};
        const opCode = d.operatorCode || d.operator_code || d.operator?.code || d.operator || "";
        const opName = d.operatorName || d.operator_name || d.operator?.name || "";
        const ciCode = d.circleCode || d.circle_code || d.circle?.code || d.circle || "";
        const ciName = d.circleName || d.circle_name || d.circle?.name || "";
        if (opCode || opName) {
          const match = operatorOptions.find((o) => o.value.toLowerCase() === String(opCode).toLowerCase() || o.label.toLowerCase() === String(opName).toLowerCase());
          if (match) setOperator(match.value);
        }
        if (ciCode || ciName) {
          const match = circleOptions.find((c) => c.value.toLowerCase() === String(ciCode).toLowerCase() || c.label.toLowerCase() === String(ciName).toLowerCase());
          if (match) setCircle(match.value);
        }
      })
      .catch((e) => { if (e?.name !== "AbortError") {/* detect optional */} })
      .finally(() => { if (!cancelled) setDetecting(false); });
    return () => { cancelled = true; ctrl.abort(); };
  }, [mobile, operatorOptions, circleOptions]);

  const fieldError = (field, value) => {
    if (field === "mobile") {
      if (!value) return "Mobile number is required.";
      if (!/^[6-9]/.test(value)) return "Please enter a valid 10 digit mobile number.";
      if (!validateMobile(value)) return "Please enter a valid 10 digit mobile number.";
    }
    if (field === "operator" && !value) return "Operator is required.";
    if (field === "circle" && !value) return "Circle is required.";
    if (field === "amount") {
      if (!value) return "Please enter an amount or select a plan from Browse Plans.";
      const num = Number(value);
      if (!Number.isFinite(num) || num <= 0) return "Please enter a valid amount.";
      if (num < 1 || num > 10000) return "Amount must be between ₹1 and ₹10000.";
    }
    return "";
  };
  const setFieldError = (field, value) => setErrors((p) => ({ ...p, [field]: fieldError(field, value) }));
  const onMobileChange = (v) => {
    const digits = v.replace(/\D/g, "").slice(0, 10);
    setMobile(digits);
    if (touched.mobile || submitAttempted) setFieldError("mobile", digits);
  };
  const onMobileBlur = () => { touchField("mobile"); setFieldError("mobile", mobile); };
  const onAmountChange = (v) => {
    const digits = v.replace(/\D/g, "").slice(0, 6);
    setAmount(digits);
    setErrors((p) => ({ ...p, amount: "" }));
  };
  const onAmountBlur = () => { touchField("amount"); setFieldError("amount", amount); validatePlanAmount(); };
  const onOperatorChange = (v) => {
    setOperator(v);
    setSelectedOperatorCard(v);
    setAmount("");
    setSelectedPlanId("");
    setSelectedOffer(null);
    setErrors((p) => ({ ...p, operator: "", amount: "" }));
    if (touched.operator || submitAttempted) setFieldError("operator", v);
  };
  const onOperatorBlur = () => { touchField("operator"); setFieldError("operator", operator); };
  const onCircleChange = (v) => { setCircle(v); setErrors((p) => ({ ...p, circle: "" })); if (touched.circle || submitAttempted) setFieldError("circle", v); };
  const onCircleBlur = () => { touchField("circle"); setFieldError("circle", circle); };

  const validityDays = useCallback((v) => { const m = String(v || "").match(/\d+/); return m ? Number(m[0]) : 0; }, []);

  const amountIsValidPlan = useMemo(() => {
    const amt = Number(amount);
    if (!Number.isFinite(amt) || amt <= 0) return false;
    if (plans.length === 0) return true; // cannot validate until plans are loaded
    return plans.some((p) => Number(p.amount || 0) === amt);
  }, [amount, plans]);

  const validatePlanAmount = useCallback(() => {
    const amt = Number(amount);
    if (!Number.isFinite(amt) || amt <= 0 || plans.length === 0) return;
    const hasPlan = plans.some((p) => Number(p.amount || 0) === amt);
    if (!hasPlan) setErrors((p) => ({ ...p, amount: "Please select a plan from Browse Plans." }));
    else setErrors((p) => ({ ...p, amount: p.amount || "" }));
  }, [amount, plans]);
  const badgeMap = useMemo(() => {
    const map = new Map();
    let best = null; let bestScore = -1;
    plans.forEach((p) => {
      const price = Number(p.amount || 0);
      const score = price > 0 ? validityDays(p.validity) / price : 0;
      if (score > bestScore) { bestScore = score; best = p; }
    });
    plans.forEach((p) => {
      let badge = null;
      if (String(p.category || "").toLowerCase() === "popular") badge = { text: "Most Popular", color: "bg-green-100 text-green-700" };
      else if (best && String(p.id) === String(best.id) && bestScore > 0) badge = { text: "Best Value", color: "bg-purple-100 text-purple-700" };
      map.set(String(p.id), badge);
    });
    return map;
  }, [plans, validityDays]);
  const visiblePlans = useMemo(() => {
    let list = plans.filter((p) => !activePlanTab || String(p.category || "").toLowerCase() === CATEGORY_MAP[activePlanTab]?.toLowerCase() || String(p.category || "").toLowerCase() === activePlanTab.toLowerCase());
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter((p) => [p.amount, p.validity, p.data, p.calling, p.sms, p.description, p.category].join(" ").toLowerCase().includes(q));
    }
    if (priceFilter) {
      let lo, hi;
      if (priceFilter === "0-300") { lo = 0; hi = 300; }
      else if (priceFilter === "301-500") { lo = 301; hi = 500; }
      else if (priceFilter === "501-800") { lo = 501; hi = 800; }
      else if (priceFilter === "800-plus") { lo = 801; hi = Infinity; }
      list = list.filter((p) => { const pr = Number(p.amount || 0); return pr >= lo && pr <= hi; });
    }
    if (sortBy === "price_asc") list = [...list].sort((a, b) => Number(a.amount || 0) - Number(b.amount || 0));
    if (sortBy === "price_desc") list = [...list].sort((a, b) => Number(b.amount || 0) - Number(a.amount || 0));
    return list;
  }, [plans, activePlanTab, searchQuery, priceFilter, sortBy]);

  const validateForm = () => {
    const e = {
      mobile: fieldError("mobile", mobile),
      operator: fieldError("operator", operator),
      circle: fieldError("circle", circle),
      amount: fieldError("amount", amount),
    };
    // Plan rule: amount must match a plan from Browse Plans
    if (!e.amount) {
      const amt = Number(amount);
      if (Number.isFinite(amt) && amt > 0 && plans.length > 0) {
        const hasPlan = plans.some((p) => Number(p.amount || 0) === amt);
        if (!hasPlan) e.amount = "Please select a plan from Browse Plans.";
      }
    }
    setErrors(e);
    return !Object.values(e).some(Boolean);
  };

  const doValidateAndReview = async (e) => {
    e.preventDefault();
    setFormError("");
    setSubmitAttempted(true);
    setTouched({ mobile: true, operator: true, circle: true, amount: true });
    if (!validateForm()) return;
    if (!(await requireSignin())) return;

    setValidating(true);
    try {
      const op = selectedOperator?.raw || {};
      await apiFetch("/api/recharge/mobile/validate", {
        method: "POST",
        body: { mobileNumber: mobile, operator: op.code || op.name || operator, operatorCode: op.code || operator, circle: selectedCircle?.raw?.code || selectedCircle?.raw?.name || circle, amount: Number(amount), type: mode.toLowerCase() },
      });
      idempotencyRef.current = genIdempotencyKey();
      setStep("review");
    } catch (err) {
      if (await handleAuthError(err)) return;
      const isNetworkErr = !err?.status || err?.status === 0 || err instanceof TypeError;
      if (isNetworkErr) {
        setFormError("Please check your internet connection and try again.");
        setValidating(false);
        return;
      }
      if (err?.status >= 500) {
        setFormError("Something went wrong. Please try again.");
        setValidating(false);
        return;
      }
      const msg = toErrorMessage(err?.data?.message || err?.data?.error || err?.message, "Validation failed.");
      if (err?.status === 400 || err?.status === 422) {
        const lower = String(msg).toLowerCase();
        const fieldErr = {};
        if (lower.includes("mobile") || lower.includes("number")) fieldErr.mobile = msg;
        else if (lower.includes("operator")) fieldErr.operator = msg;
        else if (lower.includes("circle")) fieldErr.circle = msg;
        else if (lower.includes("amount")) fieldErr.amount = msg;
        else setFormError(msg);
        if (Object.keys(fieldErr).length) setErrors((p) => ({ ...p, ...fieldErr }));
      } else if (err?.status === 503) {
        setFormError("Recharge service is temporarily unavailable. Please try again.");
      } else {
        setFormError(msg);
      }
    } finally { setValidating(false); }
  };

  const stopPolling = () => { if (pollRef.current) { clearInterval(pollRef.current); pollRef.current = null; } };

  const pollStatus = useCallback(async (referenceId) => {
    if (!referenceId) return;
    stopPolling();
    pollStartRef.current = Date.now();
    setPollTimedOut(false);
    const tick = async () => {
      if (Date.now() - pollStartRef.current > POLL_MAX_MS) { stopPolling(); setPollTimedOut(true); return; }
      try {
        const data = await apiFetch(`/api/recharge/transactions/${encodeURIComponent(referenceId)}/status`);
        const tx = data?.data || data;
        const st = String(tx?.status || "").toLowerCase();
        if (st && st !== "pending" && st !== "initiated") {
          stopPolling();
          setVerifying(false);
          setVerifyRef(slug, "");
          setResult((prev) => ({ ...(prev || {}), ...tx, status: tx.status }));
          loadRecent();
          loadWalletBalance();
        }
      } catch (e) { if (await handleAuthError(e)) stopPolling(); }
    };
    await tick();
    pollRef.current = setInterval(tick, 3000);
  }, [handleAuthError, loadRecent]);

  const pollGateway = useCallback(async (referenceId) => {
    if (!referenceId) return;
    stopPolling(); setVerifying(true); pollStartRef.current = Date.now(); setPollTimedOut(false);
    let paymentConfirmed = false;
    const tick = async () => {
      if (Date.now() - pollStartRef.current > POLL_MAX_MS) { stopPolling(); setPollTimedOut(true); setVerifying(false); return; }
      try {
        if (!paymentConfirmed) {
          const ps = await apiFetch(`/api/recharge/transactions/${encodeURIComponent(referenceId)}/payment-status`).catch(() => null);
          const pay = ps?.data || ps || {};
          const paymentStatusRaw = String(pay.paymentStatus || "").toLowerCase();
          const paymentStatus = ["paid","pending","failed","expired"].includes(paymentStatusRaw) ? paymentStatusRaw : "pending";
          const rechargeStatus = String(pay.rechargeStatus || "").toLowerCase();
          setResult((prev) => ({ ...(prev || {}), ...pay, status: prev?.status || (rechargeStatus || "initiated"), paymentStatus }));
          if (["failed","expired"].includes(paymentStatus)) { stopPolling(); setVerifying(false); setResult((prev)=>({ ...(prev||{}), status:"failed", paymentStatus, failureReason: pay.failureReason || prev?.failureReason || "Payment failed." })); setVerifyRef(slug, ""); loadRecent(); return; }
          if (paymentStatus === "paid") {
            paymentConfirmed = true;
            if (rechargeStatus && rechargeStatus !== "pending" && rechargeStatus !== "initiated") { stopPolling(); setVerifying(false); setVerifyRef(slug, ""); setResult((prev)=>({ ...(prev||{}), ...pay, status: rechargeStatus, paymentStatus: "paid" })); loadRecent(); loadWalletBalance(); return; }
            setResult((prev)=>({ ...(prev||{}), paymentStatus: "paid", status: rechargeStatus && rechargeStatus !== "initiated" ? rechargeStatus : (prev?.status === "initiated" ? "pending" : prev?.status || "pending") }));
          }
        } else {
          const st = await apiFetch(`/api/recharge/transactions/${encodeURIComponent(referenceId)}/status`).catch(() => null);
          const tx = st?.data || st || {};
          const rechargeStatus = String(tx.status || "").toLowerCase();
          if (rechargeStatus) setResult((prev)=>({ ...(prev||{}), ...tx, paymentStatus: "paid", status: tx.status || prev?.status }));
          if (rechargeStatus && rechargeStatus !== "pending" && rechargeStatus !== "initiated") { stopPolling(); setVerifying(false); setVerifyRef(slug, ""); loadRecent(); loadWalletBalance(); return; }
        }
      } catch (e) { if (await handleAuthError(e)) { stopPolling(); setVerifying(false); } }
    };
    await tick(); pollRef.current = setInterval(tick, 3000);
  }, [handleAuthError, loadRecent, loadWalletBalance, slug]);

  useEffect(() => {
    // On refresh, ref may linger in sessionStorage only - clear it and show normal form
    const sp = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "");
    const urlRef = sp.get("verifyRef") || sp.get("ref") || "";
    if (!urlRef) {
      // No ref in URL: clear any session-only ref on refresh, show normal form
      if (typeof window !== "undefined") sessionStorage.removeItem(`recharge_verify_${slug}`);
      return;
    }
    // Ref in URL: user just came back from payment - show status once, then strip ref from URL
    let cancelled = false;
    (async () => {
      try {
        const [sRes, dRes, pRes] = await Promise.all([apiFetch(`/api/recharge/transactions/${encodeURIComponent(urlRef)}/status`).catch(()=>null), apiFetch(`/api/recharge/transactions/${encodeURIComponent(urlRef)}`).catch(()=>null), apiFetch(`/api/recharge/transactions/${encodeURIComponent(urlRef)}/payment-status`).catch(()=>null)]);
        const tx = { ...(dRes?.data || dRes || {}), ...(sRes?.data || sRes || {}), ...(pRes?.data || pRes || {}) };
        if (cancelled) return;
        const method = String(tx.paymentMethod || "wallet").toLowerCase();
        const psRaw = String(tx.paymentStatus || "").toLowerCase();
        const paymentStatus = ["paid","pending","failed","expired"].includes(psRaw) ? psRaw : (["upi","card","netbanking"].includes(method) ? "pending" : "paid");
        setStep("result"); setResult((r) => ({ ...(r||{}), ...tx, referenceId: urlRef, paymentStatus }));
        const st = String(tx.status || "").toLowerCase();
        const done = (st && st !== "pending" && st !== "initiated") || ["failed","expired"].includes(paymentStatus);
        if (done) { setVerifyRef(slug, ""); setVerifying(false); loadRecent(); }
        else if (["upi","card","netbanking"].includes(method)) { pollGateway(urlRef); }
        else { pollStatus(urlRef); }
        // Strip ref from URL so a refresh shows the normal form, not the status screen again
        if (typeof window !== "undefined" && window.history.replaceState) {
          const newSp = new URLSearchParams(window.location.search);
          newSp.delete("verifyRef"); newSp.delete("ref");
          window.history.replaceState(null, "", `${window.location.pathname}${newSp.toString() ? "?" + newSp.toString() : ""}`);
        }
      } catch { if (!cancelled) { setStep("result"); setResult((r)=>r?.referenceId?r:{ referenceId: urlRef, status:"pending", paymentStatus: "pending", paymentMethod: "upi" }); pollGateway(urlRef); if (typeof window !== "undefined" && window.history.replaceState) { const newSp = new URLSearchParams(window.location.search); newSp.delete("verifyRef"); newSp.delete("ref"); window.history.replaceState(null, "", `${window.location.pathname}${newSp.toString() ? "?" + newSp.toString() : ""}`); } } }
    })();
    return () => { cancelled = true; };
  }, [pollGateway, pollStatus, slug, loadRecent]);

  const tiltMove = (e) => {
    const el = e.currentTarget;
    if (el.dataset.disabled === "true") return;
    if (typeof window === "undefined" || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 12).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 12).toFixed(2)}deg`);
  };
  const tiltLeave = (e) => { e.currentTarget.style.setProperty("--rx", "0deg"); e.currentTarget.style.setProperty("--ry", "0deg"); };

  const doPay = async () => {
    if (payInFlightRef.current) return;
    if (!(await requireSignin())) return;
    if (paymentMethod === "wallet" && walletBalance !== null && Number(walletBalance) < Number(amount)) { setFormError("INSUFFICIENT_BALANCE"); return; }
    payInFlightRef.current = true;
    setSubmitting(true);
    setFormError("");
    try {
      const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5005";
      const op = selectedOperator?.raw || {};
      const data = await apiFetch(`${API_BASE}/api/recharge/mobile/pay`, {
        method: "POST",
        headers: { "Idempotency-Key": idempotencyRef.current || genIdempotencyKey() },
        body: { mobileNumber: mobile, operator: op.code || op.name || operator, operatorCode: op.code || operator, circle: selectedCircle?.raw?.code || selectedCircle?.raw?.name || circle, amount: Number(amount), type: mode.toLowerCase(), idempotencyKey: idempotencyRef.current, offerCode: selectedOffer?.code || undefined, paymentMethod },
      });
      const tx = data?.data || data;
      setResult(tx);
      const st = String(tx?.status || "").toLowerCase();
      const ps = String(tx?.paymentStatus || "").toLowerCase();
      if (paymentMethod !== "wallet") {
        const normalizedPs = ["paid", "pending", "failed", "expired"].includes(ps) ? ps : "pending";
        const refId = String(tx?.referenceId || tx?.reference_id || "").trim();
        setResult((prev) => ({ ...(prev || {}), ...tx, referenceId: refId || tx?.referenceId, paymentStatus: normalizedPs }));
        if (refId) setVerifyRef(slug, refId);
        const link = tx.paymentLink || tx.paymentUrl || tx.url || tx?.data?.paymentLink || tx?.data?.paymentUrl;
        const isMock = process.env.NEXT_PUBLIC_PAYMENT_MODE === "mock";
        const isInternalMockLink = typeof link === "string" && link.startsWith("/mock-gateway/");
        if (link && !isInternalMockLink && typeof window !== "undefined") { window.location.assign(String(link)); return; }
        if (isMock && typeof window !== "undefined") {
          if (!refId) { setFormError("Unable to start test payment. Please try again."); return; }
          const returnTo = window.location.pathname + window.location.search;
          router.push(`/payment/test-checkout?ref=${encodeURIComponent(refId)}&returnTo=${encodeURIComponent(returnTo)}`);
          return;
        }
        if (refId) {
          // Go straight to checkout page for gateway payments (no intermediate status flash)
          const returnTo = window.location.pathname + window.location.search;
          router.push(`/payment/test-checkout?ref=${encodeURIComponent(refId)}&returnTo=${encodeURIComponent(returnTo)}`);
          return;
        }
        setFormError("Unable to start payment. Please try again.");
      } else if (["pending", "initiated"].includes(st)) { setResult((prev) => ({ ...(prev || {}), ...tx, paymentStatus: "paid" })); pollStatus(tx.referenceId); }
      else { setResult((prev) => ({ ...(prev || {}), ...tx, paymentStatus: "paid" })); loadRecent(); loadWalletBalance(); }
    } catch (err) {
      if (await handleAuthError(err)) return;
      const isNetwork = err instanceof TypeError || /failed to fetch|networkerror|network request failed|load failed|abort/i.test(String(err?.message || ""));
      if (isNetwork) { setFormError("Please check your internet connection and try again."); return; }
      if (err?.status >= 500) { setFormError("Something went wrong on the server. Please try again."); return; }
      const msg = err?.data?.message || err?.data?.error || err?.message;
      const safeMsg = typeof msg === "string" && msg.trim() ? msg : "Something went wrong. Please try again.";
      if (err?.status === 400 && String(safeMsg).toLowerCase().includes("insufficient")) {
        setFormError("INSUFFICIENT_BALANCE");
      } else if (err?.status === 409 || String(safeMsg).toLowerCase().includes("duplicate")) {
        const tx = err?.data?.data || err?.data;
        if (tx?.referenceId) { setResult(tx); setStep("result"); loadRecent(); }
        else setFormError("This recharge request was already submitted. Please check recent recharges.");
      } else {
        setFormError(safeMsg);
      }
    } finally { payInFlightRef.current = false; setSubmitting(false); }
  };

  useEffect(() => { if (step !== "result") { stopPolling(); setVerifying(false); } }, [step]);
  useEffect(() => { if (step === "result" && result?.status) { const s=String(result.status).toLowerCase(); if (s && s!=="pending" && s!=="initiated") setVerifyRef(slug, ""); } }, [step, result?.status, slug]);

  const refillFromRecent = (tx) => {
    const m = String(tx.mobileNumber || tx.mobile || "").replace(/\D/g, "").slice(-10);
    if (m) setMobile(m);
    if (tx.operator) {
      const match = operatorOptions.find((o) => o.label.toLowerCase() === String(tx.operator).toLowerCase() || o.value.toLowerCase() === String(tx.operator).toLowerCase() || String(tx.operatorCode||"").toLowerCase()===o.value.toLowerCase());
      if (match) setOperator(match.value); else setOperator(tx.operatorCode || tx.operator);
    }
    if (tx.circle) {
      const match = circleOptions.find((c) => c.label.toLowerCase() === String(tx.circle).toLowerCase() || c.value.toLowerCase() === String(tx.circle).toLowerCase());
      if (match) setCircle(match.value);
    }
    if (tx.amount) setAmount(String(Math.round(Number(tx.amount))));
    if (tx.type) setMode(String(tx.type).toLowerCase() === "postpaid" ? "Postpaid" : "Prepaid");
    setStep("form"); setResult(null); setFormError(""); setErrors({});
    document.getElementById("recharge-form-card")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const startFreshForm = () => { stopPolling(); setVerifying(false); setVerifyRef(slug, ""); setStep("form"); setResult(null); setFormError(""); setErrors({}); setTouched({}); setSubmitAttempted(false); setMobile(""); setAmount(""); setOperator(""); setCircle(""); setSelectedOffer(null); setPaymentMethod("wallet"); idempotencyRef.current=""; setPollTimedOut(false); loadRecent(); loadWalletBalance(); document.getElementById("recharge-form-card")?.scrollIntoView({ behavior: "smooth", block: "start" }); };
  const tryAgain = () => {
    stopPolling();
    setVerifying(false);
    setPollTimedOut(false);
    setChecking(false);
    setVerifyRef(slug, "");
    setResult(null);
    setFormError("");
    setSubmitAttempted(false);
    idempotencyRef.current = genIdempotencyKey();
    setStep("review");
  };

  const checkStatusNow = async () => {
    const ref = result?.referenceId; if (!ref) return;
    setChecking(true);
    try {
      const isGateway = ["upi","card","netbanking"].includes(String(result?.paymentMethod || "wallet").toLowerCase());
      if (isGateway) {
        const [ps, st] = await Promise.all([apiFetch(`/api/recharge/transactions/${encodeURIComponent(ref)}/payment-status`).catch(() => null), apiFetch(`/api/recharge/transactions/${encodeURIComponent(ref)}/status`).catch(() => null)]);
        const pay = ps?.data || ps || {}; const tx = st?.data || st || {};
        const rechargeStatus = String(tx.status || pay.rechargeStatus || "").toLowerCase();
        const paymentStatus = ["paid","pending","failed","expired"].includes(String(pay.paymentStatus || tx.paymentStatus || "").toLowerCase()) ? String(pay.paymentStatus || tx.paymentStatus || "").toLowerCase() : "pending";
        if (["failed","expired"].includes(paymentStatus)) { stopPolling(); setVerifying(false); setVerifyRef(slug, ""); setResult((p)=>({ ...(p||{}), ...tx, ...pay, status: rechargeStatus || "failed", paymentStatus })); loadRecent(); loadWalletBalance(); }
        else if (paymentStatus === "paid" && rechargeStatus && rechargeStatus !== "pending" && rechargeStatus !== "initiated") { stopPolling(); setVerifying(false); setVerifyRef(slug, ""); setResult((p)=>({ ...(p||{}), ...tx, ...pay, status: tx.status || rechargeStatus, paymentStatus: "paid" })); loadRecent(); loadWalletBalance(); }
        else setResult((p)=>({ ...(p||{}), ...tx, ...pay, paymentStatus, status: tx.status || p?.status || (paymentStatus === "paid" ? "pending" : "initiated") }));
      } else {
        const data = await apiFetch(`/api/recharge/transactions/${encodeURIComponent(ref)}/status`);
        const tx = data?.data || data; const st = String(tx?.status || "").toLowerCase();
        if (st && st !== "pending" && st !== "initiated") { stopPolling(); setVerifying(false); setVerifyRef(slug, ""); setResult((p)=>({ ...(p||{}), ...tx, status: tx.status, paymentStatus: "paid" })); loadRecent(); loadWalletBalance(); }
        else setResult((p)=>({ ...(p||{}), ...tx, paymentStatus: "paid" }));
      }
    } catch (e) { await handleAuthError(e); }
    finally { setChecking(false); }
  };
 
  const resetAll = startFreshForm;

  const rawStatus = String(result?.status || "").toLowerCase();
  const isPending = rawStatus === "pending" || rawStatus === "initiated";
  const isSuccess = rawStatus === "success";
  const isRefunded = rawStatus === "refunded";
  const isFailed = !isPending && !isSuccess; // any unknown/old final treated as final failed/refunded by status
  const status = rawStatus;

  return (
    <>
      <div id="recharge-form-card" className="w-full max-w-[450px] rounded-[22px] border border-[#d9edf2] bg-white p-5 shadow-[0_16px_38px_rgba(12,61,76,0.12)] sm:p-6 lg:max-w-none lg:p-7">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#026381]">SaveDost Payments</p>
          <Image src="/image/bharat-logo.webp" alt="Bharat Connect" width={1280} height={512} className="h-auto w-20 shrink-0 object-contain sm:w-24" />
        </div>
        <h1 className="mt-2 text-xl font-extrabold tracking-tight text-[#0C3D4C]">
          {step === "review" ? "Review Recharge" : step === "result" ? "Recharge Status" : "Recharge or Pay Mobile Bill"}
        </h1>
        <p className="mt-1 text-sm text-slate-500">Recharge your phone and TV in a few taps.</p>
        <RechargeTypeTabs active="mobile" />

        {step === "form" && (
          <>
            <div className="mt-4 flex gap-5">
              {["Prepaid", "Postpaid"].map((item) => (
                <label key={item} htmlFor={`mobile-mode-${item}`} className="native-choice-label flex items-center gap-2 text-sm text-slate-700">
                  <input id={`mobile-mode-${item}`} type="radio" name="mobile-mode" value={item} checked={mode === item} onChange={() => setMode(item)} className="native-choice" />
                  <span>{item}</span>
                </label>
              ))}
            </div>

            <form className="mt-5 space-y-4" onSubmit={doValidateAndReview}>
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-slate-500">Mobile Number</span>
                <FavoriteNumbers type="mobile" number={mobile} operatorCode={selectedOperator?.raw?.code || selectedOperator?.value || operator} circleCode={selectedCircle?.raw?.code || selectedCircle?.value || circle} onAuthError={handleAuthError} onSelect={(f)=>{ const n=String(f.number||"").replace(/\D/g,"").slice(-10); if(n){setMobile(n); if(touched.mobile||submitAttempted) setFieldError("mobile",n);} if(f.operatorCode){ const m=operatorOptions.find((o)=>o.value.toLowerCase()===String(f.operatorCode).toLowerCase()||String(o.raw?.code||"").toLowerCase()===String(f.operatorCode).toLowerCase()); if(m) setOperator(m.value);} if(f.circleCode){ const c=circleOptions.find((x)=>x.value.toLowerCase()===String(f.circleCode).toLowerCase()||String(x.raw?.code||"").toLowerCase()===String(f.circleCode).toLowerCase()); if(c) setCircle(c.value);} }} />
                <div className="relative">
                  <input id="mobile-number" name="mobileNumber" type="text" inputMode="numeric" maxLength={10} placeholder="Enter 10-digit mobile number" value={mobile} onChange={(e) => onMobileChange(e.target.value)} onBlur={onMobileBlur} onFocus={requireSignin}
                    className={`h-12 w-full rounded-xl border px-[14px] text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-2 ${showError("mobile") ? "border-red-400 bg-red-50/30 focus:border-red-400 focus:ring-red-100" : "border-[#cfe5eb] bg-[#f7fafb] focus:border-[#00a8e8] focus:ring-[#00a8e8]/15"}`} />
                  {detecting && <Loader2 size={16} className="absolute right-3 top-1/2 -translate-y-1/2 animate-spin text-[#026381]" />}
                </div>
                {showError("mobile") ? <p className="mt-1 text-[11px] text-red-600">{errors.mobile}</p> : null}
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-slate-500">Operator</span>
                <div className="native-select-wrap">
                  <select id="mobile-operator" value={operator} onChange={(e) => onOperatorChange(e.target.value)} onBlur={onOperatorBlur} disabled={opsLoading}
                    className={`h-12 w-full rounded-xl border px-[14px] text-sm text-slate-700 outline-none transition focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-100 ${showError("operator") ? "border-red-400 bg-red-50/30 focus:border-red-400 focus:ring-red-100" : "border-[#cfe5eb] bg-[#f7fafb] focus:border-[#00a8e8] focus:ring-[#00a8e8]/15"}`}>
                    <option value="">{opsLoading ? "Loading..." : "Select operator"}</option>
                    {operatorOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </div>
                {showError("operator") ? <p className="mt-1 text-[11px] text-red-600">{errors.operator}</p> : null}
                {!opsLoading && opsError ? (
                  <div className="mt-1 flex items-center gap-2 text-[11px] text-red-600">
                    <span>Unable to load operators. Retry</span>
                    <button type="button" onClick={loadOperators} className="font-semibold text-[#026381] underline">Retry</button>
                  </div>
                ) : null}
                {!opsLoading && !opsError && operatorOptions.length === 0 ? <p className="mt-1 text-[11px] text-slate-500">No operators available.</p> : null}
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-slate-500">Circle</span>
                <div className="native-select-wrap">
                  <select id="mobile-circle" value={circle} onChange={(e) => onCircleChange(e.target.value)} onBlur={onCircleBlur} disabled={circlesLoading}
                    className={`h-12 w-full rounded-xl border px-[14px] text-sm text-slate-700 outline-none transition focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-100 ${showError("circle") ? "border-red-400 bg-red-50/30 focus:border-red-400 focus:ring-red-100" : "border-[#cfe5eb] bg-[#f7fafb] focus:border-[#00a8e8] focus:ring-[#00a8e8]/15"}`}>
                    <option value="">{circlesLoading ? "Loading..." : "Select circle"}</option>
                    {circleOptions.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
                  </select>
                </div>
                {showError("circle") ? <p className="mt-1 text-[11px] text-red-600">{errors.circle}</p> : null}
                {!circlesLoading && circlesError ? (
                  <div className="mt-1 flex items-center gap-2 text-[11px] text-red-600">
                    <span>Unable to load circles. Retry</span>
                    <button type="button" onClick={loadCircles} className="font-semibold text-[#026381] underline">Retry</button>
                  </div>
                ) : null}
                {!circlesLoading && !circlesError && circleOptions.length === 0 ? <p className="mt-1 text-[11px] text-slate-500">No circles available.</p> : null}
              </label>

              <label className="block">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">Amount</span>
                  <button type="button" onClick={loadPlans} className="text-xs font-semibold text-[#026381] hover:text-[#00a8e8]">Browse Plans</button>
                </div>
                <div className="relative">
                  <span aria-hidden="true" className="pointer-events-none absolute left-[14px] top-1/2 -translate-y-1/2 text-sm text-slate-500">₹</span>
                  <input id="mobile-amount" name="amount" type="text" inputMode="numeric" placeholder="Enter amount" value={amount} onChange={(e) => onAmountChange(e.target.value)} onBlur={onAmountBlur}
                    className={`h-12 w-full rounded-xl border pl-9 pr-[14px] text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-2 ${showError("amount") ? "border-red-400 bg-red-50/30 focus:border-red-400 focus:ring-red-100" : "border-[#cfe5eb] bg-[#f7fafb] focus:border-[#00a8e8] focus:ring-[#00a8e8]/15"}`} />
                </div>
                {showError("amount") ? <p className="mt-1 text-[11px] text-red-600">{errors.amount}</p> : null}
              </label>

              <RechargeOffers type="mobile" operatorCode={selectedOperator?.raw?.code || selectedOperator?.value || operator} amount={amount} selectedOffer={selectedOffer} onApply={setSelectedOffer} onRemove={()=>setSelectedOffer(null)} onAuthError={handleAuthError} />

              {formError && formError !== "INSUFFICIENT_BALANCE" ? <p className="text-sm text-red-600">{formError}</p> : null}
              {formError === "INSUFFICIENT_BALANCE" ? (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                  Insufficient balance. <Link href="/service-payment/add-money" className="font-semibold text-[#026381] underline">Add money</Link> to your wallet and try again.
                </div>
              ) : null}

              <button type="submit" disabled={validating || !amountIsValidPlan} className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00a8e8] to-[#026381] px-5 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(2,99,129,0.24)] transition hover:-translate-y-0.5 hover:from-[#18b6ec] hover:to-[#0C3D4C] disabled:cursor-not-allowed disabled:opacity-70">
                {validating ? <><Loader2 size={16} className="animate-spin" /> Validating...</> : "Proceed to Recharge"}
              </button>
            </form>
          </>
        )}

        {step === "review" && (
          <div className="mt-5 space-y-4">
            <div className="rounded-2xl border border-[#d9edf2] bg-[#f7fafb] p-4">
              <dl className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-4"><dt className="text-slate-500">Mobile Number</dt><dd className="font-semibold text-[#0C3D4C]">{mobile}</dd></div>
                <div className="flex items-center justify-between gap-4"><dt className="text-slate-500">Operator</dt><dd className="font-semibold text-[#0C3D4C]">{selectedOperator?.label || operator}</dd></div>
                <div className="flex items-center justify-between gap-4"><dt className="text-slate-500">Circle</dt><dd className="font-semibold text-[#0C3D4C]">{selectedCircle?.label || circle}</dd></div>
                <div className="flex items-center justify-between gap-4"><dt className="text-slate-500">Type</dt><dd className="font-semibold text-[#0C3D4C]">{mode}</dd></div>
                <div className="flex items-center justify-between gap-4 border-t border-[#d9edf2] pt-3"><dt className="text-slate-500">Recharge Amount</dt><dd className="text-base font-extrabold text-[#026381]">{formatINR(amount)}</dd></div>
                {selectedOffer && (
                  <>
                    <div className="flex items-center justify-between gap-4 border-t border-[#d9edf2] pt-3"><dt className="text-slate-500">Offer Name</dt><dd className="font-semibold text-[#0C3D4C]">{selectedOffer.title}</dd></div>
                    {selectedOffer.discountAmount && selectedOffer.discountAmount > 0 ? (
                      <div className="flex items-center justify-between gap-4 border-t border-[#d9edf2] pt-3"><dt className="text-slate-500">Discount</dt><dd className="text-base font-extrabold text-[#026381]">- {formatINR(selectedOffer.discountAmount)}</dd></div>
                    ) : (
                      <div className="flex items-center justify-between gap-4 border-t border-[#d9edf2] pt-3"><dt className="text-slate-500">Cashback</dt><dd className="text-base font-extrabold text-[#026381]">You will get {formatINR(selectedOffer.cashbackAmount || 0)} cashback</dd></div>
                    )}
                    <div className="flex items-center justify-between gap-4 border-t border-[#d9edf2] pt-3"><dt className="text-slate-500">Total Payable</dt><dd className="text-2xl font-extrabold text-[#026381]">{formatINR(Number(amount) - Number(selectedOffer.discountAmount || 0))}</dd></div>
                  </>
                )}
              </dl>
              {selectedOffer && selectedOffer.discountAmount && selectedOffer.discountAmount > 0 ? (
                <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800"><p className="font-semibold">{selectedOffer.title || "Offer applied"} ({selectedOffer.code})</p><p>{"Discount applied: "}{formatINR(selectedOffer.discountAmount)}</p></div>
              ) : selectedOffer ? (
                <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800"><p className="font-semibold">{selectedOffer.title || "Offer applied"} ({selectedOffer.code})</p><p>{"You will get "}{formatINR(selectedOffer.cashbackAmount || 0)}{" cashback in your wallet after a successful recharge"}</p></div>
              ) : null}
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium text-slate-500">Payment method</p>
              {[
                { id: "wallet", label: "Wallet" },
                { id: "upi", label: "UPI", desc: "Pay using UPI" },
                { id: "card", label: "Card", desc: "Debit or credit card" },
                { id: "netbanking", label: "Net Banking", desc: "Pay from your bank" },
              ].map((pm) => {
                const lowBalance = pm.id === "wallet" && walletBalance !== null && Number(walletBalance) < Number(amount);
                const disabled = submitting || lowBalance;
                const selected = paymentMethod === pm.id;
                return (
                  <label key={pm.id} data-disabled={disabled ? "true" : "false"} onMouseMove={tiltMove} onMouseLeave={tiltLeave} className={`pm-card relative flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition-[transform,box-shadow,border-color,background-color,opacity] duration-300 ${selected ? "border-[#026381] bg-[#f3fbfd] shadow-[0_10px_24px_rgba(2,99,129,0.16)]" : "border-[#dceef2] bg-white shadow-none"} ${disabled ? "opacity-60" : ""} ${submitting ? "cursor-not-allowed" : ""}`} style={{ transformStyle: "preserve-3d", "--py": selected ? "-2px" : "0px" }}>
                    <input type="radio" name="mobile-pay-method" checked={selected} onChange={() => { if (!disabled) setPaymentMethod(pm.id); }} disabled={disabled} className="native-choice" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-[#0C3D4C]">{pm.label}</p>
                        {pm.id === "wallet" && lowBalance ? <span className="text-[11px] font-semibold text-amber-700">Low balance</span> : null}
                      </div>
                      <p className="text-[11px] text-slate-500">{pm.id === "wallet" ? (walletBalanceLoading ? "Checking balance..." : walletBalance === null ? "Balance unavailable" : `Balance: ${formatINR(walletBalance)}`) : pm.desc}</p>
                      {pm.id === "wallet" && lowBalance ? <Link href="/service-payment/add-money" onClick={(e) => e.stopPropagation()} className="mt-1 inline-block text-[11px] font-semibold text-[#026381] underline">Add Money</Link> : null}
                    </div>
                    <span aria-hidden="true" className={`pointer-events-none absolute right-2 top-2 grid h-5 w-5 place-items-center rounded-full bg-[#026381] text-[11px] font-bold text-white transition-[transform,opacity] duration-300 ${selected ? "opacity-100" : "opacity-0"}`} style={{ transform: selected ? "scale(1)" : "scale(0.5)", transitionTimingFunction: selected ? "cubic-bezier(.34,1.56,.64,1)" : "ease" }}>✓</span>
                  </label>
                );
              })}
              <style>{`
                .pm-card{transform:perspective(800px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) translateY(var(--py,0px));}
                @media (hover:hover) and (pointer:fine){ .pm-card{transition:transform 180ms ease, box-shadow 280ms ease, border-color 280ms ease, background-color 280ms ease, opacity 280ms ease;} .pm-card:not([data-disabled="true"]):hover{transition:transform 90ms linear, box-shadow 280ms ease, border-color 280ms ease, background-color 280ms ease, opacity 280ms ease;} }
                @media (hover:none), (pointer:coarse){ .pm-card{transform:none !important;} }
                @media (prefers-reduced-motion: reduce){ .pm-card,.pm-card:hover{transition:none !important; transform:none !important;} .pm-card span{transition:none !important;} }
              `}</style>
            </div>
            {formError && formError !== "INSUFFICIENT_BALANCE" ? <p className="text-sm text-red-600">{formError}</p> : null}
            {formError === "INSUFFICIENT_BALANCE" ? (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                Insufficient balance. <Link href="/service-payment/add-money" className="font-semibold text-[#026381] underline">Add money</Link> to your wallet and try again.
              </div>
            ) : null}

            <div className="grid grid-cols-2 gap-3">
              <button type="button" disabled={submitting} onClick={() => { setStep("form"); setFormError(""); }} className="h-12 rounded-xl border border-[#cfe5eb] px-4 text-sm font-semibold text-[#0C3D4C] transition hover:bg-[#f7fafb] disabled:cursor-not-allowed disabled:opacity-60">Back</button>
              <button type="button" disabled={submitting || (paymentMethod==="wallet" && walletBalance!==null && Number(walletBalance)<Number(amount))} onClick={doPay} className="flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00a8e8] to-[#026381] px-4 text-sm font-bold text-white shadow-[0_8px_20px_rgba(2,99,129,0.24)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70">
                {submitting ? <><Loader2 size={16} className="animate-spin" /> Processing...</> : `${paymentMethod==="upi" ? `Pay \u20B9${Number(amount - Number(selectedOffer?.discountAmount || 0)).toLocaleString("en-IN")} with UPI` : paymentMethod==="card" ? `Pay \u20B9${Number(amount - Number(selectedOffer?.discountAmount || 0)).toLocaleString("en-IN")} with Card` : paymentMethod==="netbanking" ? `Pay \u20B9${Number(amount - Number(selectedOffer?.discountAmount || 0)).toLocaleString("en-IN")} with Net Banking` : `Pay \u20B9${Number(amount - Number(selectedOffer?.discountAmount || 0)).toLocaleString("en-IN")} from Wallet`}`}
              </button>
            </div>
          </div>
        )}

        {step === "result" && result && (
          <RechargeStatusScreen
            result={result}
            type="mobile"
            formNumber={mobile}
            formAmount={amount}
            verifying={verifying}
            pollTimedOut={pollTimedOut}
            checking={checking}
            onCheckStatus={checkStatusNow}
            onTryAgain={tryAgain}
            onNewRecharge={startFreshForm}
            canRetry={true}
          />
        )}

        <RecentRecharges type="mobile" items={recent} loading={recentLoading} error={recentError} onRetry={loadRecent} onRepeat={refillFromRecent} />
      </div>

      {plansOpen && typeof document !== "undefined" && createPortal(
        <div className="fixed inset-0 z-[1100] flex items-center justify-center bg-[#132238]/70 p-4" role="dialog" aria-modal="true" onMouseDown={(e)=>e.target===e.currentTarget&&setPlansOpen(false)}>
          <div className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-[0_28px_80px_rgba(0,0,0,.35)] animate-in fade-in zoom-in duration-300">
            <div className="flex items-center justify-between border-b border-[#e6f0f3] px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-[#eef7fa] text-[#00a8e8]"><Phone size={20} /></div>
                <div>
                  <h2 className="text-lg font-extrabold text-[#0C3D4C]">Browse Plans</h2>
                  <p className="text-xs text-slate-500">Choose the best recharge plan for your number</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 rounded-lg border border-[#cfe5eb] bg-[#f7fafb] px-2.5 py-1 text-xs text-[#026381]">
                  {selectedOperator?.label || operator || "Jio"}
                  {selectedCircle?.label ? <span className="mx-0.5 text-slate-500">• {selectedCircle.label}</span> : null}
                </div>
                <button type="button" onClick={()=>setPlansOpen(false)} aria-label="Close plans" className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-600 hover:bg-[#e4f5f8] hover:text-[#026381]"><X size={18} /></button>
              </div>
            </div>
            <div className="p-5">
              <div className="mb-4 flex flex-wrap gap-2">
                {[["Popular","Star"],["Unlimited","Infinity"],["Data","BarChart2"],["Validity","Calendar"],["Talktime","Phone"]].map(([cat, IconName]) => {
                  const Icon = IconName === "Star" ? Star : IconName === "Infinity" ? Infinity : IconName === "BarChart2" ? BarChart2 : IconName === "Calendar" ? Calendar : Phone;
                  return (
                    <button key={cat} type="button" onClick={()=>{setActivePlanTab(cat); setSearchQuery(""); setPriceFilter(""); setSortBy("");}} className={`rounded-full px-3 py-1.5 text-xs font-semibold transition flex items-center gap-1.5 ${activePlanTab===cat ? "bg-[#026381] text-white shadow-sm" : "bg-[#eef7fa] text-[#026381] hover:bg-[#dff0f5]"}`}>
                      <Icon size={13} />
                      <span>{cat}</span>
                    </button>
                  );
                })}
              </div>
              <div className="mb-4 grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
                <div className="relative col-span-1 md:col-span-2">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="text" placeholder="Search plans..." value={searchQuery} onChange={(e)=>setSearchQuery(e.target.value)} className="h-10 w-full rounded-xl border border-[#cfe5eb] bg-[#f7fafb] pl-10 pr-4 text-sm text-slate-900 outline-none focus:border-[#00a8e8] focus:ring-1 focus:ring-[#00a8e8]" />
                </div>
                <div className="relative col-span-1 md:col-span-1">
                  <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  <select value={priceFilter||""} onChange={(e)=>setPriceFilter(e.target.value)} className="h-10 w-full rounded-xl border border-[#cfe5eb] bg-[#f7fafb] pl-10 pr-10 text-sm text-slate-700 outline-none focus:border-[#00a8e8] focus:ring-1 focus:ring-[#00a8e8] appearance-none cursor-pointer">
                    <option value="">Filter by Price</option>
                    <option value="0-300">₹0 – ₹300</option>
                    <option value="301-500">₹301 – ₹500</option>
                    <option value="501-800">₹501 – ₹800</option>
                    <option value="800-plus">₹800+</option>
                  </select>
                </div>
                <div className="relative col-span-1 md:col-span-1">
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  <select value={sortBy||""} onChange={(e)=>setSortBy(e.target.value)} className="h-10 w-full rounded-xl border border-[#cfe5eb] bg-[#f7fafb] pl-4 pr-10 text-sm text-slate-700 outline-none focus:border-[#00a8e8] focus:ring-1 focus:ring-[#00a8e8] appearance-none cursor-pointer">
                    <option value="">Low to High</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                  </select>
                </div>
              </div>
              {plansLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 py-10">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="flex flex-col gap-3 rounded-xl border border-[#dceef2] p-4 bg-[#f7fcfd]">
                      <div className="h-8 w-32 rounded bg-[#eef7fa] animate-pulse" />
                      <div className="h-4 w-24 rounded bg-[#eef7fa] animate-pulse" />
                      <div className="h-4 w-40 rounded bg-[#eef7fa] animate-pulse" />
                      <div className="mt-auto flex items-center gap-2">
                        <div className="h-6 w-16 rounded bg-[#eef7fa] animate-pulse" />
                        <div className="h-6 w-20 rounded-full bg-[#eef7fa] animate-pulse" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : plansError ? (
                <div className="py-10 text-center"><p className="text-sm text-red-600">{plansError}</p><button type="button" onClick={loadPlans} className="mt-3 text-sm font-semibold text-[#026381] underline">Try again</button></div>
              ) : visiblePlans.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-500">No plans available for the selected operator/circle.</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {visiblePlans.map((p) => {
                    const badge = badgeMap.get(String(p.id));
                    const isSelected = String(p.id) === String(selectedPlanId);
                    const isExpanded = String(p.id) === String(expandedPlanId);
                    const opLabel = String(selectedOperator?.label || operator || "Jio").toUpperCase().slice(0, 8);
                    return (
                      <div key={p.id} role="button" tabIndex={0} onClick={()=>{setAmount(String(Math.round(Number(p.amount||0)))); setPlansOpen(false); setErrors((prev)=>({...prev,amount:""}));}} onKeyDown={(e)=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setAmount(String(Math.round(Number(p.amount||0))));setPlansOpen(false);setErrors((prev)=>({...prev,amount:""}));}}} className={`relative flex flex-col rounded-xl border p-4 text-left transition cursor-pointer ${isSelected ? "ring-2 ring-[#00a8e8] bg-[#f0fcff] border-[#00a8e8]" : "border-[#dceef2] hover:border-[#8ecfe0] hover:bg-[#f7fcfd]"}`}>
                        {badge && <span className="mb-2 inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold {badge.color}">{badge.text}</span>}
                        <div className="flex justify-between items-start mb-2">
                          <p className="text-2xl font-extrabold text-[#0C3D4C]">{formatINR(p.amount)}</p>
                          <div className="grid h-8 w-8 place-items-center rounded-full bg-[#eef7fa] text-[#00a8e8] text-xs font-bold">{opLabel}</div>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-slate-500 mb-1">
                          <Calendar size={12} className="shrink-0" />
                          <span className="ml-0.5">{p.validity}</span>
                        </div>
                        <p className="text-xs text-slate-600 mb-3 flex-1">{[p.dailyData&&`Data: ${p.dailyData}`, p.calling&&`Calling: ${p.calling}`, p.sms&&`SMS: ${p.sms}`].filter(Boolean).join(" • ")}</p>
                        <div className="mt-auto flex items-center justify-between gap-2">
                          <button type="button" onClick={(e)=>{e.stopPropagation(); setExpandedPlanId(isExpanded ? "" : String(p.id));}} className="flex-1 flex items-center justify-center gap-1 rounded-xl border border-[#cfe5eb] bg-white px-2 py-1.5 text-xs font-semibold text-[#026381] transition hover:bg-[#eef7fa]">{isExpanded ? "Hide Details" : "View Details"} →</button>
                          <button type="button" onClick={(e)=>{e.stopPropagation(); setAmount(String(Math.round(Number(p.amount||0)))); setSelectedPlanId(String(p.id)); setExpandedPlanId(""); setPlansOpen(false); setErrors((prev)=>({...prev,amount:""}));}} className="flex items-center justify-center gap-1 rounded-xl bg-[#00a8e8] px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-[#026381] transition">Select Plan</button>
                        </div>
                        {isExpanded && (
                          <div className="mt-3 pt-3 border-t border-[#dceef2] rounded-b-xl bg-[#f7fcfd]">
                            <p className="text-[10px] font-bold uppercase tracking-[.1em] text-[#00a8e8] mb-2">Plan Details</p>
                            <div className="grid grid-cols-2 gap-2 text-xs text-slate-600">
                              <div className="flex items-center gap-1"><Calendar size={12} className="shrink-0" /><span className="ml-0.5">Validity</span></div>
                              <div className="text-right">{p.validity}</div>
                              <div className="flex items-center gap-1"><span className="ml-0.5">Daily Data</span></div>
                              <div className="text-right">{p.dailyData}</div>
                              <div className="flex items-center gap-1"><span className="ml-0.5">Calling</span></div>
                              <div className="text-right">{p.calling}</div>
                              <div className="flex items-center gap-1"><span className="ml-0.5">SMS</span></div>
                              <div className="text-right">{p.sms}</div>
                            </div>
                            {p.description && (
                              <p className="mt-2 text-xs text-slate-500">{p.description}</p>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>, document.body
      )}

      {showSignin && typeof document !== "undefined" && createPortal(
        <div className="fixed inset-0 z-[1100] flex items-center justify-center bg-[#132238]/75 p-4" role="dialog" aria-modal="true" aria-labelledby="signin-required-title" onMouseDown={(e)=>e.target===e.currentTarget&&setShowSignin(false)}>
          <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white p-7 text-center shadow-[0_28px_80px_rgba(0,0,0,.35)] sm:p-9">
            <button type="button" onClick={()=>setShowSignin(false)} aria-label="Close sign in popup" className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-[#e4f5f8] hover:text-[#026381]"><X size={18} /></button>
            <span className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-[linear-gradient(145deg,#e5f7fa,#ccecf3)] text-[#026381]"><CircleUserRound size={42} /></span>
            <p className="mt-5 text-xs font-bold uppercase tracking-[.17em] text-[#00a8e8]">Account required</p>
            <h2 id="signin-required-title" className="mt-2 text-2xl font-extrabold text-[#0C3D4C]">Please sign in first</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">Sign in with your registered mobile number before continuing with this payment service.</p>
            <Link href={`/login?returnTo=/service-payment/${slug}`} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[linear-gradient(90deg,#00a8e8,#026381)] px-5 py-3.5 text-sm font-bold text-white shadow-[0_9px_22px_rgba(2,99,129,.22)] transition hover:-translate-y-0.5 hover:shadow-xl"><LockKeyhole size={18} /> Sign In to Continue</Link>
            <button type="button" onClick={()=>setShowSignin(false)} className="mt-3 text-sm font-semibold text-slate-500 hover:text-[#026381]">Cancel</button>
          </div>
        </div>, document.body
      )}
    </>
  );
}
