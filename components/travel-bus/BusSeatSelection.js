"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertCircle, ArrowLeft, MapPin } from "lucide-react";
import { formatINR } from "./busUtils";

const SAMPLE_BOARDING_POINTS = [
  { id: "bp1", location: "Kashmere Gate ISBT", time: "21:00" },
  { id: "bp2", location: "Dhaula Kuan", time: "21:30" },
  { id: "bp3", location: "Karol Bagh", time: "21:45" },
  { id: "bp4", location: "Majnu Ka Tilla", time: "22:00" },
];

const SAMPLE_DROPPING_POINTS = [
  { id: "dp1", location: "Sindhi Camp", time: "05:00" },
  { id: "dp2", location: "Narayan Singh Circle", time: "05:20" },
  { id: "dp3", location: "Mansarovar", time: "05:45" },
  { id: "dp4", location: "Jaipur Railway Station", time: "06:00" },
];

function buildSampleSeats(baseFare) {
  const booked = new Set(["1A", "2B", "3C", "4D", "5A", "7B", "8C", "10D"]);
  const rows = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const cols = ["A", "B", "C", "D"];
  return rows.flatMap((row) =>
    cols.map((col) => {
      const name = `${row}${col}`;
      const windowSeat = col === "A" || col === "D";
      return {
        name,
        available: !booked.has(name),
        fare: Number(baseFare || 0) + (windowSeat ? 50 : 0),
        type: windowSeat ? "Window" : "Aisle",
      };
    })
  );
}

function buildSeatRows(seats) {
  const source = seats.length ? seats : buildSampleSeats(0);
  const map = new Map();
  source.forEach((seat, idx) => {
    const match = String(seat.name).match(/^(\d+)([A-Za-z]+)$/);
    const rowKey = match ? match[1] : String(seat.row || Math.floor(idx / 4) + 1);
    const colKey = match ? match[2].toUpperCase() : String(seat.col || (idx % 4) + 1);
    if (!map.has(rowKey)) map.set(rowKey, {});
    map.get(rowKey)[colKey] = seat;
  });
  return [...map.entries()]
    .sort((a, b) => Number(a[0]) - Number(b[0]))
    .map(([row, cols]) => ({ row, left: [cols.A, cols.B].filter(Boolean), right: [cols.C, cols.D].filter(Boolean), raw: cols }));
}

export default function BusSeatSelection({ trip, from, to, date, onBack, onContinue }) {
  const [loading, setLoading] = useState(true);
  const [details, setDetails] = useState({ seats: [], boardingPoints: [], droppingPoints: [] });
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [boarding, setBoarding] = useState("");
  const [dropping, setDropping] = useState("");
  const [localError, setLocalError] = useState("");

  useEffect(() => {
    const seats = buildSampleSeats(trip?.fare);
    setDetails({ seats, boardingPoints: SAMPLE_BOARDING_POINTS, droppingPoints: SAMPLE_DROPPING_POINTS });
    setSelectedSeats([]);
    setBoarding(SAMPLE_BOARDING_POINTS[0].id);
    setDropping(SAMPLE_DROPPING_POINTS[0].id);
    setLocalError("");
    setLoading(false);
  }, [trip?.id, trip?.fare]);

  const seatRows = useMemo(() => buildSeatRows(details.seats), [details.seats]);
  const selectedNames = useMemo(() => selectedSeats.map((s) => s.name), [selectedSeats]);
  const totalFare = selectedSeats.reduce((sum, s) => sum + (Number(s.fare) || Number(trip?.fare) || 0), 0);

  const toggleSeat = (seat) => {
    if (!seat?.available) return;
    setLocalError("");
    setSelectedSeats((prev) => {
      const exists = prev.some((s) => s.name === seat.name);
      if (exists) return prev.filter((s) => s.name !== seat.name);
      if (prev.length >= 6) {
        setLocalError("You can select up to 6 seats.");
        return prev;
      }
      return [...prev, seat];
    });
  };

  const submit = () => {
    setLocalError("");
    if (selectedSeats.length === 0) return setLocalError("Select at least one seat.");
    if (!boarding) return setLocalError("Select a boarding point.");
    if (!dropping) return setLocalError("Select a dropping point.");
    const bp = details.boardingPoints.find((p) => p.id === boarding) || null;
    const dp = details.droppingPoints.find((p) => p.id === dropping) || null;
    onContinue({ trip, details, selectedSeats, boardingPoint: bp, droppingPoint: dp, totalFare, from, to, date });
  };

  if (loading) {
    return <div className="mt-6 rounded-2xl border border-slate-100 bg-white p-10 text-center text-sm text-slate-500">Loading seats...</div>;
  }

  return (
    <div className="mt-6 space-y-5">
      <button onClick={onBack} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#026381] hover:underline"><ArrowLeft size={15} /> Back to buses</button>

      <div className="rounded-2xl border border-gray-200 bg-white p-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="text-base font-bold text-[#0C3D4C]">{trip?.travels} <span className="text-sm font-normal text-slate-500">{trip?.busType}</span></h3>
            <p className="text-xs text-slate-500">{from?.name} ? {to?.name} · {date}</p>
          </div>
          <p className="text-xs font-medium text-slate-500">Select up to 6 seats</p>
        </div>

        <div className="mt-5 grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0">
            <div className="mb-4 flex flex-wrap gap-3 text-[11px] text-slate-600">
              <span className="flex items-center gap-1.5"><span className="h-4 w-4 rounded border border-[#cfe5eb] bg-white" /> Available</span>
              <span className="flex items-center gap-1.5"><span className="h-4 w-4 rounded bg-[#026381]" /> Selected</span>
              <span className="flex items-center gap-1.5"><span className="h-4 w-4 rounded bg-slate-200" /> Booked</span>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[#d8e7ec] bg-[#f7fafb] p-4">
              <div className="mx-auto min-w-[280px] max-w-[360px]">
                <div className="mb-3 flex justify-end pr-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">🚌 DRIVER</div>
                <div className="space-y-2 rounded-xl border border-[#dcecef] bg-white p-3">
                  {seatRows.map(({ row, left, right }) => (
                    <div key={row} className="grid grid-cols-[1fr_28px_1fr] items-center gap-2">
                      <div className="grid grid-cols-2 gap-2">
                        {left.map((seat) => <SeatButton key={seat.name} seat={seat} selected={selectedNames.includes(seat.name)} onClick={() => toggleSeat(seat)} baseFare={trip?.fare} />)}
                      </div>
                      <div className="text-center text-[10px] font-medium text-slate-300">{row}</div>
                      <div className="grid grid-cols-2 gap-2">
                        {right.map((seat) => <SeatButton key={seat.name} seat={seat} selected={selectedNames.includes(seat.name)} onClick={() => toggleSeat(seat)} baseFare={trip?.fare} />)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-xl bg-[#f7fafb] p-4">
            <label className="block text-xs font-medium text-slate-500">
              <span className="mb-1.5 flex items-center gap-1.5"><MapPin size={14} /> Boarding Point</span>
              <div className="native-select-wrap"><select value={boarding} onChange={(e) => { setBoarding(e.target.value); setLocalError(""); }} className="w-full rounded-lg border border-[#d8e7ec] bg-white px-3 py-2.5 text-sm text-[#111827] outline-none focus:border-[#00a8e8]">
                <option value="">Select boarding point</option>
                {details.boardingPoints.map((p) => <option key={p.id} value={p.id}>{p.location} {p.time ? `- ${p.time}` : ""}</option>)}
              </select></div>
            </label>
            <label className="block text-xs font-medium text-slate-500">
              <span className="mb-1.5 flex items-center gap-1.5"><MapPin size={14} /> Dropping Point</span>
              <div className="native-select-wrap"><select value={dropping} onChange={(e) => { setDropping(e.target.value); setLocalError(""); }} className="w-full rounded-lg border border-[#d8e7ec] bg-white px-3 py-2.5 text-sm text-[#111827] outline-none focus:border-[#00a8e8]">
                <option value="">Select dropping point</option>
                {details.droppingPoints.map((p) => <option key={p.id} value={p.id}>{p.location} {p.time ? `- ${p.time}` : ""}</option>)}
              </select></div>
            </label>

            <div className="rounded-xl border border-[#dcecef] bg-white p-3 text-sm">
              <div className="flex items-start justify-between gap-3">
                <span className="text-slate-500">Selected seats</span>
                <span className="text-right font-semibold text-[#0C3D4C]">{selectedSeats.length ? selectedNames.join(", ") : "—"}</span>
              </div>
              <div className="mt-2 flex items-center justify-between gap-3">
                <span className="text-slate-500">Total price</span>
                <span className="text-lg font-bold text-[#026381]">{formatINR(totalFare)}</span>
              </div>
            </div>

            {localError && <p className="flex items-center gap-1.5 text-xs text-red-600"><AlertCircle size={13} /> {localError}</p>}
            <button onClick={submit} disabled={selectedSeats.length === 0} className="hidden w-full rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0C3D4C] disabled:cursor-not-allowed disabled:opacity-60 xl:block">
              Continue
            </button>
          </div>
        </div>
      </div>

      <div className="sticky bottom-3 z-20 rounded-2xl border border-[#cfe5eb] bg-white/95 p-4 shadow-[0_10px_30px_rgba(12,61,76,0.10)] backdrop-blur sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Selected seats</p>
            <p className="truncate text-sm font-semibold text-[#0C3D4C]">{selectedSeats.length ? selectedNames.join(", ") : "No seat selected"}</p>
          </div>
          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <div className="text-right">
              <p className="text-xs text-slate-500">Total price</p>
              <p className="text-xl font-extrabold text-emerald-600">{formatINR(totalFare)}</p>
            </div>
            <button onClick={submit} disabled={selectedSeats.length === 0} className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#026381] px-6 text-sm font-bold text-white transition hover:bg-[#0C3D4C] disabled:cursor-not-allowed disabled:opacity-60">
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SeatButton({ seat, selected, onClick, baseFare }) {
  const available = Boolean(seat?.available);
  const fare = Number(seat?.fare) || Number(baseFare) || 0;
  return (
    <button
      type="button"
      disabled={!available}
      onClick={onClick}
      title={`${seat.name}${seat.type ? ` · ${seat.type}` : ""} · ${formatINR(fare)}`}
      className={`h-10 rounded-lg border text-xs font-semibold transition ${
        !available
          ? "cursor-not-allowed border-slate-200 bg-slate-200 text-slate-400"
          : selected
            ? "border-[#026381] bg-[#026381] text-white shadow-sm"
            : "border-[#cfe5eb] bg-white text-[#0C3D4C] hover:border-[#00a8e8] hover:bg-[#f0fafc]"
      }`}
    >
      {seat.name}
    </button>
  );
}