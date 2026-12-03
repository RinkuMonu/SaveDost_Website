"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarDays, MapPin, Search, Users } from "lucide-react";
import { todayISO } from "../travel-bus/busUtils";

export default function HotelSearchForm({ onSearch, initialSearch = null }) {
  const [city, setCity] = useState(initialSearch?.city || "");
  const [checkIn, setCheckIn] = useState(initialSearch?.checkIn || todayISO());
  const [checkOut, setCheckOut] = useState(initialSearch?.checkOut || "");
  const [rooms, setRooms] = useState(initialSearch?.rooms || 1);
  const [guests, setGuests] = useState(initialSearch?.guests || 1);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!initialSearch) return;
    setCity(initialSearch.city || "");
    setCheckIn(initialSearch.checkIn || todayISO());
    setCheckOut(initialSearch.checkOut || "");
    setRooms(initialSearch.rooms || 1);
    setGuests(initialSearch.guests || 1);
  }, [initialSearch]);

  const minDate = useMemo(() => todayISO(), []);
  const checkOutInvalid = Boolean(checkIn && checkOut && checkOut <= checkIn);
  const canSearch = Boolean(city.trim() && checkIn && checkOut && !checkOutInvalid && rooms >= 1 && guests >= 1);

  const submit = (ev) => {
    ev.preventDefault();
    const e = {};
    if (!city.trim()) e.city = "Enter destination city";
    if (!checkIn) e.checkIn = "Select check-in date";
    else if (checkIn < minDate) e.checkIn = "Past dates are not allowed";
    if (!checkOut) e.checkOut = "Select check-out date";
    else if (checkIn && checkOut <= checkIn) e.checkOut = "Check-out must be after check-in";
    if (!rooms || Number(rooms) < 1) e.rooms = "Select at least 1 room";
    if (!guests || Number(guests) < 1) e.guests = "Select at least 1 guest";
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    onSearch({
      city: city.trim(),
      checkIn,
      checkOut,
      rooms: Number(rooms),
      guests: Number(guests),
    });
  };

  return (
    <form onSubmit={submit} className="mt-5 rounded-2xl border border-gray-200 px-5 py-5 sm:px-7">
      <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-2 xl:grid-cols-[1.2fr_.9fr_.9fr_.6fr_.6fr_auto]">
        <label className="block">
          <span className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-500"><MapPin size={14} /> City</span>
          <input
            value={city}
            onChange={(e) => { setCity(e.target.value); setErrors((prev) => ({ ...prev, city: "" })); }}
            placeholder="Destination city"
            className={`w-full rounded-xl border bg-[#f7fafb] px-4 py-3 text-sm font-semibold text-[#111827] outline-none ${errors.city ? "border-red-300" : "border-[#d8e7ec] focus:border-[#00a8e8]"}`}
          />
          {errors.city && <p className="mt-1 text-[11px] text-red-600">{errors.city}</p>}
        </label>

        <label className="block">
          <span className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-500"><CalendarDays size={14} /> Check-in</span>
          <input
            type="date"
            min={minDate}
            value={checkIn}
            onChange={(e) => { setCheckIn(e.target.value); setErrors((prev) => ({ ...prev, checkIn: "", checkOut: prev.checkOut === "Check-out must be after check-in" ? "" : prev.checkOut })); }}
            className={`w-full rounded-xl border bg-[#f7fafb] px-4 py-3 text-sm font-semibold text-[#111827] outline-none ${errors.checkIn ? "border-red-300" : "border-[#d8e7ec] focus:border-[#00a8e8]"}`}
          />
          {errors.checkIn && <p className="mt-1 text-[11px] text-red-600">{errors.checkIn}</p>}
        </label>

        <label className="block">
          <span className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-500"><CalendarDays size={14} /> Check-out</span>
          <input
            type="date"
            min={checkIn || minDate}
            value={checkOut}
            onChange={(e) => { setCheckOut(e.target.value); setErrors((prev) => ({ ...prev, checkOut: "" })); }}
            className={`w-full rounded-xl border bg-[#f7fafb] px-4 py-3 text-sm font-semibold text-[#111827] outline-none ${errors.checkOut || checkOutInvalid ? "border-red-300" : "border-[#d8e7ec] focus:border-[#00a8e8]"}`}
          />
          {(errors.checkOut || checkOutInvalid) && <p className="mt-1 text-[11px] text-red-600">{errors.checkOut || "Check-out must be after check-in"}</p>}
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-slate-500">Rooms</span>
          <div className="native-select-wrap">
            <select
              value={rooms}
              onChange={(e) => { setRooms(Number(e.target.value)); setErrors((prev) => ({ ...prev, rooms: "" })); }}
              className={`w-full rounded-xl border bg-[#f7fafb] px-4 py-3 text-sm font-semibold text-[#111827] outline-none ${errors.rooms ? "border-red-300" : "border-[#d8e7ec] focus:border-[#00a8e8]"}`}
            >
              {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n} Room{n > 1 ? "s" : ""}</option>)}
            </select>
          </div>
          {errors.rooms && <p className="mt-1 text-[11px] text-red-600">{errors.rooms}</p>}
        </label>

        <label className="block">
          <span className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-500"><Users size={14} /> Guests</span>
          <div className="native-select-wrap">
            <select
              value={guests}
              onChange={(e) => { setGuests(Number(e.target.value)); setErrors((prev) => ({ ...prev, guests: "" })); }}
              className={`w-full rounded-xl border bg-[#f7fafb] px-4 py-3 text-sm font-semibold text-[#111827] outline-none ${errors.guests ? "border-red-300" : "border-[#d8e7ec] focus:border-[#00a8e8]"}`}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{n} Guest{n > 1 ? "s" : ""}</option>)}
            </select>
          </div>
          {errors.guests && <p className="mt-1 text-[11px] text-red-600">{errors.guests}</p>}
        </label>

        <button
          type="submit"
          disabled={!canSearch}
          className="flex min-h-[52px] w-full items-center justify-center gap-2 self-end rounded-xl bg-[#00a8e8] px-7 text-base font-bold text-white shadow-[0_7px_18px_rgba(0,168,232,0.2)] transition-all hover:-translate-y-0.5 hover:bg-[#026381] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 md:col-span-2 xl:col-span-1 xl:w-auto"
        >
          <Search size={18} /> Search Hotels
        </button>
      </div>
    </form>
  );
}
