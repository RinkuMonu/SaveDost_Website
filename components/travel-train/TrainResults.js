"use client";

import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { formatINR } from "../travel-bus/busUtils";

const SAMPLE_TRAINS = [
  { id: "t1", name: "Vande Bharat Express", number: "20977", departureTime: "06:00", arrivalTime: "10:30", duration: "4h 30m", fare: 1450, seatsAvailable: 42 },
  { id: "t2", name: "Rajdhani Express", number: "12952", departureTime: "16:35", arrivalTime: "21:50", duration: "5h 15m", fare: 1890, seatsAvailable: 18 },
  { id: "t3", name: "Shatabdi Express", number: "12015", departureTime: "07:10", arrivalTime: "12:25", duration: "5h 15m", fare: 1240, seatsAvailable: 55 },
  { id: "t4", name: "Intercity Express", number: "12465", departureTime: "13:20", arrivalTime: "19:05", duration: "5h 45m", fare: 860, seatsAvailable: 73 },
  { id: "t5", name: "Duronto Express", number: "12263", departureTime: "22:15", arrivalTime: "04:10", duration: "5h 55m", fare: 1620, seatsAvailable: 26 },
];

export default function TrainResults({ search, onBack, onSelect }) {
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
        <p className="text-xs font-medium text-slate-500">{SAMPLE_TRAINS.length} trains available</p>
      </div>

      {SAMPLE_TRAINS.map((train) => (
        <article key={train.id} className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:shadow-[0_8px_24px_rgba(12,61,76,0.06)]">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-bold text-[#0C3D4C]">{train.name}</h3>
                <span className="rounded-full bg-[#e8f6fa] px-2.5 py-0.5 text-[10px] font-semibold text-[#026381]">#{train.number}</span>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">{search?.trainClass || "SL"}</span>
              </div>

              <div className="mt-3 grid gap-3 text-sm sm:grid-cols-3">
                <div>
                  <p className="text-lg font-bold text-[#111827]">{train.departureTime}</p>
                  <p className="text-xs text-slate-500">{search?.from?.name}</p>
                </div>
                <div className="text-center text-xs text-slate-500">
                  <Clock size={13} className="mx-auto mb-1" />
                  {train.duration}
                </div>
                <div className="sm:text-right">
                  <p className="text-lg font-bold text-[#111827]">{train.arrivalTime}</p>
                  <p className="text-xs text-slate-500">{search?.to?.name}</p>
                </div>
              </div>

              <p className="mt-2 text-xs text-slate-500">{train.seatsAvailable} seats available</p>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-4 md:flex-col md:items-end md:border-0 md:pt-0">
              <div className="md:text-right">
                <p className="text-xl font-extrabold text-[#026381]">{formatINR(train.fare)}</p>
                <p className="text-[11px] text-slate-500">per passenger</p>
              </div>
              <button
                type="button"
                onClick={() => onSelect({ ...train, class: search?.trainClass || "SL" })}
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
