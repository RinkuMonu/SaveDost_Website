"use client";

import PaymentAppModal from "../payments/PaymentAppModal";
import { usePaymentQr } from "../payments/usePaymentQr";
import { useState } from "react";
import { ArrowLeft, Loader2, AlertCircle, Wallet } from "lucide-react";
import { formatINR } from "./busUtils";

const TAX_RATE = 0.05;

export default function BusBookingSummary({ booking, onBack, onResult }) {
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");
  const { qrOpen, openQr, closeQr } = usePaymentQr();

  const fare = Number(booking.totalFare || booking.selectedSeats.reduce((sum, s) => sum + (Number(s.fare) || Number(booking.trip?.fare) || 0), 0));
  const taxes = Math.round(fare * TAX_RATE);
  const total = fare + taxes;

  const pay = async () => {
    if (paying) return;
    setPaying(true);
    setError("");
    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      const roll = Math.random();
      const bookingId = `SD${Date.now().toString().slice(-8)}${Math.floor(100 + Math.random() * 900)}`;
      if (roll < 0.72) {
        onResult({ status: "success", bookingId, booking, fare, taxes, total, message: "Your bus ticket has been booked successfully." });
      } else if (roll < 0.88) {
        onResult({ status: "pending", bookingId, booking, fare, taxes, total, message: "Payment is pending. We will confirm your booking shortly." });
      } else {
        onResult({ status: "failed", bookingId, booking, fare, taxes, total, message: "Payment could not be completed. Please try again." });
      }
    } catch {
      setError("Unable to process payment. Please try again.");
    } finally {
      setPaying(false);
    }
  };

  const payApp = () => {
    if (paying) return;
    openQr("Bus Booking");
  };

  return (
    <div className="mt-6 space-y-5">
      <PaymentAppModal open={qrOpen} onClose={closeQr} service="Bus Booking" />
      <button type="button" onClick={onBack} disabled={paying} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#026381] hover:underline disabled:opacity-50"><ArrowLeft size={15} /> Back</button>

      <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
        <div className="space-y-5">
          <div className="rounded-2xl border border-[#e2eef5] bg-white shadow-[0_8px_24px_rgba(12,45,62,0.04)] p-5">
            <h3 className="text-base font-bold text-[#0C3D4C]">Bus & Journey</h3>
            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div><dt className="text-xs text-slate-500">Operator</dt><dd className="font-semibold text-[#111827]">{booking.trip.travels}</dd></div>
              <div><dt className="text-xs text-slate-500">Bus Type</dt><dd className="font-semibold text-[#111827]">{booking.trip.busType || "â€”"}</dd></div>
              <div><dt className="text-xs text-slate-500">Route</dt><dd className="font-semibold text-[#111827]">{booking.from?.name} â†’ {booking.to?.name}</dd></div>
              <div><dt className="text-xs text-slate-500">Date</dt><dd className="font-semibold text-[#111827]">{booking.date}</dd></div>
              <div><dt className="text-xs text-slate-500">Departure / Arrival</dt><dd className="font-semibold text-[#111827]">{booking.trip.departureTime || "â€”"} / {booking.trip.arrivalTime || "â€”"}</dd></div>
              <div><dt className="text-xs text-slate-500">Seats</dt><dd className="font-semibold text-[#111827]">{booking.selectedSeats.map((s) => s.name).join(", ")}</dd></div>
              <div><dt className="text-xs text-slate-500">Boarding</dt><dd className="font-semibold text-[#111827]">{booking.boardingPoint?.location || "â€”"} {booking.boardingPoint?.time ? `(${booking.boardingPoint.time})` : ""}</dd></div>
              <div><dt className="text-xs text-slate-500">Dropping</dt><dd className="font-semibold text-[#111827]">{booking.droppingPoint?.location || "â€”"} {booking.droppingPoint?.time ? `(${booking.droppingPoint.time})` : ""}</dd></div>
            </dl>
          </div>

          <div className="rounded-2xl border border-[#e2eef5] bg-white shadow-[0_8px_24px_rgba(12,45,62,0.04)] p-5">
            <h3 className="text-base font-bold text-[#0C3D4C]">Passengers</h3>
            <div className="mt-3 space-y-2">
              {booking.passengers.map((p, i) => (
                <div key={`${p.seatName}-${i}`} className="flex items-center justify-between rounded-lg bg-[#f7fafb] px-3 py-2 text-sm">
                  <span className="font-medium text-[#111827]">{p.name || `${p.firstName || ""} ${p.lastName || ""}`.trim()} <span className="text-slate-500">({p.gender}, {p.age})</span></span>
                  <span className="text-xs font-semibold text-[#026381]">Seat {p.seatName}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-slate-500">Contact: {booking.contact.mobile} Â· {booking.contact.email}</p>
          </div>
        </div>

        <div className="h-fit rounded-2xl border border-[#d8e7ec] bg-white p-5">
          <h3 className="text-base font-bold text-[#0C3D4C]">Price Breakup</h3>
          <div className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-slate-500">Base fare</span><span className="font-medium text-[#111827]">{formatINR(fare)}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Taxes & fees</span><span className="font-medium text-[#111827]">{formatINR(taxes)}</span></div>
            <div className="flex justify-between border-t border-slate-100 pt-3 text-base font-bold"><span className="text-[#111827]">Total</span><span className="text-[#026381]">{formatINR(total)}</span></div>
          </div>

          <div className="mt-4 rounded-xl bg-[#f7fafb] p-3 text-sm text-slate-600">
            <div className="flex items-center gap-1.5"><Wallet size={15} className="text-[#026381]" /> <span>Continue in the finUnique app to complete your booking.</span></div>
          </div>

          {error && <p className="mt-3 flex items-center gap-1.5 text-xs text-red-600"><AlertCircle size={13} /> {error}</p>}

          <button onClick={payApp} disabled={paying}
            className="mt-4 w-full rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0C3D4C] disabled:cursor-not-allowed disabled:opacity-60">
            {paying ? <span className="inline-flex items-center gap-2"><Loader2 size={16} className="animate-spin" /> Processing...</span> : `Pay ${formatINR(total)}`}
          </button>
          <p className="mt-2 text-center text-[11px] text-slate-400">No payment is processed on this website.</p>
        </div>
      </div>
    </div>
  );
}