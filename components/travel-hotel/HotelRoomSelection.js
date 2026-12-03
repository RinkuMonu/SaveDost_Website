"use client";

import { ArrowLeft, BedDouble } from "lucide-react";
import { formatINR } from "./hotelUtils";

const ROOM_TYPES = [
  { id: "r1", name: "Standard Room", bedType: "1 Queen Bed", maxGuests: 2, priceDelta: 0 },
  { id: "r2", name: "Deluxe Room", bedType: "1 King Bed", maxGuests: 3, priceDelta: 900 },
  { id: "r3", name: "Family Suite", bedType: "2 Queen Beds", maxGuests: 4, priceDelta: 1800 },
];

export default function HotelRoomSelection({ booking, onBack, onSelect }) {
  const hotel = booking?.selectedHotel;

  return (
    <div className="mt-5 space-y-4">
      <div>
        <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#026381] hover:underline">
          <ArrowLeft size={15} /> Back
        </button>
        <p className="mt-2 text-sm text-slate-600">
          Room types for <span className="font-semibold text-[#0C3D4C]">{hotel?.name || "selected hotel"}</span>
        </p>
      </div>

      {ROOM_TYPES.map((room) => {
        const pricePerNight = Number(hotel?.pricePerNight || 0) + room.priceDelta;
        return (
          <article key={room.id} className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:shadow-[0_8px_24px_rgba(12,61,76,0.06)]">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-bold text-[#0C3D4C]">{room.name}</h3>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#e8f6fa] px-2.5 py-0.5 text-[10px] font-semibold text-[#026381]">
                    <BedDouble size={11} /> {room.bedType}
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-500">Max guests: {room.maxGuests}</p>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-4 md:flex-col md:items-end md:border-0 md:pt-0">
                <div className="md:text-right">
                  <p className="text-xl font-extrabold text-[#026381]">{formatINR(pricePerNight)}</p>
                  <p className="text-[11px] text-slate-500">per night</p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelect({ ...room, pricePerNight })}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#00a8e8] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#026381]"
                >
                  Select
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
