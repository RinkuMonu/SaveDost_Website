"use client";

import { CheckCircle2, XCircle, Clock3, Home, RotateCcw } from "lucide-react";

const STATUS_MAP = {
  success: {
    title: "Booking confirmed",
    Icon: CheckCircle2,
    iconClass: "text-emerald-500",
    statusClass: "text-emerald-700 bg-emerald-50 border-emerald-100",
    label: "Success",
    message: "Your flight ticket has been booked successfully.",
  },
  failed: {
    title: "Payment failed",
    Icon: XCircle,
    iconClass: "text-red-500",
    statusClass: "text-red-700 bg-red-50 border-red-100",
    label: "Failed",
    message: "Payment could not be completed. Please try again.",
  },
  pending: {
    title: "Payment pending",
    Icon: Clock3,
    iconClass: "text-amber-500",
    statusClass: "text-amber-700 bg-amber-50 border-amber-100",
    label: "Pending",
    message: "Your payment is being processed. The status will update soon.",
  },
};

export default function FlightBookingResult({ result, booking, onBackToHome, onTryAgain }) {
  const status = result?.status || "pending";
  const cfg = STATUS_MAP[status] || STATUS_MAP.pending;
  const Icon = cfg.Icon;
  const flight = booking?.selectedFlight || {};
  const search = booking?.search || {};
  const showBookingId = status === "success" || status === "pending";

  return (
    <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
      <div className="text-center">
        <Icon className={`mx-auto h-14 w-14 ${cfg.iconClass}`} />
        <h2 className="mt-4 text-2xl font-extrabold text-[#0C3D4C]">{cfg.title}</h2>
        <p className="mt-2 text-sm text-slate-600">{cfg.message}</p>
      </div>

      <div className="mx-auto mt-6 max-w-2xl rounded-xl bg-[#f7fafb] p-5 text-sm">
        <div className="mb-4 flex justify-center">
          <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${cfg.statusClass}`}>{cfg.label}</span>
        </div>
        <dl className="grid gap-3 sm:grid-cols-2">
          {showBookingId && (
            <div><dt className="text-xs text-slate-500">Booking ID</dt><dd className="break-all font-semibold text-[#111827]">{result?.bookingId || "SD-FLT-482913"}</dd></div>
          )}
          <div><dt className="text-xs text-slate-500">Flight</dt><dd className="font-semibold text-[#111827]">{flight.airline || "—"}{flight.flightNumber ? ` (${flight.flightNumber})` : ""}</dd></div>
          <div><dt className="text-xs text-slate-500">Route</dt><dd className="font-semibold text-[#111827]">{search.from?.name || "—"} → {search.to?.name || "—"}</dd></div>
          <div><dt className="text-xs text-slate-500">Date</dt><dd className="font-semibold text-[#111827]">{search.date || "—"}</dd></div>
        </dl>
      </div>

      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onBackToHome}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#00a8e8] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#026381]"
        >
          <Home size={16} /> Back to home
        </button>
        {status === "failed" && (
          <button
            type="button"
            onClick={onTryAgain}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#cfe5eb] bg-white px-6 py-3 text-sm font-bold text-[#026381] transition hover:bg-[#f4fbfd]"
          >
            <RotateCcw size={16} /> Try again
          </button>
        )}
      </div>
    </div>
  );
}
