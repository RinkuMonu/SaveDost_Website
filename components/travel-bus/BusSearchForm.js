"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CalendarDays, Search, Loader2, ArrowLeftRight } from "lucide-react";
import CitySelect from "./CitySelect";
import { BUS_API, normalizeCities, todayISO } from "./busUtils";
import { travelCache } from "../travel-cache";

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

const FETCH_TIMEOUT_MS = 4000;

function fetchWithTimeout(url, opts, ms = FETCH_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  const promise = fetch(url, { ...opts, signal: controller.signal });
  return promise.finally(() => clearTimeout(timer));
}

export default function BusSearchForm({ onSearch, loading, initialSearch = null }) {
  const [cities, setCities] = useState(SAMPLE_CITIES);
  const [citiesLoading, setCitiesLoading] = useState(false);
  const [from, setFrom] = useState(initialSearch?.from || null);
  const [to, setTo] = useState(initialSearch?.to || null);
  const [date, setDate] = useState(initialSearch?.date || todayISO());
  const [errors, setErrors] = useState({});
  const mountedRef = useRef(true);

  useEffect(() => {
    if (!initialSearch) return;
    setFrom(initialSearch.from || null);
    setTo(initialSearch.to || null);
    setDate(initialSearch.date || todayISO());
  }, [initialSearch]);

  const loadCities = () => {
    setCitiesLoading(true);
    const fetcher = async () => {
      const res = await fetchWithTimeout(`${BUS_API}/source`, {
        credentials: "include",
        cache: "no-store",
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Unable to load cities");
      const list = normalizeCities(data);
      if (!list.length) throw new Error("No cities returned");
      return list;
    };
    travelCache.getOrFetch("bus:cities", fetcher).then((list) => {
      if (!mountedRef.current) return;
      setCities(list);
      setCitiesLoading(false);
    }).catch(() => {
      if (!mountedRef.current) return;
      setCitiesLoading(false);
    });
  };

  useEffect(() => {
    mountedRef.current = true;
    loadCities();
    return () => { mountedRef.current = false; };
  }, []);

  const minDate = useMemo(() => todayISO(), []);
  const sameCity = Boolean(from?.id && to?.id && from.id === to.id);
  const dateInvalid = !date || date < minDate;
  const canSearch = Boolean(from?.id && to?.id && date && !sameCity && !dateInvalid && !loading);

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
    <form onSubmit={submit} className="mt-5 rounded-2xl border border-gray-200 px-5 py-5 sm:px-7">
      <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-2 xl:grid-cols-[1fr_auto_1fr_.9fr_auto]">
        <CitySelect
          label="From"
          value={from}
          onChange={updateFrom}
          cities={cities}
          loading={citiesLoading && cities.length === 0}
          placeholder="Departure city"
          error={errors.from}
        />
        <div className="flex items-end justify-center md:col-span-2 xl:col-span-1 xl:pb-0.5">
          <button
            type="button"
            onClick={swapCities}
            aria-label="Swap departure and destination cities"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#d8e7ec] bg-white text-[#026381] transition hover:bg-[#f0fafc] focus:outline-none focus:ring-2 focus:ring-[#00a8e8]/30"
          >
            <ArrowLeftRight size={18} />
          </button>
        </div>
        <CitySelect
          label="To"
          value={to}
          onChange={updateTo}
          cities={cities}
          loading={citiesLoading && cities.length === 0}
          placeholder="Destination city"
          error={errors.to || (sameCity ? "From and To must be different" : "")}
        />
        <label className="block">
          <span className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-500"><CalendarDays size={14} /> Travel Date</span>
          <input
            type="date"
            min={minDate}
            value={date}
            onChange={(e) => updateDate(e.target.value)}
            className={`w-full rounded-xl border bg-[#f7fafb] px-4 py-3 text-sm font-semibold text-[#111827] outline-none ${errors.date || dateInvalid ? "border-red-300" : "border-[#d8e7ec] focus:border-[#00a8e8]"}`}
          />
          {(errors.date || (date && date < minDate)) && <p className="mt-1 text-[11px] text-red-600">{errors.date || "Past dates are not allowed"}</p>}
        </label>
        <button
          type="submit"
          disabled={!canSearch}
          className="flex min-h-[52px] w-full items-center justify-center gap-2 self-end rounded-xl bg-[#00a8e8] px-7 text-base font-bold text-white shadow-[0_7px_18px_rgba(0,168,232,0.2)] transition-all hover:-translate-y-0.5 hover:bg-[#026381] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 md:col-span-2 xl:col-span-1 xl:w-auto"
        >
          {loading ? <><Loader2 size={18} className="animate-spin" /> Searching...</> : <><Search size={18} /> Search Buses</>}
        </button>
      </div>
    </form>
  );
}
