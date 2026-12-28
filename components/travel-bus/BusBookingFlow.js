"use client";

import { useState } from "react";
import BusSearchForm from "./BusSearchForm";
import BusResults from "./BusResults";
import BusSeatSelection from "./BusSeatSelection";
import BusPassengerDetails from "./BusPassengerDetails";
import BusBookingSummary from "./BusBookingSummary";
import BusBookingResult from "./BusBookingResult";
import { busApi, normalizeTrips } from "./busUtils";

const STEPS = ["Search", "Buses", "Seats", "Passengers", "Summary", "Result"];

const SAMPLE_TRIPS = [
  { id: "d1", travels: "finUnique Express", busType: "AC Sleeper", departureTime: "21:30", arrivalTime: "05:45", duration: "8h 15m", durationMinutes: 495, departureMinutes: 1290, availableSeats: 12, fare: 899, rating: 4.6 },
  { id: "d2", travels: "Royal Roadways", busType: "Volvo AC Seater", departureTime: "06:15", arrivalTime: "12:00", duration: "5h 45m", durationMinutes: 345, departureMinutes: 375, availableSeats: 18, fare: 749, rating: 4.4 },
  { id: "d3", travels: "Moonlight Travels", busType: "Non-AC Sleeper", departureTime: "23:00", arrivalTime: "07:30", duration: "8h 30m", durationMinutes: 510, departureMinutes: 1380, availableSeats: 7, fare: 599, rating: 4.1 },
  { id: "d4", travels: "CityLink Bharat", busType: "AC Seater", departureTime: "13:45", arrivalTime: "19:10", duration: "5h 25m", durationMinutes: 325, departureMinutes: 825, availableSeats: 24, fare: 699, rating: 4.3 },
  { id: "d5", travels: "GreenLine Coaches", busType: "Electric AC Seater", departureTime: "08:30", arrivalTime: "13:20", duration: "4h 50m", durationMinutes: 290, departureMinutes: 510, availableSeats: 9, fare: 849, rating: 4.7 },
  { id: "d6", travels: "Sunrise Yatra", busType: "AC Sleeper", departureTime: "05:00", arrivalTime: "11:40", duration: "6h 40m", durationMinutes: 400, departureMinutes: 300, availableSeats: 15, fare: 799, rating: 4.2 },
  { id: "d7", travels: "Metro Connect", busType: "Luxury Volvo", departureTime: "16:00", arrivalTime: "21:15", duration: "5h 15m", durationMinutes: 315, departureMinutes: 960, availableSeats: 6, fare: 1099, rating: 4.8 },
  { id: "d8", travels: "Comfort Riders", busType: "Non-AC Seater", departureTime: "10:20", arrivalTime: "16:30", duration: "6h 10m", durationMinutes: 370, departureMinutes: 620, availableSeats: 21, fare: 499, rating: 4.0 },
];

export default function BusBookingFlow() {
  const [step, setStep] = useState(0);
  const [maxStep, setMaxStep] = useState(0);
  const [search, setSearch] = useState(null);
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchError, setSearchError] = useState("");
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
    setSearchError("");
    setTrips([]);
    goTo(1);
    try {
      const data = await busApi("getavailabletrips", {
        body: { source_id: s.from.id, destination_id: s.to.id, date_of_journey: s.date },
      });
      const list = normalizeTrips(data);
      setTrips(list.length ? list : SAMPLE_TRIPS);
    } catch {
      setTrips(SAMPLE_TRIPS);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setStep(0); setMaxStep(0); setSearch(null); setTrips([]); setSearchError(""); setSelectedTrip(null); setBooking(null); setResult(null);
  };

  const canGoTo = (i) => i <= maxStep && i !== step;

  return (
    <div className="w-full">


      {(step === 0 || step === 1) && (
        <BusSearchForm onSearch={handleSearch} loading={loading} initialSearch={search} />
      )}

      <div className="mt-4 mb-5 flex flex-wrap gap-2.5">
        {STEPS.map((label, i) => {
          const active = i === step;
          const done = i < step;
          const clickable = canGoTo(i);
          const subLabels = ["Find route", "Pick bus", "Select seat", "Add details", "Review", "Confirmed"];
          const cls = `rounded-lg border px-4 py-2 text-left transition ${active ? "border-[#026381] bg-[#026381] text-white" : done ? "border-[#bfe7f3] bg-[#eef8ff] text-[#026381]" : "border-slate-200 bg-white text-[#0c2d3e]"} ${clickable ? "cursor-pointer hover:border-[#0088cc]/40 hover:bg-[#f7fbff]" : "cursor-default"}`;
          const content = (
            <>
              <div className="text-xs font-bold leading-tight">
                {i + 1}. {label}
              </div>
              <div className={`mt-0.5 text-[11px] font-normal leading-tight ${active ? "text-white/85" : "text-slate-500"}`}>
                {subLabels[i] || ""}
              </div>
            </>
          );
          return clickable ? (
            <button key={label} type="button" onClick={() => setStep(i)} className={cls}>
              {content}
            </button>
          ) : (
            <div key={label} className={cls}>
              {content}
            </div>
          );
        })}
      </div>

      {step === 1 && (
        <BusResults trips={trips} loading={loading} error={searchError} from={search?.from} to={search?.to} date={search?.date}
          onSelect={(trip) => { setSelectedTrip(trip); goTo(2); }} />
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