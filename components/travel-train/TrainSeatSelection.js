"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, AlertCircle } from "lucide-react";

const BERTHS = ["Lower", "Middle", "Upper", "Side Lower", "Side Upper", "Lower", "Middle", "Upper"];
const BOOKED = new Set(["S2-3", "S2-5", "S2-8", "S2-12", "S2-15", "S2-18"]);

function buildSeats() {
  return Array.from({ length: 24 }, (_, i) => {
    const n = i + 1;
    const name = `S2-${n}`;
    return {
      name,
      berth: BERTHS[i % BERTHS.length],
      available: !BOOKED.has(name),
    };
  });
}

export default function TrainSeatSelection({ booking, onBack, onContinue }) {
  const required = Math.max(1, Number(booking?.search?.passengers) || 1);
  const [selected, setSelected] = useState(Array.isArray(booking?.seats) ? booking.seats : []);
  const [error, setError] = useState("");
  const seats = useMemo(() => buildSeats(), []);

  const selectedNames = selected.map((s) => s.name);
  const canContinue = selected.length === required;

  const toggleSeat = (seat) => {
    if (!seat.available) return;
    setError("");
    setSelected((prev) => {
      const exists = prev.some((s) => s.name === seat.name);
      if (exists) return prev.filter((s) => s.name !== seat.name);
      if (prev.length >= required) {
        setError(`You can select only ${required} seat${required > 1 ? "s" : ""} for ${required} passenger${required > 1 ? "s" : ""}.`);
        return prev;
      }
      return [...prev, seat];
    });
  };

  const submit = () => {
    if (!canContinue) {
      setError(`Select exactly ${required} seat${required > 1 ? "s" : ""} to continue.`);
      return;
    }
    onContinue(selected);
  };

  return (
    <div className="mt-5 space-y-5">
      <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#026381] hover:underline">
        <ArrowLeft size={15} /> Back
      </button>

      <div className="rounded-2xl border border-gray-200 bg-white p-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="text-base font-bold text-[#0C3D4C]">{booking?.selectedTrain?.name || "Train"} <span className="text-sm font-normal text-slate-500">#{booking?.selectedTrain?.number}</span></h3>
            <p className="text-xs text-slate-500">{booking?.search?.from?.name} → {booking?.search?.to?.name} · {booking?.search?.date} · {booking?.search?.trainClass}</p>
          </div>
          <p className="text-xs font-medium text-slate-500">Select {required} seat{required > 1 ? "s" : ""}</p>
        </div>

        <div className="mt-5 grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0">
            <div className="mb-4 flex flex-wrap gap-3 text-[11px] text-slate-600">
              <span className="flex items-center gap-1.5"><span className="h-4 w-4 rounded border border-[#cfe5eb] bg-white" /> Available</span>
              <span className="flex items-center gap-1.5"><span className="h-4 w-4 rounded bg-[#026381]" /> Selected</span>
              <span className="flex items-center gap-1.5"><span className="h-4 w-4 rounded bg-slate-200" /> Booked</span>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[#d8e7ec] bg-[#f7fafb] p-4">
              <div className="mx-auto min-w-[280px] max-w-[430px] rounded-xl border border-[#dcecef] bg-white p-4">
                <div className="mb-3 text-center text-[10px] font-semibold uppercase tracking-wide text-slate-400">Coach S2 · Sleeper Layout</div>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {seats.map((seat) => {
                    const isSelected = selectedNames.includes(seat.name);
                    return (
                      <button
                        key={seat.name}
                        type="button"
                        disabled={!seat.available}
                        onClick={() => toggleSeat(seat)}
                        title={`${seat.name} · ${seat.berth}`}
                        className={`rounded-lg border px-2 py-2 text-left transition ${
                          !seat.available
                            ? "cursor-not-allowed border-slate-200 bg-slate-200 text-slate-400"
                            : isSelected
                              ? "border-[#026381] bg-[#026381] text-white"
                              : "border-[#cfe5eb] bg-white text-[#0C3D4C] hover:border-[#00a8e8] hover:bg-[#f0fafc]"
                        }`}
                      >
                        <div className="text-xs font-semibold">{seat.name}</div>
                        <div className={`text-[10px] ${isSelected ? "text-white/85" : "text-slate-500"}`}>{seat.berth}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-xl bg-[#f7fafb] p-4">
            <div className="rounded-xl border border-[#dcecef] bg-white p-3 text-sm">
              <div className="flex items-start justify-between gap-3">
                <span className="text-slate-500">Passengers</span>
                <span className="font-semibold text-[#0C3D4C]">{required}</span>
              </div>
              <div className="mt-2 flex items-start justify-between gap-3">
                <span className="text-slate-500">Selected seats</span>
                <span className="text-right font-semibold text-[#0C3D4C]">{selected.length ? selectedNames.join(", ") : "—"}</span>
              </div>
              <div className="mt-2 flex items-start justify-between gap-3">
                <span className="text-slate-500">Status</span>
                <span className={`font-semibold ${canContinue ? "text-emerald-600" : "text-amber-600"}`}>
                  {selected.length}/{required} selected
                </span>
              </div>
            </div>

            {error && <p className="flex items-center gap-1.5 text-xs text-red-600"><AlertCircle size={13} /> {error}</p>}

            <button
              type="button"
              onClick={submit}
              disabled={!canContinue}
              className="w-full rounded-xl bg-[#00a8e8] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#026381] disabled:cursor-not-allowed disabled:opacity-60"
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
