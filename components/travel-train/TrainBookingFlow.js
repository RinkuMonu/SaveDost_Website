"use client";

import { useState } from "react";
import TrainSearchForm from "./TrainSearchForm";
import TrainResults from "./TrainResults";
import TrainSeatSelection from "./TrainSeatSelection";
import TrainPassengerDetails from "./TrainPassengerDetails";

const STEPS = ["Search", "Trains", "Seats", "Passengers"];

const INITIAL_BOOKING = {
  search: {
    from: null,
    to: null,
    date: "",
    trainClass: "SL",
    passengers: 1,
  },
  selectedTrain: null,
  seats: [],
  passengers: [],
  contact: { mobile: "", email: "" },
};

export default function TrainBookingFlow() {
  const [step, setStep] = useState(0);
  const [maxStep, setMaxStep] = useState(0);
  const [booking, setBooking] = useState(INITIAL_BOOKING);

  const goTo = (next) => {
    setStep(next);
    setMaxStep((prev) => Math.max(prev, next));
  };

  const handleSearch = (search) => {
    setBooking((prev) => ({ ...prev, search }));
    goTo(1);
  };

  const handleSelectTrain = (train) => {
    setBooking((prev) => ({ ...prev, selectedTrain: train, seats: [] }));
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

  const canGoTo = (i) => i <= maxStep && i !== step;

  return (
    <div className="w-full">
      <div className="mb-5 flex flex-wrap gap-2">
        {STEPS.map((label, i) => {
          const active = i === step;
          const done = i < step;
          const clickable = canGoTo(i);
          const cls = `rounded-full px-3 py-1 text-[11px] font-semibold transition ${
            active ? "bg-[#026381] text-white" : done ? "bg-[#d9f0f5] text-[#026381]" : "bg-slate-100 text-slate-400"
          } ${clickable ? "cursor-pointer hover:brightness-95" : "cursor-default"}`;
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

      {step === 0 && <TrainSearchForm initialSearch={booking.search} onSearch={handleSearch} />}

      {step === 1 && (
        <TrainResults
          search={booking.search}
          onBack={() => setStep(0)}
          onSelect={handleSelectTrain}
        />
      )}

      {step === 2 && (
        <TrainSeatSelection
          booking={booking}
          onBack={() => setStep(1)}
          onContinue={handleSeatsContinue}
        />
      )}

      {step === 3 && (
        <TrainPassengerDetails
          booking={booking}
          onBack={() => setStep(2)}
          onContinue={handlePassengersContinue}
        />
      )}

      {step === 4 && (
        <div className="mt-5 rounded-2xl border border-dashed border-[#8acddd] bg-[#f4fbfd] px-6 py-10 text-center">
          <button type="button" onClick={() => setStep(3)} className="mb-3 text-sm font-semibold text-[#026381] hover:underline">Back</button>
          <h3 className="text-base font-bold text-[#0C3D4C]">Summary</h3>
          <p className="mt-1 text-sm text-slate-600">Summary will appear here.</p>
        </div>
      )}
    </div>
  );
}
