"use client";

import { useState } from "react";
import Image from "next/image";
import {
  FlightSectionReveal,
  FlightIconFloat,
  FlightPathLine,
  FlightCheckmarkDraw,
  FlightStepperLine,
} from "./FlightReveal";
import {
  CheckCircle2,
  Clock3,
  Headphones,
  Info,
  Luggage,
  Plane,
  ShieldCheck,
  TicketCheck,
  XCircle,
} from "lucide-react";

const FEATURES = [
  {
    icon: Plane,
    title: "Non-stop & connecting clarity",
    text: "Compare total travel time, layover airports, and airline schedules side by side before choosing.",
  },
  {
    icon: Luggage,
    title: "Fare & baggage visibility",
    text: "Inspect cabin weight, check-in baggage allowance, seat charges, and meal inclusions upfront.",
  },
  {
    icon: ShieldCheck,
    title: "Change-rule awareness",
    text: "Review Saver vs Flexi cancellation and rescheduling penalties before locking non-refundable tickets.",
  },
  {
    icon: TicketCheck,
    title: "Digital e-ticket & PNR",
    text: "Receive confirmation details to use for airline web check-in and mobile boarding passes.",
  },
];

const STEPS = [
  {
    title: "Choose airports, dates & travellers",
    text: "Verify city airport codes, one-way or round-trip dates, and adult/child/infant counts.",
  },
  {
    title: "Compare itineraries & layovers",
    text: "Review departure/arrival times, stops, total duration, and terminal details if booking connections.",
  },
  {
    title: "Inspect fare rules & baggage",
    text: "Check cabin/check-in baggage weight, meal inclusion, and date-change/cancellation fees for that fare.",
  },
  {
    title: "Enter exact ID-matched names",
    text: "Type First and Last Name strictly matching Aadhaar (domestic) or Passport (international) without nicknames.",
  },
  {
    title: "Confirm payment & web check-in",
    text: "Review the total fare and taxes, complete payment, save your PNR, and complete web check-in 24–48 hrs before departure.",
  },
];

const FAQS = [
  ["What ID is required for domestic vs international flights?", "Domestic flights require an original valid government photo ID matching the ticket name; international flights require a valid passport (typically 6+ months validity) plus applicable visas."],
  ["Are cabin and check-in baggage weights the same on every airline?", "No. Allowances vary by airline, route, and fare bucket—always inspect the baggage details shown for your selected itinerary before paying."],
  ["What if I accidentally misspelled a passenger's name?", "Contact support or the airline immediately with your PNR. Minor spelling corrections may be allowed for a fee, whereas changing the passenger completely is normally not permitted."],
  ["Why do flight fares change between searches?", "Airlines use dynamic inventory pricing; as lower-priced seat buckets fill up or travel demand rises, live fares update automatically."],
  ["Can I carry liquids or power banks in cabin baggage?", "Power banks and lithium batteries must go ONLY in cabin bags. Liquids on international/strict checkpoints are limited to 100 ml containers inside a transparent resealable bag."],
  ["When does airline web check-in open?", "Most airlines open web check-in 24 to 48 hours before scheduled departure—complete it early to obtain your boarding pass and review seat options."],
  ["What is the difference between a Direct flight and a Non-Stop flight?", "A non-stop flight travels straight to your destination without landing, whereas a direct flight keeps one flight number but may stop briefly en route."],
  ["What if my flight is delayed or rescheduled by the airline?", "Watch SMS/email updates from the airline, keep your PNR ready, and contact support or the airline desk for eligible rebooking or refund options."],
  ["What if payment is debited but my flight status shows Pending?", "Do not book a duplicate ticket right away. Wait for confirmation or check booking history—unresolved failed debits follow provider refund timelines."],
];

export default function FlightBookingGuide() {
  const [activeStep, setActiveStep] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <section className="mt-6 overflow-hidden rounded-[26px] border border-[#d7e9ed] bg-white shadow-[0_14px_34px_rgba(12,61,76,0.06)]">
      {/* Intro & How It Works */}
      <FlightSectionReveal>
        <div className="grid items-center gap-8 bg-[linear-gradient(135deg,#eaf8fb_0%,#f8fcfd_70%,#eff8ec_100%)] p-5 sm:p-8 lg:grid-cols-[0.78fr_1.22fr] lg:p-10">
          <div className="relative min-h-[240px] overflow-hidden rounded-3xl border border-white bg-white/85 p-5 shadow-[0_10px_28px_rgba(12,61,76,0.08)]">
            <span className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full bg-[#0C3D4C] px-3 py-1.5 text-xs font-bold text-white shadow-sm">
              <Plane size={14} aria-hidden="true" />
              Flight Booking
            </span>
            <Image
              src="/booking/real-banners/flights.jpg"
              alt="Real photograph of an airplane flight journey"
              width={420}
              height={300}
              className="h-full min-h-[220px] w-full object-contain pt-6"
            />
          </div>
          <div>
            <div className="flex flex-col gap-2">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Domestic & International Air Travel Guide
              </p>
              <FlightPathLine className="mt-2 w-[60%]" />
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              Check every fare, baggage & ID detail before take-off
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
              Compare domestic and international flight options by airline, departure window, duration,
              stops, fare class, and baggage limits. Reviewing passport/ID name spelling and fare flexibility
              before payment prevents costly airport surprises.
            </p>
            <div className="mt-4 rounded-3xl border border-[#d4e8ee] bg-white/90 p-4">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#026381]">
                How it works
              </p>
              <p className="mt-1.5 text-xs leading-6 text-slate-600">
                Enter your origin and destination airports, departure/return dates, and passenger count to view
                available itineraries. Compare direct versus connecting flights, check cabin and check-in baggage
                rules by fare type, enter passenger names strictly matching official IDs, and complete secure
                checkout to receive your PNR and e-ticket.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Economy", "Premium Economy", "Business Class", "Domestic", "International"].map(
                (category) => (
                  <span
                    key={category}
                    className="rounded-full border border-[#d0e5ec] bg-white px-3 py-1.5 text-xs font-bold text-[#28515e]"
                  >
                    {category}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </FlightSectionReveal>

      {/* Key features: 2x2 grid with large icons on the left */}
      <div className="border-t border-[#e5eff2] bg-white px-5 py-8 sm:px-8 lg:px-10">
        <FlightSectionReveal className="mb-6">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Key features & benefits
            </p>
            <h3 className="mt-1 text-xl font-extrabold text-[#0C3D4C]">
              Key features & benefits of comparing flights online
            </h3>
            <FlightPathLine className="mt-3 w-[60%]" />
          </div>
        </FlightSectionReveal>
        <FlightSectionReveal className="mt-6" direction="up">
          <div className="grid gap-4 sm:grid-cols-2">
            {FEATURES.map(({ icon: Icon, title, text }, index) => (
              <FlightSectionReveal key={title} delay={index * 0.1} direction="up">
                <article
                  className="group relative overflow-hidden rounded-3xl border border-[#dcebed] bg-white p-5 shadow-[0_10px_24px_rgba(12,61,76,0.06)] transition-all duration-300 hover:-translate-y-1"
                >
                  <span className="absolute left-0 top-0 h-1 w-0 bg-[#0289ad] transition-all duration-500 group-hover:w-full" aria-hidden="true" />
                  <div className="flex items-start gap-4">
                    <FlightIconFloat className="shrink-0">
                      <span className="grid h-14 w-14 place-items-center rounded-full bg-[#dff3f7] text-[#026381]">
                        <Icon size={24} aria-hidden="true" />
                      </span>
                    </FlightIconFloat>
                    <div>
                      <h4 className="text-sm font-extrabold text-[#0C3D4C]">{title}</h4>
                      <p className="mt-1.5 text-xs leading-5 text-slate-600">{text}</p>
                    </div>
                  </div>
                </article>
              </FlightSectionReveal>
            ))}
          </div>
        </FlightSectionReveal>
      </div>

      {/* Step-by-step: tabbed/pill-switch panel */}
      <div className="border-t border-[#e5eff2] bg-[#0C3D4C] px-5 py-8 text-white sm:px-8 lg:px-10">
        <FlightSectionReveal className="mb-6">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9de4ef]">
              Step-by-step instructions
            </p>
            <h3 className="mt-1.5 text-xl font-extrabold sm:text-2xl">
              Step-by-step flight booking guide
            </h3>
            <FlightPathLine className="mt-3 w-[60%]" />
          </div>
        </FlightSectionReveal>
        <FlightSectionReveal className="mt-6" direction="up">
          <div className="grid gap-6 lg:grid-cols-[200px_1fr]">
            <div className="relative flex flex-row flex-wrap gap-2 lg:flex-col">
              <FlightStepperLine className="absolute left-0 top-0 bottom-0 w-[2px]" />
              <div className="relative z-10 flex flex-row flex-wrap gap-2 lg:flex-col">
                {STEPS.map((step, index) => (
                  <FlightSectionReveal key={step.title} delay={index * 0.08} direction="up">
                    <button
                      type="button"
                      onClick={() => setActiveStep(index)}
                      className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                        activeStep === index
                          ? "bg-white text-[#0C3D4C] shadow-md"
                          : "bg-white/10 text-white/80 hover:bg-white/20"
                      }`}
                    >
                      {index + 1}. {step.title}
                    </button>
                  </FlightSectionReveal>
                ))}
              </div>
            </div>
            <div className="rounded-3xl bg-white/10 border border-white/15 p-6 min-h-[160px]">
              <p className="text-[11px] font-black tracking-[0.14em] text-[#91d05a]">
                STEP 0{activeStep + 1}
              </p>
              <h4 className="mt-2 text-base font-extrabold text-white">{STEPS[activeStep].title}</h4>
              <p className="mt-2 text-sm leading-6 text-white/75">{STEPS[activeStep].text}</p>
            </div>
          </div>
        </FlightSectionReveal>
      </div>

      {/* Fare-type comparison: clean table with highlighted middle column */}
      <div className="border-t border-[#e5eff2] bg-[#f7fbfc] px-5 py-8 sm:px-8 lg:px-10">
        <FlightSectionReveal className="mb-6">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Compare fare types
            </p>
            <h3 className="mt-1 text-xl font-extrabold text-[#0C3D4C]">
              Compare common airline fare types
            </h3>
            <FlightPathLine className="mt-3 w-[60%]" />
          </div>
        </FlightSectionReveal>
        <FlightSectionReveal className="mt-6">
          <div className="overflow-hidden rounded-3xl border border-[#d7e9ed] bg-white shadow-[0_6px_18px_rgba(12,61,76,0.04)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-[#0c3d4c] text-white">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-semibold">Feature</th>
                    <th scope="col" className="px-5 py-3 font-semibold">Saver / Basic Fare</th>
                    <th
                      scope="col"
                      className="px-5 py-3 font-semibold bg-[#026381] ring-2 ring-[#00a8e8]"
                    >
                      Flexi / Standard
                    </th>
                    <th scope="col" className="px-5 py-3 font-semibold">Business Class</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3f0f3]">
                  {[
                    { feature: "Cabin baggage", values: ["Standard (often 7 kg)", "Standard (often 7 kg)", "Higher allowance"] },
                    { feature: "Check-in baggage", values: ["Limited or paid add-on", "Included (per airline)", "Generous allowance"] },
                    { feature: "Date-change / cancel fee", values: ["Highest penalty", "Lower / discounted fee", "Most flexible"] },
                    { feature: "Seat & meal selection", values: ["Usually paid extra", "Often partially bundled", "Priority seat + meals"] },
                  ].map((row) => (
                    <tr key={row.feature} className="hover:bg-[#f7fbfc]">
                      <th scope="row" className="px-5 py-3.5 font-bold text-[#0C3D4C]">{row.feature}</th>
                      {row.values.map((v, i) => (
                        <td
                          key={`${row.feature}-${i}`}
                          className={`px-5 py-3.5 text-slate-600 ${
                            i === 1 ? "bg-[#eaf7f9] font-semibold text-[#0C3D4C]" : ""
                          }`}
                        >
                          {v}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </FlightSectionReveal>
      </div>

      {/* Baggage & check-in tips: side-by-side two-panel block */}
      <div className="border-t border-[#e5eff2] bg-white px-5 py-8 sm:px-8 lg:px-10">
        <FlightSectionReveal className="mb-6">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Before you fly
            </p>
            <h3 className="mt-1 text-xl font-extrabold text-[#0C3D4C]">
              Web check-in, baggage & airport travel tips
            </h3>
            <FlightPathLine className="mt-3 w-[60%]" />
          </div>
        </FlightSectionReveal>
        <FlightSectionReveal className="mt-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-[#dcebed] bg-[#f8fbfc] p-5 shadow-[0_4px_14px_rgba(12,61,76,0.05)]">
              <h4 className="text-sm font-extrabold text-[#0C3D4C] mb-3">Baggage tips</h4>
              <ul className="text-xs leading-6 text-slate-600 space-y-2">
                {[
                  "Keep power banks, laptops, loose lithium batteries, and fragile electronics strictly inside cabin baggage—never in checked suitcases.",
                  "On separate-ticket self-transfers, keep generous layover buffer for delays, baggage re-check, and terminal transfers.",
                  "Check international passport validity—most countries require at least 6 months remaining beyond your return date plus any required visa.",
                  "Liquids, gels, and aerosols in cabin baggage on international/strict checkpoints must stay within 100 ml per container in a clear resealable bag.",
                ].map((tip, i) => (
                  <FlightSectionReveal key={tip} delay={i * 0.06} direction="up">
                    <li className="flex items-start gap-2">
                      <FlightCheckmarkDraw size={14} className="mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  </FlightSectionReveal>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-[#dcebed] bg-[#f8fbfc] p-5 shadow-[0_4px_14px_rgba(12,61,76,0.05)]">
              <h4 className="text-sm font-extrabold text-[#0C3D4C] mb-3">Check-in & airport tips</h4>
              <ul className="text-xs leading-6 text-slate-600 space-y-2">
                {[
                  "Arrive roughly 2 hours before domestic departures and 3 hours before international flights for bag drop, security, and immigration.",
                  "Complete airline web check-in 24–48 hours before departure to generate your digital boarding pass and confirm seats.",
                  "Keep your PNR ready and watch SMS/email updates from the airline in case of delays or rescheduling.",
                  "Full ticket transfers to another person are generally prohibited; even minor name-spelling fixes may carry airline fees.",
                ].map((tip, i) => (
                  <FlightSectionReveal key={tip} delay={i * 0.06} direction="up">
                    <li className="flex items-start gap-2">
                      <FlightCheckmarkDraw size={14} className="mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  </FlightSectionReveal>
                ))}
              </ul>
            </div>
          </div>
        </FlightSectionReveal>
      </div>

      {/* Important booking info & support */}
      <div className="border-t border-[#e5eff2] bg-[#f3f9fb] px-5 py-7 sm:px-8 lg:px-10">
        <FlightSectionReveal className="mb-4">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Important information
            </p>
            <h3 className="flex items-center gap-2 text-lg font-extrabold text-[#0C3D4C]">
              <Info size={19} className="text-[#0289ad]" aria-hidden="true" />
              Important flight booking & fare notices
            </h3>
            <FlightPathLine className="mt-3 w-[60%]" />
          </div>
        </FlightSectionReveal>
        <FlightSectionReveal className="mt-4">
          <ul className="mt-3 space-y-2 text-xs leading-6 text-slate-600">
            {[
              "Dynamic airline fares can shift quickly as lower fare buckets sell out—always check the final total before confirming payment.",
              "Full ticket transfers to another person are generally prohibited; even minor name-spelling fixes may carry airline fees.",
              "If payment completes with a Pending ticket status, wait for airline/PNR confirmation before purchasing a duplicate ticket.",
            ].map((note) => (
              <li
                key={note}
                className="flex items-start gap-2 rounded-3xl border border-[#cfe6eb] bg-white p-3"
              >
                <ShieldCheck size={15} className="mt-1 shrink-0 text-[#026381]" aria-hidden="true" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </FlightSectionReveal>
      </div>

      {/* FAQs */}
      <div className="border-t border-[#e5eff2] bg-white px-5 py-8 sm:px-8 lg:px-10">
        <FlightSectionReveal className="mb-6">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Frequently Asked Questions ({FAQS.length})
            </p>
            <h3 className="mt-1.5 text-xl font-extrabold text-[#0C3D4C]">
              Flight booking questions
            </h3>
            <FlightPathLine className="mt-3 w-[60%]" />
          </div>
        </FlightSectionReveal>
        <FlightSectionReveal className="mt-6" direction="up">
          <div className="mt-4 grid gap-2.5">
            {FAQS.map(([q, a], index) => (
              <FlightSectionReveal key={q} delay={index * 0.06} direction="up">
                <div className="rounded-3xl border border-[#cfe6eb] bg-[#f8fbfc] overflow-hidden">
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
              </FlightSectionReveal>
            ))}
          </div>
        </FlightSectionReveal>
      </div>

      <div className="grid gap-3 border-t border-[#e5eff2] bg-[#f7fbfc] p-5 sm:grid-cols-3 sm:p-7 lg:px-10">
        <FlightSectionReveal>
          <div className="flex items-start gap-3">
            <Clock3 size={18} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
            <p className="text-xs leading-5 text-slate-600">
              Fares and seat inventory change based on date and availability.
            </p>
          </div>
        </FlightSectionReveal>
        <FlightSectionReveal>
          <div className="flex items-start gap-3">
            <XCircle size={18} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
            <p className="text-xs leading-5 text-slate-600">
              Always verify cancellation cutoffs and refund deductions prior to completing payment.
            </p>
          </div>
        </FlightSectionReveal>
        <FlightSectionReveal>
          <div className="flex items-start gap-3">
            <Headphones size={18} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
            <p className="text-xs leading-5 text-slate-600">
              Share your booking ID with Finunique support (Mon–Sat, 9:30 AM – 6:30 PM) for faster help.
            </p>
          </div>
        </FlightSectionReveal>
      </div>
    </section>
  );
}
