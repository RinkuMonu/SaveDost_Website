"use client";

import { useEffect, useMemo, useState } from "react";
import { MapPin, CalendarDays, Search, AlertCircle, Loader2, ArrowLeftRight } from "lucide-react";
import CitySelect from "./CitySelect";
import { BUS_API, normalizeCities, todayISO } from "./busUtils";

const SAMPLE_CITIES = [
  { id: "delhi", name: "Delhi" },
  { id: "jaipur", name: "Jaipur" },
  { id: "ahmedabad", name: "Ahmedabad" },
  { id: "mumbai", name: "Mumbai" },
  { id: "pune", name: "Pune" },
  { id: "indore", name: "Indore" },
  { id: "bhopal", name: "Bhopal" },
  { id: "lucknow", name: "Lucknow" },
  { id: "agra", name: "Agra" },
  { id: "chandigarh", name: "Chandigarh" },
];

export default function BusSearchForm({ onSearch, loading, initialSearch = null }) {
  const [cities, setCities] = useState(SAMPLE_CITIES);
  const [citiesLoading, setCitiesLoading] = useState(false);
  const [citiesError, setCitiesError] = useState("");
  const [from, setFrom] = useState(initialSearch?.from || null);
  const [to, setTo] = useState(initialSearch?.to || null);
  const [date, setDate] = useState(initialSearch?.date || todayISO());
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!initialSearch) return;
    setFrom(initialSearch.from || null);
    setTo(initialSearch.to || null);
    setDate(initialSearch.date || todayISO());
  }, [initialSearch]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      setCitiesLoading(true); setCitiesError("");
      try {
        const res = await fetch(`${BUS_API}/source`, { credentials: "include", cache: "no-store" });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data?.message || "Unable to load cities");
        const list = normalizeCities(data);
        if (mounted && list.length > 0) setCities(list);
      } catch {
        if (mounted) setCities(SAMPLE_CITIES);
      } finally { if (mounted) setCitiesLoading(false); }
    })();
    return () => { mounted = false; };
  }, []);

  const minDate = useMemo(() => todayISO(), []);
  const sameCity = Boolean(from?.id && to?.id && from.id === to.id);
  const dateInvalid = !date || date < minDate;
  const canSearch = Boolean(from?.id && to?.id && date && !sameCity && !dateInvalid && !loading && !citiesLoading);

  const updateFrom = (city) => {
    setFrom(city);
    setErrors((prev) => ({ ...prev, from: "", to: prev.to === "From and To must be different" ? "" : prev.to }));
  };

  const updateTo = (city) => {
    setTo(city);
    setErrors((prev) => ({ ...prev, to: "" }));
  };

  const swapCities = () => {
    setFrom(to);
    setTo(from);
    setErrors((prev) => ({ ...prev, from: "", to: "" }));
  };

  const updateDate = (value) => {
    setDate(value);
    setErrors((prev) => ({ ...prev, date: "" }));
  };

  const validate = () => {
    const e = {};
    if (!from?.id) e.from = "Select departure city";
    if (!to?.id) e.to = "Select destination city";
    if (from?.id && to?.id && from.id === to.id) e.to = "From and To must be different";
    if (!date) e.date = "Select travel date";
    else if (date < minDate) e.date = "Past dates are not allowed";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev) => {
    ev.preventDefault();
    if (loading) return;
    if (!validate()) return;
    onSearch({ from, to, date });
  };

  return (
    <form onSubmit={submit} className="mt-5 border-b border-slate-200 pb-5">
      {citiesError && (
        <div className="mb-4 flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
          <AlertCircle size={14} /> {citiesError}
        </div>
      )}
      <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-2 xl:grid-cols-[1fr_auto_1fr_.9fr_auto]">
        <CitySelect label="From" value={from} onChange={updateFrom} cities={cities} loading={citiesLoading} placeholder="Departure city" error={errors.from} />
        <div className="flex items-end justify-center md:col-span-2 xl:col-span-1 xl:pt-5">
          <button
            type="button"
            onClick={swapCities}
            aria-label="Swap departure and destination cities"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#00a8e8]/50 bg-white text-[#00a8e8] transition hover:bg-[#f0fafc] focus:outline-none focus:ring-2 focus:ring-[#00a8e8]/30"
          >
            <ArrowLeftRight size={16} />
          </button>
        </div>
        <div className="xl:border-r xl:border-slate-200 xl:pr-4">
          <CitySelect label="To" value={to} onChange={updateTo} cities={cities} loading={citiesLoading} placeholder="Destination city" error={errors.to || (sameCity ? "From and To must be different" : "")} />
        </div>
        <label className="block xl:border-r xl:border-slate-200 xl:pr-4">
          <span className="mb-1 flex items-center gap-1.5 text-xs font-medium text-slate-500"><CalendarDays size={14} /> Travel Date</span>
          <input
            type="date"
            min={minDate}
            value={date}
            onChange={(e) => updateDate(e.target.value)}
            className={`w-full rounded-lg border border-transparent bg-transparent py-2 text-base font-bold text-[#111827] outline-none ${errors.date || dateInvalid ? "text-red-600" : "focus:border-[#00a8e8]"}`}
          />
          {(errors.date || (date && date < minDate)) && <p className="mt-1 text-[11px] text-red-600">{errors.date || "Past dates are not allowed"}</p>}
        </label>
        <button
          type="submit"
          disabled={!canSearch}
          className="flex min-h-[52px] w-full items-center justify-center gap-2 self-center rounded-xl bg-[#026381] px-7 text-base font-bold text-white shadow-[0_8px_20px_rgba(2,99,129,0.24)] transition-all hover:-translate-y-0.5 hover:bg-[#0C3D4C] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 md:col-span-2 xl:col-span-1 xl:w-auto"
        >
          {loading ? <><Loader2 size={18} className="animate-spin" /> Searching...</> : <><Search size={18} /> Search Buses</>}
        </button>
      </div>
    </form>
  );
}