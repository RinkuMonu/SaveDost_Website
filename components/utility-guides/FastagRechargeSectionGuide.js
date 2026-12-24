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
    title: "Ready for Cashless Toll Lanes",
    desc: "Sufficient wallet balance and verified KYC allow seamless RFID passage across NETC highway plazas without stopping for cash.",
  },
  {
    id: "low",
    label: "Low Balance",
    badge: "bg-amber-100 text-amber-800",
    title: "Recharge 30–60 Minutes Before Travel",
    desc: "Wallet balance dropped below your issuer bank's threshold. Under NPCI's 60-minute rule, top up well before reaching the toll plaza.",
  },
  {
    id: "blacklisted",
    label: "Blacklisted",
    badge: "bg-rose-100 text-rose-800",
    title: "Clear Dues or Update KYV Immediately",
    desc: "Triggered by negative balance, duplicate tags under One Vehicle, One FASTag, or outdated Vahan/KYC details.",
  },
];

const fastagFaqs = [
  [
    "What does 'One Vehicle, One FASTag' mean?",
    "NHAI permits only one active FASTag per vehicle registration number. Duplicate older tags on the same vehicle are deactivated or blacklisted.",
  ],
  [
    "How does the NPCI 60-minute rule affect toll crossings?",
    "If a tag stays blacklisted or low-balance for more than 60 minutes before a toll scan and remains inactive up to 10 minutes after read time, the plaza can decline it.",
  ],
  [
    "How do I find which bank issued my FASTag?",
    "Check the bank logo printed on your windscreen FASTag sticker, search old SMS alerts for 'FASTag', or check previous recharge statements.",
  ],
  [
    "Why is my security deposit separate from my usable toll balance?",
    "Issuing banks hold the security deposit separately as collateral; only your prepaid wallet balance pays for toll deductions.",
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
    <div className="mt-12 space-y-12">
      {/* 1. Highway Slate & Emerald Hero */}
      <section className="overflow-hidden rounded-[28px] border border-slate-800 bg-[#0f172a] text-white shadow-sm">
        <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-emerald-300">
              <CarFront size={14} aria-hidden="true" />
              NETC Highway Toll Recharge
            </span>
            <h2 className="mt-4 text-2xl font-extrabold leading-tight sm:text-4xl">
              Keep Your FASTag Funded for Non-Stop Highway Travel
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Top up your vehicle&apos;s FASTag wallet by registration number and issuer bank—built
              around NHAI&apos;s One Vehicle, One FASTag rules and clear balance tracking.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/service-payment/recharge-history"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-xs font-extrabold text-[#0f172a] transition hover:bg-emerald-400"
              >
                <ReceiptText size={14} aria-hidden="true" />
                View Recharge History
              </Link>
              <a
                href="#fastag-status-check"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-white/10"
              >
                Check Tag Status Rules
              </a>
            </div>
          </div>

          <div className="relative aspect-[64/46] overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
            <Image
              src="/utility-bills/fastag/hero-toll-plaza.svg"
              alt="Car passing through a cashless NETC FASTag highway toll plaza gantry"
              fill
              sizes="(max-width: 1024px) 90vw, 480px"
              className="object-contain"
            />
          </div>
        </div>
      </section>

      {/* 2. 4-Stage Toll Plaza RFID Scan */}
      <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-700">
          At the Toll Plaza
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold text-[#0f172a] sm:text-3xl">
          How Electronic Toll Collection Works
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["01", "RFID Reader Scan", "Overhead lane antennas read the encrypted tag affixed to your windscreen."],
            ["02", "NETC Validation", "The plaza checks whether your tag is Active, Low Balance, or Blacklisted."],
            ["03", "Vehicle-Class Fare", "Toll rate is computed by vehicle category and single/return journey rules."],
            ["04", "Auto Debit & SMS", "Balance is deducted from your issuer wallet and the boom barrier opens."],
          ].map(([num, title, desc]) => (
            <article
              key={num}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:border-emerald-400 hover:bg-white"
            >
              <span className="text-xs font-black tracking-[0.16em] text-emerald-600">
                STAGE {num}
              </span>
              <h3 className="mt-2 text-base font-extrabold text-[#0f172a]">{title}</h3>
              <p className="mt-1.5 text-xs leading-6 text-slate-600">{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Wallet Balance vs Recharge vs Toll Deduction + Visual */}
      <section className="grid items-center gap-8 rounded-[28px] border border-slate-200 bg-slate-50 p-6 sm:p-10 lg:grid-cols-2">
        <div className="relative aspect-[64/44] overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <Image
            src="/utility-bills/fastag/wallet-toll-flow.svg"
            alt="FASTag wallet balance, top-up amount, and 60-minute NPCI validation rule"
            fill
            sizes="(max-width: 1024px) 90vw, 480px"
            className="object-contain p-2"
          />
        </div>

        <div className="space-y-4">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-amber-700">
            Balance Management &amp; 60-Minute Rule
          </p>
          <h2 className="text-2xl font-extrabold text-[#0f172a]">
            Wallet Balance vs Recharge vs Toll Deduction
          </h2>
          <p className="text-sm leading-7 text-slate-600">
            Your <strong>FASTag Wallet Balance</strong> is usable rupee credit separate from any
            bank security deposit. Under NPCI&apos;s 60-minute rule, tags left blacklisted or
            low-balance for over 60 minutes before scanning can be declined—always recharge before
            starting your trip.
          </p>
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-6 text-amber-950">
            <strong>Example:</strong> ₹150 wallet balance + ₹500 recharge − ₹115 toll deduction ={" "}
            <strong>₹535 remaining usable balance</strong>.
          </div>
        </div>
      </section>

      {/* 4. Interactive Tag Health Simulator */}
      <section
        id="fastag-status-check"
        className="scroll-mt-24 rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-10"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-700">
              Tag Health Guide
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold text-[#0f172a]">
              Active vs Low Balance vs Blacklisted
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {tagStates.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={tagIdx === idx}
                onClick={() => setTagIdx(idx)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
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

        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${currentTag.badge}`}>
            {currentTag.label}
          </span>
          <h3 className="mt-3 text-lg font-extrabold text-[#0f172a]">{currentTag.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{currentTag.desc}</p>
        </div>
      </section>

      {/* 5. Issuing Banks + Windscreen Placement Split */}
      <section className="grid items-center gap-8 rounded-[28px] border border-emerald-100 bg-emerald-50/50 p-6 sm:p-10 lg:grid-cols-2">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-700">
            Issuer Directory &amp; Placement
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-[#0f172a]">
            Select Your Exact Issuing Bank &amp; Affix Correctly
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Always choose the exact issuing bank printed on your windscreen tag. Keep the sticker
            permanently affixed behind the centre windscreen—never hold a loose tag out the window.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["Axis Bank", "ICICI Bank", "IDFC FIRST", "Kotak Bank", "YES BANK"].map((bank) => (
              <span
                key={bank}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-3.5 py-1.5 text-xs font-bold text-[#0f172a]"
              >
                <Landmark size={13} className="text-emerald-700" aria-hidden="true" />
                {bank}
              </span>
            ))}
          </div>
        </div>

        <div className="relative aspect-[64/44] overflow-hidden rounded-2xl border border-emerald-200 bg-white">
          <Image
            src="/utility-bills/fastag/highway-checklist.svg"
            alt="Proper FASTag sticker placement on vehicle windscreen with registration number"
            fill
            sizes="(max-width: 1024px) 90vw, 480px"
            className="object-contain p-2"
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
            <h3 className="text-base font-extrabold text-[#0f172a]">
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
          Quick Answers ({fastagFaqs.length})
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold text-[#0f172a]">
          FASTag Recharge Frequently Asked Questions
        </h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {fastagFaqs.map(([q, a]) => (
            <details
              key={q}
              className="group rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 open:border-emerald-300 open:bg-white"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-extrabold text-[#0f172a]">
                <span>{q}</span>
                <ChevronDown
                  size={16}
                  className="shrink-0 text-emerald-700 transition-transform group-open:rotate-180"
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
