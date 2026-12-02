"use client";

import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { formatINR } from "../travel-bus/busUtils";

const SAMPLE_FLIGHTS = [
  { id: "f1", airline: "IndiGo", flightNumber: "6E-2145", departureTime: "06:15", arrivalTime: "08:30", duration: "2h 15m", stops: "Non-stop", fare: 4850 },
  { id: "f2", airline: "Air India", flightNumber: "AI-505", departureTime: "09:40", arrivalTime: "12:10", duration: "2h 30m", stops: "Non-stop", fare: 5320 },
  { id: "f3", airline: "Vistara", flightNumber: "UK-893", departureTime: "13:20", arrivalTime: "16:35", duration: "3h 15m", stops: "1 Stop", fare: 4690 },
  { id: "f4", airline: "SpiceJet", flightNumber: "SG-814", departureTime: "17:55", arrivalTime: "20:20", duration: "2h 25m", stops: "Non-stop", fare: 4550 },
  { id: "f5", airline: "Akasa Air", flightNumber: "QP-1326", departureTime: "21:10", arrivalTime: "23:40", duration: "2h 30m", stops: "1 Stop", fare: 4390 },
];

export default function FlightResults({ search, onBack, onSelect }) {
  return (
    <div className="mt-5 space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#026381] hover:underline">
            <ArrowLeft size={15} /> Back
          </button>
          <p className="mt-2 text-sm text-slate-600">
            <span className="font-semibold text-[#0C3D4C]">{search?.from?.name}</span> to <span className="font-semibold text-[#0C3D4C]">{search?.to?.name}</span>
            {search?.date ? ` · ${search.date}` : ""}
          </p>
        </div>
        <p className="text-xs font-medium text-slate-500">{SAMPLE_FLIGHTS.length} flights available</p>
      </div>

      {SAMPLE_FLIGHTS.map((flight) => (
        <article key={flight.id} className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:shadow-[0_8px_24px_rgba(12,61,76,0.06)]">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-bold text-[#0C3D4C]">{flight.airline}</h3>
                <span className="rounded-full bg-[#e8f6fa] px-2.5 py-0.5 text-[10px] font-semibold text-[#026381]">{flight.flightNumber}</span>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">{search?.flightClass || "Economy"}</span>
              </div>

              <div className="mt-3 grid gap-3 text-sm sm:grid-cols-3">
                <div>
                  <p className="text-lg font-bold text-[#111827]">{flight.departureTime}</p>
                  <p className="text-xs text-slate-500">{search?.from?.name}</p>
                </div>
                <div className="text-center text-xs text-slate-500">
                  <Clock size={13} className="mx-auto mb-1" />
                  {flight.duration}
                  <p className="mt-0.5">{flight.stops}</p>
                </div>
                <div className="sm:text-right">
                  <p className="text-lg font-bold text-[#111827]">{flight.arrivalTime}</p>
                  <p className="text-xs text-slate-500">{search?.to?.name}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-4 md:flex-col md:items-end md:border-0 md:pt-0">
              <div className="md:text-right">
                <p className="text-xl font-extrabold text-[#026381]">{formatINR(flight.fare)}</p>
                <p className="text-[11px] text-slate-500">per passenger</p>
              </div>
              <button
                type="button"
                onClick={() => onSelect({ ...flight, class: search?.flightClass || "Economy" })}
                className="inline-flex items-center gap-2 rounded-xl bg-[#00a8e8] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#026381]"
              >
                Select <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
