"use client";

import { useState } from "react";
import PaymentAppModal from "../payments/PaymentAppModal";
import { usePaymentQr } from "../payments/usePaymentQr";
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
  const { qrOpen, openQr, closeQr } = usePaymentQr();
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

  const handlePayApp = () => {
    if (paying || step !== 4) return;
    openQr("Flight Booking");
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
      <PaymentAppModal open={qrOpen} onClose={closeQr} service="Flight Booking" />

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
          onPay={handlePayApp}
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

      {/* EaseMyTrip-style Flight Information & Routes */}
      <section className="mt-10 space-y-8 border-t border-[#E2E8F0] pt-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
            Why Book With finUnique
          </p>
          <h2 className="mt-1 text-xl font-bold text-[#0C3D4C] sm:text-2xl">
            Fast, transparent domestic &amp; international flight bookings
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Best Fare Deals", desc: "Compare leading airlines side-by-side and grab competitive fares with zero hidden charges." },
              { title: "Instant E-Ticket", desc: "Receive confirmed flight tickets and PNR details immediately after payment." },
              { title: "Easy Cancellations & Refunds", desc: "Simple rescheduling and fast refund processing directly to your finUnique wallet or bank." },
              { title: "24x7 Travel Support", desc: "Dedicated assistance for web check-in, baggage rules, and itinerary changes." },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
                <h3 className="text-sm font-semibold text-[#0C3D4C]">{item.title}</h3>
                <p className="mt-1.5 text-xs text-[#6B7280]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6">
          <h3 className="text-base font-bold text-[#0C3D4C]">Popular Flight Routes</h3>
          <div className="mt-3 grid gap-2 text-xs text-[#374151] sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Delhi (DEL) → Mumbai (BOM)",
              "Mumbai (BOM) → Bengaluru (BLR)",
              "Delhi (DEL) → Bengaluru (BLR)",
              "Hyderabad (HYD) → Delhi (DEL)",
              "Kolkata (CCU) → Mumbai (BOM)",
              "Delhi (DEL) → Dubai (DXB)",
            ].map((route) => (
              <div key={route} className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 font-medium">
                {route}
              </div>
            ))}
          </div>
        </div>

        {/*
        <div>
          <h3 className="text-lg font-bold text-[#0C3D4C]">Flight Booking FAQs</h3>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {[
              { q: "How do I book a cheap flight on finUnique?", a: "Search your route, compare fares across airlines, and book early or use flexible dates for the lowest prices." },
              { q: "Can I book both one-way and round-trip flights?", a: "Yes, you can search and book one-way, round-trip, and multi-city domestic or international flights." },
              { q: "How will I get my flight ticket?", a: "Your e-ticket and PNR are generated instantly after payment and sent to your registered email and finUnique account." },
              { q: "What if I need to cancel or reschedule?", a: "You can request cancellations or date changes as per airline fare rules with transparent refund tracking." },
            ].map((faq) => (
              <div key={faq.q} className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                <h4 className="text-sm font-semibold text-[#0C3D4C]">{faq.q}</h4>
                <p className="mt-1 text-xs text-[#6B7280]">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        */}
      </section>
    </div>
  );
}
