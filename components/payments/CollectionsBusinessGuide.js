"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Clock3,
  FileText,
  Headphones,
  Minus,
  QrCode,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  XCircle,
} from "lucide-react";
import PaymentAppModal from "./PaymentAppModal";
import styles from "./CollectionsBusinessGuide.module.css";

const methods = [
  {
    name: "Counter QR",
    tag: "Walk-In Retail",
    title: "Collect Payments at Your Business Counter",
    text: "Display a verified merchant QR so customers can pay using any supported UPI app. Always confirm actual payment status inside your authorised records before handing over goods.",
    points: [
      "Display your verified merchant QR clearly.",
      "Have customers verify your business name.",
      "Confirm credit in your dashboard, not screenshots.",
    ],
    icon: QrCode,
  },
  {
    name: "Payment Links",
    tag: "Remote Sales",
    title: "Receive Payments from Remote Customers",
    text: "Share authorised payment links over WhatsApp or email with a clear description of the payable amount and order reference. Match confirmation before marking the order settled.",
    points: [
      "Create a link for the exact invoice amount.",
      "Share it only with the intended customer.",
      "Reconcile confirmation with the invoice ID.",
    ],
    icon: Smartphone,
  },
  {
    name: "Collection Orders",
    tag: "B2B & Delivery",
    title: "Organise Invoice-Based Collections",
    text: "Tie incoming payments directly to customer names, invoice numbers, or delivery references so finance teams can track paid and pending obligations without manual guesswork.",
    points: [
      "Attach a clear invoice or order reference.",
      "Review expected amount and payer details.",
      "Export or match logs during daily closing.",
    ],
    icon: FileText,
  },
];

const comparisonRows = [
  { feature: "Customer enters amount", qr: true, order: "Fixed amount pre-filled" },
  { feature: "Tied to invoice / order ID", qr: "General receipt", order: true },
  { feature: "Remote sharing (WhatsApp/email)", qr: "Needs image sharing", order: true },
  { feature: "Best suited for", qr: "Walk-in retail counters", order: "Deliveries & B2B invoices" },
];

const settleSteps = [
  {
    step: "01",
    title: "Configure Bank",
    text: "Add and verify the eligible bank account where collected funds settle.",
    icon: Building2,
  },
  {
    step: "02",
    title: "Share QR or Order",
    text: "Display your counter QR or send a payment link with exact invoice details.",
    icon: QrCode,
  },
  {
    step: "03",
    title: "Confirm Status",
    text: "Verify the order shows Paid/Success inside your dashboard before fulfilment.",
    icon: ShieldCheck,
  },
  {
    step: "04",
    title: "Reconcile Settlement",
    text: "Match gross receipts, applicable deductions, and net bank credits daily.",
    icon: CheckCircle2,
  },
];

const statusCards = [
  {
    title: "Success / Active",
    text: "Payment confirmed inside your dashboard. Safe to release goods and issue receipt.",
    icon: CheckCircle2,
    classes: "border-emerald-200 bg-emerald-50/80 text-emerald-900",
  },
  {
    title: "Pending / In Progress",
    text: "Awaiting bank or UPI confirmation. Do not release orders based on screenshots.",
    icon: Clock3,
    classes: "border-amber-200 bg-amber-50/80 text-amber-900",
  },
  {
    title: "Failed / Discrepancy",
    text: "Review transaction references and check for any unresolved debit before retrying.",
    icon: XCircle,
    classes: "border-rose-200 bg-rose-50/80 text-rose-900",
  },
];

const checks = [
  "Verify your approved merchant QR or payment link.",
  "Inspect physical counter QR stickers for tampering.",
  "Confirm the customer invoice or order reference.",
  "Verify actual transaction status inside your dashboard.",
  "Match collected totals with bank settlement statements.",
];

const businessModels = [
  {
    label: "Walk-In Retail",
    title: "Retail Shops & Service Counters",
    image: "/collections/walkin-retail-counter.jpg",
    imageAlt: "Retail shop checkout counter with digital payment terminal",
    text: "Keep queues moving with a verified static counter QR. Confirm the incoming credit inside your dashboard before handing over goods—especially during peak rush hours.",
    meta: "Best fit: Static QR · Instant counter verification",
    offset: "lg:mt-0",
  },
  {
    label: "Field & Wholesale",
    title: "Distributors & Delivery Teams",
    image: "/collections/delivery-field-collection.jpg",
    imageAlt: "Delivery executive handing over parcel orders to a customer",
    text: "Assign a unique collection order ID to each invoice or route manifest. Drivers collect exact amounts digitally so cash-handling risk drops and end-of-day matching takes minutes.",
    meta: "Best fit: Collection Orders · Invoice-tied tracking",
    offset: "lg:mt-8",
  },
  {
    label: "Remote & B2B",
    title: "Online & Remote Sellers",
    image: "/collections/remote-invoice-seller.jpg",
    imageAlt: "Business owner managing remote invoices and payment links on a laptop",
    text: "Send structured payment links over WhatsApp or email with pre-filled invoice amounts. Automated status logs let finance teams track paid, pending, and expired requests in one view.",
    meta: "Best fit: Payment Links · Remote follow-ups",
    offset: "lg:mt-0",
  },
];

const settlementBreakdown = [
  {
    label: "Gross Customer Payments",
    amount: "100%",
    note: "Total value of orders marked Paid/Success in the period.",
    tone: "bg-[#0C3D4C] text-white",
    badge: "Base",
  },
  {
    label: "Applicable MDR / Platform Fees",
    amount: "− Fees",
    note: "Depends on payment mode and active commercial agreement.",
    tone: "bg-[#f3f9fb] text-[#0C3D4C] border border-[#dcebed]",
    badge: "Deduction",
  },
  {
    label: "Refunds, GST & Chargeback Holds",
    amount: "− Adj.",
    note: "Customer refunds, taxes on fees, or temporary dispute holds.",
    tone: "bg-[#f3f9fb] text-[#0C3D4C] border border-[#dcebed]",
    badge: "Adjustment",
  },
  {
    label: "Net Bank Settlement",
    amount: "Credited",
    note: "Final amount transferred to your verified bank account per schedule.",
    tone: "bg-emerald-50 text-emerald-900 border border-emerald-200",
    badge: "Settled",
  },
];

const disputeSteps = [
  {
    num: "01",
    title: "Pause & Collect Reference Details",
    text: "When a customer reports a delayed confirmation, wrong amount, or duplicate debit, note the order ID, payment reference, timestamp, and amount paid before taking any action.",
  },
  {
    num: "02",
    title: "Verify Both Records Separately",
    text: "Cross-check your Collections dashboard and settlement feed independently. Never issue a second refund or ask for a repeat payment based solely on a customer screenshot.",
  },
  {
    num: "03",
    title: "Resolve Through Authorised Support",
    text: "If an entry stays Pending or mismatched, share the invoice copy and delivery proof with support so the adjustment, reversal, or dispute is tracked properly.",
  },
];

const faqs = [
  [
    "What is the difference between a Static QR and a Dynamic Collection Order?",
    "A Static QR lets customers enter any amount at a physical counter, while a Dynamic Collection Order locks a specific invoice amount and reference ID for remote or B2B payments.",
  ],
  [
    "Is the FinUnique app download QR a merchant payment QR?",
    "No. The app download QR is only for installing the FinUnique application and does not accept customer payments.",
  ],
  [
    "When do collected funds settle into my bank account?",
    "Settlement timelines (same-day, T+1, or scheduled) depend on your active partner agreement, payment mode, and bank clearing holidays.",
  ],
  [
    "Are screenshots reliable proof of payment?",
    "No. Always confirm the credit directly inside your Collections dashboard or bank feed before handing over goods or services.",
  ],
  [
    "Why might gross collections differ from net bank settlements?",
    "Applicable MDR or platform fees, GST, refunds, settlement schedules, or chargeback holds can cause differences. Always review your settlement statement.",
  ],
  [
    "Can I use the reconciliation calculator to receive money?",
    "No. The calculator is an informational tool that only computes figures you enter—it does not connect to a bank or collect payments.",
  ],
  [
    "What should I do if a customer pays the wrong amount or claims a duplicate debit?",
    "Review both transaction references independently inside your dashboard and follow the authorised adjustment or refund process before requesting another payment.",
  ],
  [
    "Can customers use any UPI app to pay a collection QR?",
    "Yes. Standard interoperable UPI QRs work across participating Indian UPI apps subject to customer bank limits.",
  ],
];

export default function CollectionsBusinessGuide() {
  const pathname = usePathname();
  const [active, setActive] = useState(0);
  const [qrOpen, setQrOpen] = useState(false);
  const [gross, setGross] = useState("");
  const [deductions, setDeductions] = useState("");
  const [credited, setCredited] = useState("");
  const [completed, setCompleted] = useState([]);

  if (pathname !== "/collections" && pathname !== "/collections/") {
    return null;
  }

  const method = methods[active];
  const valid =
    [gross, deductions, credited].every(
      (value) => value !== "" && Number.isFinite(Number(value)) && Number(value) >= 0
    ) && Number(deductions) <= Number(gross);

  const expected = Number(gross) - Number(deductions);
  const difference = Number(credited) - expected;

  const formatMoney = (value) =>
    value.toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    });

  return (
    <div className="bg-[#f3f8fa] pb-16">
      {/* 1. Distinct Full-Width Editorial Hero */}
      <section className={`${styles.heroGridBg} relative overflow-hidden text-white`}>
        <div className={`${styles.dotPattern} pointer-events-none absolute inset-0 opacity-40`} />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-200">
              <QrCode size={14} aria-hidden="true" />
              Inbound Payment Collections
            </span>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Accept Payments via QR, Orders &amp; Settlement Accounts
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-7 text-cyan-50/85">
              Streamline counter and remote business collections with clear invoice references,
              real-time status tracking, and straightforward daily reconciliation.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setQrOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-extrabold text-[#0C3D4C] shadow-lg transition hover:-translate-y-0.5 hover:bg-cyan-50"
              >
                <Smartphone size={17} aria-hidden="true" />
                Continue in FinUnique App
              </button>

              <a
                href="#collection-methods"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                Explore Methods
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8 grid max-w-xl grid-cols-3 gap-3 border-t border-white/15 pt-6">
              {[
                ["UPI QR", "Walk-in counters"],
                ["Order Links", "Invoice-tied"],
                ["Reconciliation", "Daily closing"],
              ].map(([title, sub]) => (
                <div key={title}>
                  <p className="text-sm font-extrabold text-white">{title}</p>
                  <p className="mt-0.5 text-xs text-cyan-100/75">{sub}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div
              className={`${styles.floating} relative rounded-3xl border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur-md`}
            >
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#072933]">
                <Image
                  src="/collections/hero-qr-collection.jpg"
                  alt="Customer completing a contactless mobile payment at a retail counter"
                  fill
                  sizes="(max-width: 1024px) 85vw, 420px"
                  className="object-cover"
                  priority
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#072933]/80 px-4 py-3 text-xs">
                <span className="inline-flex items-center gap-2 font-semibold text-emerald-300">
                  <CheckCircle2 size={15} aria-hidden="true" />
                  Live Status Tracking
                </span>
                <span className="inline-flex items-center gap-2 font-semibold text-cyan-200">
                  <ShieldCheck size={15} aria-hidden="true" />
                  Bank Settlement
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl space-y-12 px-4 pt-12 sm:px-6 lg:px-8">
        {/* 2. Interactive Collection Methods + Inline Comparison */}
        <section
          id="collection-methods"
          className="scroll-mt-24 rounded-3xl border border-[#d7e8ec] bg-white p-6 shadow-sm sm:p-10"
        >
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Collection Methods
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                Choose the Right Way to Collect
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-2 rounded-2xl border border-[#d7e8ec] bg-[#f3f9fb] p-1.5">
              {methods.map(({ name, icon: Icon }, index) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={active === index}
                  onClick={() => setActive(index)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                    active === index
                      ? "bg-[#026381] text-white shadow-sm"
                      : "text-[#0C3D4C] hover:bg-white"
                  }`}
                >
                  <Icon size={16} aria-hidden="true" />
                  {name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div
              key={method.name}
              aria-live="polite"
              className={`${styles.fadeIn} flex flex-col justify-between rounded-2xl border border-[#d7e8ec] bg-[#eef8fa] p-6`}
            >
              <div>
                <span className="inline-block rounded-full bg-white px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#026381]">
                  {method.tag}
                </span>
                <h3 className="mt-4 text-xl font-extrabold text-[#0C3D4C]">{method.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{method.text}</p>
              </div>

              <ul className="mt-6 space-y-2.5 rounded-xl bg-white p-4">
                {method.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-[#65ae31]"
                      aria-hidden="true"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#d7e8ec] bg-white">
              <div className="border-b border-[#d7e8ec] bg-[#0C3D4C] px-5 py-4 text-white">
                <h3 className="text-sm font-extrabold">Static QR vs Dynamic Order / Link</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#f3f9fb] text-xs uppercase tracking-wider text-[#0C3D4C]">
                    <tr>
                      <th className="px-4 py-3 font-bold">Feature</th>
                      <th className="px-4 py-3 font-bold">Static QR</th>
                      <th className="px-4 py-3 font-bold">Order / Link</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e6f0f2]">
                    {comparisonRows.map((row) => (
                      <tr key={row.feature} className="hover:bg-[#f9fcfd]">
                        <td className="px-4 py-3.5 font-semibold text-[#0C3D4C]">
                          {row.feature}
                        </td>
                        <td className="px-4 py-3.5 text-xs text-slate-600">
                          {row.qr === true ? (
                            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                              <CheckCircle2 size={14} aria-hidden="true" /> Yes
                            </span>
                          ) : row.qr === false ? (
                            <Minus size={14} aria-hidden="true" />
                          ) : (
                            row.qr
                          )}
                        </td>
                        <td className="px-4 py-3.5 text-xs text-slate-600">
                          {row.order === true ? (
                            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                              <CheckCircle2 size={14} aria-hidden="true" /> Yes
                            </span>
                          ) : row.order === false ? (
                            <Minus size={14} aria-hidden="true" />
                          ) : (
                            row.order
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Horizontal 4-Step Settlement Flow */}
        <section className="rounded-3xl border border-[#d7e8ec] bg-white p-6 shadow-sm sm:p-10">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              How It Settles
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              From Customer Payment to Bank Settlement
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {settleSteps.map(({ step, title, text, icon: Icon }) => (
              <article
                key={step}
                className="relative rounded-2xl border border-[#dcebed] bg-[#f7fbfc] p-5 transition hover:-translate-y-0.5 hover:border-[#0289ad] hover:bg-white hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="text-xs font-black tracking-[0.14em] text-[#0289ad]">
                    STEP {step}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 4. Reconciliation Calculator + Visual & Status Bento */}
        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl bg-[#0C3D4C] p-6 text-white shadow-sm sm:p-8">
            <div className="flex items-center gap-2.5 text-cyan-200">
              <Calculator size={18} aria-hidden="true" />
              <span className="text-xs font-extrabold uppercase tracking-[0.18em]">
                Reconciliation Tool
              </span>
            </div>

            <h2 className="mt-2 text-2xl font-extrabold">
              Daily Collection Reconciliation Calculator
            </h2>
            <p className="mt-2 text-sm leading-6 text-cyan-50/80">
              Compare expected net collections against recorded bank credits. Enter 0 if there are
              no deductions.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                ["Gross Collections (₹)", gross, setGross],
                ["Deductions (₹)", deductions, setDeductions],
                ["Bank Credits (₹)", credited, setCredited],
              ].map(([label, value, setter]) => (
                <label key={label} className="block text-xs font-bold text-cyan-100">
                  {label}
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    value={value}
                    onChange={(event) => setter(event.target.value)}
                    className="mt-2 w-full rounded-xl border border-white/20 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-300"
                  />
                </label>
              ))}
            </div>

            <div className="mt-6 grid gap-4 rounded-2xl bg-white p-5 text-[#0C3D4C] sm:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Expected Net Collection
                </p>
                <p className="mt-1 break-words text-2xl font-extrabold text-[#026381]">
                  {valid ? formatMoney(expected) : "—"}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Bank Credit Difference
                </p>
                <p className="mt-1 break-words text-2xl font-extrabold">
                  {valid ? formatMoney(difference) : "—"}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 sm:col-span-2">
                <p aria-live="polite" className="text-xs text-slate-600">
                  {valid
                    ? "Recorded bank credits minus expected net collection."
                    : "Enter valid non-negative amounts. Deductions cannot exceed gross."}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setGross("");
                    setDeductions("");
                    setCredited("");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#eef8fa] px-3.5 py-2 text-xs font-bold text-[#026381] transition hover:bg-[#dff3f7]"
                >
                  <RefreshCw size={13} aria-hidden="true" />
                  Reset
                </button>
              </div>
            </div>
            <p className="mt-3 text-[11px] text-cyan-100/65">
              Informational calculation only. Does not fetch live transactions or confirm bank
              settlements.
            </p>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-3xl border border-[#d7e8ec] bg-white p-6 shadow-sm">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#eef8fa]">
              <Image
                src="/collections/daily-reconciliation.jpg"
                alt="Calculator, financial reports, and laptop for daily payment reconciliation"
                fill
                sizes="(max-width: 1024px) 90vw, 460px"
                className="object-cover"
              />
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0289ad]">
                Payment Status Guide
              </p>
              {statusCards.map(({ title, text, icon: Icon, classes }) => (
                <div key={title} className={`flex items-start gap-3 rounded-xl border p-3 ${classes}`}>
                  <Icon size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-extrabold">{title}</p>
                    <p className="mt-0.5 text-xs leading-5 opacity-90">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Safety Checklist + Merchant Banner */}
        <section className="grid items-center gap-8 rounded-3xl border border-[#d7e8ec] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Safety First
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C]">
              Business Collection Safety Checklist
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Follow these checks daily to prevent avoidable payment disputes and QR tampering.
            </p>

            <div className="relative mt-5 aspect-[16/10] overflow-hidden rounded-2xl border border-[#d7e8ec] bg-[#eef8fa]">
              <Image
                src="/collections/merchant-counter-safety.jpg"
                alt="Merchant verifying a payment receipt on a POS terminal at the counter"
                fill
                sizes="(max-width: 1024px) 90vw, 520px"
                className="object-cover"
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#026381] px-4 py-2 text-xs font-bold text-white hover:bg-[#0C3D4C]"
              >
                <Headphones size={14} aria-hidden="true" />
                Contact Support
              </Link>
              <Link
                href="/refund-policy"
                className="inline-flex items-center rounded-xl border border-[#cfe5eb] bg-white px-4 py-2 text-xs font-bold text-[#0C3D4C] hover:border-[#0289ad]"
              >
                Refund Policy
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-[#d7e8ec] bg-[#f7fbfc] p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-extrabold text-[#026381]" aria-live="polite">
                {completed.length} of {checks.length} completed
              </p>
              <button
                type="button"
                onClick={() => setCompleted([])}
                className="text-xs font-bold text-[#0C3D4C] underline-offset-2 hover:underline"
              >
                Reset
              </button>
            </div>

            <div
              role="progressbar"
              aria-label="Collection checklist progress"
              aria-valuemin={0}
              aria-valuemax={checks.length}
              aria-valuenow={completed.length}
              className="mt-3 h-2.5 overflow-hidden rounded-full bg-[#e1edef]"
            >
              <div
                className="h-full rounded-full bg-[#026381] transition-all duration-300"
                style={{ width: `${(completed.length / checks.length) * 100}%` }}
              />
            </div>

            <div className="mt-4 divide-y divide-slate-200">
              {checks.map((item, index) => (
                <label
                  key={item}
                  className="flex cursor-pointer items-start gap-3 py-3.5 text-sm leading-6 text-slate-700"
                >
                  <input
                    type="checkbox"
                    checked={completed.includes(index)}
                    onChange={(event) => {
                      const checked = event.target.checked;
                      setCompleted((prev) =>
                        checked ? [...prev, index] : prev.filter((val) => val !== index)
                      );
                    }}
                    className="mt-1 h-4 w-4 rounded accent-[#026381]"
                  />
                  <span>{item}</span>
                </label>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Built for Every Business Model (Staggered Visual Strip) */}
        <section className="rounded-3xl border border-[#d7e8ec] bg-white p-6 shadow-sm sm:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Real-World Workflows
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                Built for Every Business Model
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-slate-600">
              Match your collection setup to how customers actually pay—at the counter, on
              delivery, or remotely.
            </p>
          </div>

          <div className="mt-8 grid items-start gap-6 lg:grid-cols-3">
            {businessModels.map((item) => (
              <article
                key={item.title}
                className={`${item.offset} group overflow-hidden rounded-2xl border border-[#dcebed] bg-[#f8fbfc] transition hover:-translate-y-1 hover:border-[#0289ad] hover:bg-white hover:shadow-lg`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#eef8fa]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 90vw, 380px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#0C3D4C]/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-cyan-100 backdrop-blur-sm">
                    {item.label}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-extrabold text-[#0C3D4C]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                  <p className="mt-4 border-t border-[#e1edef] pt-3 text-xs font-bold text-[#026381]">
                    {item.meta}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 7. Gross Collections vs Net Settlement Breakdown (Visual Ledger) */}
        <section className="grid items-center gap-8 rounded-3xl border border-[#d7e8ec] bg-[#eef8fa] p-6 shadow-sm sm:p-10 lg:grid-cols-[0.88fr_1.12fr]">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#026381] shadow-sm">
              Settlement Clarity
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              Understand Gross vs Net Settlements
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Bank credits may differ from total customer payments collected on a given day.
              Reviewing each line item keeps your GST and monthly accounting accurate.
            </p>

            <div className="relative mt-6 aspect-[4/3] w-full max-w-sm overflow-hidden rounded-2xl border border-white bg-white shadow-md">
              <Image
                src="/collections/settlement-ledger.jpg"
                alt="Reviewing gross collections and net settlement records with a calculator and notebook"
                fill
                sizes="(max-width: 1024px) 80vw, 360px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-[#d7e8ec] bg-white p-5 shadow-sm sm:p-6">
            {settlementBreakdown.map((row) => (
              <div
                key={row.label}
                className={`flex flex-col justify-between gap-2 rounded-xl p-4 sm:flex-row sm:items-center ${row.tone}`}
              >
                <div>
                  <span className="inline-block text-[10px] font-extrabold uppercase tracking-[0.14em] opacity-80">
                    {row.badge}
                  </span>
                  <h3 className="text-sm font-extrabold sm:text-base">{row.label}</h3>
                  <p className="mt-0.5 text-xs leading-5 opacity-85">{row.note}</p>
                </div>
                <span className="shrink-0 text-sm font-black tracking-wide sm:text-base">
                  {row.amount}
                </span>
              </div>
            ))}

            <p className="pt-2 text-[11px] leading-5 text-slate-500">
              Settlement schedules and applicable deductions depend on your active service terms,
              payment mode, and bank clearing holidays.
            </p>
          </div>
        </section>

        {/* 8. Handling Disputes, Refunds & Duplicate Payments (Dark Editorial Playbook) */}
        <section className="overflow-hidden rounded-3xl bg-[#072933] text-white shadow-sm">
          <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-cyan-300">
                Dispute Playbook
              </p>
              <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                Handling Payment Queries &amp; Duplicate Claims
              </h2>
              <p className="mt-3 text-sm leading-6 text-cyan-50/80">
                A clear three-step process helps your staff resolve customer payment issues calmly
                without risking duplicate refunds or unverified releases.
              </p>

              <div className="mt-7 space-y-4">
                {disputeSteps.map((step) => (
                  <div
                    key={step.num}
                    className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-400/20 text-xs font-black text-cyan-200">
                      {step.num}
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold text-white">{step.title}</h3>
                      <p className="mt-1 text-xs leading-5 text-cyan-50/75">{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-2xl">
                <Image
                  src="/collections/customer-support-resolution.jpg"
                  alt="Business representative resolving customer payment queries over the phone"
                  fill
                  sizes="(max-width: 1024px) 90vw, 480px"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#072933]/95 via-[#072933]/65 to-transparent p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                    Keep Records Ready
                  </p>
                  <p className="mt-1 text-xs leading-5 text-white/90">
                    Always save customer invoices, delivery proofs, and order reference IDs for
                    faster bank or dispute resolution.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 9. Compact CTA Banner (Before Final FAQ) */}
        <section className="flex flex-col items-center justify-between gap-5 rounded-3xl bg-gradient-to-r from-[#0C3D4C] to-[#026381] px-6 py-8 text-white sm:flex-row sm:px-10">
          <div>
            <h2 className="text-xl font-extrabold sm:text-2xl">
              Ready to Streamline Your Business Collections?
            </h2>
            <p className="mt-1 text-sm text-cyan-50/85">
              Continue in the FinUnique app or speak with our team about eligible collection tools.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-extrabold text-[#0C3D4C] transition hover:bg-cyan-50"
            >
              Download App
              <ArrowRight size={16} aria-hidden="true" />
            </button>
            <Link
              href="/contact"
              className="rounded-xl border border-white/40 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Contact Support
            </Link>
          </div>
        </section>

        {/* 7. Frequently Asked Questions — ONLY ONCE, at the very end */}
        <section
          id="collections-faq"
          className="rounded-3xl border border-[#d7e8ec] bg-[#EFF3ED] p-6 shadow-sm sm:p-10"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Helpful Answers ({faqs.length})
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-6 grid gap-3">
            {faqs.map(([question, answer]) => (
              <details
                key={question}
                className="group rounded-2xl border border-[#dcebed] bg-[#f8fbfc] px-5 py-4 transition open:border-[#0289ad] open:bg-white open:shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold text-[#0C3D4C] sm:text-base">
                  <span>{question}</span>
                  <ChevronDown
                    size={18}
                    className="shrink-0 text-[#0289ad] transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-sm leading-6 text-slate-600">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <PaymentAppModal open={qrOpen} onClose={() => setQrOpen(false)} service="Collections" />
    </div>
  );
}
