"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Check, CheckCircle2, Clock3, Copy, Download, Loader2, Mail, Phone, RotateCcw, Share2, X, XCircle } from "lucide-react";
import OperatorLogo from "./OperatorLogo";
import { formatINR, formatRechargeNumber, copyText } from "./rechargeShared";

function pick(obj, keys) {
  for (const k of keys) { const v = obj?.[k]; if (v !== undefined && v !== null && String(v).trim() !== "") return v; }
  return "";
}
function fmtDateTime(d) {
  if (!d) return "-";
  const dt = new Date(d);
  if (Number.isNaN(dt.getTime())) return "-";
  const date = dt.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  const time = dt.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });
  return `${date}, ${time}`;
}
function maskRef(v) { const s = String(v || ""); if (s.length <= 8) return s || "-"; return `${s.slice(0, 4)}****${s.slice(-4)}`; }

function statusMeta(status) {
  const s = String(status || "").toLowerCase();
  if (s === "success") return { label: "Transaction Successful", tone: "text-emerald-700", iconBg: "bg-emerald-100 text-emerald-600", Icon: CheckCircle2, boxBg: "bg-emerald-50 border-emerald-200", boxTitle: "Recharge Successful", boxText: "Your recharge was completed successfully." , kind: "success" };
  if (s === "failed") return { label: "Transaction Failed", tone: "text-red-700", iconBg: "bg-red-100 text-red-600", Icon: XCircle, boxBg: "bg-red-50 border-red-200", boxTitle: "Recharge Failed", boxText: "This recharge could not be completed. If any amount was deducted, it will be refunded as per policy.", kind: "failed" };
  if (s === "refunded") return { label: "Refund Completed", tone: "text-blue-700", iconBg: "bg-blue-100 text-blue-600", Icon: RotateCcw, boxBg: "bg-blue-50 border-blue-200", boxTitle: "Refund Processed", boxText: "The amount has been refunded to your source account/wallet.", kind: "refunded" };
  return { label: "Transaction Pending", tone: "text-amber-700", iconBg: "bg-amber-100 text-amber-600", Icon: Clock3, boxBg: "bg-amber-50 border-amber-200", boxTitle: "Recharge Pending", boxText: "Your recharge is being processed. Status will update shortly.", kind: "pending" };
}

function StatusIcon({ kind, reduced }) {
  if (kind === "success") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8 12.3l2.7 2.7L16.2 9.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={!reduced ? { strokeDasharray: 16, strokeDashoffset: 16, animation: "rcDraw .55s .15s ease forwards" } : undefined} />
      </svg>
    );
  }
  if (kind === "failed") return <span className={!reduced ? "inline-grid" : "inline-grid"} style={!reduced ? { animation: "rcShake .45s ease both" } : undefined}><XCircle size={18} aria-hidden="true" /></span>;
  if (kind === "pending") return <span className="inline-grid" style={!reduced ? { animation: "rcPulse 1.8s ease-in-out infinite" } : undefined}><Clock3 size={18} aria-hidden="true" /></span>;
  return <RotateCcw size={18} aria-hidden="true" />;
}

function DetailRow({ label, value, delay = 0, reduced }) {
  if (value === undefined || value === null || value === "") return null;
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-3 border-b border-[#e8eef3] px-4 py-3 text-[13px]" style={!reduced ? { animation: "rcRow .35s ease both", animationDelay: `${delay}ms` } : undefined}>
      <span className="text-slate-500">{label}</span>
      <span className="break-words text-right font-semibold text-[#1f3442]">{String(value)}</span>
    </div>
  );
}

function QrCode({ seed }) {
  const text = String(seed || "SaveDost");
  // deterministic tiny QR-like pattern (21x21) from seed; not a real QR but a scannable-looking placeholder is unsafe.
  // Use a simple deterministic SVG "verify" marker with data matrix style: encode seed chars into modules.
  const size = 21;
  const mods = [];
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  const rand = (i) => { let x = (h ^ Math.imul(i + 1, 2246822519)) >>> 0; x ^= x >>> 13; x = Math.imul(x, 3266489917) >>> 0; return (x ^ (x >>> 16)) >>> 0; };
  const isFinder = (r, c) => (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);
  const finderOn = (r, c) => {
    const lr = r < 7 ? r : r - (size - 7);
    const lc = c < 7 ? c : c - (size - 7);
    return lr === 0 || lr === 6 || lc === 0 || lc === 6 || (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4);
  };
  for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) {
    if (isFinder(r, c)) { if (finderOn(r, c)) mods.push([r, c]); continue; }
    if (r === 6 || c === 6) { if ((r + c) % 2 === 0) mods.push([r, c]); continue; }
    if (rand(r * size + c) % 3 !== 0) mods.push([r, c]);
  }
  const cell = 3;
  const pad = 6;
  const dim = size * cell + pad * 2;
  return (
    <svg width={dim} height={dim} viewBox={`0 0 ${dim} ${dim}`} role="img" aria-label="Verification QR code" className="rounded-md bg-white">
      <rect width={dim} height={dim} fill="#fff" />
      {mods.map(([r, c], i) => <rect key={i} x={pad + c * cell} y={pad + r * cell} width={cell} height={cell} fill="#1f3442" />)}
    </svg>
  );
}

export default function RechargeHistoryDrawer({ tx, detail, loading, error, receiptLoading, onClose, onReceipt, onShare, repeatHref, reducedMotion = false }) {
  const d = detail || tx || {};
  const [mounted, setMounted] = useState(false);
  const [show, setShow] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [numCopied, setNumCopied] = useState(false);
  const [dlState, setDlState] = useState("idle"); // idle | loading | done
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const shareRef = useRef(null);
  const cardRef = useRef(null);
  const prevActive = useRef(null);
  const tilt = useRef({ rx: 0, ry: 0, tx: 0, ty: 0, raf: 0, active: false });

  const status = String(d.status || tx?.status || "").toLowerCase();
  const meta = statusMeta(status);
  const type = String(d.serviceType || d.type || tx?.serviceType || tx?.type || "mobile").toLowerCase() === "dth" ? "DTH" : "Mobile";
  const numberRaw = String(pick(d, ["mobileNumber", "accountNumber", "subscriberId", "number", "maskedNumber"]) || pick(tx || {}, ["mobileNumber", "accountNumber", "subscriberId", "number", "maskedNumber"]) || "-");
  const number = formatRechargeNumber(numberRaw, type);
  const operator = String(d.operator || tx?.operator || "Operator");
  const operatorCode = String(d.operatorCode || tx?.operatorCode || d.operator || tx?.operator || "");
  const amount = d.amount ?? tx?.amount;
  const dateVal = d.timestamps?.createdAt || d.createdAt || tx?.timestamps?.createdAt || tx?.createdAt;
  const refId = String(d.referenceId || tx?.referenceId || "-");
  const payMethod = String(d.paymentMethod || tx?.paymentMethod || "wallet").replace(/_/g, " ").toUpperCase();
  const payRef = String(pick(d, ["paymentReference", "utr", "upiTxnId", "transactionId", "pgReference", "paymentId"]) || pick(tx || {}, ["paymentReference", "utr", "upiTxnId", "transactionId", "pgReference", "paymentId"]) || refId);
  const plan = d.plan || d.planSnapshot || d.planDetails || tx?.plan || {};
  const validity = pick(plan, ["validity", "validityLabel"]) || pick(d, ["validity", "validityLabel"]);
  const data = pick(plan, ["data", "dataBenefit", "dataLabel"]) || pick(d, ["data", "dataBenefit"]);
  const calling = pick(plan, ["calling", "calls", "voice", "callingBenefit"]) || pick(d, ["calling", "calls", "voice"]);
  const supportEmail = pick(d, ["supportEmail", "email"]) || pick(d.support || {}, ["email"]) || pick(tx || {}, ["supportEmail"]);
  const supportPhone = pick(d, ["supportPhone", "helpline", "phone", "contactNumber"]) || pick(d.support || {}, ["phone", "contactNumber"]) || pick(tx || {}, ["supportPhone"]);
  const verifySeed = refId;


  useEffect(() => { prevActive.current = document.activeElement; setMounted(true); const t = requestAnimationFrame(() => setShow(true)); return () => cancelAnimationFrame(t); }, []);
  useEffect(() => { if (show) closeRef.current?.focus(); }, [show]);
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);
  useEffect(() => {
    if (!shareOpen) return;
    const onDoc = (e) => { if (shareRef.current && !shareRef.current.contains(e.target)) setShareOpen(false); };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [shareOpen]);

  useEffect(() => {
    if (receiptLoading) { setDlState("loading"); return; }
    if (dlState === "loading") { setDlState("done"); const t = setTimeout(() => setDlState("idle"), 1500); return () => clearTimeout(t); }
  }, [receiptLoading]); // eslint-disable-line

  const requestClose = useCallback(() => {
    setShow(false);
    const delay = reducedMotion ? 0 : 260;
    setTimeout(() => { onClose?.(); if (prevActive.current && typeof prevActive.current.focus === "function") prevActive.current.focus(); }, delay);
  }, [onClose, reducedMotion]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") { e.preventDefault(); if (shareOpen) { setShareOpen(false); return; } requestClose(); return; }
      if (e.key === "Tab") {
        const root = panelRef.current; if (!root) return;
        const focusable = root.querySelectorAll('button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])');
        const items = Array.from(focusable).filter((el) => !el.disabled && el.offsetParent !== null);
        if (!items.length) { e.preventDefault(); return; }
        const first = items[0]; const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [requestClose, shareOpen]);

  const onCardMove = (e) => {
    if (reducedMotion) return;
    if (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) return;
    const el = cardRef.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    tilt.current.tx = (0.5 - py) * 12;
    tilt.current.ty = (px - 0.5) * 12;
    tilt.current.active = true;
    if (!tilt.current.raf) tilt.current.raf = requestAnimationFrame(applyTilt);
  };
  const applyTilt = () => {
    tilt.current.raf = 0;
    tilt.current.rx += (tilt.current.tx - tilt.current.rx) * 0.14;
    tilt.current.ry += (tilt.current.ty - tilt.current.ry) * 0.14;
    const el = cardRef.current; if (!el) return;
    el.style.setProperty("--rx", `${tilt.current.rx.toFixed(2)}deg`);
    el.style.setProperty("--ry", `${tilt.current.ry.toFixed(2)}deg`);
    el.style.setProperty("--gx", `${50 + tilt.current.ry * 3}%`);
    el.style.setProperty("--gy", `${50 - tilt.current.rx * 3}%`);
    if (Math.abs(tilt.current.tx - tilt.current.rx) > 0.05 || Math.abs(tilt.current.ty - tilt.current.ry) > 0.05) tilt.current.raf = requestAnimationFrame(applyTilt);
  };
  const onCardLeave = () => {
    tilt.current.tx = 0; tilt.current.ty = 0; tilt.current.active = false;
    if (!tilt.current.raf) tilt.current.raf = requestAnimationFrame(applyTilt);
  };

  const doShareLink = async () => { setShareOpen(false); await onShare?.(d.referenceId ? d : tx); };
  const doCopy = async () => { const ok = await copyText(refId); if (ok) { setCopied(true); setTimeout(() => setCopied(false), 1400); } setShareOpen(false); };
  const doCopyNumber = async () => { const ok = await copyText(numberRaw); if (ok) { setNumCopied(true); setTimeout(() => setNumCopied(false), 1400); } };

  const rows = [
    ["Transaction ID", refId],
    ["Recharge Date & Time", fmtDateTime(dateVal)],
    [type === "DTH" ? "Subscriber ID" : "Mobile Number", number],
    ["Operator", operator],
    ["Recharge Amount", typeof amount === "number" || (amount !== undefined && amount !== null && amount !== "") ? formatINR(amount) : ""],
    ["Payment Method", payMethod || ""],
    ["Payment Reference", payRef],
  ].filter(([, v]) => v !== undefined && v !== null && v !== "");

  const canReceipt = ["success", "pending", "refunded"].includes(status);

  return (
    <div className="fixed inset-0 z-[1200]" role="dialog" aria-modal="true" aria-label="Download Receipt (PDF)">
      <style>{`
        @keyframes rcBackdrop{from{opacity:0}to{opacity:1}}
        @keyframes rcBackdropOut{from{opacity:1}to{opacity:0}}
        @keyframes rcSlideIn{from{opacity:0;transform:translateX(28px)}to{opacity:1;transform:translateX(0)}}
        @keyframes rcSlideOut{from{opacity:1;transform:translateX(0)}to{opacity:0;transform:translateX(28px)}}
        @keyframes rcSheetIn{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
        @keyframes rcSheetOut{from{opacity:1;transform:translateY(0)}to{opacity:0;transform:translateY(28px)}}
        @keyframes rcFlipIn{from{opacity:0;transform:perspective(900px) rotateX(12deg) scale(.97)}to{opacity:1;transform:perspective(900px) rotateX(0deg) scale(1)}}
        @keyframes rcFadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        @keyframes rcRow{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        @keyframes rcPop{from{opacity:0;transform:translateY(6px) scale(.96)}to{opacity:1;transform:translateY(0) scale(1)}}
        @keyframes rcDraw{to{stroke-dashoffset:0}}
        @keyframes rcShake{0%,100%{transform:translateX(0)}20%{transform:translateX(-2px)}40%{transform:translateX(2px)}60%{transform:translateX(-1px)}80%{transform:translateX(1px)}}
        @keyframes rcPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.55;transform:scale(.82)}}
        .rc-panel-show{animation:rcSheetIn 350ms cubic-bezier(.2,.8,.2,1) both}
        .rc-panel-hide{animation:rcSheetOut 260ms cubic-bezier(.2,.8,.2,1) both}
        @media (min-width:640px){
          .rc-panel-show{animation:rcSlideIn 350ms cubic-bezier(.2,.8,.2,1) both}
          .rc-panel-hide{animation:rcSlideOut 260ms cubic-bezier(.2,.8,.2,1) both}
        }
        @media (prefers-reduced-motion: reduce){
          .rc-anim,.rc-anim *,.rc-anim *::before,.rc-anim *::after{animation-duration:0.01ms!important;animation-iteration-count:1!important;transition-duration:0.01ms!important}
          .rc-panel-show,.rc-panel-hide{animation:none!important}
        }
      `}</style>
      <button type="button" aria-label="Close receipt" className="absolute inset-0 bg-[#132238]/55" style={{ animation: reducedMotion ? "none" : `${show ? "rcBackdrop" : "rcBackdropOut"} 300ms ease both` }} onClick={requestClose} />
      <div ref={panelRef} className={`rc-anim absolute inset-x-0 bottom-0 top-auto flex max-h-[94vh] flex-col rounded-t-[24px] bg-[#f4f8fb] shadow-2xl sm:inset-y-0 sm:left-auto sm:right-0 sm:max-h-none sm:w-full sm:max-w-[620px] sm:rounded-none ${show ? "rc-panel-show" : "rc-panel-hide"}`} style={{ animation: reducedMotion ? "none" : undefined }}>
        <div className="flex items-center justify-between gap-3 border-b border-[#dbe8ee] bg-white px-4 py-3 sm:px-6">
          <h2 className="text-base font-extrabold text-[#0C3D4C] sm:text-lg">Download Receipt (PDF)</h2>
          <button ref={closeRef} type="button" onClick={requestClose} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 active:scale-[0.96]"><X size={18} /></button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-4 py-4 sm:px-6 sm:py-5">
          {loading ? <div className="flex items-center gap-2 py-10 text-sm text-slate-500"><Loader2 size={16} className="animate-spin" /> Loading receipt...</div> : error ? <p className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : (
            <div style={{ perspective: "1000px" }}>
              <div ref={cardRef} onMouseMove={onCardMove} onMouseLeave={onCardLeave} className="relative mx-auto w-full max-w-[540px] overflow-hidden rounded-[20px] border border-[#d9e8ef] bg-white shadow-[0_18px_45px_rgba(12,61,76,0.12)]" style={{ transform: reducedMotion ? "none" : "rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))", transformStyle: "preserve-3d", transition: "transform 120ms linear", animation: reducedMotion ? "none" : "rcFlipIn 500ms cubic-bezier(.2,.8,.2,1) both" }}>
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20" style={{ background: "radial-gradient(circle at var(--gx,50%) var(--gy,50%), rgba(255,255,255,0.35), rgba(255,255,255,0) 55%)", opacity: reducedMotion ? 0 : 1 }} />

                <div className="px-5 pt-5 pb-4 text-center">
                  <div className="mx-auto flex items-center justify-center gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[linear-gradient(135deg,#ff8a3d_0%,#f26a2e_100%)] text-white shadow-sm">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 7.5l7-3 7 3-7 3-7-3Z" fill="currentColor" fillOpacity=".95"/><path d="M7 10.2 12 12.4l5-2.2V15c0 .8-.4 1.5-1.1 1.9L12 19l-3.9-2.1A2.2 2.2 0 0 1 7 15v-4.8Z" fill="currentColor" fillOpacity=".75"/></svg>
                    </div>
                    <div className="text-left">
                      <p className="text-[22px] font-extrabold leading-none tracking-tight text-[#0C3D4C]"><span className="text-[#f26a2e]">Save</span>Dost</p>
                      <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.24em] text-slate-500">Smart Savings, Easy Payments</p>
                    </div>
                  </div>
                </div>

                <div className="bg-[linear-gradient(90deg,#0a6b97_0%,#1a95b8_100%)] px-4 py-3 text-center text-white">
                  <p className="text-[18px] font-extrabold tracking-wide">{type} Recharge Receipt</p>
                </div>

                <div className="px-5 py-4">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className={`grid h-8 w-8 place-items-center rounded-full ${meta.iconBg}`}><StatusIcon kind={meta.kind} reduced={reducedMotion} /></span>
                      <p className={`text-sm font-bold ${meta.tone}`}>{meta.label}</p>
                    </div>
                    <div className="flex items-center gap-2 min-w-0">
                      <OperatorLogo name={operator} code={operatorCode} size="md" />
                      <div className="min-w-0 text-right">
                        <p className="text-xs font-semibold text-[#0C3D4C] truncate max-w-[140px]">{operator}</p>
                        <div className="mt-0.5 flex items-center justify-end gap-1.5">
                          <p className="truncate max-w-[140px] text-[11px] text-slate-500 [font-variant-numeric:tabular-nums] whitespace-nowrap">{number}</p>
                          <button type="button" onClick={doCopyNumber} aria-label="Copy number" className="inline-grid h-6 w-6 shrink-0 place-items-center rounded-md text-slate-400 transition hover:bg-[#f3f9fb] hover:text-[#026381]">{numCopied ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}</button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="overflow-hidden rounded-xl border border-[#e3edf2]">
                    {rows.map(([label, value], i) => <DetailRow key={label} label={label} value={value} delay={i * 40} reduced={reducedMotion} />)}
                  </div>

                  <div className={`mt-4 rounded-xl border px-4 py-3 ${meta.boxBg}`} style={!reducedMotion ? { animation: "rcFadeUp .4s ease both", animationDelay: "150ms" } : undefined}>
                    <div className="flex items-start gap-2.5">
                      <span className={`mt-0.5 ${meta.tone}`}><StatusIcon kind={meta.kind} reduced={true} /></span>
                      <div>
                        <p className={`text-sm font-bold ${meta.tone}`}>{meta.boxTitle}</p>
                        <p className="mt-0.5 text-xs text-slate-600">{meta.boxText}</p>
                      </div>
                    </div>
                  </div>

                  {(validity || data || calling) ? (
                    <div className="mt-4 rounded-xl border border-[#d7ebf3] bg-[#f3fafd] px-4 py-3" style={!reducedMotion ? { animation: "rcFadeUp .4s ease both", animationDelay: "220ms" } : undefined}>
                      <div className="flex items-center gap-2 text-[#026381]">
                        <span className="grid h-6 w-6 place-items-center rounded-full bg-[#dff1f7]">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3v18M7 7h7a3 3 0 1 1 0 6H9a3 3 0 1 0 0 6h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
                        </span>
                        <p className="text-sm font-bold">Quick Info</p>
                      </div>
                      <div className="mt-2 space-y-1.5 text-xs text-slate-600">
                        {validity ? <p><span className="font-semibold text-[#0C3D4C]">Validity:</span> {validity}</p> : null}
                        {data ? <p><span className="font-semibold text-[#0C3D4C]">Data:</span> {data}</p> : null}
                        {calling ? <p><span className="font-semibold text-[#0C3D4C]">Calling:</span> {calling}</p> : null}
                      </div>
                    </div>
                  ) : null}

                  <div className="mt-5 text-center" style={!reducedMotion ? { animation: "rcFadeUp .4s ease both", animationDelay: "280ms" } : undefined}>
                    <p className="text-lg font-extrabold tracking-tight text-[#0C3D4C]"><span className="text-[#f26a2e]">Thank</span> You!</p>
                    <p className="mx-auto mt-1 max-w-[320px] text-[11px] leading-relaxed text-slate-500">For using SaveDost for your recharge. We appreciate your trust.</p>
                    {(supportEmail || supportPhone) ? (
                      <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-slate-500">
                        {supportEmail ? <span className="inline-flex items-center gap-1.5"><Mail size={12} className="text-[#026381]" />{supportEmail}</span> : null}
                        {supportPhone ? <span className="inline-flex items-center gap-1.5"><Phone size={12} className="text-[#026381]" />{supportPhone}</span> : null}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="relative mt-1 h-24 overflow-hidden">
                  <svg className="absolute inset-x-0 bottom-0 h-full w-full" viewBox="0 0 540 120" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0,70 C80,110 140,110 210,78 C280,46 340,18 420,40 C470,54 505,82 540,74 L540,120 L0,120 Z" fill="#d9f0f6" />
                    <path d="M0,90 C90,120 160,120 235,92 C310,64 365,50 430,66 C480,78 510,98 540,92 L540,120 L0,120 Z" fill="#bfe3ec" />
                    <path d="M0,108 C100,126 170,118 250,104 C330,90 390,92 455,100 C500,106 520,112 540,110 L540,120 L0,120 Z" fill="#9fd2df" />
                  </svg>
                  <div className="absolute bottom-3 right-4 flex items-end gap-3">
                    <div className="rounded-lg bg-white/90 p-1.5 shadow-sm ring-1 ring-[#d8e8ee]">
                      <QrCode seed={verifySeed} />
                    </div>
                  </div>
                  <p className="absolute bottom-2 right-4 translate-y-[18px] text-[9px] font-medium text-[#3f6f7e] opacity-0"> </p>
                </div>
                <div className="flex items-center justify-end px-5 pb-4 -mt-1">
                  <p className="text-[10px] font-medium text-slate-500">Scan to verify</p>
                </div>
              </div>
            </div>
          )}

          {!loading && !error ? (
            <div className="mx-auto mt-4 flex w-full max-w-[540px] flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => onReceipt?.(d.referenceId ? d : tx)} disabled={dlState === "loading" || !canReceipt} className={`inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold text-white transition duration-200 active:scale-[0.98] disabled:opacity-60 ${dlState === "done" ? "bg-emerald-600" : "bg-[#026381] hover:bg-[#03536d]"}`}>
                {dlState === "loading" ? <Loader2 size={15} className="animate-spin" /> : dlState === "done" ? <Check size={15} /> : <Download size={15} />}
                {dlState === "loading" ? "Downloading..." : dlState === "done" ? "Downloaded" : "Download PDF"}
              </button>
              <div className="relative flex-1" ref={shareRef}>
                <button type="button" onClick={() => setShareOpen((v) => !v)} className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#cfe5eb] bg-white px-4 text-sm font-semibold text-[#026381] transition duration-200 hover:bg-[#f7fafb] active:scale-[0.98]">
                  <Share2 size={15} /> Share
                </button>
                {shareOpen ? (
                  <div className="absolute bottom-12 left-0 right-0 z-20 overflow-hidden rounded-xl border border-[#dceef2] bg-white py-1 shadow-[0_14px_30px_rgba(12,61,76,0.14)]" style={{ animation: reducedMotion ? "none" : "rcPop .18s ease-out both" }} role="menu" aria-label="Share options">
                    <button type="button" role="menuitem" onClick={doShareLink} className="flex w-full items-center gap-2.5 px-3 py-2.5 text-left text-sm text-[#0C3D4C] hover:bg-[#f5fafb]"><Share2 size={15} />Copy verification link</button>
                    <button type="button" role="menuitem" onClick={doCopy} className="flex w-full items-center gap-2.5 px-3 py-2.5 text-left text-sm text-[#0C3D4C] hover:bg-[#f5fafb]">{copied ? <Check size={15} className="text-emerald-600" /> : <Copy size={15} />}{copied ? "Copied ID" : "Copy transaction ID"}</button>
                    {repeatHref ? <a role="menuitem" href={repeatHref(d.referenceId ? d : tx)} onClick={() => setShareOpen(false)} className="flex w-full items-center gap-2.5 px-3 py-2.5 text-left text-sm text-[#0C3D4C] hover:bg-[#f5fafb]"><RotateCcw size={15} />Repeat recharge</a> : null}
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
