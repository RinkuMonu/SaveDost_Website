"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronDown,
  Droplets,
  Gauge,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Waves,
} from "lucide-react";

const waterTips = [
  "Check taps and toilet cisterns for visible leaks.",
  "Turn off the tap while brushing your teeth.",
  "Use a bucket for cleaning instead of leaving a tap running.",
  "Use a watering can to water plants without unnecessary runoff.",
];

const waterFaqs = [
  [
    "Where is my Water Consumer Number / K.No. printed?",
    "Look at the top of your municipal water board bill—labels vary by board (e.g., K.No. for Delhi Jal Board, Consumer ID, or CAN number for HMWSSB).",
  ],
  [
    "Why are sewerage charges included in my water bill?",
    "Your water board may charge for sewage collection and treatment on the same bill. The method of calculation depends on the provider and connection category.",
  ],
  [
    "Can a water bill be based on an estimated reading?",
    "Some water boards use an assessed or estimated reading when actual meter data is unavailable. Check the reading status and contact your provider if it appears inaccurate.",
  ],
  [
    "How do I confirm my water bill payment succeeded?",
    "Check the transaction status in Bill History and retain the available receipt or reference number. Contact support if the status remains unresolved.",
  ],
  [
    "Can I pay arrears or overdue water bills online?",
    "This depends on the water board and bill availability. Check the fetched amount for overdue balances or fees before confirming.",
  ],
  [
    "Which water boards are listed on this page?",
    "Listed providers include PHED Rajasthan, Delhi Jal Board, and Hyderabad Water Board (HMWSSB), subject to active BBPS biller availability.",
  ],
];

export default function WaterBillSectionGuide() {
  const [checked, setChecked] = useState([]);

  return (
    <div className="mt-12 space-y-12">
      {/* 1. Oceanic Aqua & Deep Navy Hero */}
      <section className="overflow-hidden rounded-[28px] border border-cyan-200 bg-[linear-gradient(135deg,#083D77_0%,#0369A1_55%,#0284C7_100%)] text-white shadow-sm">
        <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="group relative order-2 aspect-[4/3] overflow-hidden rounded-2xl border border-white/20 bg-sky-100 lg:order-none">
            <Image
              src="/utility-bills/water/real/household-water.jpg"
              alt="Woman filling a glass of water in a kitchen"
              fill
              sizes="(max-width: 1024px) 90vw, 480px"
              className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
            />
          </div>

          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-white/10 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-cyan-200">
              <Droplets size={14} aria-hidden="true" />
              Municipal Water Services
            </span>
            <h2 className="mt-4 text-2xl font-extrabold leading-tight sm:text-4xl">
              Pay Your Water Bill &amp; Understand Your Usage
            </h2>
            <p className="mt-3 text-sm leading-7 text-cyan-50/90 sm:text-base">
              Select your supported water board, fetch your bill and review the outstanding amount before making a payment. Keep track of your water account and monthly usage in one routine.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/service-payment/bill-history"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-[#083D77] transition hover:bg-cyan-50"
              >
                <ReceiptText size={14} aria-hidden="true" />
                View Bill History
              </Link>
              <a
                href="#water-conservation"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Conservation Checklist
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Understanding Water Consumption & Kilolitre Slabs */}
      <section className="grid items-center gap-8 rounded-[28px] border border-sky-100 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0284c7]">
            Consumption &amp; Billing
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold text-[#083D77] sm:text-3xl">
            Understanding Your Water Bill
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            For metered connections, compare readings from the current and previous billing periods. <strong>1 kL equals 1,000 litres.</strong> Depending on your provider, the bill may include consumption charges, fixed fees, sewerage charges and previous dues.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              [Gauge, "Meter readings and usage"],
              [Waves, "Service and sewerage fees"],
              [Sparkles, "Billing period and due date"],
              [ShieldCheck, "Previous outstanding dues"],
            ].map(([Icon, label]) => (
              <div
                key={label}
                className="flex items-center gap-2.5 rounded-xl border border-sky-100 bg-sky-50/60 px-3.5 py-2.5 text-xs font-bold text-[#083D77]"
              >
                <Icon size={15} className="shrink-0 text-[#0284c7]" aria-hidden="true" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative aspect-[64/44] overflow-hidden rounded-2xl border border-sky-100 bg-sky-50/30">
          <Image
            src="/utility-bills/water/real/meter-reading.jpg"
            alt="Water meters and connected pipes"
            fill
            sizes="(max-width: 1024px) 90vw, 480px"
            className="object-cover"
          />
        </div>
      </section>

      <section className="rounded-[28px] border border-[#BCE4F2] bg-[#EAF7FC] p-6 sm:p-10">
        <h2 className="text-2xl font-extrabold text-[#083D77] sm:text-3xl">
          Manage Your Water Account With Confidence
        </h2>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {[
            [
              Gauge,
              "Why Has Your Water Bill Increased?",
              "Compare the number of billing days and water usage with your previous bill. A longer billing period, additional charges or a leak may explain the difference. If a reading looks incorrect, contact your water board."
            ],
            [
              ReceiptText,
              "Managing Multiple Water Connections",
              "Keep a separate consumer number and service address for every property. Confirm the selected account before payment and organise receipts by property to make future bill reviews easier."
            ],
          ].map(([Icon, title, desc]) => (
            <article
              key={title}
              className="h-full rounded-2xl border border-sky-100 bg-white p-6 shadow-sm motion-safe:transition motion-safe:hover:-translate-y-1"
            >
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#DCF2FA] text-[#083D77]">
                <Icon size={23} aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-[#083D77]">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Connection Details & Payment Timeline */}
      <section className="rounded-[28px] border border-sky-100 bg-[#EAF7FC] p-6 sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0284c7]">
          Payment Process
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold text-[#083D77]">
          4 Steps to Clear Your Water Bill
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["01", "Select Water Board", "Choose your water provider from the available list."],
            ["02", "Enter Consumer / K.No.", "Type your Consumer Number, CAN, or K.No. exactly as printed."],
            ["03", "Review Fetched Invoice", "Check connection holder name, billing period, and due amount."],
            ["04", "Complete Payment", "Complete payment and save the available transaction reference."],
          ].map(([step, title, desc]) => (
            <article key={step} className="rounded-2xl border border-white bg-white p-5 shadow-sm">
              <span className="text-xs font-black tracking-[0.16em] text-[#0284c7]">
                STEP {step}
              </span>
              <h3 className="mt-2 text-base font-extrabold text-[#083D77]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Interactive Water Conservation Checklist */}
      <section
        id="water-conservation"
        className="scroll-mt-24 grid items-center gap-8 rounded-[28px] border border-emerald-100 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2"
      >
        <div className="relative aspect-[64/44] overflow-hidden rounded-2xl border border-emerald-100 bg-emerald-50/40">
          <Image
            src="/utility-bills/water/real/watering-plants.jpg"
            alt="Person watering garden plants with a watering can"
            fill
            sizes="(max-width: 1024px) 90vw, 480px"
            className="object-cover"
          />
        </div>

        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-700">
            Responsible Usage
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold text-[#083D77]">
            Everyday Water Conservation Checklist
          </h2>
          <p aria-live="polite" className="mt-3 text-sm font-bold text-emerald-700">
            {checked.length} of {waterTips.length} habits checked
          </p>
          <div
            role="progressbar"
            aria-label="Conservation checklist progress"
            aria-valuemin={0}
            aria-valuemax={waterTips.length}
            aria-valuenow={checked.length}
            className="mt-3 h-2 overflow-hidden rounded-full bg-emerald-100"
          >
            <div
              className="h-full rounded-full bg-emerald-600 motion-safe:transition-all motion-safe:duration-300"
              style={{ width: `${(checked.length / waterTips.length) * 100}%` }}
            />
          </div>

          <div className="mt-4 space-y-2.5">
            {waterTips.map((tip, idx) => (
              <label
                key={tip}
                className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm leading-6 text-slate-700"
              >
                <input
                  type="checkbox"
                  checked={checked.includes(idx)}
                  onChange={(e) =>
                    setChecked((prev) =>
                      e.target.checked ? [...prev, idx] : prev.filter((x) => x !== idx)
                    )
                  }
                  className="mt-1 h-5 w-5 shrink-0 accent-[#0284c7]"
                />
                <span>{tip}</span>
              </label>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setChecked([])}
            className="mt-4 rounded-xl border border-sky-200 px-4 py-2.5 text-sm font-bold text-[#083D77] hover:bg-sky-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-600"
          >
            Reset Checklist
          </button>
        </div>
      </section>

      {/* 5. Frequently Asked Questions (Bottom) */}
      <section className="rounded-[28px] border border-sky-100 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0284c7]">
          Water Bill Support
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold text-[#083D77]">
          Frequently Asked Questions
        </h2>
        <div className="mt-6 grid items-start gap-3 md:grid-cols-2">
          {waterFaqs.map(([q, a]) => (
            <details
              key={q}
              className="group rounded-2xl border border-sky-100 bg-sky-50/40 px-5 py-4 open:border-sky-300 open:bg-white"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-extrabold text-[#083D77]">
                <span>{q}</span>
                <ChevronDown
                  size={16}
                  className="shrink-0 text-[#0284c7] transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 text-sm leading-7 text-slate-600">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
