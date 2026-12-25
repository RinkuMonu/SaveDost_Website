"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  CheckCircle2,
  ChevronDown,
  Globe,
  Phone,
  ReceiptText,
  Router,
  ShieldCheck,
  Wifi,
} from "lucide-react";

const connectionTypes = [
  {
    id: "fiber",
    label: "Fiber (FTTH)",
    title: "High-Speed Symmetrical Fiber Broadband",
    desc: "Ideal for video calls, cloud backups, smart TVs, and multi-device households. Monthly bills are tied to your ISP Account Number or Registered Mobile Number.",
    points: [
      "Supports Airtel Xstream, JioFiber, ACT Fibernet, and BSNL Bharat Fibre.",
      "Clear monthly or quarterly invoices before FUP speed throttling.",
      "Restart your ONT router if restoring an overdue connection.",
    ],
  },
  {
    id: "dsl",
    label: "DSL / Wireline",
    title: "Copper Wireline & Regional ISP Plans",
    desc: "Dependable everyday internet for homes and small offices. Always verify your STD-prefixed connection ID or subscriber code from your latest bill.",
    points: [
      "Works with BSNL, MTNL, and eligible regional broadband operators.",
      "Check both base plan rent and any extra usage or static IP add-ons.",
      "Instant BBPS confirmation logged inside Bill History.",
    ],
  },
  {
    id: "landline",
    label: "Landline Postpaid",
    title: "Home & Office Fixed-Line Telephone",
    desc: "Keep office reception desks, POS terminals, and home landlines active by paying fixed-line bills with your STD code and telephone number.",
    points: [
      "Enter the full STD code + landline number without spaces or dashes.",
      "Verify the fetched subscriber name before confirming payment.",
      "Downloadable receipts simplify monthly office expense claims.",
    ],
  },
];

const broadbandFaqs = [
  [
    "Which broadband and landline providers are supported?",
    "Listed providers include Airtel, JioFiber, BSNL, ACT Fibernet, and eligible local broadband or landline billers connected via BBPS.",
  ],
  [
    "What details do I need to pay my broadband or landline bill?",
    "Select your provider and enter your Account Number, Customer ID, or STD-prefixed landline telephone number along with your mobile number.",
  ],
  [
    "How quickly is my fiber connection restored after paying an overdue bill?",
    "Most major ISPs restore speed and service automatically within minutes of successful BBPS confirmation; restart your router if needed.",
  ],
  [
    "Why is my billed amount higher than my base monthly plan?",
    "Invoices include 18% GST, any static IP or router rental add-ons, or late-payment surcharges from a previous cycle.",
  ],
  [
    "Can I pay a landline bill without knowing the Account Number?",
    "Most landline billers accept your STD-prefixed telephone number directly, while some ISPs require the specific Account/Customer ID printed on the invoice.",
  ],
  [
    "Where can I download my broadband payment receipt?",
    "Open Bill History in your finUnique account to view dates, account numbers, and transaction references.",
  ],
];

export default function BroadbandSectionGuide() {
  const [tabIdx, setTabIdx] = useState(0);
  const currentTab = connectionTypes[tabIdx];

  return (
    <div className="mt-12 space-y-12">
      {/* 1. Connected Fiber Hero */}
      <section className="overflow-hidden rounded-[28px] border border-indigo-200 bg-white shadow-sm">
        <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-indigo-700">
              <Router size={14} aria-hidden="true" />
              Fiber, DSL &amp; Landline
            </span>
            <h2 className="mt-4 text-2xl font-extrabold leading-tight text-[#1e1b4b] sm:text-4xl">
              Keep Home Wi-Fi &amp; Landline Connections Active Without Downtime
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
              Fetch and clear monthly broadband and landline invoices for Airtel, JioFiber, BSNL,
              and ACT Fibernet online—avoiding speed throttling or sudden disconnection.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/service-payment/bill-history"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-700 px-5 py-2.5 text-xs font-extrabold text-white transition hover:bg-indigo-800"
              >
                <ReceiptText size={14} aria-hidden="true" />
                View Bill History
              </Link>
              <a
                href="#broadband-connection-types"
                className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50/70 px-5 py-2.5 text-xs font-bold text-indigo-800 transition hover:bg-indigo-100"
              >
                Explore Connection Types
              </a>
            </div>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-indigo-100 shadow-md">
            <Image
              src="/about/network.jpg"
              alt="Connected broadband fiber network infrastructure"
              fill
              sizes="(max-width: 1024px) 90vw, 520px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. Interactive Fiber vs DSL vs Landline Explorer */}
      <section
        id="broadband-connection-types"
        className="scroll-mt-24 rounded-[28px] border border-indigo-100 bg-white p-6 shadow-sm sm:p-10"
      >
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-indigo-700">
              Connection Categories
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold text-[#1e1b4b] sm:text-3xl">
              Fiber Broadband vs Wireline vs Landline
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {connectionTypes.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={tabIdx === idx}
                onClick={() => setTabIdx(idx)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  tabIdx === idx
                    ? "bg-indigo-700 text-white"
                    : "bg-indigo-50 text-indigo-900 hover:bg-indigo-100"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-6 rounded-2xl border border-indigo-100 bg-indigo-50/40 p-6 lg:grid-cols-2">
          <div>
            <h3 className="text-xl font-extrabold text-[#1e1b4b]">{currentTab.title}</h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">{currentTab.desc}</p>
          </div>
          <ul className="space-y-2.5">
            {currentTab.points.map((pt) => (
              <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle2
                  size={16}
                  className="mt-1 shrink-0 text-indigo-700"
                  aria-hidden="true"
                />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Always-On Business & Retail Connectivity */}
      <section className="grid items-center gap-8 rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200 shadow-md">
          <Image
            src="/dmt/modern-retail-shop.jpg"
            alt="Modern retail shop counter relying on continuous broadband connectivity"
            fill
            sizes="(max-width: 1024px) 90vw, 520px"
            className="object-cover"
          />
        </div>

        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-indigo-700">
            For Homes &amp; Businesses
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-[#1e1b4b] sm:text-3xl">
            Why Timely Broadband Payment Matters for Work &amp; Shops
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            From remote video meetings and online classes to retail POS billing counters, an unpaid
            broadband or landline bill can interrupt daily operations. Fetching your bill early
            keeps speeds steady and avoids reconnection delays.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {[
              [Wifi, "Zero FUP drops"],
              [Phone, "Active landlines"],
              [ShieldCheck, "GST-ready receipts"],
            ].map(([Icon, text]) => (
              <div
                key={text}
                className="flex items-center gap-2 rounded-xl border border-indigo-100 bg-indigo-50/50 px-3 py-2.5 text-xs font-bold text-[#1e1b4b]"
              >
                <Icon size={15} className="shrink-0 text-indigo-700" aria-hidden="true" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 4-Step Broadband Bill Payment Flow */}
      <section className="rounded-[28px] bg-[#1e1b4b] p-6 text-white sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-sky-300">
          Simple Process
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold sm:text-3xl">
          Pay Your Broadband or Landline Bill in 4 Steps
        </h2>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["01", "Select ISP / Operator", "Choose Airtel, JioFiber, BSNL, ACT Fibernet, or local ISP."],
            ["02", "Enter Account / Phone", "Provide your Account ID or STD-prefixed landline number."],
            ["03", "Verify Fetched Bill", "Confirm customer name, billing period, and payable total."],
            ["04", "Pay & Save Receipt", "Complete checkout and download your receipt from Bill History."],
          ].map(([step, title, desc]) => (
            <article key={step} className="rounded-2xl border border-white/10 bg-white/[0.06] p-5">
              <span className="text-xs font-black tracking-[0.16em] text-sky-300">
                STEP {step}
              </span>
              <h3 className="mt-2.5 text-base font-extrabold">{title}</h3>
              <p className="mt-1.5 text-xs leading-6 text-indigo-100/80">{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Speed Restoration & Pre-Payment Checklist */}
      <section className="grid items-center gap-8 rounded-[28px] border border-indigo-100 bg-indigo-50/50 p-6 sm:p-10 lg:grid-cols-2">
        <div>
          <div className="flex items-center gap-2 text-indigo-700">
            <Activity size={18} aria-hidden="true" />
            <span className="text-xs font-extrabold uppercase tracking-[0.18em]">
              Troubleshooting &amp; Checklist
            </span>
          </div>
          <h2 className="mt-2 text-2xl font-extrabold text-[#1e1b4b]">
            Before Paying Your Broadband / Landline Bill
          </h2>
          <div className="mt-5 space-y-3">
            {[
              "Verify your ISP account ID or STD-prefixed telephone number.",
              "Confirm the fetched customer name and billing cycle.",
              "Pay 2 days before due date to avoid FUP throttling or late fees.",
              "Restart your ONT/router if restoring an overdue connection.",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 rounded-xl border border-white bg-white p-4 text-xs font-semibold text-slate-700 shadow-sm"
              >
                <CheckCircle2
                  size={15}
                  className="mt-0.5 shrink-0 text-indigo-600"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white shadow-md">
          <Image
            src="/banner/bt3.jpg"
            alt="Remote professional managing high-speed broadband service"
            fill
            sizes="(max-width: 1024px) 90vw, 480px"
            className="object-cover object-top"
          />
        </div>
      </section>

      {/* 6. Remote Work & Support Banner + FAQs */}
      <section className="grid items-center gap-8 rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-[0.42fr_0.58fr]">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200">
          <Image
            src="/banner/bt4.jpg"
            alt="Smiling customer using finUnique broadband bill payment support"
            fill
            sizes="(max-width: 1024px) 90vw, 400px"
            className="object-cover object-top"
          />
        </div>
        <div>
          <div className="flex items-center gap-2 text-indigo-700">
            <Globe size={17} aria-hidden="true" />
            <span className="text-xs font-extrabold uppercase tracking-[0.16em]">
              All-India Coverage
            </span>
          </div>
          <h2 className="mt-2 text-2xl font-extrabold text-[#1e1b4b]">
            One Place for Every Internet &amp; Landline Account
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Whether you manage a single home fiber line or multiple branch office broadband
            connections, keep every billing cycle organised with digital receipts and support.
          </p>
          <Link
            href="/contact"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#1e1b4b] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-indigo-700"
          >
            Contact Support
          </Link>
        </div>
      </section>

      {/* 7. Frequently Asked Questions */}
      <section className="rounded-[28px] border border-indigo-100 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-indigo-700">
          Helpful Answers ({broadbandFaqs.length})
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold text-[#1e1b4b]">
          Broadband &amp; Landline Frequently Asked Questions
        </h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {broadbandFaqs.map(([q, a]) => (
            <details
              key={q}
              className="group rounded-2xl border border-indigo-100 bg-indigo-50/30 px-5 py-4 open:border-indigo-300 open:bg-white"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-extrabold text-[#1e1b4b]">
                <span>{q}</span>
                <ChevronDown
                  size={16}
                  className="shrink-0 text-indigo-700 transition-transform group-open:rotate-180"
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
