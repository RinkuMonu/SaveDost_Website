"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import FlightSearchForm from "./FlightSearchForm";
import FlightResults from "./FlightResults";
import FlightSeatSelection from "./FlightSeatSelection";
import FlightPassengerDetails from "./FlightPassengerDetails";
import FlightBookingSummary from "./FlightBookingSummary";
import FlightBookingResult from "./FlightBookingResult";

const STEPS = ["Search", "Flights", "Seats", "Passengers", "Summary", "Result"];

const INITIAL_BOOKING = {
  search: {
    from: null,
    to: null,
    date: "",
    passengers: 1,
    flightClass: "Economy",
  },
  selectedFlight: null,
  seats: [],
  passengers: [],
  contact: { mobile: "", email: "" },
};

export default function FlightBookingFlow() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [maxStep, setMaxStep] = useState(0);
  const [booking, setBooking] = useState(INITIAL_BOOKING);
  const [paying, setPaying] = useState(false);
  const [result, setResult] = useState(null);

  const goTo = (next) => {
    setStep(next);
    setMaxStep((prev) => Math.max(prev, next));
  };

  const handleSearch = (search) => {
    setBooking((prev) => ({ ...prev, search }));
    goTo(1);
  };

  const handleSelectFlight = (flight) => {
    setBooking((prev) => ({ ...prev, selectedFlight: flight, seats: [] }));
    goTo(2);
  };

  const handleSeatsContinue = (seats) => {
    setBooking((prev) => ({ ...prev, seats }));
    goTo(3);
  };

  const handlePassengersContinue = ({ contact, passengers }) => {
    setBooking((prev) => ({ ...prev, contact, passengers }));
    goTo(4);
  };

  const handlePay = async () => {
    if (paying) return;
    setPaying(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      const statuses = ["success", "failed", "pending"];
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const bookingId = `SD-FLT-${Math.floor(100000 + Math.random() * 900000)}`;
      setResult({ status, bookingId });
      goTo(5);
    } finally {
      setPaying(false);
    }
  };

  const resetFlow = () => {
    setStep(0);
    setMaxStep(0);
    setBooking(INITIAL_BOOKING);
    setPaying(false);
    setResult(null);
  };

  const handleBackToHome = () => {
    resetFlow();
    router.push("/");
  };

  const handleTryAgain = () => {
    setResult(null);
    setStep(4);
  };

  const canGoTo = (i) => i <= maxStep && i !== step && !paying;

  return (
    <div className="w-full">
      <div className="mb-5 flex flex-wrap gap-2">
        {STEPS.map((label, i) => {
          const active = i === step;
          const done = i < step;
          const future = i > maxStep;
          const clickable = canGoTo(i);
          const cls = `rounded-full px-3 py-1 text-[11px] font-semibold transition ${
            active ? "bg-[#026381] text-white" : done ? "bg-[#d9f0f5] text-[#026381]" : "bg-slate-100 text-slate-400"
          } ${clickable ? "cursor-pointer hover:brightness-95" : future ? "cursor-not-allowed opacity-70" : "cursor-default"}`;
          return clickable ? (
            <button key={label} type="button" onClick={() => setStep(i)} className={cls}>
              {i + 1}. {label}
            </button>
          ) : (
            <div key={label} className={cls} aria-disabled={future ? "true" : undefined}>
              {i + 1}. {label}
            </div>
          );
        })}
      </div>

      {step === 0 && <FlightSearchForm initialSearch={booking.search} onSearch={handleSearch} />}

      {step === 1 && (
        <FlightResults
          search={booking.search}
          onBack={() => setStep(0)}
          onSelect={handleSelectFlight}
        />
      )}

      {step === 2 && (
        <FlightSeatSelection
          booking={booking}
          onBack={() => setStep(1)}
          onContinue={handleSeatsContinue}
        />
      )}

      {step === 3 && (
        <FlightPassengerDetails
          booking={booking}
          onBack={() => setStep(2)}
          onContinue={handlePassengersContinue}
        />
      )}

      {step === 4 && (
        <FlightBookingSummary
          booking={booking}
          onBack={() => !paying && setStep(3)}
          onPay={handlePay}
          paying={paying}
        />
      )}

      {step === 5 && (
        <FlightBookingResult
          result={result}
          booking={booking}
          onBackToHome={handleBackToHome}
          onTryAgain={handleTryAgain}
        />
      )}
    </div>
  );
}
