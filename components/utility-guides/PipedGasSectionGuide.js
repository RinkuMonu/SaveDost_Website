"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Flame,
  Gauge,
  ReceiptText,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

const gasFaqs = [
  [
    "Where do I find my Piped Gas BP Number or Customer ID?",
    "Check the top right or summary block of your bi-monthly PNG bill—providers label it as BP Number (Business Partner Number) or Customer Account Number.",
  ],
  [
    "Which Piped Natural Gas (PNG) providers are supported?",
    "Listed city gas providers include Indraprastha Gas (IGL), Mahanagar Gas (MGL), Gujarat Gas, and Adani Total Gas.",
  ],
  [
    "How is Piped Gas consumption measured on the bill?",
    "Domestic PNG meters measure consumption in Standard Cubic Metres (SCM), billed bi-monthly based on actual or estimated meter readings.",
  ],
  [
    "What if my bill was generated on an estimated reading?",
    "Submit your current meter reading through your gas provider's app or helpline so subsequent invoices reconcile the exact SCM difference.",
  ],
  [
    "What should I do if I smell gas near my kitchen pipeline?",
    "Turn off the appliance and main isolation valve immediately, open windows for ventilation, avoid electrical switches or flames, and call your gas provider's emergency helpline.",
  ],
  [
    "Where can I check my past PNG bill payments?",
    "Open Bill History in your finUnique account to review payment timestamps, BP numbers, and transaction references.",
  ],
];

export default function PipedGasSectionGuide() {
  return (
    <div className="mt-12 space-y-12">
      {/* 1. Warm Copper & Slate PNG Hero */}
      <section className="overflow-hidden rounded-[28px] border border-orange-200 bg-[linear-gradient(135deg,#fff7ed_0%,#ffedd5_55%,#fef2f2_100%)] shadow-sm">
        <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-300 bg-white px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-orange-800 shadow-sm">
              <Flame size={14} className="text-orange-600" aria-hidden="true" />
              Domestic Piped Natural Gas
            </span>
            <h2 className="mt-4 text-2xl font-extrabold leading-tight text-[#1e293b] sm:text-4xl">
              Seamless Piped Gas Bill Payments for Everyday Kitchens
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-700 sm:text-base">
              Pay bi-monthly PNG invoices for Indraprastha Gas (IGL), Mahanagar Gas (MGL), Gujarat
              Gas, and Adani Total Gas using your BP Number—with meter reading clarity and kitchen
              safety best practices.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/service-payment/bill-history"
                className="inline-flex items-center gap-2 rounded-xl bg-[#9a3412] px-5 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#7c2d12]"
              >
                <ReceiptText size={14} aria-hidden="true" />
                View Bill History
              </Link>
              <a
                href="#gas-safety-rules"
                className="inline-flex items-center gap-2 rounded-xl border border-orange-300 bg-white px-5 py-2.5 text-xs font-bold text-[#9a3412] transition hover:bg-orange-50"
              >
                Kitchen Safety Guide
              </a>
            </div>
          </div>

          <div className="relative aspect-[64/46] overflow-hidden rounded-2xl border border-orange-200 bg-white p-2 shadow-sm">
            <Image
              src="/utility-bills/gas/hero-piped-gas.svg"
              alt="Domestic piped natural gas pipeline and digital SCM gas meter"
              fill
              sizes="(max-width: 1024px) 90vw, 480px"
              className="object-contain"
            />
          </div>
        </div>
      </section>

      {/* 2. BP Number & SCM Meter Reading Guide */}
      <section className="grid items-center gap-8 rounded-[28px] border border-orange-100 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative aspect-[64/44] overflow-hidden rounded-2xl border border-orange-100 bg-rose-50/40">
          <Image
            src="/utility-bills/gas/gas-billing.svg"
            alt="BP number lookup and SCM meter reading calculation on a piped gas bill"
            fill
            sizes="(max-width: 1024px) 90vw, 480px"
            className="object-contain p-2"
          />
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2 text-[#9a3412]">
            <Gauge size={18} aria-hidden="true" />
            <span className="text-xs font-extrabold uppercase tracking-[0.18em]">
              Consumption &amp; Billing
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-[#1e293b]">
            Understanding Your BP Number &amp; SCM Meter Reading
          </h2>
          <p className="text-sm leading-7 text-slate-600">
            Unlike LPG cylinders, domestic PNG supplies continuous gas measured in{" "}
            <strong>Standard Cubic Metres (SCM)</strong>. Your unique{" "}
            <strong>BP Number (Business Partner Number)</strong> links your kitchen meter to your
            bi-monthly invoice.
          </p>
          <ul className="space-y-2.5 text-sm text-slate-700">
            {[
              "Verify your BP Number and consumer name before confirming payment.",
              "Compare previous and current SCM readings to spot billing estimates early.",
              "Clear invoices ahead of due dates to avoid late-payment charges.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2
                  size={16}
                  className="mt-1 shrink-0 text-orange-600"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. 4-Step PNG Payment Flow */}
      <section className="rounded-[28px] border border-orange-100 bg-orange-50/60 p-6 sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9a3412]">
          Simple Payment Flow
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold text-[#1e293b]">
          Pay Your Piped Gas Bill in 4 Steps
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["01", "Select Gas Provider", "Choose IGL, Mahanagar Gas, Gujarat Gas, or Adani Total Gas."],
            ["02", "Enter BP Number", "Type your Business Partner / Consumer Number and mobile number."],
            ["03", "Fetch & Review Bill", "Confirm billing period, customer name, and payable amount."],
            ["04", "Pay & Save Receipt", "Complete payment and store your digital receipt in Bill History."],
          ].map(([step, title, desc]) => (
            <article key={step} className="rounded-2xl border border-orange-200/70 bg-white p-5">
              <span className="text-xs font-black tracking-[0.16em] text-orange-600">
                STEP {step}
              </span>
              <h3 className="mt-2 text-base font-extrabold text-[#1e293b]">{title}</h3>
              <p className="mt-1.5 text-xs leading-6 text-slate-600">{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Kitchen Gas Safety Protocol (Dark Slate Section) */}
      <section
        id="gas-safety-rules"
        className="scroll-mt-24 grid items-center gap-8 rounded-[28px] bg-[#0f172a] p-6 text-white shadow-sm sm:p-10 lg:grid-cols-[1.05fr_0.95fr]"
      >
        <div>
          <div className="flex items-center gap-2 text-amber-300">
            <ShieldAlert size={18} aria-hidden="true" />
            <span className="text-xs font-extrabold uppercase tracking-[0.18em]">
              Safety First
            </span>
          </div>
          <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
            Safe &amp; Responsible Piped Gas Usage at Home
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Keep your kitchen safe by inspecting rubber hoses periodically, keeping vents clear, and
            knowing how to shut off the main isolation valve when travelling.
          </p>

          <div className="mt-6 space-y-3">
            {[
              "Close burner knobs and the appliance isolation valve when away for extended trips.",
              "Keep flames, sparks, and electrical switches off if you ever detect a gas smell.",
              "Allow only authorised PNG technicians to alter or service gas pipelines and meters.",
            ].map((rule) => (
              <div
                key={rule}
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-3.5 text-xs leading-5 text-slate-200"
              >
                <AlertTriangle
                  size={15}
                  className="mt-0.5 shrink-0 text-amber-300"
                  aria-hidden="true"
                />
                <span>{rule}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative aspect-[64/44] overflow-hidden rounded-2xl border border-white/15 bg-slate-900">
          <Image
            src="/utility-bills/gas/gas-safety.svg"
            alt="Protected domestic piped gas safety shield and valve control"
            fill
            sizes="(max-width: 1024px) 90vw, 480px"
            className="object-contain p-2"
          />
        </div>
      </section>

      {/* 5. Frequently Asked Questions (Bottom) */}
      <section className="rounded-[28px] border border-orange-100 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9a3412]">
          Helpful Answers ({gasFaqs.length})
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold text-[#1e293b]">
          Piped Gas Bill Frequently Asked Questions
        </h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {gasFaqs.map(([q, a]) => (
            <details
              key={q}
              className="group rounded-2xl border border-orange-100 bg-orange-50/40 px-5 py-4 open:border-orange-300 open:bg-white"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-extrabold text-[#1e293b]">
                <span>{q}</span>
                <ChevronDown
                  size={16}
                  className="shrink-0 text-[#9a3412] transition-transform group-open:rotate-180"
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
