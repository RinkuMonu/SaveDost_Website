"use client";

import { useState } from "react";
import { ArrowLeft, UserRound } from "lucide-react";
import { formatINR } from "./busUtils";

const emptyPassenger = (seatName) => ({ seatName, name: "", age: "", gender: "" });

export default function BusPassengerDetails({ booking, onBack, onContinue }) {
  const [contact, setContact] = useState({ mobile: "", email: "" });
  const [passengers, setPassengers] = useState(() => booking.selectedSeats.map((s) => emptyPassenger(s.name)));
  const [errors, setErrors] = useState({});

  const setP = (i, k, v) => {
    setPassengers((prev) => prev.map((p, idx) => (idx === i ? { ...p, [k]: v } : p)));
    setErrors((prev) => ({ ...prev, [`p${i}.${k}`]: "" }));
  };

  const setContactField = (k, v) => {
    setContact((c) => ({ ...c, [k]: v }));
    setErrors((prev) => ({ ...prev, [k]: "" }));
  };

  const validate = () => {
    const e = {};
    const mobile = contact.mobile.trim();
    const email = contact.email.trim();

    if (!mobile) e.mobile = "Mobile number is required";
    else if (!/^[6-9]\d{9}$/.test(mobile)) e.mobile = "Enter a valid 10-digit mobile number starting with 6 to 9";

    if (!email) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email address";

    passengers.forEach((p, i) => {
      const name = p.name.trim();
      const ageRaw = String(p.age).trim();
      const age = Number(ageRaw);

      if (!name) e[`p${i}.name`] = "Name is required";

      if (!ageRaw) e[`p${i}.age`] = "Age is required";
      else if (!/^\d+$/.test(ageRaw)) e[`p${i}.age`] = "Age must be a number";
      else if (age < 1 || age > 100) e[`p${i}.age`] = "Age must be between 1 and 100";

      if (!p.gender) e[`p${i}.gender`] = "Gender is required";
    });

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    onContinue({
      ...booking,
      contact: { mobile: contact.mobile.trim(), email: contact.email.trim() },
      passengers: passengers.map((p) => ({
        ...p,
        name: p.name.trim(),
        age: String(p.age).trim(),
        firstName: p.name.trim().split(/\s+/)[0] || "",
        lastName: p.name.trim().split(/\s+/).slice(1).join(" ") || "-",
      })),
    });
  };

  const totalFare = booking.totalFare || booking.selectedSeats.length * (Number(booking.trip.fare) || 0);

  return (
    <form onSubmit={submit} className="mt-6 space-y-5">
      <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#026381] hover:underline"><ArrowLeft size={15} /> Back to seats</button>

      <div className="rounded-2xl border border-[#e2eef5] bg-white shadow-[0_8px_24px_rgba(12,45,62,0.04)] p-5">
        <h3 className="text-base font-bold text-[#0C3D4C]">Contact Details</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-slate-500">Email</span>
            <input
              type="email"
              value={contact.email}
              onChange={(e) => setContactField("email", e.target.value)}
              className={`w-full rounded-xl border px-4 py-3 text-sm outline-none ${errors.email ? "border-red-300" : "border-[#d8e7ec] focus:border-[#00a8e8]"}`}
              placeholder="Enter email address"
            />
            {errors.email && <p className="mt-1 text-[11px] text-red-600">{errors.email}</p>}
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-slate-500">Mobile Number</span>
            <input
              value={contact.mobile}
              onChange={(e) => setContactField("mobile", e.target.value.replace(/\D/g, "").slice(0, 10))}
              inputMode="numeric"
              maxLength={10}
              className={`w-full rounded-xl border px-4 py-3 text-sm outline-none ${errors.mobile ? "border-red-300" : "border-[#d8e7ec] focus:border-[#00a8e8]"}`}
              placeholder="10-digit mobile number"
            />
            {errors.mobile && <p className="mt-1 text-[11px] text-red-600">{errors.mobile}</p>}
          </label>
        </div>
      </div>

      {passengers.map((p, i) => (
        <div key={p.seatName} className="rounded-2xl border border-[#e2eef5] bg-white shadow-[0_8px_24px_rgba(12,45,62,0.04)] p-5">
          <h3 className="flex items-center gap-2 text-base font-bold text-[#0C3D4C]"><UserRound size={16} /> Passenger {i + 1} <span className="text-xs font-normal text-slate-500">Seat {p.seatName}</span></h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-slate-500">Name</span>
              <input
                value={p.name}
                onChange={(e) => setP(i, "name", e.target.value)}
                className={`w-full rounded-xl border px-4 py-3 text-sm outline-none ${errors[`p${i}.name`] ? "border-red-300" : "border-[#d8e7ec] focus:border-[#00a8e8]"}`}
                placeholder="Passenger name"
              />
              {errors[`p${i}.name`] && <p className="mt-1 text-[11px] text-red-600">{errors[`p${i}.name`]}</p>}
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-slate-500">Age</span>
              <input
                value={p.age}
                onChange={(e) => setP(i, "age", e.target.value.replace(/[^\d]/g, "").slice(0, 3))}
                inputMode="numeric"
                min={1}
                max={100}
                className={`w-full rounded-xl border px-4 py-3 text-sm outline-none ${errors[`p${i}.age`] ? "border-red-300" : "border-[#d8e7ec] focus:border-[#00a8e8]"}`}
                placeholder="Age"
              />
              {errors[`p${i}.age`] && <p className="mt-1 text-[11px] text-red-600">{errors[`p${i}.age`]}</p>}
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-slate-500">Gender</span>
              <div className="native-select-wrap">
                <select
                  value={p.gender}
                  onChange={(e) => setP(i, "gender", e.target.value)}
                  className={`w-full rounded-xl border px-4 py-3 text-sm outline-none ${errors[`p${i}.gender`] ? "border-red-300" : "border-[#d8e7ec] focus:border-[#00a8e8]"}`}
                >
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              {errors[`p${i}.gender`] && <p className="mt-1 text-[11px] text-red-600">{errors[`p${i}.gender`]}</p>}
            </label>
          </div>
        </div>
      ))}

      <div className="flex flex-col gap-3 rounded-2xl border border-[#d8e7ec] bg-[#f7fafb] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div><p className="text-xs text-slate-500">Total fare</p><p className="text-xl font-extrabold text-emerald-600">{formatINR(totalFare)}</p></div>
        <button type="submit" className="inline-flex items-center justify-center rounded-xl bg-[#026381] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#0C3D4C]">
          Continue
        </button>
      </div>
    </form>
  );
}