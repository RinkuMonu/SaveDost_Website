"use client";

import { BusFront, CalendarClock, Clock3, Headphones, Luggage, MapPin, ShieldCheck } from "lucide-react";
import { BusCheckmarkDraw } from "./BusReveal";

const boardingTips = [
  "Reach your boarding landmark 15–30 minutes before scheduled departure; services rarely wait for late arrivals.",
  "Confirm the exact pickup address and departure time, since different boarding points may have different timings.",
  "Large cities may have multiple pickup locations—compare landmarks with your hotel, home, or connecting station.",
];

const seatTypes = [
  ["Sleeper", "Flat berths (upper/lower) designed for resting on overnight journeys."],
  ["Seater", "Reclining seats suited to daytime intercity travel."],
  ["AC", "Air-conditioned coach for warmer weather."],
  ["Non-AC", "Ventilation and windows; typically the most economical option."],
];

const luggageNotes = [
  "Reasonable personal suitcases and backpacks are normally included.",
  "Oversized commercial parcels may be declined or charged extra by the service.",
  "Keep valuables, chargers, medicines, and ID proofs in a small daypack near your seat.",
];

const cancellationNotes = [
  "Refund percentages depend on the cancellation terms relative to hours remaining before departure.",
  "Deductions rise sharply within the final 6–12 hours prior to departure.",
  "Avoid rebooking immediately if payment shows Pending—wait for confirmation or check booking records.",
];

export default function BusBookingExtraGuide() {
  return (
    <div className="border-t border-[#d7e9ed]">
      <section className="bg-[#f3f9fb] px-5 py-10 sm:px-8 lg:px-10">
        <div className="mb-6">
          <h3 className="text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
            Boarding, Seats, Luggage & Cancellation
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Practical pointers for your intercity bus journey.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Boarding & drop points",
              icon: MapPin,
              items: boardingTips,
            },
            {
              title: "Seat types",
              icon: BusFront,
              items: seatTypes.map(([name, desc]) => `${name}: ${desc}`),
            },
            {
              title: "Luggage & cancellation",
              icon: Luggage,
              items: [...luggageNotes, ...cancellationNotes],
            },
          ].map(({ title, icon: Icon, items }) => (
            <article
              key={title}
              className="rounded-3xl border border-[#cfe6eb] border-l-4 border-[#0289ad] bg-white p-5"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#dff3f7] text-[#026381] mb-3">
                <Icon size={19} aria-hidden="true" />
              </span>
              <h4 className="text-sm font-extrabold text-[#0C3D4C] mb-3">{title}</h4>
              <ul className="text-xs leading-6 text-slate-600 space-y-2">
                {items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <BusCheckmarkDraw size={14} className="mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white px-5 py-10 sm:px-8 lg:px-10">
        <div className="flex items-start gap-3">
          <Clock3 size={18} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
          <p className="text-xs leading-5 text-slate-600">
            Fares and seat inventory change based on date and availability.
          </p>
        </div>
        <div className="mt-4 flex items-start gap-3">
          <ShieldCheck size={18} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
          <p className="text-xs leading-5 text-slate-600">
            Carry an original valid government photo ID matching the primary passenger name.
          </p>
        </div>
        <div className="mt-4 flex items-start gap-3">
          <Headphones size={18} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
          <p className="text-xs leading-5 text-slate-600">
            Share your booking ID with Finunique support (Mon–Sat, 9:30 AM – 6:30 PM) for faster help.
          </p>
        </div>
      </section>
    </div>
  );
}
