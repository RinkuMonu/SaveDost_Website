"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarDays, Search, AlertCircle, ArrowLeftRight, Users } from "lucide-react";
import CitySelect from "../travel-bus/CitySelect";
import { todayISO } from "../travel-bus/busUtils";

const SAMPLE_STATIONS = [
  { id: "ndls", name: "New Delhi (NDLS)" },
  { id: "jp", name: "Jaipur (JP)" },
  { id: "adi", name: "Ahmedabad (ADI)" },
  { id: "bct", name: "Mumbai Central (MMCT)" },
  { id: "pune", name: "Pune (PUNE)" },
  { id: "bpl", name: "Bhopal (BPL)" },
  { id: "lko", name: "Lucknow NR (LKO)" },
  { id: "agc", name: "Agra Cantt (AGC)" },
  { id: "cnB", name: "Kanpur Central (CNB)" },
  { id: "hwh", name: "Howrah (HWH)" },
];

const TRAIN_CLASSES = ["SL", "3A", "2A", "1A"];

export default function TrainSearchForm({ onSearch, initialSearch = null }) {
  const [from, setFrom] = useState(initialSearch?.from || null);
  const [to, setTo] = useState(initialSearch?.to || null);
  const [date, setDate] = useState(initialSearch?.date || todayISO());
  const [trainClass, setTrainClass] = useState(initialSearch?.trainClass || "SL");
  const [passengers, setPassengers] = useState(initialSearch?.passengers || 1);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!initialSearch) return;
    setFrom(initialSearch.from || null);
    setTo(initialSearch.to || null);
    setDate(initialSearch.date || todayISO());
    setTrainClass(initialSearch.trainClass || "SL");
    setPassengers(initialSearch.passengers || 1);
  }, [initialSearch]);

  const minDate = useMemo(() => todayISO(), []);
  const sameStation = Boolean(from?.id && to?.id && from.id === to.id);
  const dateInvalid = !date || date < minDate;
  const passengersInvalid = !passengers || Number(passengers) < 1 || Number(passengers) > 6;
  const canSearch = Boolean(from?.id && to?.id && date && trainClass && !sameStation && !dateInvalid && !passengersInvalid);

  const updateFrom = (station) => {
    setFrom(station);
    setErrors((prev) => ({ ...prev, from: "", to: prev.to === "From and To must be different" ? "" : prev.to }));
  };

  const updateTo = (station) => {
    setTo(station);
    setErrors((prev) => ({ ...prev, to: "" }));
  };

  const swapStations = () => {
    setFrom(to);
    setTo(from);
    setErrors((prev) => ({ ...prev, from: "", to: "" }));
  };

  const submit = (ev) => {
    ev.preventDefault();
    const e = {};
    if (!from?.id) e.from = "Select departure station";
    if (!to?.id) e.to = "Select destination station";
    if (from?.id && to?.id && from.id === to.id) e.to = "From and To must be different";
    if (!date) e.date = "Select travel date";
    else if (date < minDate) e.date = "Past dates are not allowed";
    if (!trainClass) e.trainClass = "Select class";
    if (!passengers || Number(passengers) < 1 || Number(passengers) > 6) e.passengers = "Select 1 to 6 passengers";
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    onSearch({ from, to, date, trainClass, passengers: Number(passengers) });
  };

  return (
    <form onSubmit={submit} className="mt-5 rounded-2xl border border-gray-200 px-5 py-5 sm:px-7">
      {errors.form && (
        <div className="mb-4 flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
          <AlertCircle size={14} /> {errors.form}
        </div>
      )}
      <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-2 xl:grid-cols-[1fr_auto_1fr_.8fr_.7fr_auto]">
        <CitySelect label="From Station" value={from} onChange={updateFrom} cities={SAMPLE_STATIONS} loading={false} placeholder="Departure station" error={errors.from} />
        <div className="flex items-end justify-center md:col-span-2 xl:col-span-1 xl:pb-0.5">
          <button
            type="button"
            onClick={swapStations}
            aria-label="Swap departure and destination stations"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#d8e7ec] bg-white text-[#026381] transition hover:bg-[#f0fafc] focus:outline-none focus:ring-2 focus:ring-[#00a8e8]/30"
          >
            <ArrowLeftRight size={18} />
          </button>
        </div>
        <CitySelect label="To Station" value={to} onChange={updateTo} cities={SAMPLE_STATIONS} loading={false} placeholder="Destination station" error={errors.to || (sameStation ? "From and To must be different" : "")} />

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

        <div className="grid grid-cols-2 gap-3 xl:grid-cols-1">
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-slate-500">Class</span>
            <div className="native-select-wrap">
              <select
                value={trainClass}
                onChange={(e) => { setTrainClass(e.target.value); setErrors((prev) => ({ ...prev, trainClass: "" })); }}
                className={`w-full rounded-xl border bg-[#f7fafb] px-4 py-3 text-sm font-semibold text-[#111827] outline-none ${errors.trainClass ? "border-red-300" : "border-[#d8e7ec] focus:border-[#00a8e8]"}`}
              >
                {TRAIN_CLASSES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            {errors.trainClass && <p className="mt-1 text-[11px] text-red-600">{errors.trainClass}</p>}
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
        </div>

        <button
          type="submit"
          disabled={!canSearch}
          className="flex min-h-[52px] w-full items-center justify-center gap-2 self-end rounded-xl bg-[#00a8e8] px-7 text-base font-bold text-white shadow-[0_7px_18px_rgba(0,168,232,0.2)] transition-all hover:-translate-y-0.5 hover:bg-[#026381] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 md:col-span-2 xl:col-span-1 xl:w-auto"
        >
          <Search size={18} /> Search Trains
        </button>
      </div>
    </form>
  );
}
