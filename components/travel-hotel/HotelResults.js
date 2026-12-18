"use client";

import { ArrowLeft, Star } from "lucide-react";
import { formatINR } from "./hotelUtils";

const HOTELS = [
  { id: "h1", name: "finUnique Grand Inn", area: "City Center", rating: 4.6, amenities: "Free Wi-Fi  -  Breakfast  -  AC", pricePerNight: 3499 },
  { id: "h2", name: "Lakeview Residency", area: "Near Lake Road", rating: 4.4, amenities: "Pool  -  Parking  -  Restaurant", pricePerNight: 2899 },
  { id: "h3", name: "Urban Comfort Suites", area: "Business District", rating: 4.2, amenities: "Wi-Fi  -  Gym  -  Room Service", pricePerNight: 2599 },
  { id: "h4", name: "Royal Orchid Stay", area: "Old Town", rating: 4.7, amenities: "Breakfast  -  Spa  -  Airport Pickup", pricePerNight: 4299 },
  { id: "h5", name: "Palm Breeze Hotel", area: "Station Road", rating: 4.1, amenities: "AC  -  Parking  -  24/7 Desk", pricePerNight: 2199 },
];

export default function HotelResults({ search, onBack, onSelect }) {
  return (
    <div className="mt-5 space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#026381] hover:underline">
            <ArrowLeft size={15} /> Back
          </button>
          <p className="mt-2 text-sm text-slate-600">
            Hotels in <span className="font-semibold text-[#0C3D4C]">{search?.city || "selected city"}</span>
            {search?.checkIn && search?.checkOut ? `  -  ${search.checkIn} to ${search.checkOut}` : ""}
          </p>
        </div>
        <p className="text-xs font-medium text-slate-500">{HOTELS.length} hotels available</p>
      </div>

      {HOTELS.map((hotel) => (
        <article key={hotel.id} className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:shadow-[0_8px_24px_rgba(12,61,76,0.06)]">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-bold text-[#0C3D4C]">{hotel.name}</h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#e8f6fa] px-2.5 py-0.5 text-[10px] font-semibold text-[#026381]">
                  <Star size={11} className="fill-current" /> {hotel.rating}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-600">{hotel.area}</p>
              <p className="mt-2 text-xs text-slate-500">{hotel.amenities}</p>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-4 md:flex-col md:items-end md:border-0 md:pt-0">
              <div className="md:text-right">
                <p className="text-xl font-extrabold text-[#026381]">{formatINR(hotel.pricePerNight)}</p>
                <p className="text-[11px] text-slate-500">per night</p>
              </div>
              <button
                type="button"
                onClick={() => onSelect(hotel)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#00a8e8] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#026381]"
              >
                Select
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
