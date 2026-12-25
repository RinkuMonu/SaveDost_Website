"use client";

import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronDown,
  Flame,
  ReceiptText,
  ShieldCheck,
  Truck,
} from "lucide-react";

const lpgFaqs = [
  [
    "Which LPG gas providers are supported for cylinder booking?",
    "You can place refill bookings for Indane (IndianOil), Bharatgas, and HP Gas across supported distributor circles.",
  ],
  [
    "What details do I need to book a refill cylinder?",
    "Select your LPG provider and enter your Consumer ID or registered 10-digit mobile number associated with your gas agency.",
  ],
  [
    "Can I pay online while booking my LPG cylinder?",
    "Yes. Where online payment is supported by the distributor, you can complete checkout digitally via UPI, cards, netbanking, or your finUnique wallet.",
  ],
  [
    "How do I confirm that my refill booking is registered?",
    "You receive an instant booking reference and digital receipt inside your finUnique Bill History and registered SMS.",
  ],
  [
    "What should I check when the delivery person brings the cylinder?",
    "Verify the intact tamper-evident seal, check the cylinder weight and expiry date on the collar, and inspect the rubber hose for cracks.",
  ],
];

export default function LpgCylinderSectionGuide() {
  return (
    <div className="mt-12 space-y-10">
      {/* 1. Warm Crimson & Cream LPG Hero */}
      <section className="overflow-hidden rounded-[28px] border border-rose-200 bg-[linear-gradient(135deg,#fff1f2_0%,#ffffff_60%,#fefce8_100%)] shadow-sm">
        <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-rose-700 shadow-sm">
              <Flame size={14} aria-hidden="true" />
              Domestic LPG Refill Booking
            </span>
            <h2 className="mt-4 text-2xl font-extrabold leading-tight text-[#1e293b] sm:text-4xl">
              Book Your LPG Gas Cylinder Online in Seconds
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
              Place domestic refill requests for Indane, Bharatgas, and HP Gas anytime via Bharat
              Connect (BBPS)—no IVRS wait times, with instant booking confirmation.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/service-payment/bill-history"
                className="inline-flex items-center gap-2 rounded-xl bg-rose-700 px-5 py-2.5 text-xs font-extrabold text-white transition hover:bg-rose-800"
              >
                <ReceiptText size={14} aria-hidden="true" />
                View Booking History
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-white px-5 py-2.5 text-xs font-bold text-rose-800 transition hover:bg-rose-50"
              >
                Customer Support
              </Link>
            </div>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-rose-100 shadow-md">
            <Image
              src="/bill-payments/custom/lpg-cylinder-kitchen.jpg"
              alt="Indian home kitchen cooking with a domestic red LPG gas cylinder and regulator"
              fill
              sizes="(max-width: 1024px) 90vw, 520px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. 3-Provider Cards + Safety Steps */}
      <section className="grid gap-5 md:grid-cols-3">
        {[
          {
            title: "Indane (IndianOil)",
            text: "Use your 17-digit LPG ID or registered mobile number to fetch agency details and place a refill request.",
          },
          {
            title: "Bharatgas (BPCL)",
            text: "Enter your Consumer Number or distributor code with registered phone number for quick booking.",
          },
          {
            title: "HP Gas (HPCL)",
            text: "Book refills directly using your HP Gas Consumer ID and receive instant booking confirmation.",
          },
        ].map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-rose-100 bg-white p-6 shadow-sm"
          >
            <h3 className="text-base font-extrabold text-[#1e293b]">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
          </article>
        ))}
      </section>

      {/* 3. Delivery & Kitchen Safety Checklist */}
      <section className="rounded-[28px] border border-rose-100 bg-white p-6 shadow-sm sm:p-10">
        <div className="flex items-center gap-2 text-rose-700">
          <Truck size={18} aria-hidden="true" />
          <span className="text-xs font-extrabold uppercase tracking-[0.18em]">
            Delivery &amp; Safety Checks
          </span>
        </div>
        <h2 className="mt-2 text-2xl font-extrabold text-[#1e293b]">
          What to Verify When Your Cylinder Arrives
        </h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {[
            "Check that the tamper-evident plastic seal on the valve is intact.",
            "Confirm the cylinder's gross weight and due test date on the neck collar.",
            "Always keep the cylinder upright in a well-ventilated kitchen area.",
            "Switch off the regulator knob before leaving home for extended travel.",
          ].map((tip) => (
            <div
              key={tip}
              className="flex items-start gap-2.5 rounded-xl border border-rose-100 bg-rose-50/40 p-4 text-sm text-slate-700"
            >
              <ShieldCheck size={17} className="mt-0.5 shrink-0 text-rose-700" aria-hidden="true" />
              <span>{tip}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Frequently Asked Questions */}
      <section className="rounded-[28px] border border-rose-100 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-rose-700">
          Helpful Answers ({lpgFaqs.length})
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold text-[#1e293b]">
          LPG Cylinder Booking Frequently Asked Questions
        </h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {lpgFaqs.map(([q, a]) => (
            <details
              key={q}
              className="group rounded-2xl border border-rose-100 bg-rose-50/30 px-5 py-4 open:border-rose-300 open:bg-white"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-extrabold text-[#1e293b]">
                <span>{q}</span>
                <ChevronDown
                  size={16}
                  className="shrink-0 text-rose-700 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-2.5 text-xs leading-6 text-slate-600">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
