"use client";

import { ArrowLeft, Loader2 } from "lucide-react";
import { getTrainPriceBreakup } from "./trainUtils";

export default function TrainBookingSummary({ booking, onBack, onPay, paying = false }) {
  const train = booking?.selectedTrain || {};
  const search = booking?.search || {};
  const seats = booking?.seats || [];
  const passengers = booking?.passengers || [];
  const breakup = getTrainPriceBreakup(train.fare, search.passengers || passengers.length || seats.length);

  return (
    <div className="mt-6 space-y-5">
      <button
        type="button"
        onClick={onBack}
        disabled={paying}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#026381] hover:underline disabled:cursor-not-allowed disabled:opacity-50"
      >
        <ArrowLeft size={15} /> Back
      </button>

      <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
        <div className="space-y-5">
          <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <h3 className="text-base font-bold text-[#0C3D4C]">Train Details</h3>
            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div><dt className="text-xs text-slate-500">Train Name</dt><dd className="font-semibold text-[#111827]">{train.name || "—"}</dd></div>
              <div><dt className="text-xs text-slate-500">Train Number</dt><dd className="font-semibold text-[#111827]">{train.number ? `#${train.number}` : "—"}</dd></div>
              <div><dt className="text-xs text-slate-500">Class</dt><dd className="font-semibold text-[#111827]">{search.trainClass || train.class || "—"}</dd></div>
              <div><dt className="text-xs text-slate-500">Departure / Arrival</dt><dd className="font-semibold text-[#111827]">{train.departureTime || "—"} / {train.arrivalTime || "—"}</dd></div>
            </dl>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <h3 className="text-base font-bold text-[#0C3D4C]">Journey</h3>
            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div><dt className="text-xs text-slate-500">From Station</dt><dd className="font-semibold text-[#111827]">{search.from?.name || "—"}</dd></div>
              <div><dt className="text-xs text-slate-500">To Station</dt><dd className="font-semibold text-[#111827]">{search.to?.name || "—"}</dd></div>
              <div><dt className="text-xs text-slate-500">Date</dt><dd className="font-semibold text-[#111827]">{search.date || "—"}</dd></div>
              <div><dt className="text-xs text-slate-500">Passengers</dt><dd className="font-semibold text-[#111827]">{search.passengers || passengers.length || 0}</dd></div>
            </dl>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <h3 className="text-base font-bold text-[#0C3D4C]">Selected Seats/Berths</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {seats.length ? seats.map((s) => (
                <span key={s.name} className="rounded-full bg-[#e8f6fa] px-3 py-1 text-xs font-semibold text-[#026381]">
                  {s.name}{s.berth ? ` · ${s.berth}` : ""}
                </span>
              )) : <p className="text-sm text-slate-500">No seats selected</p>}
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <h3 className="text-base font-bold text-[#0C3D4C]">Passengers</h3>
            <div className="mt-3 space-y-2">
              {passengers.map((p, i) => (
                <div key={`${p.seatName}-${i}`} className="flex items-center justify-between rounded-lg bg-[#f7fafb] px-3 py-2 text-sm">
                  <span className="font-medium text-[#111827]">{p.name} <span className="text-slate-500">({p.gender}, {p.age})</span></span>
                  <span className="text-xs font-semibold text-[#026381]">Seat {p.seatName}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-slate-500">Contact: {booking?.contact?.mobile || "—"} · {booking?.contact?.email || "—"}</p>
          </div>
        </div>

        <div className="h-fit rounded-2xl border border-[#d8e7ec] bg-white p-5">
          <h3 className="text-base font-bold text-[#0C3D4C]">Price Breakup</h3>
          <div className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-slate-500">Base fare</span><span className="font-medium text-[#111827]">{breakup.formatted.baseFare}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Taxes & fees</span><span className="font-medium text-[#111827]">{breakup.formatted.taxesAndFees}</span></div>
            <div className="flex justify-between border-t border-slate-100 pt-3 text-base font-bold"><span className="text-[#111827]">Total</span><span className="text-[#026381]">{breakup.formatted.total}</span></div>
          </div>

          <button
            type="button"
            onClick={onPay}
            disabled={paying}
            className="mt-5 w-full rounded-xl bg-[#00a8e8] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#026381] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {paying ? <span className="inline-flex items-center gap-2"><Loader2 size={16} className="animate-spin" /> Sending...</span> : `Pay ${breakup.formatted.total}`}
          </button>
        </div>
      </div>
    </div>
  );
}
