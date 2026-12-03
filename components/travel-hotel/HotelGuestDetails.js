"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, UserRound } from "lucide-react";

const emptyGuest = (roomIndex) => ({ roomIndex, name: "", age: "", gender: "" });

export default function HotelGuestDetails({ booking, onBack, onContinue }) {
  const roomCount = Math.max(1, Number(booking?.search?.rooms) || 1);
  const initialGuests = useMemo(() => {
    if (Array.isArray(booking?.guests) && booking.guests.length === roomCount) {
      return booking.guests.map((g, i) => ({ ...emptyGuest(i + 1), ...g, roomIndex: i + 1 }));
    }
    return Array.from({ length: roomCount }, (_, i) => emptyGuest(i + 1));
  }, [booking?.guests, roomCount]);

  const [contact, setContact] = useState(booking?.contact || { mobile: "", email: "" });
  const [guests, setGuests] = useState(initialGuests);
  const [errors, setErrors] = useState({});

  const setGuestField = (i, key, value) => {
    setGuests((prev) => prev.map((g, idx) => (idx === i ? { ...g, [key]: value } : g)));
    setErrors((prev) => ({ ...prev, [`g${i}.${key}`]: "" }));
  };

  const setContactField = (key, value) => {
    setContact((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const validate = () => {
    const e = {};
    const mobile = contact.mobile.trim();
    const email = contact.email.trim();

    if (!mobile) e.mobile = "Mobile number is required";
    else if (!/^[6-9]\d{9}$/.test(mobile)) e.mobile = "Enter a valid 10-digit mobile number starting with 6 to 9";

    if (!email) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email address";

    guests.forEach((g, i) => {
      const name = g.name.trim();
      const ageRaw = String(g.age).trim();
      const age = Number(ageRaw);
      if (!name) e[`g${i}.name`] = "Name is required";
      if (!ageRaw) e[`g${i}.age`] = "Age is required";
      else if (!/^\d+$/.test(ageRaw)) e[`g${i}.age`] = "Age must be a number";
      else if (age < 1 || age > 120) e[`g${i}.age`] = "Age must be between 1 and 120";
      if (!g.gender) e[`g${i}.gender`] = "Gender is required";
    });

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    onContinue({
      contact: { mobile: contact.mobile.trim(), email: contact.email.trim() },
      guests: guests.map((g, i) => ({ ...g, roomIndex: i + 1, name: g.name.trim(), age: String(g.age).trim() })),
    });
  };

  return (
    <form onSubmit={submit} className="mt-6 space-y-5">
      <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#026381] hover:underline">
        <ArrowLeft size={15} /> Back
      </button>

      <div className="rounded-2xl border border-gray-200 bg-white p-5">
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

      {guests.map((g, i) => (
        <div key={i} className="rounded-2xl border border-gray-200 bg-white p-5">
          <h3 className="flex items-center gap-2 text-base font-bold text-[#0C3D4C]">
            <UserRound size={16} /> Room {i + 1} Guest <span className="text-xs font-normal text-slate-500">Main guest</span>
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-slate-500">Name</span>
              <input
                value={g.name}
                onChange={(e) => setGuestField(i, "name", e.target.value)}
                className={`w-full rounded-xl border px-4 py-3 text-sm outline-none ${errors[`g${i}.name`] ? "border-red-300" : "border-[#d8e7ec] focus:border-[#00a8e8]"}`}
                placeholder="Guest name"
              />
              {errors[`g${i}.name`] && <p className="mt-1 text-[11px] text-red-600">{errors[`g${i}.name`]}</p>}
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-slate-500">Age</span>
              <input
                value={g.age}
                onChange={(e) => setGuestField(i, "age", e.target.value.replace(/[^\d]/g, "").slice(0, 3))}
                inputMode="numeric"
                className={`w-full rounded-xl border px-4 py-3 text-sm outline-none ${errors[`g${i}.age`] ? "border-red-300" : "border-[#d8e7ec] focus:border-[#00a8e8]"}`}
                placeholder="Age"
              />
              {errors[`g${i}.age`] && <p className="mt-1 text-[11px] text-red-600">{errors[`g${i}.age`]}</p>}
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-slate-500">Gender</span>
              <div className="native-select-wrap">
                <select
                  value={g.gender}
                  onChange={(e) => setGuestField(i, "gender", e.target.value)}
                  className={`w-full rounded-xl border px-4 py-3 text-sm outline-none ${errors[`g${i}.gender`] ? "border-red-300" : "border-[#d8e7ec] focus:border-[#00a8e8]"}`}
                >
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              {errors[`g${i}.gender`] && <p className="mt-1 text-[11px] text-red-600">{errors[`g${i}.gender`]}</p>}
            </label>
          </div>
        </div>
      ))}

      <div className="flex justify-end">
        <button type="submit" className="inline-flex items-center justify-center rounded-xl bg-[#00a8e8] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#026381]">
          Continue to Summary
        </button>
      </div>
    </form>
  );
}
