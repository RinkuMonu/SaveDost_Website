"use client";

import { Search, SlidersHorizontal } from "lucide-react";

const STATUS_OPTIONS = [
  { value: "", label: "All" },
  { value: "success", label: "Success" },
  { value: "pending", label: "Pending" },
  { value: "failed", label: "Failed" },
  { value: "refunded", label: "Refunded" },
  { value: "not_completed", label: "Not completed" },
];
const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "amount_high", label: "Amount high to low" },
  { value: "amount_low", label: "Amount low to high" },
];
const CHIPS = [
  { key: "today", label: "Today" },
  { key: "7d", label: "Last 7 days" },
  { key: "30d", label: "Last 30 days" },
  { key: "month", label: "This month" },
];

function isoDate(d) { return d.toISOString().slice(0, 10); }
function getChipRange(key) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (key === "today") return { from: isoDate(today), to: isoDate(today) };
  if (key === "7d") { const f = new Date(today); f.setDate(f.getDate() - 6); return { from: isoDate(f), to: isoDate(today) }; }
  if (key === "30d") { const f = new Date(today); f.setDate(f.getDate() - 29); return { from: isoDate(f), to: isoDate(today) }; }
  if (key === "month") { const f = new Date(today.getFullYear(), today.getMonth(), 1); return { from: isoDate(f), to: isoDate(today) }; }
  return { from: "", to: "" };
}

export default function RechargeHistoryFilters({ filters, setFilters, onClear, mobileOpen, setMobileOpen, activeChips }) {
  const update = (patch) => setFilters((p) => ({ ...p, ...patch, page: 1 }));
  const chipActive = (key) => { const r = getChipRange(key); return filters.from === r.from && filters.to === r.to; };
  const onChip = (key) => { const r = getChipRange(key); if (chipActive(key)) update({ from: "", to: "" }); else update(r); };
  const dateError = filters.from && filters.to && filters.from > filters.to ? "From date cannot be after To date." : "";

  const controls = (
    <>
      <div className="flex flex-wrap gap-2">
        {CHIPS.map((c) => (
          <button key={c.key} type="button" onClick={() => onChip(c.key)} className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${chipActive(c.key) ? "bg-[#026381] text-white" : "bg-[#eef7fa] text-[#026381] hover:bg-[#dff0f5]"}`}>{c.label}</button>
        ))}
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <label className="block"><span className="mb-1 block text-xs font-medium text-slate-500">Search number</span><div className="relative"><Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={filters.q} onChange={(e) => update({ q: e.target.value.replace(/\D/g, "") })} inputMode="numeric" placeholder="Digits only" className="h-11 w-full rounded-xl border border-[#cfe5eb] pl-9 pr-3 text-sm outline-none focus:border-[#00a8e8]" /></div></label>
        <label className="block"><span className="mb-1 block text-xs font-medium text-slate-500">Status</span><div className="native-select-wrap"><select value={filters.status} onChange={(e) => update({ status: e.target.value })} disabled={filters.tab === "Refunds"} className="h-11 w-full appearance-none rounded-xl border border-[#cfe5eb] bg-white px-3 pr-10 text-sm outline-none focus:border-[#00a8e8] disabled:bg-slate-100">{STATUS_OPTIONS.map((s) => <option key={s.value || "all"} value={s.value}>{s.label}</option>)}</select></div></label>
        <label className="block"><span className="mb-1 block text-xs font-medium text-slate-500">From</span><input type="date" value={filters.from} onChange={(e) => update({ from: e.target.value })} className="h-11 w-full rounded-xl border border-[#cfe5eb] px-3 text-sm outline-none focus:border-[#00a8e8]" /></label>
        <label className="block"><span className="mb-1 block text-xs font-medium text-slate-500">To</span><input type="date" value={filters.to} onChange={(e) => update({ to: e.target.value })} className="h-11 w-full rounded-xl border border-[#cfe5eb] px-3 text-sm outline-none focus:border-[#00a8e8]" /></label>
        <label className="block"><span className="mb-1 block text-xs font-medium text-slate-500">Sort</span><div className="native-select-wrap"><select value={filters.sort} onChange={(e) => update({ sort: e.target.value })} className="h-11 w-full appearance-none rounded-xl border border-[#cfe5eb] bg-white px-3 pr-10 text-sm outline-none focus:border-[#00a8e8]">{SORT_OPTIONS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}</select></div></label>
      </div>
      {dateError ? <p className="mt-2 text-xs text-red-600">{dateError}</p> : null}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" onClick={onClear} className="rounded-xl border border-[#cfe5eb] px-4 py-2 text-sm font-semibold text-[#026381] hover:bg-[#f7fafb]">Clear filters</button>
        {activeChips.length ? <span className="text-xs text-slate-500">Active: {activeChips.join(", ")}</span> : null}
      </div>
    </>
  );

  return (
    <div className="mt-4">
      <div className="sm:hidden">
        <button type="button" onClick={() => setMobileOpen((s) => !s)} className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#cfe5eb] px-4 text-sm font-semibold text-[#026381]"><SlidersHorizontal size={16} /> Filters</button>
        {mobileOpen ? <div className="mt-3 rounded-xl border border-[#e6f0f3] bg-[#fbfdfe] p-3">{controls}</div> : null}
      </div>
      <div className="hidden sm:block">{controls}</div>
    </div>
  );
}
