"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  CarFront,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Landmark,
  ReceiptText,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from "lucide-react";

const tagStates = [
  {
    id: "active",
    label: "Active Tag",
    badge: "bg-emerald-100 text-emerald-800",
    title: "Active FASTag",
    desc: "Check that your issuer shows the tag as active and that enough balance is available for the applicable toll.",
  },
  {
    id: "low",
    label: "Low Balance",
    badge: "bg-amber-100 text-amber-800",
    title: "Top Up Before Travel",
    desc: "Recharge your account and confirm that the amount has been credited by the issuer before approaching a toll plaza.",
  },
  {
    id: "blacklisted",
    label: "Blacklisted",
    badge: "bg-rose-100 text-rose-800",
    title: "Check Why Your Tag Is Blocked",
    desc: "Contact your issuing bank to check why the tag is blocked and follow its instructions before using it again.",
  },
];

const fastagFaqs = [
  [
    "What does 'One Vehicle, One FASTag' mean?",
    "Keep one active FASTag linked to your vehicle and close older tags through the issuing bank.",
  ],
  [
    "How can I verify a toll deduction?",
    "Review your issuer account statement or debit notification. Compare the toll plaza, amount and transaction reference with your journey.",
  ],
  [
    "How do I find which bank issued my FASTag?",
    "Check the bank logo printed on your windscreen FASTag sticker, search old SMS alerts for 'FASTag', or check previous recharge statements.",
  ],
  [
    "Why is my security deposit separate from my usable toll balance?",
    "Where a security deposit applies, check its terms separately from the available balance shown by your issuer.",
  ],
  [
    "Can I move my FASTag sticker to another vehicle?",
    "No. Each tag is mapped to one vehicle registration number and class. Moving it across vehicles violates NETC rules.",
  ],
  [
    "What if a toll plaza deducts money twice for one crossing?",
    "Collect both SMS debit alerts, the plaza name, timestamp, and transaction reference IDs, then raise a dispute with your issuing bank.",
  ],
];

export default function FastagRechargeSectionGuide() {
  const [tagIdx, setTagIdx] = useState(0);
  const currentTag = tagStates[tagIdx];

  return (
    <div className="mt-10 space-y-7 sm:space-y-10">
      {/* 1. Highway Slate & Emerald Hero */}
      <section className="overflow-hidden rounded-[28px] border border-[#123f4f] bg-[linear-gradient(125deg,#102b3c_0%,#0C3D4C_60%,#086658_100%)] text-white shadow-sm">
        <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-emerald-300">
              <CarFront size={14} aria-hidden="true" />
              NETC Highway Toll Recharge
            </span>
            <h2 className="mt-4 text-2xl font-extrabold leading-tight sm:text-4xl">
              Recharge Your FASTag Before Your Next Journey
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Top up your existing FASTag using the registered vehicle details and issuing bank. Check the credited balance and tag status before travelling.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/service-payment/recharge-history"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0C3D4C] transition hover:bg-emerald-50"
              >
                <ReceiptText size={14} aria-hidden="true" />
                View Recharge History
              </Link>
              <a
                href="#fastag-status-check"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Understand Tag Status
              </a>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/20 bg-slate-900">
            <Image
              src="/utility-bills/fastag/real/toll-plaza.jpg"
              alt="View from a car at a toll booth in Suryapet, India"
              fill
              sizes="(max-width: 1024px) 90vw, 480px"
              className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:scale-[1.03]"
            />
          </div>
        </div>
      </section>

      {/* 2. 4-Stage Toll Plaza RFID Scan */}
      <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-700">
          At the Toll Plaza
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
          How Electronic Toll Collection Works
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["01", "RFID Reader Scan", "The toll reader identifies the RFID tag attached to the windscreen."],
            ["02", "NETC Validation", "The electronic toll system validates the tag and linked account."],
            ["03", "Vehicle-Class Fare", "The toll charge depends on vehicle category and applicable plaza tariff."],
            ["04", "Toll Deduction", "The applicable amount is charged to the linked account if the transaction is accepted."],
          ].map(([num, title, desc]) => (
            <article
              key={num}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:border-emerald-400 hover:bg-white"
            >
              <span className="text-xs font-black tracking-[0.16em] text-emerald-600">
                STAGE {num}
              </span>
              <h3 className="mt-2 text-base font-extrabold text-[#0C3D4C]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Wallet Balance vs Recharge vs Toll Deduction + Visual */}
      <section className="grid items-center gap-8 rounded-[28px] border border-slate-200 bg-slate-50 p-6 sm:p-10 lg:grid-cols-2">
        <div className="relative aspect-[64/44] overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <Image
            src="/utility-bills/fastag/real/recharge-before-travel.jpg"
            alt="Man using his phone while sitting in a parked vehicle"
            fill
            sizes="(max-width: 1024px) 90vw, 480px"
            className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:scale-[1.03]"
          />
        </div>

        <div className="space-y-4">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-amber-700">
            Balance Management
          </p>
          <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
            Understand Your FASTag Balance
          </h2>
          <p className="text-sm leading-7 text-slate-600">
            Your <strong>available FASTag balance</strong> is the amount available for toll payments. Check any deposit or account conditions with the issuing bank. Verify your credited balance before travel.
          </p>
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-6 text-amber-950">
            <strong>Illustrative example:</strong> ₹150 wallet balance + ₹500 recharge − ₹115 toll deduction ={" "}
            <strong>₹535 remaining usable balance</strong>.
          </div>
        </div>
      </section>

      {/* 4. Interactive Tag Health Simulator */}
      <section
        id="fastag-status-check"
        className="scroll-mt-24 rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-10"
      >
        <div className="flex flex-col gap-5">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-700">
              Tag Status Guide
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold text-[#0C3D4C]">
              Understand Your FASTag Status
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Select a status to see what it means. This guide does not check your live tag status.
            </p>
          </div>

          <div className="grid gap-2 sm:grid-cols-3">
            {tagStates.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={tagIdx === idx}
                aria-controls="fastag-status-panel"
                onClick={() => setTagIdx(idx)}
                className={`min-h-[48px] rounded-xl px-4 py-3 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#026381] ${
                  tagIdx === idx
                    ? "bg-[#0f172a] text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div id="fastag-status-panel" aria-live="polite" className={`mt-6 rounded-2xl border p-6 sm:p-8 ${currentTag.id === "active" ? "border-emerald-200 bg-emerald-50" : currentTag.id === "low" ? "border-amber-200 bg-amber-50" : "border-rose-200 bg-rose-50"}`}>
          <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${currentTag.badge}`}>
            {currentTag.label}
          </span>
          <h3 className="mt-3 text-lg font-extrabold text-[#0C3D4C]">{currentTag.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{currentTag.desc}</p>
        </div>
      </section>

      {/* 5. Issuing Banks + Windscreen Placement Split */}
      <section className="grid items-center gap-8 rounded-[28px] border border-emerald-100 bg-emerald-50/50 p-6 sm:p-10 lg:grid-cols-2">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-700">
            Issuer Directory &amp; Placement
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C]">
            Verify Your Issuer &amp; Tag Placement
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Select the bank that issued your existing FASTag. Keep the tag attached to the windscreen according to the issuer instructions; do not use another vehicle&apos;s tag.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["Axis Bank", "ICICI Bank", "IDFC FIRST", "Kotak Bank", "YES BANK"].map((bank) => (
              <span
                key={bank}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-3.5 py-1.5 text-xs font-bold text-[#0C3D4C]"
              >
                <Landmark size={13} className="text-emerald-700" aria-hidden="true" />
                {bank}
              </span>
            ))}
          </div>
        </div>

        <div className="relative aspect-[64/44] overflow-hidden rounded-2xl border border-emerald-200 bg-white">
          <Image
            src="/utility-bills/fastag/real/vehicle.jpg"
            alt="White SUV on a road in India"
            fill
            sizes="(max-width: 1024px) 90vw, 480px"
            className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:scale-[1.03]"
          />
        </div>
      </section>

      {/* 6. Status & Dispute Reference */}
      <section className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-900">
          <CheckCircle2 size={20} aria-hidden="true" />
          <h3 className="mt-2 text-sm font-extrabold">Recharge Success</h3>
          <p className="mt-1 text-xs leading-5 opacity-90">
            Verify updated wallet balance inside your issuer bank app before highway departure.
          </p>
        </article>
        <article className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-amber-900">
          <Clock3 size={20} aria-hidden="true" />
          <h3 className="mt-2 text-sm font-extrabold">Pending Top-Up</h3>
          <p className="mt-1 text-xs leading-5 opacity-90">
            Avoid paying twice immediately; check Recharge History for final confirmation.
          </p>
        </article>
        <article className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-rose-900">
          <ShieldAlert size={20} aria-hidden="true" />
          <h3 className="mt-2 text-sm font-extrabold">Double Toll Dispute</h3>
          <p className="mt-1 text-xs leading-5 opacity-90">
            Share both SMS alerts, plaza name, and timestamps with your FASTag issuing bank.
          </p>
        </article>
      </section>

      {/* 7. Replacement & Closure Note */}
      <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <ShieldCheck size={22} className="mt-0.5 shrink-0 text-emerald-700" aria-hidden="true" />
          <div>
            <h3 className="text-base font-extrabold text-[#0C3D4C]">
              Selling Your Vehicle? Close Your Old FASTag First
            </h3>
            <p className="mt-1 text-xs leading-5 text-slate-600">
              Close the tag through your issuing bank before handover so future tolls aren&apos;t
              debited from your wallet.
            </p>
          </div>
        </div>
        <Link
          href="/contact"
          className="shrink-0 rounded-xl bg-[#0f172a] px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
        >
          Contact Support
        </Link>
      </section>

      {/* 8. Frequently Asked Questions (Bottom) */}
      <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-700">
          FASTag Support
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold text-[#0C3D4C]">
          Frequently Asked Questions
        </h2>
        <div className="mt-6 grid items-start gap-3 md:grid-cols-2">
          {fastagFaqs.map(([q, a]) => (
            <details
              key={q}
              className="group rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 open:border-emerald-300 open:bg-white"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-extrabold text-[#0C3D4C]">
                <span>{q}</span>
                <ChevronDown
                  size={16}
                  className="shrink-0 text-emerald-700 transition-transform group-open:rotate-180"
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
