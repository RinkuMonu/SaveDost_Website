"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  FileText,
  Lightbulb,
  ReceiptText,
  ShieldCheck,
  Zap,
} from "lucide-react";

const billComponents = [
  {
    id: "energy",
    label: "Energy Charges",
    title: "Energy Usage and Applicable Tariff",
    desc: "Review the units recorded during the billing period and the applicable tariff. The calculation and slab structure depend on the provider and connection category.",
  },
  {
    id: "fixed",
    label: "Fixed & Demand",
    title: "Fixed and Connection-Based Charges",
    desc: "Some tariffs include fixed charges based on connection type, sanctioned load or demand, even when electricity usage is low.",
  },
  {
    id: "duties",
    label: "Taxes & Fuel Surcharge",
    title: "Duties, Surcharges and Adjustments",
    desc: "Review any electricity duty, fuel adjustment, subsidy, rebate or other charge listed by your provider. These amounts vary by tariff and location.",
  },
];

const billPhotos = {
  energy: {
    src: "/utility-bills/electricity/real/meter-reading.jpg",
    alt: "Electricity meters on an exterior wall"
  },
  fixed: {
    src: "/utility-bills/electricity/real/electrical-equipment.jpg",
    alt: "Electrician inspecting an electrical control panel"
  },
  duties: {
    src: "/utility-bills/electricity/real/bill-calculation.jpg",
    alt: "Calculator and financial documents on a desk"
  },
};

const electricityFaqs = [
  [
    "Where do I find my Consumer Number / CA Number?",
    "Check the top section of your printed or PDF electricity bill—most DISCOMs label it as Consumer Number, CA Number, Service Connection No., or IVRS ID.",
  ],
  [
    "How quickly does my electricity board update the paid status?",
    "Check the available payment confirmation and provider account. The time required to update the biller ledger varies.",
  ],
  [
    "What if my bill shows 'No Bill Due' or already paid?",
    "Check your previous receipt and the current bill on the provider account. A no-due message can also occur when a new bill is not yet available.",
  ],
  [
    "Can I pay a bill after the due date?",
    "Late-payment eligibility and charges depend on the provider. Review the current payable amount and the applicable due-date instructions.",
  ],
  [
    "What is the difference between Postpaid Electricity Bill and Prepaid Meter?",
    "Postpaid connections issue monthly/bi-monthly bills after usage, whereas smart prepaid meters require advance credit top-up before power units are consumed.",
  ],
  [
    "Where can I download my electricity payment receipt?",
    "Open Bill History to review available transaction records and receipt details.",
  ],
];

export default function ElectricityBillSectionGuide() {
  const [compIdx, setCompIdx] = useState(0);
  const activeComp = billComponents[compIdx];

  return (
    <div className="mt-10 space-y-7 sm:space-y-10">
      {/* 1. Warm Amber & Charcoal Power Hero */}
      <section className="overflow-hidden rounded-[28px] border border-amber-200 bg-[linear-gradient(125deg,#FFF9EB_0%,#FDE9BB_65%,#FFFDF7_100%)] shadow-sm">
        <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-white px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-amber-800 shadow-sm">
              <Zap size={14} className="text-amber-600" aria-hidden="true" />
              Electricity Bill Payments
            </span>
            <h2 className="mt-4 text-2xl font-extrabold leading-tight text-[#23303D] sm:text-4xl">
              Manage Your Electricity Bills with Clarity
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-700 sm:text-base">
              Select your electricity provider, enter the registered consumer number and review available bill details before paying. Keep track of the due date and payment reference.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/service-payment/bill-history"
                className="inline-flex items-center gap-2 rounded-xl bg-[#23303D] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#B45309]"
              >
                <ReceiptText size={14} aria-hidden="true" />
                View Bill History
              </Link>
              <a
                href="#electricity-bill-anatomy"
                className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-white px-5 py-3 text-sm font-bold text-[#23303D] transition hover:bg-amber-50"
              >
                Understand Your Bill
              </a>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-sm">
            <Image
              src="/utility-bills/electricity/real/household-bills.jpg"
              alt="Couple reviewing household bills at a kitchen table"
              fill
              sizes="(max-width: 1024px) 90vw, 480px"
              className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:scale-[1.03]"
            />
          </div>
        </div>
      </section>

      {/* Electricity bill breakdown */}
      <section
        id="electricity-bill-anatomy"
        className="scroll-mt-28 rounded-[28px] border border-amber-100 bg-white p-6 shadow-sm sm:p-10"
      >
        <h2 className="text-2xl font-extrabold text-[#23303D] sm:text-3xl">
          What Makes Up Your Electricity Bill?
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">
          Review common charges on your bill. The applicable rates and charge descriptions depend on your provider and tariff category.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {billComponents.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={compIdx === idx}
              aria-controls="electricity-charge-panel"
              onClick={() => setCompIdx(idx)}
              className={`min-h-[48px] rounded-xl border px-4 py-3 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] ${
                compIdx === idx
                  ? "border-[#B45309] bg-[#B45309] text-white"
                  : "border-amber-200 bg-amber-50 text-[#92400E] hover:bg-amber-100"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div
          id="electricity-charge-panel"
          aria-live="polite"
          className="mt-6 grid items-stretch gap-6 lg:grid-cols-2"
        >
          <div className="flex flex-col justify-center rounded-2xl border border-amber-100 bg-[#FFF8E8] p-6 sm:p-8">
            <Lightbulb size={27} className="text-[#B45309]" aria-hidden="true" />

            <h3 className="mt-4 text-xl font-extrabold text-[#23303D]">
              {activeComp.title}
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              {activeComp.desc}
            </p>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#f4f6f8]">
            <Image
              key={activeComp.id}
              src={billPhotos[activeComp.id].src}
              alt={billPhotos[activeComp.id].alt}
              fill
              sizes="(max-width: 1024px) 90vw, 520px"
              className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:scale-[1.03]"
            />
          </div>
        </div>
      </section>

      {/* Helpful bill comparison advice */}
      <section className="rounded-[28px] border border-[#F1DFC0] bg-[#FFFCF5] p-6 sm:p-10">

        <h2 className="text-2xl font-extrabold text-[#23303D] sm:text-3xl">
          Why Is Your Electricity Bill Different This Month?
        </h2>

        <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">
          Compare your current invoice with the previous billing cycle before assuming the extra amount is due to increased electricity use.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            [
              CalendarClock,
              "Billing period",
              "Compare the number of days covered by each invoice. A longer billing cycle can affect the total even when daily usage is similar."
            ],
            [
              Lightbulb,
              "Meter reading details",
              "Look at the previous and current readings, units billed and reading status. Ask the supplier about any unexpected or estimated reading."
            ],
            [
              FileText,
              "Previous dues and adjustments",
              "Review carried-forward balances, rebates, subsidies and other adjustments shown on the invoice before comparing the total."
            ],
          ].map(([Icon, title, desc]) => (
            <article
              key={title}
              className="h-full rounded-2xl border border-[#F0E2C8] bg-white p-6 transition-shadow hover:shadow-md"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-amber-100 text-[#B45309]">
                <Icon size={23} aria-hidden="true" />
              </span>

              <h3 className="mt-4 text-base font-extrabold text-[#23303D]">
                {title}
              </h3>

              <p className="mt-2 text-sm leading-7 text-slate-600">
                {desc}
              </p>
            </article>
          ))}
        </div>

      </section>

      {/* 3. 4-Step Bill Payment Flow */}
      <section className="rounded-[28px] bg-[#23303D] p-6 text-white sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-amber-300">
          Simple Process
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold sm:text-3xl">
          Pay Your Electricity Bill in 4 Steps
        </h2>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["01", "Choose State & Board", "Select your state and electricity distribution company (DISCOM)."],
            ["02", "Enter Consumer Number", "Provide your exact Consumer / CA / IVRS number from a past bill."],
            ["03", "Verify Fetched Bill", "Confirm customer name, bill date, due date, and payable amount."],
            ["04", "Pay & Save Receipt", "Complete payment and retain the available confirmation and reference from Bill History."],
          ].map(([step, title, desc]) => (
            <article key={step} className="rounded-2xl border border-white/10 bg-white/[0.06] p-5">
              <span className="text-xs font-black tracking-[0.16em] text-amber-300">
                STEP {step}
              </span>
              <h3 className="mt-2.5 text-base font-extrabold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-200">{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Due-Date Awareness & Receipts Split */}
      <section className="grid items-center gap-8 rounded-[28px] border border-amber-100 bg-[#FFF8E8] p-6 sm:p-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative aspect-[64/44] overflow-hidden rounded-2xl border border-amber-200 bg-white">
          <Image
            src="/utility-bills/electricity/real/payment-records.jpg"
            alt="Woman reviewing documents and using a laptop at home"
            fill
            sizes="(max-width: 1024px) 90vw, 480px"
            className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:scale-[1.03]"
          />
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2 text-[#B45309]">
            <CalendarClock size={18} aria-hidden="true" />
            <span className="text-xs font-extrabold uppercase tracking-[0.18em]">
              Due-Date Awareness &amp; Receipts
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-[#23303D]">
            Review Due Dates &amp; Payment Records
          </h2>
          <p className="text-sm leading-7 text-slate-600">
            Review the due date on your invoice and allow time for payment processing. Match the fetched account details with your bill, then keep the transaction reference for future queries.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              [Building2, "Verify the provider"],
              [FileText, "Retain payment records"],
              [Lightbulb, "Review metered usage"],
              [ShieldCheck, "Confirm account details"],
            ].map(([Icon, text]) => (
              <div
                key={text}
                className="flex items-center gap-2.5 rounded-xl border border-amber-200 bg-white px-3.5 py-2.5 text-xs font-bold text-[#23303D]"
              >
                <Icon size={15} className="shrink-0 text-[#B45309]" aria-hidden="true" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Frequently Asked Questions (Bottom) */}
      <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#B45309]">
          Electricity Bill Support
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold text-[#23303D]">
          Frequently Asked Questions
        </h2>
        <div className="mt-6 grid items-start gap-3 md:grid-cols-2">
          {electricityFaqs.map(([q, a]) => (
            <details
              key={q}
              className="group rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 open:border-amber-400 open:bg-white"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-extrabold text-[#23303D]">
                <span>{q}</span>
                <ChevronDown
                  size={16}
                  className="shrink-0 text-[#B45309] transition-transform group-open:rotate-180"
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
