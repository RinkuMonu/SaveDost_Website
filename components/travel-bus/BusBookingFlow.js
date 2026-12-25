"use client";

import { useState, useEffect } from "react";
import BusSearchForm from "./BusSearchForm";
import BusResults from "./BusResults";
import BusSeatSelection from "./BusSeatSelection";
import BusPassengerDetails from "./BusPassengerDetails";
import BusBookingSummary from "./BusBookingSummary";
import BusBookingResult from "./BusBookingResult";
import { generateTrips } from "./busDemoData";

const STEPS = ["Search", "Buses", "Seats", "Passengers", "Summary", "Result"];

export default function BusBookingFlow() {
  const [step, setStep] = useState(0);
  const [maxStep, setMaxStep] = useState(0);
  const [search, setSearch] = useState(null);
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [booking, setBooking] = useState(null);
  const [result, setResult] = useState(null);

  const goTo = (next) => {
    setStep(next);
    setMaxStep((prev) => Math.max(prev, next));
  };

  const handleSearch = async (s) => {
    setSearch(s);
    setLoading(true);
    setTrips([]);
    goTo(1);

    await new Promise((resolve) => setTimeout(resolve, 600));

    const list = generateTrips(s.from.id, s.from.name, s.to.id, s.to.name, s.date);
    setTrips(list.length ? list : []);
    setLoading(false);
  };

  const reset = () => {
    setStep(0); setMaxStep(0); setSearch(null); setTrips([]); setSelectedTrip(null); setBooking(null); setResult(null);
  };

  const canGoTo = (i) => i <= maxStep && i !== step;

  return (
    <div className="w-full">
      <div className="mb-5 flex flex-wrap gap-2">
        {STEPS.map((label, i) => {
          const active = i === step;
          const done = i < step;
          const clickable = canGoTo(i);
          const cls = `rounded-full px-3 py-1 text-[11px] font-semibold transition ${active ? "bg-[#026381] text-white" : done ? "bg-[#d9f0f5] text-[#026381]" : "bg-slate-100 text-slate-400"} ${clickable ? "cursor-pointer hover:brightness-95" : "cursor-default"}`;
          return clickable ? (
            <button key={label} type="button" onClick={() => setStep(i)} className={cls}>
              {i + 1}. {label}
            </button>
          ) : (
            <div key={label} className={cls}>
              {i + 1}. {label}
            </div>
          );
        })}
      </div>

      {step === 0 && <BusSearchForm onSearch={handleSearch} loading={loading} initialSearch={search} />}

      {step === 1 && (
        <>
          <BusSearchForm onSearch={handleSearch} loading={loading} initialSearch={search} />
          <BusResults trips={trips} loading={loading} from={search?.from} to={search?.to} date={search?.date}
            onSelect={(trip) => { setSelectedTrip(trip); goTo(2); }} />
        </>
      )}

      {step === 2 && selectedTrip && (
        <BusSeatSelection trip={selectedTrip} from={search?.from} to={search?.to} date={search?.date}
          onBack={() => setStep(1)}
          onContinue={(b) => { setBooking(b); goTo(3); }} />
      )}

      {step === 3 && booking && (
        <BusPassengerDetails booking={booking} onBack={() => setStep(2)} onContinue={(b) => { setBooking(b); goTo(4); }} />
      )}

      {step === 4 && booking && (
        <BusBookingSummary booking={booking} onBack={() => setStep(3)} onResult={(r) => { setResult(r); goTo(5); }} />
      )}

      {step === 5 && result && <BusBookingResult result={result} onNewSearch={reset} />}
    </div>
  );
}