"use client";

import { useState } from "react";
import Image from "next/image";
import { BusRoadDash, BusSectionReveal, BusCheckmarkDraw, BusStepperLine } from "./BusReveal";
import BusBookingExtraGuide from "./BusBookingExtraGuide";
import {
  CalendarClock,
  CheckCircle2,
  Clock3,
  Headphones,
  Info,
  Luggage,
  MapPin,
  ShieldCheck,
  TicketCheck,
  XCircle,
} from "lucide-react";

const FEATURES = [
  {
    icon: TicketCheck,
    title: "Seat-map visibility",
    text: "Pick preferred lower or upper sleeper berths, window seats, or front rows before entering passenger details.",
  },
  {
    icon: MapPin,
    title: "Boarding & drop points",
    text: "Check exact boarding landmarks, departure times, and drop-off points inside both cities.",
  },
  {
    icon: Luggage,
    title: "Coach amenities",
    text: "Review listings for AC, blankets, charging points, rest stops, and luggage policies.",
  },
  {
    icon: ShieldCheck,
    title: "Paperless m-ticket",
    text: "Keep your booking reference and downloaded ticket PDF handy—no counter queues needed.",
  },
];

const STEPS = [
  {
    title: "Enter route & travel date",
    text: "Choose your departure city, destination city, and preferred journey date to view available buses.",
  },
  {
    title: "Compare buses & timings",
    text: "Review departure/arrival times, journey duration, coach type (AC Sleeper/Seater), and total fare.",
  },
  {
    title: "Select seats & boarding point",
    text: "Choose available seats on the layout, pick the nearest boarding point, and confirm the drop location.",
  },
  {
    title: "Enter passenger details",
    text: "Type passenger name(s), age, gender, and active mobile number/email for boarding alerts.",
  },
  {
    title: "Pay & save m-ticket",
    text: "Review the final fare summary and cancellation terms, complete payment, and save your ticket reference.",
  },
];

const COMPARISON = {
  heading: "Compare bus seat & coach types",
  subheading: "Pick the coach style that matches your journey length, comfort need, and budget.",
  columns: ["AC Sleeper", "AC Seater / Volvo", "Non-AC Seater"],
  rows: [
    { feature: "Best journey duration", values: ["Overnight / 6+ hours", "Intercity 3–8 hours", "Short regional hops"] },
    { feature: "Sleeping comfort", values: ["Full flat berth (upper/lower)", "Reclining push-back seat", "Standard fixed/semi-recline seat"] },
    { feature: "Climate control", values: ["Air-conditioned", "Air-conditioned", "Ventilation / windows"] },
    { feature: "Typical luggage space", values: ["Under-carriage hold + small bag", "Under-carriage hold + overhead rack", "Overhead rack / personal bag"] },
  ],
};

const TIPS = [
  "Reach your exact boarding landmark 15–30 minutes before scheduled departure—services rarely wait for late arrivals.",
  "Lower sleeper berths suit senior citizens and passengers carrying heavier bags; upper berths stay quieter away from aisle foot traffic.",
  "Carry a light jacket or shawl on overnight AC coaches, as cabin temperatures can drop significantly after midnight.",
  "Keep valuables, chargers, medicines, and ID proofs in a small daypack near your seat rather than inside under-coach cargo holds.",
  "Save the operator's boarding SMS/helpline number so you can track pickup-point adjustments during city traffic.",
  "Inspect cancellation terms carefully—deductions rise sharply within the final 6–12 hours prior to departure.",
];

const NOTES = [
  "Carry an original valid government photo ID (Aadhaar, Driving Licence, Voter ID, or Passport) matching the primary passenger name.",
  "If payment completes but your ticket status shows Pending, avoid rebooking immediately—wait for confirmation or check booking records.",
  "Schedule changes, highway diversions, rest-stop durations, and vehicle substitutions are managed directly by the bus service.",
];

const FAQS = [
  ["Do I need a printed ticket to board?", "Most services accept an m-ticket (SMS/app/PDF) alongside a valid original government photo ID, though saving an offline PDF copy helps in weak-signal areas."],
  ["Can I change my boarding point after booking?", "Some services permit pickup-point changes within the same city well before departure—always verify before assuming a change."],
  ["What is the difference between sleeper and seater seats?", "Sleeper coaches have berths designed for overnight rest, while seater coaches offer reclining seats suited to daytime journeys."],
  ["How much luggage can I carry on a bus?", "Reasonable personal suitcases and backpacks are normally included; oversized items may be declined or charged by the service."],
  ["What is the difference between AC and non-AC coaches?", "AC coaches are air-conditioned for warmer weather, while non-AC coaches rely on ventilation and windows—amenities differ by service."],
  ["Do overnight buses stop for dinner and washroom breaks?", "Most long-distance services schedule designated highway rest stops, though stop frequency and duration vary by route."],
  ["What happens if a bus is delayed or cancelled by the service?", "Keep your booking reference and contact support or the service immediately. Eligible refunds or re-accommodation follow the applicable terms."],
  ["How are bus cancellation refunds calculated?", "Refund percentages depend on the cancellation terms relative to hours remaining before departure—earlier cancellations retain a larger refund."],
  ["What if my bus payment succeeded but no ticket arrived?", "Avoid paying a second time right away. Save the transaction reference ID, check your bookings/email/SMS spam folder, and contact support if unresolved."],
];

export default function BusBookingGuide() {
  const [openFaq, setOpenFaq] = useState(null);
  return (
    <section className="mt-6 overflow-hidden rounded-[26px] border border-[#d7e9ed] bg-white shadow-[0_14px_34px_rgba(12,61,76,0.06)]">
      {/* Intro & How It Works */}
      <BusSectionReveal className="mb-0">
        <div className="grid items-center gap-8 bg-[linear-gradient(135deg,#eaf8fb_0%,#f8fcfd_70%,#eff8ec_100%)] p-5 sm:p-8 lg:grid-cols-[0.78fr_1.22fr] lg:p-10">
          <div className="relative min-h-[240px] overflow-hidden rounded-2xl border border-white bg-white/85 p-5 shadow-[0_10px_28px_rgba(12,61,76,0.08)]">
            <span className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full bg-[#0C3D4C] px-3 py-1.5 text-xs font-bold text-white shadow-sm">
              <MapPin size={14} aria-hidden="true" />
              Bus Booking
            </span>
            <Image
              src="/booking/real-banners/buses.jpg"
              alt="Real photograph of an intercity bus journey"
              width={420}
              height={300}
              className="h-full min-h-[220px] w-full object-contain pt-6"
            />
          </div>
          <div>
            <div className="flex flex-col gap-2">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Intercity Bus Travel Guide
              </p>
              <BusRoadDash className="mt-2 w-[60%]" />
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              Plan a smooth intercity bus journey
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
              Bus booking connects you with available services across AC Sleeper, AC Seater, Non-AC Seater, and overnight
              routes. Compare departure timings, boarding landmarks, seat layouts, journey duration, and cancellation
              terms before confirming your seat.
            </p>
            <div className="mt-4 rounded-xl border border-[#d4e8ee] bg-white/90 p-4">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#026381]">
                How it works
              </p>
              <p className="mt-1.5 text-xs leading-6 text-slate-600">
                Search a city pair and travel date to view available buses with departure/arrival windows, seat layouts,
                pickup points, and fares. After entering passenger details and completing payment, your booking reference
                and ticket PDF are ready to show at boarding.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {["AC Sleeper", "AC Seater", "Non-AC Seater", "Volvo / Luxury", "Overnight Routes"].map((category) => (
                <span
                  key={category}
                  className="rounded-full border border-[#d0e5ec] bg-white px-3 py-1.5 text-xs font-bold text-[#28515e]"
                >
                  {category}
                </span>
              ))}
            </div>
          </div>
        </div>
      </BusSectionReveal>

      {/* Key features & benefits (2-column icon list) */}
      <div className="border-t border-[#e5eff2] bg-white px-5 py-8 sm:px-8 lg:px-10">
        <BusSectionReveal className="mb-6">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Key features & benefits
            </p>
            <h3 className="mt-1 text-xl font-extrabold text-[#0C3D4C]">
              Key features & benefits of booking buses online
            </h3>
            <BusRoadDash className="mt-3 w-[60%]" />
          </div>
        </BusSectionReveal>
        <BusSectionReveal className="mt-6" direction="up">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
            {FEATURES.map(({ icon: Icon, title, text }, index) => (
              <BusSectionReveal key={title} delay={index * 0.1} direction="up">
                <article
                  className="group relative overflow-hidden rounded-3xl border border-[#cfe6eb] border-l-4 border-[#0289ad] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#8bcbd6] hover:shadow-[0_10px_24px_rgba(12,61,76,0.06)]"
                >
                  <span className="absolute left-0 top-0 h-1 w-0 bg-[#0289ad] transition-all duration-500 group-hover:w-full" aria-hidden="true" />
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <h4 className="mt-3.5 text-sm font-extrabold text-[#0C3D4C]">{title}</h4>
                  <p className="mt-1.5 text-xs leading-5 text-slate-600">{text}</p>
                </article>
              </BusSectionReveal>
            ))}
          </div>
        </BusSectionReveal>
      </div>

      {/* Step-by-step booking instructions (vertical timeline) */}
      <div className="border-t border-[#e5eff2] bg-[#0C3D4C] px-5 py-8 text-white sm:px-8 lg:px-10">
        <BusSectionReveal className="mb-6">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9de4ef]">
              Step-by-step instructions
            </p>
            <h3 className="mt-1.5 text-xl font-extrabold sm:text-2xl">
              Step-by-step bus booking guide
            </h3>
            <BusRoadDash className="mt-3 w-[60%]" />
          </div>
        </BusSectionReveal>
        <BusSectionReveal className="mt-8" direction="up">
          <div className="relative px-6 lg:px-10">
            <BusStepperLine className="absolute left-2.5 top-0 bottom-0" />
            {STEPS.map((step, index) => (
              <BusSectionReveal
                key={step.title}
                delay={index * 0.15}
                direction="up"
                className="relative mb-12 pl-10 last:mb-0"
              >
                <div className="absolute left-[-6px] top-2 flex -translate-x-1/2 items-center">
                  <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border-4 border-[#d7e9ed] bg-[#0C3D4C] text-[#0289ad] font-black">
                    0{index + 1}
                  </span>
                </div>
                <article className="rounded-3xl border border-[#cfe6eb] border-l-4 border-[#0289ad] bg-white/85 p-4 text-[#0C3D4C]">
                  <h4 className="text-sm font-extrabold">{step.title}</h4>
                  <p className="mt-1 text-xs leading-6 text-slate-600">{step.text}</p>
                </article>
              </BusSectionReveal>
            ))}
          </div>
        </BusSectionReveal>
      </div>

      {/* Comparison table */}
      <div className="border-t border-[#e5eff2] bg-[#f7fbfc] px-5 py-8 sm:px-8 lg:px-10">
        <BusSectionReveal className="mb-6">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Compare coach types
            </p>
            <h3 className="mt-1 text-xl font-extrabold text-[#0C3D4C]">{COMPARISON.heading}</h3>
            <p className="mt-0.5 text-xs text-slate-600">{COMPARISON.subheading}</p>
            <BusRoadDash className="mt-3 w-[60%]" />
          </div>
        </BusSectionReveal>
        <BusSectionReveal className="mt-6">
          <div className="overflow-hidden rounded-3xl border border-[#cfe6eb] border-l-4 border-[#0289ad] bg-white shadow-[0_6px_18px_rgba(12,61,76,0.04)]">
            <div className="border-b border-[#cfe6eb] bg-[#f3f9fb] px-5 py-3.5">
              <h3 className="text-lg font-extrabold text-[#0C3D4C]">{COMPARISON.heading}</h3>
              {COMPARISON.subheading && (
                <p className="mt-0.5 text-xs text-slate-600">{COMPARISON.subheading}</p>
              )}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-[#0c3d4c] text-white">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      Feature
                    </th>
                    {COMPARISON.columns.map((col) => (
                      <th key={col} scope="col" className="px-5 py-3 font-semibold">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3f0f3]">
                  {COMPARISON.rows.map((row) => (
                    <tr key={row.feature} className="hover:bg-[#f7fbfc]">
                      <th scope="row" className="px-5 py-3.5 font-bold text-[#0C3D4C]">
                        {row.feature}
                      </th>
                      {row.values.map((v, i) => (
                        <td key={`${row.feature}-${i}`} className="px-5 py-3.5 text-slate-600">
                          {v}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </BusSectionReveal>
      </div>

      {/* Boarding & luggage tips */}
      <div className="border-t border-[#e5eff2] bg-white px-5 py-8 sm:px-8 lg:px-10">
        <BusSectionReveal className="mb-6">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Before you board
            </p>
            <h3 className="mt-1 text-xl font-extrabold text-[#0C3D4C]">
              Boarding, luggage & overnight bus tips
            </h3>
            <BusRoadDash className="mt-3 w-[60%]" />
          </div>
        </BusSectionReveal>
        <BusSectionReveal className="mt-6" direction="up">
          <ul className="grid gap-3 sm:grid-cols-2">
            {TIPS.map((tip, index) => (
              <BusSectionReveal key={tip} delay={index * 0.08} direction="up">
                <li className="flex items-start gap-2.5 rounded-3xl border border-[#cfe6eb] border-l-4 border-[#0289ad] bg-white p-3.5 text-xs leading-5 text-slate-600">
                  <BusCheckmarkDraw size={16} className="mt-0.5" />
                  <span>{tip}</span>
                </li>
              </BusSectionReveal>
            ))}
          </ul>
        </BusSectionReveal>
      </div>

      {/* Important booking info & support */}
      <div className="border-t border-[#e5eff2] bg-[#f3f9fb] px-5 py-7 sm:px-8 lg:px-10">
        <BusSectionReveal className="mb-4">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Important information
            </p>
            <h3 className="flex items-center gap-2 text-lg font-extrabold text-[#0C3D4C]">
              <Info size={19} className="text-[#0289ad]" aria-hidden="true" />
              Important bus booking & status information
            </h3>
            <BusRoadDash className="mt-3 w-[60%]" />
          </div>
        </BusSectionReveal>
        <BusSectionReveal className="mt-4">
          <ul className="mt-3 space-y-2 text-xs leading-6 text-slate-600">
            {NOTES.map((note) => (
              <li key={note} className="flex items-start gap-2 rounded-3xl border border-[#cfe6eb] border-l-4 border-[#0289ad] bg-white p-3">
                <ShieldCheck size={15} className="mt-1 shrink-0 text-[#026381]" aria-hidden="true" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </BusSectionReveal>
      </div>

      {/* FAQs */}
      <div className="border-t border-[#e5eff2] bg-white px-5 py-8 sm:px-8 lg:px-10">
        <BusSectionReveal className="mb-6">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Frequently Asked Questions ({FAQS.length})
            </p>
            <h3 className="mt-1.5 text-xl font-extrabold text-[#0C3D4C]">Bus booking questions</h3>
            <BusRoadDash className="mt-3 w-[60%]" />
          </div>
        </BusSectionReveal>
        <BusSectionReveal className="mt-6" direction="up">
          <div className="mt-4 grid gap-2.5">
            {FAQS.map(([q, a], index) => (
              <BusSectionReveal key={q} delay={index * 0.06} direction="up">
                <div className="rounded-3xl border border-[#cfe6eb] border-l-4 border-[#0289ad] bg-[#f8fbfc] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="flex w-full items-center justify-between gap-3 p-4 text-left"
                  >
                    <span className="text-sm font-bold text-[#0C3D4C]">{q}</span>
                    <span
                      className={`shrink-0 text-[#026381] transition-transform duration-300 ${
                        openFaq === index ? "rotate-180" : "rotate-0"
                      }`}
                      aria-hidden="true"
                    >
                      ▾
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      openFaq === index ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-4 pb-4 text-xs leading-6 text-slate-600">{a}</p>
                    </div>
                  </div>
                </div>
              </BusSectionReveal>
            ))}
          </div>
        </BusSectionReveal>
      </div>

      <div className="grid gap-3 border-t border-[#e5eff2] bg-[#f7fbfc] p-5 sm:grid-cols-3 sm:p-7 lg:px-10">
        <BusSectionReveal>
          <div className="flex items-start gap-3">
            <Clock3 size={18} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
            <p className="text-xs leading-5 text-slate-600">
              Fares and seat inventory change based on date and availability.
            </p>
          </div>
        </BusSectionReveal>
        <BusSectionReveal>
          <div className="flex items-start gap-3">
            <XCircle size={18} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
            <p className="text-xs leading-5 text-slate-600">
              Always verify cancellation cutoffs and refund deductions prior to completing payment.
            </p>
          </div>
        </BusSectionReveal>
        <BusSectionReveal>
          <div className="flex items-start gap-3">
            <Headphones size={18} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
            <p className="text-xs leading-5 text-slate-600">
              Share your booking ID with Finunique support (Mon–Sat, 9:30 AM – 6:30 PM) for faster help.
            </p>
          </div>
        </BusSectionReveal>
      </div>

      <BusBookingExtraGuide />
    </section>
  );
}
