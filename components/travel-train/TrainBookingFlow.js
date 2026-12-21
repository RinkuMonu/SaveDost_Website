"use client";

import { useState } from "react";
import PaymentAppModal from "../payments/PaymentAppModal";
import { useRouter } from "next/navigation";
import TrainSearchForm from "./TrainSearchForm";
import TrainResults from "./TrainResults";
import TrainSeatSelection from "./TrainSeatSelection";
import TrainPassengerDetails from "./TrainPassengerDetails";
import TrainBookingSummary from "./TrainBookingSummary";
import TrainBookingResult from "./TrainBookingResult";

const STEPS = ["Search", "Trains", "Seats", "Passengers", "Summary", "Result"];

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
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [maxStep, setMaxStep] = useState(0);
  const [booking, setBooking] = useState(INITIAL_BOOKING);
  const [paying, setPaying] = useState(false);
  const [showPaymentApp, setShowPaymentApp] = useState(false);
  const [result, setResult] = useState(null);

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

  const handlePay = async () => {
    if (paying) return;
    setPaying(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      const statuses = ["success", "failed", "pending"];
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const bookingId = `SD-TRN-${Math.floor(100000 + Math.random() * 900000)}`;
      setResult({ status, bookingId });
      goTo(5);
    } finally {
      setPaying(false);
    }
  };

  const handlePayApp = () => {
    if (paying || step !== 4) return;
    setShowPaymentApp(true);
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
      <PaymentAppModal
        open={showPaymentApp}
        onClose={() => setShowPaymentApp(false)}
        service="Train Booking"
      />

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
        <TrainBookingSummary
          booking={booking}
          onBack={() => !paying && setStep(3)}
          onPay={handlePayApp}
          paying={paying}
        />
      )}

      {step === 5 && (
        <TrainBookingResult
          result={result}
          booking={booking}
          onBackToHome={handleBackToHome}
          onTryAgain={handleTryAgain}
        />
      )}
    </div>
  );
}
