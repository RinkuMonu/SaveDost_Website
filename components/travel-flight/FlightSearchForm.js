"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarDays, Search, ArrowLeftRight, Users } from "lucide-react";
import CitySelect from "../travel-bus/CitySelect";
import { todayISO } from "../travel-bus/busUtils";

const SAMPLE_CITIES = [
  { id: "del", name: "Delhi (DEL)" },
  { id: "bom", name: "Mumbai (BOM)" },
  { id: "blr", name: "Bengaluru (BLR)" },
  { id: "maa", name: "Chennai (MAA)" },
  { id: "ccu", name: "Kolkata (CCU)" },
  { id: "hyd", name: "Hyderabad (HYD)" },
  { id: "pnq", name: "Pune (PNQ)" },
  { id: "amd", name: "Ahmedabad (AMD)" },
  { id: "jai", name: "Jaipur (JAI)" },
  { id: "goi", name: "Goa (GOI)" },
];

const FLIGHT_CLASSES = ["Economy", "Premium Economy", "Business"];

export default function FlightSearchForm({ onSearch, initialSearch = null }) {
  const [from, setFrom] = useState(initialSearch?.from || null);
  const [to, setTo] = useState(initialSearch?.to || null);
  const [date, setDate] = useState(initialSearch?.date || todayISO());
  const [passengers, setPassengers] = useState(initialSearch?.passengers || 1);
  const [flightClass, setFlightClass] = useState(initialSearch?.flightClass || "Economy");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!initialSearch) return;
    setFrom(initialSearch.from || null);
    setTo(initialSearch.to || null);
    setDate(initialSearch.date || todayISO());
    setPassengers(initialSearch.passengers || 1);
    setFlightClass(initialSearch.flightClass || "Economy");
  }, [initialSearch]);

  const minDate = useMemo(() => todayISO(), []);
  const sameCity = Boolean(from?.id && to?.id && from.id === to.id);
  const dateInvalid = !date || date < minDate;
  const passengersInvalid = !passengers || Number(passengers) < 1 || Number(passengers) > 6;
  const canSearch = Boolean(from?.id && to?.id && date && flightClass && !sameCity && !dateInvalid && !passengersInvalid);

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

  const submit = (ev) => {
    ev.preventDefault();
    const e = {};
    if (!from?.id) e.from = "Select departure city";
    if (!to?.id) e.to = "Select destination city";
    if (from?.id && to?.id && from.id === to.id) e.to = "From and To must be different";
    if (!date) e.date = "Select travel date";
    else if (date < minDate) e.date = "Past dates are not allowed";
    if (!flightClass) e.flightClass = "Select class";
    if (!passengers || Number(passengers) < 1 || Number(passengers) > 6) e.passengers = "Select 1 to 6 passengers";
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    onSearch({ from, to, date, passengers: Number(passengers), flightClass });
  };

  return (
    <form onSubmit={submit} className="mt-5 rounded-2xl border border-gray-200 px-5 py-5 sm:px-7">
      <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-2 xl:grid-cols-[1fr_auto_1fr_.8fr_.7fr_.9fr_auto]">
        <CitySelect label="From" value={from} onChange={updateFrom} cities={SAMPLE_CITIES} loading={false} placeholder="Departure city" error={errors.from} />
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
        <CitySelect label="To" value={to} onChange={updateTo} cities={SAMPLE_CITIES} loading={false} placeholder="Destination city" error={errors.to || (sameCity ? "From and To must be different" : "")} />

        <label className="block">
          <span className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-500"><CalendarDays size={14} /> Date</span>
          <input
            type="date"
            min={minDate}
            value={date}
            onChange={(e) => { setDate(e.target.value); setErrors((prev) => ({ ...prev, date: "" })); }}
            className={`w-full rounded-xl border bg-[#f7fafb] px-4 py-3 text-sm font-semibold text-[#111827] outline-none ${errors.date || (date && dateInvalid) ? "border-red-300" : "border-[#d8e7ec] focus:border-[#00a8e8]"}`}
          />
          {(errors.date || (date && date < minDate)) && <p className="mt-1 text-[11px] text-red-600">{errors.date || "Past dates are not allowed"}</p>}
        </label>

        <label className="block">
          <span className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-500"><Users size={14} /> Passengers</span>
          <div className="native-select-wrap">
            <select
              value={passengers}
              onChange={(e) => { setPassengers(Number(e.target.value)); setErrors((prev) => ({ ...prev, passengers: "" })); }}
              className={`w-full rounded-xl border bg-[#f7fafb] px-4 py-3 text-sm font-semibold text-[#111827] outline-none ${errors.passengers ? "border-red-300" : "border-[#d8e7ec] focus:border-[#00a8e8]"}`}
            >
              {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} Passenger{n > 1 ? "s" : ""}</option>)}
            </select>
          </div>
          {errors.passengers && <p className="mt-1 text-[11px] text-red-600">{errors.passengers}</p>}
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-slate-500">Class</span>
          <div className="native-select-wrap">
            <select
              value={flightClass}
              onChange={(e) => { setFlightClass(e.target.value); setErrors((prev) => ({ ...prev, flightClass: "" })); }}
              className={`w-full rounded-xl border bg-[#f7fafb] px-4 py-3 text-sm font-semibold text-[#111827] outline-none ${errors.flightClass ? "border-red-300" : "border-[#d8e7ec] focus:border-[#00a8e8]"}`}
            >
              {FLIGHT_CLASSES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          {errors.flightClass && <p className="mt-1 text-[11px] text-red-600">{errors.flightClass}</p>}
        </label>

        <button
          type="submit"
          disabled={!canSearch}
          className="flex min-h-[52px] w-full items-center justify-center gap-2 self-end rounded-xl bg-[#00a8e8] px-7 text-base font-bold text-white shadow-[0_7px_18px_rgba(0,168,232,0.2)] transition-all hover:-translate-y-0.5 hover:bg-[#026381] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 md:col-span-2 xl:col-span-1 xl:w-auto"
        >
          <Search size={18} /> Search Flights
        </button>
      </div>
    </form>
  );
}
