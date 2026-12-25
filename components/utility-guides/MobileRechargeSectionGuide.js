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
      "Check the daily data allowance for your plan",
      "Review included voice calls and SMS",
      "Eligible 5G network access where supported",
    ],
  },
  {
    id: "data",
    label: "Data Boosters",
    summary: "Add extra GBs onto an active base plan without changing validity.",
    highlights: [
      "Extra data when your included quota runs low",
      "Works alongside your existing base pack",
      "Ideal for video calls, travel, and streaming",
    ],
  },
  {
    id: "validity",
    label: "Long-Validity Packs",
    summary: "Longer-validity plans may reduce the need for frequent renewals.",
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
      "Review the available record in Recharge History",
      "Avoid late fees or outgoing barring",
    ],
  },
];

const planPhotos = {
  unlimited: { src: "/utility-bills/mobile/real/calling.jpg", alt: "Man making a call on a smartphone" },
  data: { src: "/utility-bills/mobile/real/data.jpg", alt: "Hands using a smartphone" },
  validity: { src: "/utility-bills/mobile/real/validity.jpg", alt: "Smartphone beside a notebook on a desk" },
  postpaid: { src: "/utility-bills/mobile/real/postpaid.jpg", alt: "Man holding a phone and payment card" },
};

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
    "Processing times depend on the operator and payment status. Check Recharge History for the latest confirmation.",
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
    <div className="mt-10 space-y-7 sm:space-y-10">
      {/* 1. Hero Spotlight — Electric Indigo & Sky */}
      <section className="overflow-hidden rounded-[28px] border border-[#cfe5ea] bg-[linear-gradient(135deg,#0c3d4c_0%,#075a70_65%,#026381_100%)] text-white shadow-sm">
        <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-sky-200">
              <Smartphone size={14} aria-hidden="true" />
              Mobile Services
            </span>
            <h2 className="mt-4 text-2xl font-extrabold leading-tight sm:text-4xl">
              Mobile Recharge &amp; Postpaid Bill Payments
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-sky-100/90 sm:text-base">
              Manage prepaid recharges and postpaid bills across supported operators. Compare plan types, verify your mobile number and keep the available transaction reference.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/service-payment/recharge-history"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-extrabold text-[#0C3D4C] transition hover:bg-sky-50"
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

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/20 bg-white/10">
            <Image
              src="/utility-bills/mobile/real/connectivity.jpg"
              alt="Woman using a smartphone indoors"
              fill
              sizes="(max-width: 1024px) 90vw, 480px"
              className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:scale-[1.03]"
            />
          </div>
        </div>
      </section>

      {/* 2. Prepaid vs Postpaid Split */}
      <section className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-[24px] border border-[#d8e9ee] bg-white p-6 shadow-sm sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e9f4f7] px-3 py-1 text-xs font-extrabold text-[#026381]">
            <Signal size={13} aria-hidden="true" /> Prepaid Top-Ups
          </span>
          <h3 className="mt-3 text-xl font-extrabold text-[#0C3D4C]">
            Add Data, Talktime &amp; Plan Validity
          </h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            Select a supported prepaid pack according to your calling, data and validity needs. Check the current plan details before confirming.
          </p>
        </article>

        <article className="rounded-[24px] border border-sky-100 bg-white p-6 shadow-sm sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-extrabold text-sky-700">
            <Wifi size={13} aria-hidden="true" /> Postpaid Bills
          </span>
          <h3 className="mt-3 text-xl font-extrabold text-[#0C3D4C]">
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
        <div className="flex flex-col gap-5">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#026381]">
              Data, Calling &amp; Validity
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              Compare Mobile Plan Categories
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
            {planCategories.map((plan, idx) => (
              <button
                key={plan.id}
                type="button"
                aria-pressed={activePlan === idx}
                aria-controls="mobile-plan-panel"
                onClick={() => setActivePlan(idx)}
                className={`min-h-[46px] rounded-xl px-3 py-3 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#026381] ${
                  activePlan === idx
                    ? "bg-[#026381] text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-[#e9f4f7]"
                }`}
              >
                {plan.label}
              </button>
            ))}
          </div>
        </div>

        <div id="mobile-plan-panel" aria-live="polite" className="mt-6 grid items-stretch gap-6 lg:grid-cols-2">
          <div className="flex flex-col justify-center rounded-2xl border border-[#d5e8ec] bg-[#f2f8fa] p-6 sm:p-8">
            <h3 className="text-xl font-extrabold text-[#0C3D4C]">{currentPlan.label}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{currentPlan.summary}</p>
            <ul className="mt-5 space-y-2.5">
              {currentPlan.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2
                    size={16}
                    className="mt-0.5 shrink-0 text-[#026381]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative aspect-[64/44] overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
            <Image
              key={currentPlan.id}
              src={planPhotos[currentPlan.id].src}
              alt={planPhotos[currentPlan.id].alt}
              fill
              sizes="(max-width: 1024px) 90vw, 520px"
              className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:scale-[1.03]"
            />
          </div>
        </div>
      </section>

      {/* 4. Step-by-Step Recharge Flow */}
      <section className="rounded-[28px] border border-[#d8e9ee] bg-[#0C3D4C] p-6 text-white sm:p-10">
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
              <p className="mt-2 text-sm leading-6 text-sky-100/90">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Operator & MNP Circle Guide */}
      <section className="grid items-center gap-8 rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative aspect-[64/44] overflow-hidden rounded-2xl border border-[#d8e9ee] bg-[#edf5f7]">
          <Image
            src="/utility-bills/mobile/real/operator.jpg"
            alt="Woman seated on a sofa using her smartphone"
            fill
            sizes="(max-width: 1024px) 90vw, 480px"
            className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:scale-[1.03]"
          />
        </div>

        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#026381]">
            Operator &amp; Circle Accuracy
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C]">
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
              [Globe, "Check the applicable telecom circle"],
              [Sparkles, "Verify the current operator"],
              [ShieldCheck, "Review payment details before confirming"],
            ].map(([Icon, text]) => (
              <div
                key={text}
                className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-[#0C3D4C]"
              >
                <Icon size={15} className="shrink-0 text-[#026381]" aria-hidden="true" />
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
            If money was debited, check the transaction status and contact support with your reference ID.
          </p>
        </article>
      </section>

      {/* 7. Pre-Payment Safety Checklist */}
      <section className="rounded-[28px] border border-[#dce9e0] bg-[#edf6f0] p-6 sm:p-8">
        <h2 className="text-xl font-extrabold text-[#0C3D4C]">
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
              <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#026381]" aria-hidden="true" />
              <span>{tip}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Frequently Asked Questions (Bottom) */}
      <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#026381]">
          Frequently Asked Questions
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold text-[#0C3D4C]">
          Mobile Recharge FAQs
        </h2>
        <div className="mt-6 grid items-start gap-3 md:grid-cols-2">
          {mobileFaqs.map(([q, a]) => (
            <details
              key={q}
              className="group rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 open:border-[#9bc8d5] open:bg-white"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-extrabold text-[#0C3D4C]">
                <span>{q}</span>
                <ChevronDown
                  size={16}
                  className="shrink-0 text-[#026381] transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-2.5 text-sm leading-6 text-slate-600">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
