"use client";

import { useEffect, useMemo, useState } from "react";
import { Filter, Clock, ArrowRight, BusFront, Star, X, SlidersHorizontal, LayoutGrid, List } from "lucide-react";
import { formatINR, timeBucket } from "./busUtils";

const Skeleton = () => (
  <div className="animate-pulse rounded-2xl border border-slate-100 bg-white p-5">
    <div className="flex items-start justify-between gap-4">
      <div className="flex-1">
        <div className="h-4 w-40 rounded bg-slate-200" />
        <div className="mt-2 h-3 w-28 rounded bg-slate-100" />
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="h-10 rounded bg-slate-100" />
          <div className="h-10 rounded bg-slate-100" />
          <div className="h-10 rounded bg-slate-100" />
        </div>
      </div>
      <div className="hidden w-28 md:block">
        <div className="h-7 rounded bg-slate-200" />
        <div className="mt-3 h-10 rounded bg-slate-100" />
      </div>
    </div>
  </div>
);

function FilterControls({ sort, setSort, depFilter, setDepFilter, busType, setBusType, operator, setOperator, maxFare, setMaxFare, types, operators, filteredCount, totalCount, onClear }) {
  const hasActiveFilters =
    sort !== "cheapest" ||
    depFilter !== "any" ||
    busType !== "all" ||
    operator !== "all" ||
    Boolean(maxFare && String(maxFare).trim() !== "");
  return (
    <div className="space-y-4 text-sm">
      <label className="block text-xs font-medium text-slate-500">Sort by
        <div className="native-select-wrap"><select value={sort} onChange={(e) => setSort(e.target.value)} className="mt-1 w-full rounded-lg border border-[#d8e7ec] bg-white px-3 py-2 text-sm text-[#111827] outline-none focus:border-[#00a8e8]">
          <option value="cheapest">Cheapest</option>
          <option value="fastest">Fastest</option>
          <option value="earliest">Earliest</option>
        </select></div>
      </label>
      <label className="block text-xs font-medium text-slate-500">Max price (INR)
        <input value={maxFare} onChange={(e) => setMaxFare(e.target.value.replace(/\D/g, ""))} inputMode="numeric" placeholder="e.g. 1500"
          className="mt-1 w-full rounded-lg border border-[#d8e7ec] bg-white px-3 py-2 text-sm text-[#111827] outline-none focus:border-[#00a8e8]" />
      </label>
      <label className="block text-xs font-medium text-slate-500">Bus type
        <div className="native-select-wrap"><select value={busType} onChange={(e) => setBusType(e.target.value)} className="mt-1 w-full rounded-lg border border-[#d8e7ec] bg-white px-3 py-2 text-sm text-[#111827] outline-none focus:border-[#00a8e8]">
          <option value="all">All types</option>{types.map((t) => <option key={t} value={t}>{t}</option>)}
        </select></div>
      </label>
      <label className="block text-xs font-medium text-slate-500">Departure time
        <div className="native-select-wrap"><select value={depFilter} onChange={(e) => setDepFilter(e.target.value)} className="mt-1 w-full rounded-lg border border-[#d8e7ec] bg-white px-3 py-2 text-sm text-[#111827] outline-none focus:border-[#00a8e8]">
          <option value="any">Any time</option>
          <option value="early">Early (before 6AM)</option>
          <option value="morning">Morning (6AM-12PM)</option>
          <option value="afternoon">Afternoon (12PM-6PM)</option>
          <option value="evening">Evening (after 6PM)</option>
        </select></div>
      </label>
      <label className="block text-xs font-medium text-slate-500">Operator
        <div className="native-select-wrap"><select value={operator} onChange={(e) => setOperator(e.target.value)} className="mt-1 w-full rounded-lg border border-[#d8e7ec] bg-white px-3 py-2 text-sm text-[#111827] outline-none focus:border-[#00a8e8]">
          <option value="all">All operators</option>{operators.map((o) => <option key={o} value={o}>{o}</option>)}
        </select></div>
      </label>
      <div className="flex items-center justify-between pt-1">
        <p className="text-[11px] text-slate-500">{filteredCount} of {totalCount} buses</p>
        <button
          type="button"
          onClick={onClear}
          disabled={!hasActiveFilters}
          className="inline-flex items-center gap-1 rounded-full border border-[#026381]/25 bg-white px-3 py-1 text-xs font-bold text-[#026381] shadow-xs transition hover:bg-[#026381] hover:text-white disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-white disabled:hover:text-[#026381]"
        >
          <X size={12} /> Clear Filter
        </button>
      </div>
    </div>
  );
}

export default function BusResults({ trips, loading, error, onSelect, from, to, date }) {
  const [viewMode, setViewMode] = useState("list");
  const [sort, setSort] = useState("cheapest");
  const [depFilter, setDepFilter] = useState("any");
  const [busType, setBusType] = useState("all");
  const [operator, setOperator] = useState("all");
  const [maxFare, setMaxFare] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const types = useMemo(() => [...new Set(trips.map((t) => t.busType).filter(Boolean))], [trips]);
  const operators = useMemo(() => [...new Set(trips.map((t) => t.travels).filter(Boolean))], [trips]);

  useEffect(() => {
    if (!filtersOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [filtersOpen]);

  const filtered = useMemo(() => {
    let list = trips.filter((t) => {
      if (depFilter !== "any" && timeBucket(t.departureTime) !== depFilter) return false;
      if (busType !== "all" && t.busType !== busType) return false;
      if (operator !== "all" && t.travels !== operator) return false;
      if (maxFare && t.fare > Number(maxFare)) return false;
      return true;
    });
    list = [...list].sort((a, b) => {
      if (sort === "earliest") return (a.departureMinutes ?? 0) - (b.departureMinutes ?? 0) || (a.departureTime || "").localeCompare(b.departureTime || "");
      if (sort === "fastest") return (a.durationMinutes ?? 9999) - (b.durationMinutes ?? 9999);
      return (a.fare || 0) - (b.fare || 0);
    });
    return list;
  }, [trips, sort, depFilter, busType, operator, maxFare]);

  const clearFilters = () => {
    setSort("cheapest");
    setDepFilter("any");
    setBusType("all");
    setOperator("all");
    setMaxFare("");
  };

  if (loading) return <div className="mt-6 space-y-4">{[1, 2, 3, 4].map((i) => <Skeleton key={i} />)}</div>;

  if (error) return (
    <div className="mt-6 rounded-2xl border border-red-100 bg-red-50 px-5 py-8 text-center">
      <p className="text-sm font-semibold text-red-700">{error}</p>
      <p className="mt-1 text-xs text-red-600">Please try a different search.</p>
    </div>
  );

  const noBuses = !trips.length || filtered.length === 0;
  const filterProps = { sort, setSort, depFilter, setDepFilter, busType, setBusType, operator, setOperator, maxFare, setMaxFare, types, operators, filteredCount: filtered.length, totalCount: trips.length, onClear: clearFilters };

  return (
    <div className="mt-6">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-lg sm:text-xl text-slate-600"><span className="font-bold text-[#0C3D4C]">{from?.name}</span> to <span className="font-bold text-[#0C3D4C]">{to?.name}</span>{date ? ` · ${date}` : ""}</p>
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-xl border border-[#d8e7ec] bg-white p-1">
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-label="List view"
              className={`rounded-lg p-2 transition ${viewMode === "list" ? "bg-[#026381] text-white" : "text-slate-500 hover:text-[#026381]"}`}
            >
              <List size={16} />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              className={`rounded-lg p-2 transition ${viewMode === "grid" ? "bg-[#026381] text-white" : "text-slate-500 hover:text-[#026381]"}`}
            >
              <LayoutGrid size={16} />
            </button>
          </div>
          <button type="button" onClick={() => setFiltersOpen(true)} className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#d8e7ec] bg-white px-4 py-2.5 text-sm font-semibold text-[#026381] lg:hidden">
            <SlidersHorizontal size={16} /> Filters & Sort
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        <aside className="hidden h-fit rounded-2xl border border-[#e2eef5] bg-[#f8fbfe] p-5 shadow-[0_8px_24px_rgba(12,45,62,0.04)] lg:sticky lg:top-24 lg:col-span-1 lg:block lg:self-start">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#0C3D4C]"><Filter size={15} /> Filters & Sort</div>
          <FilterControls {...filterProps} />
        </aside>

        <div className="space-y-4 lg:col-span-3">
          {noBuses ? (
            <div className="rounded-2xl border border-dashed border-[#8acddd] bg-[#f4fbfd] px-5 py-10 text-center">
              <BusFront className="mx-auto h-8 w-8 text-[#026381]" />
              <h3 className="mt-3 text-base font-bold text-[#0C3D4C]">No buses found</h3>
              <p className="mt-1 text-sm text-slate-600">{trips.length ? "Try changing filters to see more buses." : "Try changing date or cities."}</p>
              {trips.length > 0 && <button type="button" onClick={clearFilters} className="mt-4 rounded-lg bg-[#00a8e8] px-4 py-2 text-sm font-semibold text-white hover:bg-[#026381]">Clear filters</button>}
            </div>
          ) : (
            <div className={viewMode === "grid" ? "grid gap-4 sm:grid-cols-2" : "space-y-4"}>
            {filtered.map((t) => (
              <article key={t.id} className="group rounded-2xl border border-[#e2eef5] bg-white p-5 shadow-[0_8px_24px_rgba(12,45,62,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#026381]/35 hover:shadow-[0_14px_34px_rgba(2,99,129,0.1)]">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-[#0C3D4C]">{t.travels}</h3>
                      {t.busType && <span className="rounded-full bg-[#e8f6fa] px-2.5 py-0.5 text-[10px] font-semibold text-[#026381]">{t.busType}</span>}
                      {t.rating != null && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#fff7e6] px-2 py-0.5 text-[10px] font-semibold text-[#9a6700]">
                          <Star size={11} className="fill-current" /> {Number(t.rating).toFixed(1)}
                        </span>
                      )}
                    </div>
                    <div className="mt-4 grid items-center gap-3 text-sm sm:grid-cols-[auto_1fr_auto]">
                      <div><p className="text-lg font-bold text-[#0c2d3e]">{t.departureTime || "—"}</p><p className="text-xs text-slate-500">{from?.name}</p></div>
                      <div className="flex items-center gap-2 px-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#026381]/40" />
                        <span className="h-px flex-1 border-t border-dashed border-slate-300" />
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#f2f8fc] px-2.5 py-0.5 text-[11px] font-semibold text-[#026381]">
                          <Clock size={11} /> {t.duration || "—"}
                        </span>
                        <span className="h-px flex-1 border-t border-dashed border-slate-300" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#026381]" />
                      </div>
                      <div className="sm:text-right"><p className="text-lg font-bold text-[#0c2d3e]">{t.arrivalTime || "—"}</p><p className="text-xs text-slate-500">{to?.name}</p></div>
                    </div>
                    <p className="mt-2 text-xs text-slate-500">{t.availableSeats > 0 ? `${t.availableSeats} seats left` : "Seats info unavailable"}</p>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-4 md:flex-col md:items-end md:border-0 md:pt-0">
                    <div className="md:text-right"><p className="text-xl font-extrabold text-emerald-600">{formatINR(t.fare)}</p><p className="text-[11px] text-slate-500">per seat</p></div>
                    <button onClick={() => onSelect(t)} className="inline-flex items-center gap-2 rounded-xl bg-[#026381] px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_18px_rgba(2,99,129,0.22)] transition hover:-translate-y-0.5 hover:bg-[#0C3D4C]">
                      Select Seats <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
            </div>
          )}
        </div>
      </div>

      {filtersOpen && (
        <div className="fixed inset-0 z-[1200] lg:hidden">
          <button type="button" aria-label="Close filters" className="absolute inset-0 bg-black/35" onClick={() => setFiltersOpen(false)} />
          <div className="absolute inset-y-0 right-0 w-full max-w-sm overflow-y-auto bg-white p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0C3D4C]"><Filter size={15} /> Filters & Sort</div>
              <button type="button" onClick={() => setFiltersOpen(false)} className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"><X size={18} /></button>
            </div>
            <FilterControls {...filterProps} />
            <button type="button" onClick={() => setFiltersOpen(false)} className="mt-5 w-full rounded-xl bg-[#00a8e8] px-4 py-3 text-sm font-bold text-white hover:bg-[#026381]">Show buses</button>
          </div>
        </div>
      )}
    </div>
  );
}