"use client";

import { ArrowLeft, Loader2 } from "lucide-react";
import { formatINR, getHotelPriceBreakup } from "./hotelUtils";

function nightsBetween(checkIn, checkOut) {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  const diff = end.getTime() - start.getTime();
  return diff > 0 ? Math.round(diff / (1000 * 60 * 60 * 24)) : 0;
}

export default function HotelBookingSummary({ booking, onBack, onPay, paying = false }) {
  const search = booking?.search || {};
  const hotel = booking?.selectedHotel || {};
  const room = booking?.selectedRoom || {};
  const guests = booking?.guests || [];
  const nights = nightsBetween(search.checkIn, search.checkOut);
  const breakup = getHotelPriceBreakup(room.pricePerNight, nights, search.rooms);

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
            <h3 className="text-base font-bold text-[#0C3D4C]">Hotel Details</h3>
            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div><dt className="text-xs text-slate-500">Hotel</dt><dd className="font-semibold text-[#111827]">{hotel.name || " - "}</dd></div>
              <div><dt className="text-xs text-slate-500">Area</dt><dd className="font-semibold text-[#111827]">{hotel.area || " - "}</dd></div>
              <div><dt className="text-xs text-slate-500">Rating</dt><dd className="font-semibold text-[#111827]">{hotel.rating ? `${hotel.rating} / 5` : " - "}</dd></div>
              <div><dt className="text-xs text-slate-500">Amenities</dt><dd className="font-semibold text-[#111827]">{hotel.amenities || " - "}</dd></div>
            </dl>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <h3 className="text-base font-bold text-[#0C3D4C]">Stay Details</h3>
            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div><dt className="text-xs text-slate-500">City</dt><dd className="font-semibold text-[#111827]">{search.city || " - "}</dd></div>
              <div><dt className="text-xs text-slate-500">Nights</dt><dd className="font-semibold text-[#111827]">{nights}</dd></div>
              <div><dt className="text-xs text-slate-500">Check-in</dt><dd className="font-semibold text-[#111827]">{search.checkIn || " - "}</dd></div>
              <div><dt className="text-xs text-slate-500">Check-out</dt><dd className="font-semibold text-[#111827]">{search.checkOut || " - "}</dd></div>
              <div><dt className="text-xs text-slate-500">Rooms</dt><dd className="font-semibold text-[#111827]">{search.rooms || 0}</dd></div>
              <div><dt className="text-xs text-slate-500">Guests</dt><dd className="font-semibold text-[#111827]">{search.guests || 0}</dd></div>
            </dl>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <h3 className="text-base font-bold text-[#0C3D4C]">Room Details</h3>
            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div><dt className="text-xs text-slate-500">Room Type</dt><dd className="font-semibold text-[#111827]">{room.name || " - "}</dd></div>
              <div><dt className="text-xs text-slate-500">Bed Type</dt><dd className="font-semibold text-[#111827]">{room.bedType || " - "}</dd></div>
              <div><dt className="text-xs text-slate-500">Max Guests</dt><dd className="font-semibold text-[#111827]">{room.maxGuests || " - "}</dd></div>
              <div><dt className="text-xs text-slate-500">Price / Night</dt><dd className="font-semibold text-[#111827]">{formatINR(room.pricePerNight || 0)}</dd></div>
            </dl>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <h3 className="text-base font-bold text-[#0C3D4C]">Guests</h3>
            <div className="mt-3 space-y-2">
              {guests.map((g, i) => (
                <div key={i} className="flex items-center justify-between rounded-lg bg-[#f7fafb] px-3 py-2 text-sm">
                  <span className="font-medium text-[#111827]">{g.name} <span className="text-slate-500">({g.gender}, {g.age})</span></span>
                  <span className="text-xs font-semibold text-[#026381]">Room {g.roomIndex || i + 1}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-slate-500">Contact: {booking?.contact?.mobile || " - "}  -  {booking?.contact?.email || " - "}</p>
          </div>
        </div>

        <div className="h-fit rounded-2xl border border-[#d8e7ec] bg-white p-5">
          <h3 className="text-base font-bold text-[#0C3D4C]">Price Breakup</h3>
          <div className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-slate-500">Room price x nights x rooms</span><span className="font-medium text-[#111827]">{breakup.formatted.roomPrice}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Taxes & fees (5%)</span><span className="font-medium text-[#111827]">{breakup.formatted.taxesAndFees}</span></div>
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
