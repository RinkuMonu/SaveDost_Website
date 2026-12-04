"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import OperatorLogo from "./OperatorLogo";

const STATUS_OPTIONS = [
  { value: "", label: "All Status" },
  { value: "success", label: "Success" },
  { value: "pending", label: "Pending" },
  { value: "failed", label: "Failed" },
  { value: "refunded", label: "Refunded" },
  { value: "not_completed", label: "Not completed" },
];
const SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "amount_high", label: "Amount high to low" },
  { value: "amount_low", label: "Amount low to high" },
];
const PAYMENT_OPTIONS = [
  { value: "", label: "All Payment Methods" },
  { value: "wallet", label: "Wallet" },
  { value: "upi", label: "UPI" },
  { value: "card", label: "Card" },
  { value: "netbanking", label: "Net Banking" },
];
const CHIPS = [
  { key: "today", label: "Today" },
  { key: "7d", label: "7 Days" },
  { key: "30d", label: "30 Days" },
  { key: "custom", label: "Custom" },
];

function OperatorSelect({ value, options = [], onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const selected = useMemo(() => options.find((o) => String(o.code || o.name) === String(value)) || null, [options, value]);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, [open]);
  const pick = (v) => { onChange(v); setOpen(false); };
  return (
    <div className="relative" ref={ref}>
      <button type="button" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="flex h-11 w-full items-center justify-between gap-2 rounded-xl border border-[#cfe5eb] bg-white px-3 text-sm text-[#0C3D4C] outline-none transition focus:border-[#00a8e8] focus:ring-2 focus:ring-[#00a8e8]/10">
        <span className="flex min-w-0 items-center gap-2">
          {selected ? <OperatorLogo name={selected.name || selected.code} code={selected.code || selected.name} size="sm" /> : <span className="grid h-10 w-10 place-items-center rounded-full border border-[#dceef2] bg-[#f7fafb] text-[10px] font-bold text-slate-400">All</span>}
          <span className="truncate">{selected ? (selected.name || selected.code) : "All Operators"}</span>
        </span>
        <ChevronDown size={16} className={`shrink-0 text-slate-400 transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open ? (
        <div role="listbox" className="absolute z-40 mt-1 max-h-64 w-full overflow-auto rounded-xl border border-[#dceef2] bg-white py-1 shadow-[0_14px_30px_rgba(12,61,76,0.14)]">
          <button type="button" role="option" aria-selected={!value} onClick={() => pick("")} className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm transition hover:bg-[#f5fafb] ${!value ? "bg-[#f4fbfd] text-[#026381]" : "text-[#0C3D4C]"}`}>
            <span className="grid h-10 w-10 place-items-center rounded-full border border-[#dceef2] bg-[#f7fafb] text-[10px] font-bold text-slate-400">All</span>
            <span>All Operators</span>
          </button>
          {options.map((op) => {
            const val = String(op.code || op.name || "");
            const active = val === String(value);
            return (
              <button key={val} type="button" role="option" aria-selected={active} onClick={() => pick(val)} className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm transition hover:bg-[#f5fafb] ${active ? "bg-[#f4fbfd] text-[#026381]" : "text-[#0C3D4C]"}`}>
                <OperatorLogo name={op.name || op.code} code={op.code || op.name} size="sm" />
                <span className="truncate">{op.name || op.code}</span>
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

export default function RechargeHistoryFilters({ filters, setFilters, onClear, onSearch, mobileOpen, setMobileOpen, activeChips, operators = [] }) {
  const [localQ, setLocalQ] = useState(filters.q || "");
  useEffect(() => { setLocalQ(filters.q || ""); }, [filters.q]);

  const update = (patch) => setFilters((p) => ({ ...p, ...patch, page: 1 }));
  const chipActive = (key) => (filters.range || "") === key;
  const onChip = (key) => {
    if (key === "custom") { update({ range: "custom" }); return; }
    if (chipActive(key)) update({ range: "", from: "", to: "" }); else update({ range: key, from: "", to: "" });
  };
  const dateError = filters.range === "custom" && filters.from && filters.to && filters.from > filters.to ? "From date cannot be after To date." : "";

  const controls = (
    <div className="space-y-4">
      <div className="grid gap-3 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]">
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-slate-500">Search mobile number</span>
          <div className="relative">
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={localQ} onChange={(e) => { const v = e.target.value.replace(/\D/g, ""); setLocalQ(v); update({ q: v }); }} inputMode="numeric" placeholder="Enter mobile number" className="h-11 w-full rounded-xl border border-[#cfe5eb] bg-white pl-10 pr-3 text-sm text-[#0C3D4C] outline-none transition focus:border-[#00a8e8] focus:ring-2 focus:ring-[#00a8e8]/10" />
          </div>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-slate-500">Operator</span>
          <OperatorSelect value={filters.operator || ""} options={operators} onChange={(v) => update({ operator: v })} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-slate-500">Status</span>
          <div className="native-select-wrap">
            <select value={filters.status} onChange={(e) => update({ status: e.target.value })} className="h-11 w-full appearance-none rounded-xl border border-[#cfe5eb] bg-white px-3 pr-10 text-sm text-[#0C3D4C] outline-none transition focus:border-[#00a8e8] focus:ring-2 focus:ring-[#00a8e8]/10">
              {STATUS_OPTIONS.map((s) => <option key={s.value || "all"} value={s.value}>{s.label}</option>)}
            </select>
          </div>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-slate-500">Payment method</span>
          <div className="native-select-wrap">
            <select value={filters.paymentMethod || ""} onChange={(e) => update({ paymentMethod: e.target.value })} className="h-11 w-full appearance-none rounded-xl border border-[#cfe5eb] bg-white px-3 pr-10 text-sm text-[#0C3D4C] outline-none transition focus:border-[#00a8e8] focus:ring-2 focus:ring-[#00a8e8]/10">
              {PAYMENT_OPTIONS.map((s) => <option key={s.value || "all"} value={s.value}>{s.label}</option>)}
            </select>
          </div>
        </label>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="mb-1.5 block text-xs font-semibold text-slate-500">Date range</span>
          <div className="relative inline-flex flex-wrap gap-2" role="radiogroup" aria-label="Date range">
            {CHIPS.map((c) => {
              const active = chipActive(c.key);
              return (
                <button key={c.key} type="button" role="radio" aria-checked={active} onClick={() => onChip(c.key)} className={`relative overflow-hidden rounded-full px-4 py-2 text-xs font-semibold transition duration-200 active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00a8e8]/40 ${active ? "text-white shadow-sm" : "text-[#026381] hover:bg-[#dff0f5]"}`}>
                  <span className={`absolute inset-0 rounded-full bg-[#026381] transition-[opacity,transform] duration-300 ease-out ${active ? "opacity-100 scale-100" : "opacity-0 scale-90"}`} aria-hidden="true" />
                  <span className={`absolute inset-0 rounded-full ${active ? "" : "bg-[#eef7fa]"}`} aria-hidden="true" />
                  <span className="relative z-[1]">{c.label}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:w-[360px]">
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-slate-500">Sort by</span>
            <div className="native-select-wrap">
              <select value={filters.sort} onChange={(e) => update({ sort: e.target.value })} className="h-11 w-full appearance-none rounded-xl border border-[#cfe5eb] bg-white px-3 pr-10 text-sm text-[#0C3D4C] outline-none transition focus:border-[#00a8e8] focus:ring-2 focus:ring-[#00a8e8]/10">
                {SORT_OPTIONS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </div>
          </label>
          <div className="flex items-end gap-2">
            <button type="button" onClick={onSearch} className="inline-flex h-11 flex-1 items-center justify-center rounded-xl bg-[#026381] px-4 text-sm font-semibold text-white shadow-sm transition duration-200 hover:bg-[#03536d] active:scale-[0.98] active:translate-y-px">Search</button>
            <button type="button" onClick={onClear} className="inline-flex h-11 items-center justify-center rounded-xl border border-[#cfe5eb] px-4 text-sm font-semibold text-[#026381] transition duration-200 hover:bg-[#f7fafb] active:scale-[0.98]">Clear</button>
          </div>
        </div>
      </div>

      {filters.range === "custom" ? (
        <div className="grid gap-3 rounded-xl border border-[#e6f0f3] bg-[#fbfdfe] p-3 sm:grid-cols-2">
          <label className="block"><span className="mb-1.5 block text-xs font-semibold text-slate-500">From</span><input type="date" value={filters.from} onChange={(e) => update({ from: e.target.value })} className="h-11 w-full rounded-xl border border-[#cfe5eb] px-3 text-sm outline-none focus:border-[#00a8e8]" /></label>
          <label className="block"><span className="mb-1.5 block text-xs font-semibold text-slate-500">To</span><input type="date" value={filters.to} onChange={(e) => update({ to: e.target.value })} className="h-11 w-full rounded-xl border border-[#cfe5eb] px-3 text-sm outline-none focus:border-[#00a8e8]" /></label>
          {dateError ? <p className="text-xs text-red-600 sm:col-span-2">{dateError}</p> : null}
        </div>
      ) : null}

      {activeChips.length ? <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500"><span className="font-medium text-slate-600">Active:</span>{activeChips.map((c) => <span key={c} className="rounded-full bg-[#eef7fa] px-2.5 py-1 text-[#026381]">{c}</span>)}</div> : null}
    </div>
  );

  return (
    <div className="mt-5 rounded-2xl border border-[#dceef2] bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center justify-between gap-3 sm:hidden">
        <div>
          <p className="text-sm font-bold text-[#0C3D4C]">Filters</p>
          <p className="text-xs text-slate-500">{activeChips.length ? `${activeChips.length} active` : "Search and narrow results"}</p>
        </div>
        <button type="button" onClick={() => setMobileOpen(true)} className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#cfe5eb] px-4 text-sm font-semibold text-[#026381] transition duration-200 hover:bg-[#f7fafb] active:scale-[0.98]"><SlidersHorizontal size={16} /> Filters</button>
      </div>

      <div className="hidden sm:block">{controls}</div>

      {mobileOpen ? (
        <div className="fixed inset-0 z-[1200] sm:hidden">
          <button type="button" aria-label="Close filters" className="absolute inset-0 bg-[#132238]/45" onClick={() => setMobileOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 max-h-[88vh] overflow-y-auto rounded-t-[24px] bg-white p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="text-base font-extrabold text-[#0C3D4C]">Filters</p>
                <p className="text-xs text-slate-500">Refine your recharge history</p>
              </div>
              <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-600"><X size={18} /></button>
            </div>
            {controls}
            <button type="button" onClick={() => setMobileOpen(false)} className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#026381] text-sm font-semibold text-white transition duration-200 hover:bg-[#03536d] active:scale-[0.98]">Show results</button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
