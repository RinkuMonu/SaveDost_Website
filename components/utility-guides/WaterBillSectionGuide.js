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
  "Inspect bathroom taps, flush valves, and overhead tank floats for slow leaks.",
  "Compare monthly kilolitre (kL) usage to spot sudden underground pipe seepage early.",
  "Reuse RO reject water for floor cleaning, gardening, or outdoor washing.",
  "Install aerators on kitchen and washbasin taps to reduce daily flow waste.",
];

const waterFaqs = [
  [
    "Where is my Water Consumer Number / K.No. printed?",
    "Look at the top of your municipal water board bill—labels vary by board (e.g., K.No. for Delhi Jal Board, Consumer ID, or CAN number for HMWSSB).",
  ],
  [
    "Why are sewerage charges included in my water bill?",
    "Many municipal water boards bundle sewerage maintenance as a percentage of water consumption charges on the same invoice.",
  ],
  [
    "What if my meter reading shows an unusually high spike?",
    "Check for hidden toilet-tank or underground pipe leaks first, then contact your local water board zone office with your meter reading photo.",
  ],
  [
    "How do I confirm my water bill payment succeeded?",
    "Wait for the Success status and download your transaction receipt from Bill History.",
  ],
  [
    "Can I pay arrears or overdue water bills online?",
    "Yes, when your water board supports fetching overdue balances, the fetched bill amount reflects any applicable arrears or late fees.",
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
      <section className="overflow-hidden rounded-[28px] border border-cyan-200 bg-[linear-gradient(135deg,#0c4a6e_0%,#0369a1_55%,#0891b2_100%)] text-white shadow-sm">
        <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative aspect-[64/46] overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-2">
            <Image
              src="/utility-bills/water/hero-water-supply.svg"
              alt="Municipal water supply meter and clean pipeline network"
              fill
              sizes="(max-width: 1024px) 90vw, 480px"
              className="object-contain"
            />
          </div>

          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-white/10 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-cyan-200">
              <Droplets size={14} aria-hidden="true" />
              Municipal Water Services
            </span>
            <h2 className="mt-4 text-2xl font-extrabold leading-tight sm:text-4xl">
              Pay Municipal Water Bills &amp; Track Usage Responsibly
            </h2>
            <p className="mt-3 text-sm leading-7 text-cyan-50/90 sm:text-base">
              Settle water supply and sewerage bills for PHED Rajasthan, Delhi Jal Board, and
              Hyderabad Water Board online—with clear meter guidance and water conservation habits.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/service-payment/bill-history"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-extrabold text-[#0c4a6e] transition hover:bg-cyan-50"
              >
                <ReceiptText size={14} aria-hidden="true" />
                View Bill History
              </Link>
              <a
                href="#water-conservation"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-white/10"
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
          <h2 className="mt-1.5 text-2xl font-extrabold text-[#0c4a6e] sm:text-3xl">
            How Water Meters &amp; Volumetric Slabs Work
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Municipal water bills measure supply in <strong>kilolitres (1 kL = 1,000 litres)</strong>{" "}
            between consecutive meter readings. Higher consumption tiers carry higher per-kL rates,
            often paired with sewerage and service charges.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              [Gauge, "Metered kL slab billing"],
              [Waves, "Water + sewerage components"],
              [Sparkles, "Instant fetch-bill verification"],
              [ShieldCheck, "Official BBPS digital receipts"],
            ].map(([Icon, label]) => (
              <div
                key={label}
                className="flex items-center gap-2.5 rounded-xl border border-sky-100 bg-sky-50/60 px-3.5 py-2.5 text-xs font-bold text-[#0c4a6e]"
              >
                <Icon size={15} className="shrink-0 text-[#0284c7]" aria-hidden="true" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative aspect-[64/44] overflow-hidden rounded-2xl border border-sky-100 bg-sky-50/30">
          <Image
            src="/utility-bills/water/consumption-tiers.svg"
            alt="Household kilolitre water consumption slabs chart"
            fill
            sizes="(max-width: 1024px) 90vw, 480px"
            className="object-contain p-2"
          />
        </div>
      </section>

      {/* 3. Connection Details & Payment Timeline */}
      <section className="rounded-[28px] border border-sky-100 bg-[#f0f9ff] p-6 sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0284c7]">
          Payment Process
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold text-[#0c4a6e]">
          4 Steps to Clear Your Water Bill
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["01", "Select Water Board", "Choose PHED Rajasthan, Delhi Jal Board, or Hyderabad Water Board."],
            ["02", "Enter Consumer / K.No.", "Type your Consumer Number, CAN, or K.No. exactly as printed."],
            ["03", "Review Fetched Invoice", "Check connection holder name, billing period, and due amount."],
            ["04", "Complete Payment", "Pay digitally and save the receipt in Bill History."],
          ].map(([step, title, desc]) => (
            <article key={step} className="rounded-2xl border border-white bg-white p-5 shadow-sm">
              <span className="text-xs font-black tracking-[0.16em] text-[#0284c7]">
                STEP {step}
              </span>
              <h3 className="mt-2 text-base font-extrabold text-[#0c4a6e]">{title}</h3>
              <p className="mt-1.5 text-xs leading-6 text-slate-600">{desc}</p>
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
            src="/utility-bills/water/water-conservation.svg"
            alt="Water conservation leaf and droplet sustainability emblem"
            fill
            sizes="(max-width: 1024px) 90vw, 480px"
            className="object-contain p-2"
          />
        </div>

        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-700">
            Responsible Usage
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold text-[#0c4a6e]">
            Everyday Water Conservation Checklist
          </h2>
          <p className="mt-2 text-xs font-bold text-emerald-700">
            {checked.length} of {waterTips.length} habits checked
          </p>
          <div className="mt-4 space-y-2.5">
            {waterTips.map((tip, idx) => (
              <label
                key={tip}
                className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-5 text-slate-700"
              >
                <input
                  type="checkbox"
                  checked={checked.includes(idx)}
                  onChange={(e) =>
                    setChecked((prev) =>
                      e.target.checked ? [...prev, idx] : prev.filter((x) => x !== idx)
                    )
                  }
                  className="mt-0.5 h-4 w-4 accent-[#0284c7]"
                />
                <span>{tip}</span>
              </label>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Frequently Asked Questions (Bottom) */}
      <section className="rounded-[28px] border border-sky-100 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0284c7]">
          Helpful Answers ({waterFaqs.length})
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold text-[#0c4a6e]">
          Water Bill Frequently Asked Questions
        </h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {waterFaqs.map(([q, a]) => (
            <details
              key={q}
              className="group rounded-2xl border border-sky-100 bg-sky-50/40 px-5 py-4 open:border-sky-300 open:bg-white"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-extrabold text-[#0c4a6e]">
                <span>{q}</span>
                <ChevronDown
                  size={16}
                  className="shrink-0 text-[#0284c7] transition-transform group-open:rotate-180"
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
