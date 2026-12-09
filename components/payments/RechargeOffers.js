"use client";

import { useEffect, useState } from "react";
import { Loader2, Tag, X } from "lucide-react";
import { apiFetch, normalizeList, toErrorMessage } from "./rechargeShared";

export default function RechargeOffers({ type, operatorCode, amount, selectedOffer, onApply, onRemove, onAuthError }) {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [code, setCode] = useState("");
  const [codeMsg, setCodeMsg] = useState("");
  const [codeLoading, setCodeLoading] = useState(false);

  useEffect(() => {
    const amt = Number(amount);
    if (!operatorCode || !Number.isFinite(amt) || amt <= 0) { setOffers([]); return; }
    let cancelled = false;
    const t = setTimeout(async () => {
      setLoading(true);
      try {
        const data = await apiFetch(`/api/recharge/offers?type=${encodeURIComponent(type)}&operator=${encodeURIComponent(operatorCode)}&amount=${encodeURIComponent(amt)}`);
        const list = normalizeList(data, ["data.items", "items", "data.offers", "offers", "data"]);
        if (!cancelled) setOffers(Array.isArray(list) ? list : []);
      } catch (e) { if (!cancelled && !(await onAuthError?.(e))) setOffers([]); }
      finally { if (!cancelled) setLoading(false); }
    }, 350);
    return () => { cancelled = true; clearTimeout(t); };
  }, [type, operatorCode, amount, onAuthError]);

  const applyCode = async () => {
    const c = String(code || "").trim();
    if (!c) return;
    setCodeLoading(true); setCodeMsg("");
    try {
      const data = await apiFetch("/api/recharge/offers/validate", { method: "POST", body: { code: c, type, operator: operatorCode, operatorCode, amount: Number(amount) } });
      const d = data?.data || data;
      if (d?.valid) { onApply?.(d.offer || { code: d.code, cashbackAmount: d.cashbackAmount, title: d.offer?.title || "Offer applied" }); setCode(""); setCodeMsg(""); }
      else setCodeMsg("This offer code could not be applied. Check the code and try again.");
    } catch (e) { if (!(await onAuthError?.(e))) setCodeMsg(toErrorMessage(e?.message, "Unable to validate code.")); }
    finally { setCodeLoading(false); }
  };

  return (
    <div className="rounded-xl border border-[#dceef2] bg-[#f8fcfd] p-3">
      <div className="mb-2 flex items-center justify-between gap-2"><p className="text-xs font-semibold text-[#0C3D4C]">Offers</p>{selectedOffer ? <button type="button" onClick={onRemove} className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-600"><X size={12} /> Remove</button> : null}</div>
      {loading ? <div className="flex gap-2 overflow-hidden">{[1,2].map(i=><div key={i} className="h-20 min-w-[220px] animate-pulse rounded-xl bg-[#e9f4f7]" />)}</div> : offers.length > 0 ? (
        <div className="flex gap-2 overflow-x-auto pb-1 snap-x snap-mandatory [scrollbar-width:none]">
          {offers.map((o) => {
            const active = selectedOffer?.code === o.code;
            return (
              <button key={o.code} type="button" onClick={() => onApply?.(o)} className={`min-w-[220px] max-w-[260px] snap-start rounded-xl border p-3 text-left transition ${active ? "border-[#026381] bg-white shadow-sm" : "border-[#d7ebf0] bg-white hover:border-[#8ecfe0]"}`}>
                <div className="flex items-start justify-between gap-2"><p className="text-sm font-bold text-[#0C3D4C]">{o.title}</p><span className="shrink-0 rounded-full bg-[#e8f8ec] px-2 py-0.5 text-[10px] font-bold text-[#2f7a39]">{"\u20B9"}{Number(o.cashbackAmount || 0)}</span></div>
                <p className="mt-1 text-[11px] text-slate-500 line-clamp-2">{o.description}</p>
                <p className="mt-2 text-[11px] font-semibold text-[#026381]">{active ? "Applied" : "Tap to apply"}</p>
              </button>
            );
          })}
        </div>
      ) : <p className="text-[11px] text-slate-500">No offers available for this amount.</p>}
      <div className="mt-3 flex gap-2">
        <div className="relative min-w-0 flex-1"><Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={code} onChange={(e)=>setCode(e.target.value.toUpperCase())} placeholder="Have a code?" className="h-10 w-full rounded-lg border border-[#cfe5eb] pl-8 pr-3 text-sm outline-none focus:border-[#00a8e8]" /></div>
        <button type="button" disabled={codeLoading || !code.trim() || !amount} onClick={applyCode} className="h-10 rounded-lg bg-[#026381] px-3 text-xs font-semibold text-white disabled:opacity-60">{codeLoading ? <Loader2 size={14} className="animate-spin" /> : "Apply"}</button>
      </div>
      {codeMsg ? <p className="mt-1 text-[11px] text-red-600">{codeMsg}</p> : null}
    </div>
  );
}
