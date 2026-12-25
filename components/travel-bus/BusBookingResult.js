"use client";

import { CheckCircle2, XCircle, Clock3, BusFront, Home } from "lucide-react";
import { formatINR } from "./busUtils";

const STATUS_MAP = {
  success: {
    title: "Booking Confirmed",
    Icon: CheckCircle2,
    iconClass: "text-emerald-500",
    statusClass: "text-emerald-700 bg-emerald-50 border-emerald-100",
    label: "Success",
  },
  failed: {
    title: "Booking Failed",
    Icon: XCircle,
    iconClass: "text-red-500",
    statusClass: "text-red-700 bg-red-50 border-red-100",
    label: "Failed",
  },
  pending: {
    title: "Booking Pending",
    Icon: Clock3,
    iconClass: "text-amber-500",
    statusClass: "text-amber-700 bg-amber-50 border-amber-100",
    label: "Pending",
  },
};

export default function BusBookingResult({ result, onNewSearch }) {
  const status = result?.status || (result?.success ? "success" : "failed");
  const cfg = STATUS_MAP[status] || STATUS_MAP.failed;
  const Icon = cfg.Icon;
  const booking = result?.booking;

  return (
    <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
      <div className="text-center">
        <Icon className={`mx-auto h-14 w-14 ${cfg.iconClass}`} />
        <h2 className="mt-4 text-2xl font-extrabold text-[#0C3D4C]">{cfg.title}</h2>
        <p className="mt-2 text-sm text-slate-600">{result?.message || "Booking status updated."}</p>
      </div>

      <div className="mx-auto mt-6 max-w-2xl rounded-xl bg-[#f7fafb] p-5 text-sm">
        <div className="mb-4 flex justify-center">
          <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${cfg.statusClass}`}>{cfg.label}</span>
        </div>
        <dl className="grid gap-3 sm:grid-cols-2">
          <div><dt className="text-xs text-slate-500">Booking ID</dt><dd className="break-all font-semibold text-[#111827]">{result?.bookingId || "—"}</dd></div>
          <div><dt className="text-xs text-slate-500">Amount</dt><dd className="font-semibold text-[#111827]">{formatINR(result?.total)}</dd></div>
          {booking && <>
            <div><dt className="text-xs text-slate-500">Route</dt><dd className="font-semibold text-[#111827]">{booking.from?.name} → {booking.to?.name}</dd></div>
            <div><dt className="text-xs text-slate-500">Date</dt><dd className="font-semibold text-[#111827]">{booking.date}</dd></div>
            <div><dt className="text-xs text-slate-500">Operator</dt><dd className="font-semibold text-[#111827]">{booking.trip?.travels}</dd></div>
            <div><dt className="text-xs text-slate-500">Seats</dt><dd className="font-semibold text-[#111827]">{booking.selectedSeats?.map((s) => s.name).join(", ")}</dd></div>
          </>}
        </dl>
        <p className="mt-4 text-[11px] text-slate-500 text-center">Demo booking - no ticket is issued.</p>
      </div>

      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <button onClick={onNewSearch} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#00a8e8] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#026381]">
          <Home size={16} /> Back to home
        </button>
        <button onClick={onNewSearch} className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#cfe5eb] bg-white px-6 py-3 text-sm font-bold text-[#026381] transition hover:bg-[#f4fbfd]">
          <BusFront size={16} /> Book Another Bus
        </button>
      </div>
    </div>
  );
}