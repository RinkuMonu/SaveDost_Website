"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Flame,
  Gauge,
  ReceiptText,
  ShieldAlert,
  XCircle,
} from "lucide-react";

const pngVsLpgRows = [
  ["Supply Method", "Continuous pipeline directly to kitchen stove", "14.2 kg refill cylinder delivered on booking"],
  ["Billing Cycle", "Bi-monthly invoice based on SCM meter reading", "Per-cylinder payment at booking or delivery"],
  ["Customer Identifier", "BP Number / Customer Account Number", "17-digit LPG ID or Registered Mobile Number"],
  ["Storage Space", "Zero cylinder storage needed in kitchen", "Requires floor space for active/spare cylinder"],
];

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
    <div className="mt-12 space-y-10">
      {/* 1. Warm Copper & Slate PNG Editorial Hero */}
      <section className="overflow-hidden rounded-[28px] border border-orange-200 bg-white shadow-sm">
        <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-orange-100 shadow-md">
            <Image
              src="/bill-payments/custom/piped-gas-kitchen.jpg"
              alt="Modern Indian kitchen with sleek gas stove and yellow domestic piped natural gas supply line"
              fill
              sizes="(max-width: 1024px) 90vw, 520px"
              className="object-cover"
            />
          </div>

          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-300 bg-orange-50 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-orange-800">
              <Flame size={14} className="text-orange-600" aria-hidden="true" />
              Domestic Piped Natural Gas
            </span>
            <h2 className="mt-4 text-2xl font-extrabold leading-tight text-[#1e293b] sm:text-4xl">
              Seamless Piped Gas Bill Payments for Everyday Kitchens
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
              Pay bi-monthly PNG invoices for Indraprastha Gas (IGL), Mahanagar Gas (MGL), Gujarat
              Gas, and Adani Total Gas using your BP Number—with clear SCM meter guidance and
              kitchen safety habits.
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
                className="inline-flex items-center gap-2 rounded-xl border border-orange-300 bg-orange-50/70 px-5 py-2.5 text-xs font-bold text-[#9a3412] transition hover:bg-orange-100"
              >
                Kitchen Safety Guide
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BP Number & SCM Meter Reading Guide */}
      <section className="grid gap-6 rounded-[28px] border border-orange-100 bg-orange-50/45 p-6 sm:p-10 lg:grid-cols-2">
        <div className="space-y-3">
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
        </div>

        <ul className="space-y-3">
          {[
            "Verify your BP Number and consumer name before confirming payment.",
            "Compare previous and current SCM readings to spot billing estimates early.",
            "Clear invoices ahead of due dates to avoid late-payment charges.",
          ].map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 rounded-xl border border-orange-200/70 bg-white p-4 text-sm text-slate-700 shadow-sm"
            >
              <CheckCircle2
                size={16}
                className="mt-0.5 shrink-0 text-orange-600"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. NEW: City Gas Providers & PNG vs LPG Comparison */}
      <section className="overflow-hidden rounded-[28px] border border-orange-100 bg-white shadow-sm">
        <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="flex items-center gap-2 text-[#9a3412]">
              <Building2 size={18} aria-hidden="true" />
              <span className="text-xs font-extrabold uppercase tracking-[0.18em]">
                PNG vs Cylinder
              </span>
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-[#1e293b] sm:text-3xl">
              How Domestic Piped Gas Differs From Refill Cylinders
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              City Gas Distribution (CGD) providers like IGL, MGL, Gujarat Gas, and Adani Total Gas
              deliver uninterrupted piped gas billed bi-monthly by meter reading, eliminating refill
              wait times.
            </p>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-orange-100 shadow-md">
            <Image
              src="/payouts/payroll-planning.jpg"
              alt="Reviewing bi-monthly piped gas invoices and billing records"
              fill
              sizes="(max-width: 1024px) 90vw, 480px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="overflow-x-auto border-t border-orange-100">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="bg-orange-50 text-xs uppercase tracking-wider text-[#9a3412]">
              <tr>
                <th className="px-6 py-3.5 font-bold">Feature</th>
                <th className="px-6 py-3.5 font-bold">Piped Natural Gas (PNG)</th>
                <th className="px-6 py-3.5 font-bold">LPG Cylinder</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-orange-100">
              {pngVsLpgRows.map(([feature, png, lpg]) => (
                <tr key={feature} className="hover:bg-orange-50/40">
                  <th scope="row" className="px-6 py-4 font-bold text-[#1e293b]">
                    {feature}
                  </th>
                  <td className="px-6 py-4 text-slate-600">{png}</td>
                  <td className="px-6 py-4 text-slate-600">{lpg}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. 4-Step PNG Payment Flow */}
      <section className="rounded-[28px] border border-orange-100 bg-white p-6 shadow-sm sm:p-10">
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
            <article key={step} className="rounded-2xl border border-orange-100 bg-orange-50/40 p-5">
              <span className="text-xs font-black tracking-[0.16em] text-orange-600">
                STEP {step}
              </span>
              <h3 className="mt-2 text-base font-extrabold text-[#1e293b]">{title}</h3>
              <p className="mt-1.5 text-xs leading-6 text-slate-600">{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 5. NEW: Self-Meter Reading & Estimated Bills Split */}
      <section className="grid items-center gap-8 rounded-[28px] border border-orange-100 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-orange-100 shadow-md">
          <Image
            src="/about/dis.jpg"
            alt="Utility meter inspection and verified reading record"
            fill
            sizes="(max-width: 1024px) 90vw, 480px"
            className="object-cover object-top"
          />
        </div>

        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9a3412]">
            Accurate Billing
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-[#1e293b] sm:text-3xl">
            Avoid Estimated Bills by Checking Your Meter
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            If a meter reader cannot access your premise during a bi-monthly cycle, your gas
            provider may raise an estimated invoice. Submitting an actual SCM photo reading via your
            provider&apos;s app reconciles the exact consumption on the following bill.
          </p>
        </div>
      </section>

      {/* 6. NEW: Payment Status Reference Strip */}
      <section className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-5 text-emerald-900">
          <CheckCircle2 size={20} aria-hidden="true" />
          <h3 className="mt-2.5 text-base font-extrabold">Success</h3>
          <p className="mt-1 text-xs leading-5 opacity-90">
            Invoice payment confirmed via BBPS. Save your reference ID inside Bill History.
          </p>
        </article>
        <article className="rounded-2xl border border-amber-200 bg-amber-50/80 p-5 text-amber-900">
          <Clock3 size={20} aria-hidden="true" />
          <h3 className="mt-2.5 text-base font-extrabold">Pending</h3>
          <p className="mt-1 text-xs leading-5 opacity-90">
            Awaiting gas provider confirmation. Avoid paying twice until final status updates.
          </p>
        </article>
        <article className="rounded-2xl border border-rose-200 bg-rose-50/80 p-5 text-rose-900">
          <XCircle size={20} aria-hidden="true" />
          <h3 className="mt-2.5 text-base font-extrabold">Failed</h3>
          <p className="mt-1 text-xs leading-5 opacity-90">
            Eligible debits from failed transactions reverse to your source account per bank norms.
          </p>
        </article>
      </section>

      {/* 7. Kitchen Gas Safety Protocol (Dark Slate Section) */}
      <section
        id="gas-safety-rules"
        className="scroll-mt-24 rounded-[28px] bg-[#0f172a] p-6 text-white shadow-sm sm:p-10"
      >
        <div className="flex items-center gap-2 text-amber-300">
          <ShieldAlert size={18} aria-hidden="true" />
          <span className="text-xs font-extrabold uppercase tracking-[0.18em]">Safety First</span>
        </div>
        <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
          Safe &amp; Responsible Piped Gas Usage at Home
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            "Close burner knobs and the appliance isolation valve when away for extended trips.",
            "Keep flames, sparks, and electrical switches off if you ever detect a gas smell.",
            "Allow only authorised PNG technicians to alter or service gas pipelines and meters.",
          ].map((rule) => (
            <div
              key={rule}
              className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-xs leading-6 text-slate-200"
            >
              <AlertTriangle
                size={16}
                className="mt-0.5 shrink-0 text-amber-300"
                aria-hidden="true"
              />
              <span>{rule}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Frequently Asked Questions */}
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
