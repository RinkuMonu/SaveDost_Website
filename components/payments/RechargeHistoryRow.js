"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Copy, Download, Eye, EyeOff, MoreVertical, RotateCcw, Share2, Star, FileText, AlertCircle, Ban, Check } from "lucide-react";
import RechargeStatusBadge from "./RechargeStatusBadge";
import OperatorLogo from "./OperatorLogo";
import { formatDateParts, formatINR, formatRechargeNumber, maskRechargeNumber, copyText } from "./rechargeShared";

function MenuItem({ onClick, href, icon: Icon, label, danger = false, disabled = false }) {
  const cls = `flex w-full items-center gap-2.5 px-3 py-2.5 text-left text-sm transition ${danger ? "text-red-600 hover:bg-red-50" : "text-[#0C3D4C] hover:bg-[#f5fafb]"} ${disabled ? "cursor-not-allowed opacity-50" : ""}`;
  if (href && !disabled) return <Link href={href} className={cls}><Icon size={15} />{label}</Link>;
  return <button type="button" onClick={onClick} disabled={disabled} className={cls}><Icon size={15} />{label}</button>;
}

export default function RechargeHistoryRow({ tx, isSaved, savingFavorite, onToggleFavorite, onDetails, onReceipt, onShare, onComplaint, onCancel, repeatHref, style, animateStatus = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuRef = useRef(null);
  const type = String(tx.serviceType || tx.type || "mobile").toLowerCase() === "dth" ? "DTH" : "Mobile";
  const numberRaw = String(tx.mobileNumber || tx.accountNumber || tx.subscriberId || tx.number || tx.maskedNumber || "");
  const number = hidden ? maskRechargeNumber(numberRaw, type) : formatRechargeNumber(numberRaw, type);
  const status = String(tx.status || "").toLowerCase();
  const canCancel = !!tx.canCancel && !["success", "failed", "refunded", "cancelled", "expired"].includes(status);
  const complaint = tx.complaint;
  const dt = formatDateParts(tx.createdAt || tx.timestamps?.createdAt);
  const ref = String(tx.referenceId || "");
  const opName = tx.operator || "Operator";


  useEffect(() => {
    if (!menuOpen) return;
    const onDoc = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") setMenuOpen(false); };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, [menuOpen]);

  const doCopy = async () => { const ok = await copyText(ref); if (ok) { setCopied(true); setTimeout(() => setCopied(false), 1400); } };

  return (
    <article style={style} className="group rounded-2xl border border-[#dceef2] bg-white p-4 shadow-sm transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-[3px] hover:border-[#026381]/35 hover:shadow-[0_14px_32px_rgba(2,99,129,0.12)]">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex min-w-0 gap-3">
          <div className="shrink-0 transition-transform duration-200 ease-out group-hover:scale-[1.06]" style={animateStatus ? { animation: "rhLogoIn .34s ease both" } : undefined}>
            <OperatorLogo name={opName} code={tx.operatorCode || tx.operator || ""} size="md" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <p className="text-[15px] font-bold tracking-wide text-[#0C3D4C]">{number}</p>
              <button type="button" onClick={() => setHidden((v) => !v)} aria-label={hidden ? "Show number" : "Hide number"} aria-pressed={hidden} className="inline-grid h-7 w-7 place-items-center rounded-md text-slate-400 transition hover:bg-[#f3f9fb] hover:text-[#026381]">
                {hidden ? <Eye size={14} /> : <EyeOff size={14} />}
              </button>
              <span className="text-slate-300">•</span>
              <p className="text-sm font-medium text-slate-600">{opName}</p>
              <span className="rounded-full bg-[#eef7fa] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#026381]">{type}</span>
              {complaint?.ticketId ? <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-semibold text-amber-700">Complaint {complaint.ticketId} · {String(complaint.status || "open").replace("_", " ")}</span> : null}
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
              <span>{dt.date}</span>
              <span className="text-slate-300">|</span>
              <span>{dt.time}</span>
              {tx.paymentMethod ? <><span className="text-slate-300">|</span><span className="font-medium text-slate-600">{String(tx.paymentMethod).replace("_", " ").toUpperCase()}</span></> : null}
            </div>
            <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
              <span className="shrink-0 text-slate-400">Txn ID:</span>
              <span className="truncate font-mono text-[11px] text-slate-600" title={ref}>{ref || "-"}</span>
              <button type="button" onClick={doCopy} aria-label="Copy transaction ID" className="inline-grid h-7 w-7 shrink-0 place-items-center rounded-md text-slate-400 transition hover:bg-[#f3f9fb] hover:text-[#026381]">
                {copied ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-start justify-between gap-3 border-t border-[#eef5f7] pt-3 lg:border-0 lg:pt-0 lg:text-right">
          <div className="lg:text-right">
            <p className="text-lg font-extrabold text-[#0C3D4C]">{formatINR(tx.amount)}</p>
            <div className="mt-1.5"><RechargeStatusBadge status={tx.status} createdAt={tx.createdAt} animate={animateStatus} /></div>
          </div>

          <div className="flex items-center gap-2">
            <button type="button" onClick={() => onReceipt(tx)} className="hidden h-9 items-center gap-1.5 rounded-lg border border-[#cfe5eb] px-3 text-xs font-semibold text-[#026381] transition duration-200 hover:bg-[#026381] hover:text-white hover:border-[#026381] active:scale-[0.98] md:inline-flex"><Download size={14} />Receipt</button>
            <button type="button" onClick={(e) => onDetails(tx, e.currentTarget)} className="inline-flex h-9 items-center rounded-lg border border-[#cfe5eb] px-3 text-xs font-semibold text-[#026381] transition duration-200 hover:bg-[#eef7fa] hover:border-[#8ec7d8] active:scale-[0.98]">Details</button>
            <div className="relative" ref={menuRef}>
              <button type="button" aria-label="More actions" aria-haspopup="menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)} className="inline-grid h-9 w-9 place-items-center rounded-lg border border-[#cfe5eb] text-slate-500 transition duration-200 hover:bg-[#f7fafb] hover:text-[#026381] hover:border-[#8ec7d8] active:scale-[0.98]">
                <MoreVertical size={16} />
              </button>
              {menuOpen ? (
                <div role="menu" className="absolute right-0 top-11 z-30 w-52 overflow-hidden rounded-xl border border-[#dceef2] bg-white py-1 shadow-[0_14px_30px_rgba(12,61,76,0.14)]">
                  <MenuItem href={repeatHref(tx)} icon={RotateCcw} label="Repeat Recharge" onClick={() => setMenuOpen(false)} />
                  <MenuItem icon={Star} label={isSaved ? "Saved as Favorite" : "Save as Favorite"} onClick={() => { onToggleFavorite(tx); setMenuOpen(false); }} disabled={savingFavorite} />
                  <MenuItem icon={Share2} label="Share Receipt" onClick={() => { onShare(tx); setMenuOpen(false); }} />
                  <MenuItem icon={Download} label="Download Receipt" onClick={() => { onReceipt(tx); setMenuOpen(false); }} />
                  <MenuItem icon={AlertCircle} label="Raise Complaint" onClick={() => { onComplaint(tx); setMenuOpen(false); }} />
                  {canCancel ? <MenuItem icon={Ban} label="Cancel Recharge" danger onClick={() => { onCancel(tx); setMenuOpen(false); }} /> : null}
                  <button type="button" onClick={(e) => { onDetails(tx, e.currentTarget); setMenuOpen(false); }} className="flex w-full items-center gap-2.5 px-3 py-2.5 text-left text-sm text-[#0C3D4C] transition hover:bg-[#f5fafb] md:hidden"><FileText size={15} />View Details</button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
