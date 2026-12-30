"use client";

import { useState } from "react";
import Image from "next/image";
import {
  TrainSectionReveal,
  TrainStepperLine,
  TrainTrackDash,
  TrainCheckmarkDraw,
  TrainContainerLine,
} from "./TrainReveal";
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
  TrainFront,
  XCircle,
} from "lucide-react";

const FEATURES = [
  {
    icon: TrainFront,
    title: "Class & fare comparison",
    text: "Compare availability and fares across Sleeper, 3AC, 2AC, 1AC, and Chair Car before choosing.",
  },
  {
    icon: TicketCheck,
    title: "PNR status & chart prep",
    text: "Track live PNR confirmation status and review chart preparation timing before departure.",
  },
  {
    icon: MapPin,
    title: "Station & platform",
    text: "Verify station codes and platform numbers so you reach the correct terminal on time.",
  },
  {
    icon: ShieldCheck,
    title: "ID proof & refund rules",
    text: "Carry original valid government photo ID matching the booked passenger name and review refund slabs.",
  },
];

const STEPS = [
  {
    title: "Pick stations & travel date",
    text: "Choose departure and arrival station codes and select your journey date.",
  },
  {
    title: "Select train & class",
    text: "Review train schedule, route, and compare fares across available coach classes.",
  },
  {
    title: "Add passenger details",
    text: "Enter each traveller's name, age, and gender matching their government photo ID.",
  },
  {
    title: "Check PNR & refund rules",
    text: "Review estimated refund slabs based on hours left before departure prior to confirming.",
  },
  {
    title: "Save PNR & Ticket PDF",
    text: "Download your Ticket PDF and re-check PNR status after final chart preparation.",
  },
];

const CHECKLIST = [
  "CNF means a confirmed berth/seat; RAC lets you board with a shared seat; WL means waitlisted.",
  "Watch your PNR after final chart preparation—RAC and waitlisted bookings often shift before departure.",
  "Double-check station codes in major cities so you reach the correct terminal.",
  "Arrive at the station at least 20–30 minutes early to verify platform numbers.",
  "Carry an original valid government photo ID for all reserved train journeys.",
  "Review cancellation windows well ahead of travel—refund percentages drop sharply close to departure.",
];

const FAQS = [
  ["How do I check my PNR status after booking?", "Open the My bookings tab and enter your PNR or booking reference to check status."],
  ["What is the difference between CNF, RAC, and WL?", "CNF confirms a full berth/seat. RAC permits boarding with a shared seat. WL awaits cancellations to confirm."],
  ["Can I download my train ticket as a PDF?", "Yes. Open My bookings and click Ticket PDF next to any recorded booking to save an offline copy."],
  ["How many passengers can I add on one booking?", "You can add up to six passengers on a single reservation inside the Passenger details section."],
  ["How are train cancellation refunds calculated?", "Refund percentages depend on hours remaining before scheduled departure under active service rules."],
  ["What ID proof should passengers carry on the train?", "Carry an original valid government photo ID such as Aadhaar, PAN, Driving Licence, Voter ID, or Passport."],
  ["Should I check platform numbers again after reaching the station?", "Yes. Platform assignments can change closer to arrival—always confirm on display boards or announcements."],
  ["What is the difference between AC 3 Tier (3A) and AC 2 Tier (2A)?", "3A has eight berths per bay including a middle berth, while 2A has six berths per bay with more headroom and privacy."],
  ["What if my payment went through but booking status shows Pending?", "Avoid booking the same ticket twice immediately. Wait for confirmation inside My bookings or contact support."],
];

export default function TrainBookingGuide() {
  const [openFaq, setOpenFaq] = useState(null);
  return (
    <section className="mt-6 overflow-hidden rounded-[26px] border border-[#d7e9ed] bg-white shadow-[0_14px_34px_rgba(12,61,76,0.06)]">
      {/* Intro & How It Works */}
      <TrainSectionReveal>
        <div className="grid items-center gap-8 bg-[linear-gradient(135deg,#eaf8fb_0%,#f8fcfd_70%,#eff8ec_100%)] p-5 sm:p-8 lg:grid-cols-[0.78fr_1.22fr] lg:p-10">
          <div className="relative min-h-[240px] overflow-hidden rounded-xl border border-white bg-white/85 p-5 shadow-[0_10px_28px_rgba(12,61,76,0.08)]">
            <span className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full bg-[#0C3D4C] px-3 py-1.5 text-xs font-bold text-white shadow-sm">
              <TrainFront size={14} aria-hidden="true" />
              Train Booking
            </span>
            <Image
              src="/booking/real-banners/trains.jpg"
              alt="Real photograph of Indian rail train travel"
              width={420}
              height={300}
              className="h-full min-h-[220px] w-full object-contain pt-6"
            />
          </div>
          <div>
            <div className="flex flex-col gap-2">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Indian Rail Journey Guide
              </p>
              <TrainTrackDash className="mt-2 w-[60%]" />
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              Prepare for a clear, stress-free train booking
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
              Search available rail routes by station and travel date, compare Sleeper and AC coach classes,
              add passengers, download Ticket PDFs, and check PNR status from a single workflow.
            </p>
            <div className="mt-4 rounded-xl border border-[#d4e8ee] bg-white/90 p-4">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#026381]">
                How it works
              </p>
              <p className="mt-1.5 text-xs leading-6 text-slate-600">
                Enter origin and destination stations with your journey date to review running trains and available
                coach classes. After selecting a class and completing passenger details, confirm the fare breakdown
                including any applicable service charges. Manage trips, download PDFs, check PNR status, or submit
                cancellations inside My bookings.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Sleeper (SL)", "AC 3 Tier (3A)", "AC 2 Tier (2A)", "AC First (1A)", "Chair Car (CC)"].map(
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
      </TrainSectionReveal>

      {/* Key features & benefits: 4 equal cards with top accent bar */}
      <div className="border-t border-[#e5eff2] bg-white px-5 py-8 sm:px-8 lg:px-10">
        <TrainSectionReveal className="mb-6">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Key features & benefits
            </p>
            <h3 className="mt-1 text-xl font-extrabold text-[#0C3D4C]">
              Key features & benefits of online train booking
            </h3>
            <TrainTrackDash className="mt-3 w-[60%]" />
          </div>
        </TrainSectionReveal>
        <TrainSectionReveal className="mt-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ icon: Icon, title, text }, index) => (
              <TrainSectionReveal key={title} delay={index * 0.08}>
                <article
                  className="group relative overflow-hidden rounded-xl border-t-4 border-[#0289ad] border border-[#dcebed] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#026381] hover:shadow-[0_10px_24px_rgba(12,61,76,0.06)]"
                >
                  <span className="absolute left-0 top-0 h-1 w-0 bg-[#0289ad] transition-all duration-500 group-hover:w-full" aria-hidden="true" />
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#dff3f7] text-[#026381] mb-3">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h4 className="text-sm font-extrabold text-[#0C3D4C]">{title}</h4>
                  <p className="mt-1.5 text-xs leading-5 text-slate-600">{text}</p>
                </article>
              </TrainSectionReveal>
            ))}
          </div>
        </TrainSectionReveal>
      </div>

      {/* Step-by-step: horizontal stepper */}
      <div className="border-t border-[#e5eff2] bg-[#0C3D4C] px-5 py-8 text-white sm:px-8 lg:px-10">
        <TrainSectionReveal className="mb-6">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9de4ef]">
              Step-by-step instructions
            </p>
            <h3 className="mt-1.5 text-xl font-extrabold sm:text-2xl">
              Step-by-step train booking guide
            </h3>
            <TrainTrackDash className="mt-3 w-[60%]" />
          </div>
        </TrainSectionReveal>
        <TrainSectionReveal className="mt-8">
          <div className="relative px-4 sm:px-8 lg:px-10">
            <TrainContainerLine />
            <div className="relative z-10 flex flex-col sm:flex-row gap-4 sm:gap-6 lg:gap-8">
              {STEPS.map((step, index) => (
                <TrainSectionReveal
                  key={step.title}
                  delay={index * 0.12}
                  className="relative flex-1"
                >
                  <div className="flex flex-col items-center">
                    <TrainStepperLine className="w-full h-[2px] -mt-1.5" />
                    <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-4 border-[#d7e9ed] bg-[#0C3D4C] text-[#0289ad] font-black mb-2">
                      {index + 1}
                    </span>
                    <h4 className="text-xs font-extrabold text-white text-center leading-tight">
                      {step.title}
                    </h4>
                    <p className="mt-1 text-[11px] leading-5 text-white/75 text-center max-w-xs">
                      {step.text}
                    </p>
                  </div>
                </TrainSectionReveal>
              ))}
            </div>
          </div>
        </TrainSectionReveal>
      </div>

      {/* PNR/RAC/WL tips: two-column checklist */}
      <div className="border-t border-[#e5eff2] bg-white px-5 py-8 sm:px-8 lg:px-10">
        <TrainSectionReveal className="mb-6">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Before you travel
            </p>
            <h3 className="mt-1 text-xl font-extrabold text-[#0C3D4C]">
              PNR status, RAC/WL & station preparation tips
            </h3>
            <TrainTrackDash className="mt-3 w-[60%]" />
          </div>
        </TrainSectionReveal>
        <TrainSectionReveal className="mt-6">
          <ul className="grid gap-3 sm:grid-cols-2">
            {CHECKLIST.map((tip, index) => (
              <TrainSectionReveal key={tip} delay={index * 0.06}>
                <li className="flex items-start gap-2.5 rounded-xl border border-[#cfe6eb] border-t-4 border-[#0289ad] bg-white p-3.5 text-xs leading-5 text-slate-600">
                  <TrainCheckmarkDraw size={16} className="mt-0.5" />
                  <span>{tip}</span>
                </li>
              </TrainSectionReveal>
            ))}
          </ul>
        </TrainSectionReveal>
      </div>

      {/* Important booking info & support */}
      <div className="border-t border-[#e5eff2] bg-[#f3f9fb] px-5 py-7 sm:px-8 lg:px-10">
        <TrainSectionReveal className="mb-4">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Important information
            </p>
            <h3 className="flex items-center gap-2 text-lg font-extrabold text-[#0C3D4C]">
              <Info size={19} className="text-[#0289ad]" aria-hidden="true" />
              Important train booking & refund notes
            </h3>
            <TrainTrackDash className="mt-3 w-[60%]" />
          </div>
        </TrainSectionReveal>
        <TrainSectionReveal className="mt-4">
          <ul className="mt-3 space-y-2 text-xs leading-6 text-slate-600">
            {[
              "CNF means confirmed berth/seat; RAC lets you board with a shared seat; WL means waitlisted pending cancellations.",
              "Do not submit another booking immediately if confirmation shows Pending—check My bookings and your transaction status first.",
              "Refund percentages shown during cancellation depend on hours remaining before scheduled departure and active service rules.",
            ].map((note) => (
              <li
                key={note}
                className="flex items-start gap-2 rounded-xl border border-[#cfe6eb] border-t-4 border-[#0289ad] bg-white p-3"
              >
                <ShieldCheck size={15} className="mt-1 shrink-0 text-[#026381]" aria-hidden="true" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </TrainSectionReveal>
      </div>

      {/* FAQs: two-column accordion on desktop */}
      <div className="border-t border-[#e5eff2] bg-white px-5 py-8 sm:px-8 lg:px-10">
        <TrainSectionReveal className="mb-6">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Frequently Asked Questions ({FAQS.length})
            </p>
            <h3 className="mt-1.5 text-xl font-extrabold text-[#0C3D4C]">
              Train booking questions
            </h3>
            <TrainTrackDash className="mt-3 w-[60%]" />
          </div>
        </TrainSectionReveal>
        <TrainSectionReveal className="mt-6">
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {FAQS.map(([q, a], index) => (
              <TrainSectionReveal key={q} delay={index * 0.06}>
                <div className="rounded-xl border border-[#cfe6eb] border-t-4 border-[#0289ad] bg-[#f8fbfc] overflow-hidden">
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
              </TrainSectionReveal>
            ))}
          </div>
        </TrainSectionReveal>
      </div>

      <div className="grid gap-3 border-t border-[#e5eff2] bg-[#f7fbfc] p-5 sm:grid-cols-3 sm:p-7 lg:px-10">
        <TrainSectionReveal>
          <div className="flex items-start gap-3">
            <Clock3 size={18} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
            <p className="text-xs leading-5 text-slate-600">
              Fares and seat inventory change based on date and availability.
            </p>
          </div>
        </TrainSectionReveal>
        <TrainSectionReveal>
          <div className="flex items-start gap-3">
            <XCircle size={18} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
            <p className="text-xs leading-5 text-slate-600">
              Always verify cancellation cutoffs and refund deductions prior to completing payment.
            </p>
          </div>
        </TrainSectionReveal>
        <TrainSectionReveal>
          <div className="flex items-start gap-3">
            <Headphones size={18} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
            <p className="text-xs leading-5 text-slate-600">
              Share your booking ID with Finunique support (Mon–Sat, 9:30 AM – 6:30 PM) for faster help.
            </p>
          </div>
        </TrainSectionReveal>
      </div>
    </section>
  );
}
