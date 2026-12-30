"use client";

import { useState } from "react";
import Image from "next/image";
import { HotelSectionReveal, HotelImageZoom, HotelStepLine, HotelShimmerLine, HotelCheckmarkDraw } from "./HotelReveal";
import {
  CalendarClock,
  CheckCircle2,
  Clock3,
  Headphones,
  Hotel,
  Info,
  MapPin,
  ShieldCheck,
  TicketCheck,
  XCircle,
} from "lucide-react";

const FEATURES = [
  {
    icon: Hotel,
    title: "Room & amenity clarity",
    text: "Compare bed types, AC, Wi-Fi, parking, lift access, and family occupancy rules before selecting.",
  },
  {
    icon: MapPin,
    title: "Location & landmark checks",
    text: "Pick properties near airports, railway stations, business hubs, or sightseeing zones to save commute time.",
  },
  {
    icon: TicketCheck,
    title: "Tax & meal-plan visibility",
    text: "Understand EP/CP/MAP/AP meal inclusions plus GST or property charges shown at checkout.",
  },
  {
    icon: CalendarClock,
    title: "Cancellation-cutoff clarity",
    text: "Verify whether your chosen room offers free cancellation or carries a non-refundable discount.",
  },
];

const STEPS = [
  {
    title: "Enter city, dates & guests",
    text: "Verify exact check-in and check-out dates, number of rooms, adults, and children's ages.",
    image: "/hotel/step-01.jpg",
  },
  {
    title: "Compare location & room photos",
    text: "Review distance from transit hubs, guest amenities, bed configuration, and meal plan code (EP/CP/MAP/AP).",
    image: "/hotel/step-02.jpg",
  },
  {
    title: "Read stay & cancellation rules",
    text: "Check check-in/out hours, local ID / couple policy, pet rules, and exact free-cancellation deadline.",
    image: "/hotel/step-03.jpg",
  },
  {
    title: "Enter primary guest details",
    text: "Provide the main guest's full name matching their photo ID along with active phone number and email.",
    image: "/hotel/step-04.jpg",
  },
  {
    title: "Confirm & save hotel voucher",
    text: "Review the tax-inclusive total, complete payment, and keep the voucher PDF & property phone number handy.",
    image: "/hotel/step-05.jpg",
  },
  {
    title: "Plan arrival & check-in",
    text: "Share estimated arrival time with the front desk using the phone number on your booking voucher.",
    image: "/hotel/step-06.jpg",
  },
];

const TIPS = [
  "Standard check-in is commonly 12:00 PM–2:00 PM and check-out 10:00 AM–12:00 PM; notify the property in advance for late-night arrivals.",
  "Every adult guest must carry original valid government photo ID (Aadhaar, Driving Licence, Voter ID, or Passport); verify local-ID rules before booking.",
  "Review GST, resort fees, security deposits, and extra-bed/child charges upfront so check-in settlement matches your expectations.",
  "Save your hotel voucher PDF and front-desk phone number offline—essential when arriving late or navigating unfamiliar streets.",
  "Compare refundable vs non-refundable rates carefully; saving slightly on a strict rate can cost more if plans shift.",
  "For business trips, check whether the property issues GST invoices and share your company GSTIN at check-in or during booking where supported.",
];

const FAQS = [
  ["What ID proof is required at hotel check-in?", "Properties require original valid government photo ID (Aadhaar, Driving Licence, Voter ID, or Passport) for every adult guest checking in."],
  ["Are meals automatically included in hotel room rates?", "Not always—check the meal-plan code: EP (Room Only), CP (Breakfast), MAP (Breakfast + Dinner), or AP (All Meals)."],
  ["Can I request early check-in or late check-out?", "Yes, call the property after receiving your voucher—approval depends on live room occupancy and may carry an extra fee."],
  ["What does 'Free Cancellation' mean on a room?", "It allows cancelling without penalty up to the stated cutoff date and time; cancellations after that deadline may forfeit one night or the full stay amount."],
  ["Are local IDs and unmarried couples accepted at every hotel?", "No—policies vary by property and city regulations. Always review the property's guest/house rules before confirming."],
  ["Can I get a GST invoice for my business hotel stay?", "Check whether the selected property supports GST billing and provide your company GSTIN details as requested during booking or at check-in."],
  ["Do hotels charge extra for children or an extra bed?", "Child-stay age limits and extra-mattress charges vary by hotel and room category—enter accurate guest ages when searching."],
  ["What if I reach the hotel late at night?", "Share your estimated arrival time with the front desk using the phone number on your booking voucher so the room is held properly."],
  ["What if payment went through but my hotel voucher shows Pending?", "Do not book a second room immediately. Save your transaction reference, check your bookings/email, and contact support if confirmation delays."],
];

const EXPLORE = [
  { name: "Budget Room", text: "Compare budget-friendly rooms with essential amenities and convenient locations." },
  { name: "Deluxe Room", text: "Compare deluxe rooms with upgraded amenities and comfort features." },
  { name: "Family Suite", text: "Compare family suites with extra space and child-friendly arrangements." },
  { name: "Business Hotel", text: "Compare business hotels near hubs with work-friendly amenities." },
  { name: "Resort / Leisure", text: "Compare resort and leisure stays for relaxation and longer trips." },
  { name: "Extended Stay", text: "Compare extended-stay options with kitchenette and laundry facilities." },
];

export default function HotelBookingGuide() {
  const [openFaq, setOpenFaq] = useState(null);
  return (
    <section className="mt-6 overflow-hidden rounded-[32px] border border-[#d7e9ed] bg-white shadow-[0_14px_34px_rgba(12,61,76,0.06)]">
      {/* Intro & How It Works */}
      <HotelSectionReveal>
        <div className="grid items-center gap-8 bg-[linear-gradient(135deg,#eaf8fb_0%,#f8fcfd_70%,#eff8ec_100%)] p-6 sm:p-10 lg:grid-cols-[0.78fr_1.22fr] lg:p-12">
          <div className="group relative min-h-[260px] overflow-hidden rounded-[28px] border border-white bg-white/85 p-5 shadow-[0_10px_28px_rgba(12,61,76,0.08)]">
            <span className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full bg-[#0C3D4C] px-3 py-1.5 text-xs font-bold text-white shadow-sm">
              <Hotel size={14} aria-hidden="true" />
              Hotel Booking
            </span>
            <HotelImageZoom className="h-full">
              <Image
                src="/booking/real-banners/hotel-exterior.jpg"
                alt="Real photograph of comfortable hotel accommodation"
                width={420}
                height={300}
                className="h-full min-h-[240px] w-full object-contain pt-6"
              />
            </HotelImageZoom>
          </div>
          <div>
            <div className="flex flex-col gap-2">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Stays & Accommodation Guide
              </p>
              <HotelShimmerLine className="mt-2" width="60%" />
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              Choose a verified stay that fits your trip & policy
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
              Search hotels, business stays, family rooms, and resorts by city and stay dates. Comparing
              neighbourhood location, meal plans (EP/CP/MAP/AP), taxes, check-in ID rules, and free-cancellation
              deadlines helps you book with zero reception surprises.
            </p>
            <div className="mt-4 rounded-[20px] border border-[#d4e8ee] bg-white/90 p-4">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#026381]">
                How it works
              </p>
              <p className="mt-1.5 text-xs leading-6 text-slate-600">
                Enter your destination city, check-in and check-out dates, rooms, and guest counts (adults/children)
                to browse available properties. Compare room categories, meal inclusions, cancellation deadlines,
                and final tax-inclusive rates before entering the primary guest&apos;s name and confirming payment to
                receive your hotel booking voucher.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Budget Room", "Deluxe Room", "Family Suite", "Business Hotel", "Resort / Leisure"].map(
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
      </HotelSectionReveal>

      {/* Key features: alternating left/right list */}
      <div className="border-t border-[#e5eff2] bg-white px-6 py-10 sm:px-10 lg:px-12">
        <HotelSectionReveal className="mb-8">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Key features & benefits
            </p>
            <h3 className="mt-1 text-xl font-extrabold text-[#0C3D4C]">
              Key features & benefits of booking hotels online
            </h3>
            <div className="h-[2px] w-[60%] bg-[repeating-linear-gradient(to_right,#0289ad_0_4px,transparent_4px_8px)]" aria-hidden="true" />
          </div>
        </HotelSectionReveal>
        <div className="space-y-6">
          {FEATURES.map(({ icon: Icon, title, text }, index) => (
            <HotelSectionReveal key={title} delay={index * 0.08}>
              <div
                className={`group relative flex flex-col gap-4 rounded-[28px] border border-[#dcebed] bg-[#f8fbfc] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(12,61,76,0.08)] sm:flex-row sm:items-center ${
                  index % 2 === 1 ? "sm:flex-row-reverse" : ""
                }`}
              >
                <span className="absolute left-0 top-0 h-1 w-0 bg-[#0289ad] transition-all duration-500 group-hover:w-full rounded-t-[28px]" aria-hidden="true" />
                <div className="shrink-0">
                  <span className="grid h-16 w-16 place-items-center rounded-[20px] bg-[#dff3f7] text-[#026381]">
                    <Icon size={28} aria-hidden="true" />
                  </span>
                </div>
                <div className="flex-1">
                  <h4 className="text-base font-extrabold text-[#0C3D4C]">{title}</h4>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">{text}</p>
                </div>
              </div>
            </HotelSectionReveal>
          ))}
        </div>
      </div>

      {/* Step-by-step: 3-column grid of large numbered image-style cards */}
      <div className="border-t border-[#e5eff2] bg-[#0C3D4C] px-6 py-10 text-white sm:px-10 lg:px-12">
        <HotelSectionReveal className="mb-8">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9de4ef]">
              Step-by-step instructions
            </p>
            <h3 className="mt-1.5 text-xl font-extrabold sm:text-2xl">
              Step-by-step hotel booking guide
            </h3>
            <HotelShimmerLine className="mt-2" width="60%" color="#9de4ef" />
          </div>
        </HotelSectionReveal>
        <HotelStepLine className="mb-6" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((step, index) => (
            <HotelSectionReveal key={step.title} delay={index * 0.08}>
              <article className="group overflow-hidden rounded-[28px] border border-white/15 bg-white/10 transition hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(0,0,0,0.2)]">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-t-[28px]">
                  <Image
                    src={step.image}
                    alt={`Step ${index + 1}: ${step.title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[11px] font-black tracking-[0.14em] text-[#91d05a]">
                    STEP 0{index + 1}
                  </span>
                  <h4 className="mt-2 text-sm font-extrabold text-white">{step.title}</h4>
                  <p className="mt-1.5 text-xs leading-5 text-white/75">{step.text}</p>
                </div>
              </article>
            </HotelSectionReveal>
          ))}
        </div>
      </div>

      {/* Check-in & policy tips: boxed card with soft tinted background */}
      <div className="border-t border-[#e5eff2] bg-[#f3f9fb] px-6 py-10 sm:px-10 lg:px-12">
        <HotelSectionReveal className="mb-6">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Before you arrive
            </p>
            <h3 className="mt-1 text-xl font-extrabold text-[#0C3D4C]">
              Check-in, taxes & smooth stay-policy tips
            </h3>
            <div className="h-[2px] w-[60%] bg-[repeating-linear-gradient(to_right,#0289ad_0_4px,transparent_4px_8px)]" aria-hidden="true" />
          </div>
        </HotelSectionReveal>
        <HotelSectionReveal>
          <div className="rounded-[28px] border border-[#d7e9ed] bg-white/70 p-6 shadow-[0_8px_24px_rgba(12,61,76,0.05)]">
            <ul className="grid gap-3 sm:grid-cols-2">
              {TIPS.map((tip) => (
                <li
                  key={tip}
                  className="flex items-start gap-2.5 rounded-[20px] border border-[#cfe6eb] bg-white p-3.5 text-xs leading-5 text-slate-600"
                >
                  <HotelCheckmarkDraw size={16} className="mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </HotelSectionReveal>
      </div>

      {/* Important booking info & support */}
      <div className="border-t border-[#e5eff2] bg-[#f3f9fb] px-6 py-7 sm:px-10 lg:px-12">
        <HotelSectionReveal className="mb-4">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Important information
            </p>
            <h3 className="flex items-center gap-2 text-lg font-extrabold text-[#0C3D4C]">
              <Info size={19} className="text-[#0289ad]" aria-hidden="true" />
              Important hotel booking & cancellation notices
            </h3>
            <div className="h-[2px] w-[60%] bg-[repeating-linear-gradient(to_right,#0289ad_0_4px,transparent_4px_8px)]" aria-hidden="true" />
          </div>
        </HotelSectionReveal>
        <HotelSectionReveal className="mt-4">
          <ul className="mt-3 space-y-2 text-xs leading-6 text-slate-600">
            {[
              "Most properties charge extra for early check-in, late check-out, or additional adult/extra-mattress occupancy.",
              "Always verify the exact free-cancellation date and cutoff time (IST) shown on your chosen room before confirming.",
              "If payment succeeded while voucher confirmation shows Pending, avoid booking the room twice—contact support with your reference ID.",
            ].map((note) => (
              <li
                key={note}
                className="flex items-start gap-2 rounded-[20px] border border-[#cfe6eb] bg-white p-3"
              >
                <ShieldCheck size={15} className="mt-1 shrink-0 text-[#026381]" aria-hidden="true" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </HotelSectionReveal>
      </div>

      {/* FAQs */}
      <div className="border-t border-[#e5eff2] bg-white px-6 py-8 sm:px-10 lg:px-12">
        <HotelSectionReveal className="mb-6">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Frequently Asked Questions ({FAQS.length})
            </p>
            <h3 className="mt-1.5 text-xl font-extrabold text-[#0C3D4C]">
              Hotel booking questions
            </h3>
            <div className="h-[2px] w-[60%] bg-[repeating-linear-gradient(to_right,#0289ad_0_4px,transparent_4px_8px)]" aria-hidden="true" />
          </div>
        </HotelSectionReveal>
        <HotelSectionReveal className="mt-6">
          <div className="mt-4 grid gap-2.5">
            {FAQS.map(([q, a], index) => (
              <HotelSectionReveal key={q} delay={index * 0.06}>
                <div className="rounded-[20px] border border-[#cfe6eb] bg-[#f8fbfc] overflow-hidden">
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
              </HotelSectionReveal>
            ))}
          </div>
        </HotelSectionReveal>
      </div>

      {/* Explore options: bigger rounded grid */}
      <div className="border-t border-[#e5eff2] bg-[#f7fbfc] px-6 py-10 sm:px-10 lg:px-12">
        <HotelSectionReveal className="mb-6">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Explore options
            </p>
            <h3 className="mt-1.5 text-xl font-extrabold text-[#0C3D4C]">
              Find the right stay for your trip
            </h3>
            <div className="h-[2px] w-[60%] bg-[repeating-linear-gradient(to_right,#0289ad_0_4px,transparent_4px_8px)]" aria-hidden="true" />
          </div>
        </HotelSectionReveal>
        <HotelSectionReveal className="mt-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {EXPLORE.map((option) => (
              <article
                key={option.name}
                className="rounded-[28px] border border-[#d7e9ed] bg-white p-5 transition hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(12,61,76,0.08)]"
              >
                <h4 className="text-sm font-extrabold text-[#0C3D4C]">{option.name}</h4>
                <p className="mt-1.5 text-xs leading-5 text-slate-600">{option.text}</p>
              </article>
            ))}
          </div>
        </HotelSectionReveal>
      </div>

      <div className="grid gap-3 border-t border-[#e5eff2] bg-[#f7fbfc] p-5 sm:grid-cols-3 sm:p-7 lg:px-12">
        <HotelSectionReveal>
          <div className="flex items-start gap-3">
            <Clock3 size={18} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
            <p className="text-xs leading-5 text-slate-600">
              Fares and seat inventory change based on date and availability.
            </p>
          </div>
        </HotelSectionReveal>
        <HotelSectionReveal>
          <div className="flex items-start gap-3">
            <XCircle size={18} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
            <p className="text-xs leading-5 text-slate-600">
              Always verify cancellation cutoffs and refund deductions prior to completing payment.
            </p>
          </div>
        </HotelSectionReveal>
        <HotelSectionReveal>
          <div className="flex items-start gap-3">
            <Headphones size={18} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
            <p className="text-xs leading-5 text-slate-600">
              Share your booking ID with Finunique support (Mon–Sat, 9:30 AM – 6:30 PM) for faster help.
            </p>
          </div>
        </HotelSectionReveal>
      </div>
    </section>
  );
}
