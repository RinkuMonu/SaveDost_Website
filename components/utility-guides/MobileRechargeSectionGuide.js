"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Globe,
  Radio,
  ReceiptText,
  ShieldCheck,
  Signal,
  Smartphone,
  Sparkles,
  Wifi,
  XCircle,
} from "lucide-react";

const planCategories = [
  {
    id: "unlimited",
    label: "Unlimited 5G & Calling",
    summary: "Daily high-speed data paired with unlimited voice calls and SMS.",
    highlights: [
      "Daily 1.5GB, 2GB, or 2.5GB data slabs",
      "Unlimited local & STD voice calling",
      "Eligible 5G network access where supported",
    ],
  },
  {
    id: "data",
    label: "Data Boosters",
    summary: "Add extra GBs onto an active base plan without changing validity.",
    highlights: [
      "Instant top-up when daily quota runs low",
      "Works alongside your existing base pack",
      "Ideal for video calls, travel, and streaming",
    ],
  },
  {
    id: "validity",
    label: "Long-Validity Packs",
    summary: "84-day and 365-day plans to avoid frequent monthly renewals.",
    highlights: [
      "Fewer recharge reminders across the year",
      "Consistent calling & incoming SMS continuity",
      "Predictable telecom budgeting",
    ],
  },
  {
    id: "postpaid",
    label: "Postpaid Bill Pay",
    summary: "Fetch and clear monthly postpaid statements before the due date.",
    highlights: [
      "Supports individual and family postpaid numbers",
      "Digital receipt logged in Recharge History",
      "Avoid late fees or outgoing barring",
    ],
  },
];

const rechargeSteps = [
  {
    num: "01",
    title: "Select Prepaid or Postpaid",
    text: "Choose your mobile connection type in the recharge form at the top.",
  },
  {
    num: "02",
    title: "Enter Number & Operator",
    text: "Verify your 10-digit mobile number and confirm the active operator (especially if ported).",
  },
  {
    num: "03",
    title: "Pick Plan or Bill Amount",
    text: "Browse available data, calling, or validity packs or enter your postpaid bill amount.",
  },
  {
    num: "04",
    title: "Confirm & Save Receipt",
    text: "Complete payment and retain your reference ID from Recharge History.",
  },
];

const mobileFaqs = [
  [
    "How long does a mobile recharge take on finUnique?",
    "Most prepaid recharges and postpaid bill payments are processed within seconds once payment is confirmed.",
  ],
  [
    "Which telecom operators are supported?",
    "Supported operators include Jio, Airtel, Vi (Vodafone Idea), and BSNL across eligible Indian telecom circles.",
  ],
  [
    "How do I avoid choosing the wrong operator after porting (MNP)?",
    "Ported numbers retain their original number prefix. Always manually verify and select your current active operator before confirming.",
  ],
  [
    "What if money is deducted but my recharge shows Pending?",
    "Avoid submitting a second recharge immediately. Wait for the status to update in Recharge History or contact support with your reference ID.",
  ],
  [
    "Can a recharge sent to a wrong mobile number be reversed?",
    "Generally no. Once an operator applies credit to an active number, reversal is typically unavailable—always double-check every digit first.",
  ],
  [
    "Are telecom plan prices and validity fixed?",
    "No. Plan tariffs, data quotas, and validity periods are set by each respective telecom operator and may change without notice.",
  ],
];

export default function MobileRechargeSectionGuide() {
  const [activePlan, setActivePlan] = useState(0);
  const currentPlan = planCategories[activePlan];

  return (
    <div className="mt-12 space-y-12">
      {/* 1. Hero Spotlight — Electric Indigo & Sky */}
      <section className="overflow-hidden rounded-[28px] border border-indigo-200/80 bg-[linear-gradient(135deg,#1e1b4b_0%,#312e81_55%,#0369a1_100%)] text-white shadow-sm">
        <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-300/30 bg-white/10 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-sky-200">
              <Smartphone size={14} aria-hidden="true" />
              Mobile Connectivity Hub
            </span>
            <h2 className="mt-4 text-2xl font-extrabold leading-tight sm:text-4xl">
              Prepaid Plans &amp; Postpaid Bills Without Interruptions
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-indigo-100/90 sm:text-base">
              Keep calling, high-speed data, and SMS active across Jio, Airtel, Vi, and BSNL with
              quick operator selection, clear plan categories, and instant digital receipts.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/service-payment/recharge-history"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-extrabold text-[#1e1b4b] transition hover:bg-sky-50"
              >
                <ReceiptText size={14} aria-hidden="true" />
                View Recharge History
              </Link>
              <a
                href="#mobile-plan-explorer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-white/10"
              >
                Explore Plan Types
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="relative aspect-[64/46] w-full overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-2 backdrop-blur">
            <Image
              src="/utility-bills/mobile/hero-connectivity.svg"
              alt="Smartphone displaying 5G prepaid and postpaid mobile recharge plans"
              fill
              sizes="(max-width: 1024px) 90vw, 480px"
              className="object-contain"
            />
          </div>
        </div>
      </section>

      {/* 2. Prepaid vs Postpaid Split */}
      <section className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-[24px] border border-indigo-100 bg-white p-6 shadow-sm sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-extrabold text-indigo-700">
            <Signal size={13} aria-hidden="true" /> Prepaid Top-Ups
          </span>
          <h3 className="mt-3 text-xl font-extrabold text-[#1e1b4b]">
            Add Data, Talktime &amp; Plan Validity
          </h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            Prepaid recharges credit your mobile number immediately with your chosen operator pack—
            whether you need daily 5G data, unlimited calling, or a short data booster.
          </p>
        </article>

        <article className="rounded-[24px] border border-sky-100 bg-white p-6 shadow-sm sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-extrabold text-sky-700">
            <Wifi size={13} aria-hidden="true" /> Postpaid Bills
          </span>
          <h3 className="mt-3 text-xl font-extrabold text-[#1e1b4b]">
            Clear Monthly Statements On Time
          </h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            Switch to Postpaid in the form above to pay monthly cellular bills for individual or
            family plans and avoid late-payment surcharges or outgoing service restrictions.
          </p>
        </article>
      </section>

      {/* 3. Interactive Plan Category Explorer + Illustration */}
      <section
        id="mobile-plan-explorer"
        className="scroll-mt-24 rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-10"
      >
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-indigo-600">
              Data, Calling &amp; Validity
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold text-[#1e1b4b] sm:text-3xl">
              Compare Mobile Plan Categories
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {planCategories.map((plan, idx) => (
              <button
                key={plan.id}
                type="button"
                aria-pressed={activePlan === idx}
                onClick={() => setActivePlan(idx)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  activePlan === idx
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-indigo-50"
                }`}
              >
                {plan.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid items-center gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-6">
            <h3 className="text-xl font-extrabold text-[#1e1b4b]">{currentPlan.label}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{currentPlan.summary}</p>
            <ul className="mt-5 space-y-2.5">
              {currentPlan.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2
                    size={16}
                    className="mt-0.5 shrink-0 text-indigo-600"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative aspect-[64/44] overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
            <Image
              src="/utility-bills/mobile/plans-comparison.svg"
              alt="Comparison of mobile data packs, unlimited calling, and postpaid plans"
              fill
              sizes="(max-width: 1024px) 90vw, 520px"
              className="object-contain p-2"
            />
          </div>
        </div>
      </section>

      {/* 4. Step-by-Step Recharge Flow */}
      <section className="rounded-[28px] border border-indigo-100 bg-indigo-950 p-6 text-white sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-sky-300">
          Simple Process
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold sm:text-3xl">
          How Mobile Recharge Works on finUnique
        </h2>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {rechargeSteps.map((step) => (
            <article
              key={step.num}
              className="rounded-2xl border border-white/10 bg-white/[0.06] p-5"
            >
              <span className="text-xs font-black tracking-[0.16em] text-sky-300">
                STEP {step.num}
              </span>
              <h3 className="mt-2.5 text-base font-extrabold">{step.title}</h3>
              <p className="mt-1.5 text-xs leading-6 text-indigo-100/80">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Operator & MNP Circle Guide */}
      <section className="grid items-center gap-8 rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative aspect-[64/44] overflow-hidden rounded-2xl border border-indigo-100 bg-indigo-50/40">
          <Image
            src="/utility-bills/mobile/recharge-flow.svg"
            alt="Instant mobile recharge confirmation receipt and network security"
            fill
            sizes="(max-width: 1024px) 90vw, 480px"
            className="object-contain p-2"
          />
        </div>

        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-indigo-600">
            Operator &amp; Circle Accuracy
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-[#1e1b4b]">
            Ported Numbers (MNP) &amp; Circle Selection
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            If you have ported your mobile number from one telecom network to another, its initial
            digits still resemble your old operator. Always select your current active operator and
            telecom circle before paying so your plan activates cleanly.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              [Radio, "Jio, Airtel, Vi & BSNL supported"],
              [Globe, "All Indian telecom circles covered"],
              [Sparkles, "Instant operator confirmation"],
              [ShieldCheck, "Secure BBPS / Bharat Connect rails"],
            ].map(([Icon, text]) => (
              <div
                key={text}
                className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-[#1e1b4b]"
              >
                <Icon size={15} className="shrink-0 text-indigo-600" aria-hidden="true" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Status & Troubleshooting Strip */}
      <section className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-emerald-200 bg-emerald-50/75 p-5 text-emerald-900">
          <CheckCircle2 size={20} aria-hidden="true" />
          <h3 className="mt-2.5 text-base font-extrabold">Success</h3>
          <p className="mt-1 text-xs leading-5 opacity-90">
            Plan validity or postpaid bill credit is confirmed. Keep your transaction ID for records.
          </p>
        </article>
        <article className="rounded-2xl border border-amber-200 bg-amber-50/75 p-5 text-amber-900">
          <Clock3 size={20} aria-hidden="true" />
          <h3 className="mt-2.5 text-base font-extrabold">Pending</h3>
          <p className="mt-1 text-xs leading-5 opacity-90">
            Awaiting operator confirmation. Check Recharge History before attempting another payment.
          </p>
        </article>
        <article className="rounded-2xl border border-rose-200 bg-rose-50/75 p-5 text-rose-900">
          <XCircle size={20} aria-hidden="true" />
          <h3 className="mt-2.5 text-base font-extrabold">Failed</h3>
          <p className="mt-1 text-xs leading-5 opacity-90">
            Eligible failed debits are reversed to your original payment source per bank timelines.
          </p>
        </article>
      </section>

      {/* 7. Pre-Payment Safety Checklist */}
      <section className="rounded-[28px] border border-indigo-100 bg-indigo-50/60 p-6 sm:p-8">
        <h2 className="text-xl font-extrabold text-[#1e1b4b]">
          Quick Checklist Before You Confirm
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "Double-check all 10 digits of the mobile number.",
            "Confirm current operator for ported (MNP) numbers.",
            "Verify data quota, calling, and validity days.",
            "Never share OTPs or UPI PINs with anyone.",
          ].map((tip) => (
            <div
              key={tip}
              className="flex items-start gap-2.5 rounded-xl border border-white bg-white p-4 text-xs font-semibold leading-5 text-slate-700 shadow-sm"
            >
              <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-indigo-600" aria-hidden="true" />
              <span>{tip}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Frequently Asked Questions (Bottom) */}
      <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-indigo-600">
          Helpful Answers ({mobileFaqs.length})
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold text-[#1e1b4b]">
          Mobile Recharge Frequently Asked Questions
        </h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {mobileFaqs.map(([q, a]) => (
            <details
              key={q}
              className="group rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 open:border-indigo-300 open:bg-white"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-extrabold text-[#1e1b4b]">
                <span>{q}</span>
                <ChevronDown
                  size={16}
                  className="shrink-0 text-indigo-600 transition-transform group-open:rotate-180"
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
