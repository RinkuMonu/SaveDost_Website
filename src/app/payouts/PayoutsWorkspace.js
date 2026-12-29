"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Users, Building2, Briefcase, RefreshCcw,
  ArrowRight, CheckCircle2, CalendarDays,
  Calculator, FileText, ShieldCheck,
  Clock, Smartphone, ChevronDown
} from "lucide-react";
import PaymentAppModal from "../../../components/payments/PaymentAppModal";

const workflows = [
  {
    title: "Salary payouts",
    icon: Users,
    heading: "Prepare your next payroll cycle",
    description: "Organise employee payments using approved net salary amounts and payroll records. Preparing the payment list in advance helps finance teams review payroll obligations before funds are transferred.",
    points: [
      "Match employee details with approved payroll records",
      "Review salary amounts for the relevant pay period",
      "Confirm the planned salary payment date",
      "Record individual payment references"
    ]
  },
  {
    title: "Vendor payments",
    icon: Building2,
    heading: "Keep supplier payments organised",
    description: "Connect each supplier payment to an approved invoice. Group invoices by due date and keep supporting records available so your team can identify outstanding obligations.",
    points: [
      "Review invoice numbers and outstanding amounts",
      "Confirm supplier bank details independently",
      "Check payment terms and due dates",
      "Match settlement records with invoices"
    ]
  },
  {
    title: "Partner payouts",
    icon: Briefcase,
    heading: "Manage partner and contractor settlements",
    description: "Prepare payments for completed work, approved commissions and agreed business settlements. Use supporting work records to identify what each recipient is being paid for.",
    points: [
      "Review approved commission or work statements",
      "Confirm agreed payment amounts",
      "Separate disputed or unapproved payments",
      "Maintain recipient-wise settlement records"
    ]
  },
  {
    title: "Customer refunds",
    icon: RefreshCcw,
    heading: "Organise approved customer reimbursements",
    description: "Before issuing a reimbursement, review the original purchase, refund eligibility and the amount approved for return. Keep the refund reference linked to the original transaction.",
    points: [
      "Identify the original payment reference",
      "Review applicable refund conditions",
      "Check for previously issued reimbursements",
      "Record the final refund outcome"
    ]
  }
];

const modes = [
  {
    title: "Single payout",
    icon: ArrowRight,
    text: "Prepare an individual payment for a supplier, contractor or other approved recipient."
  },
  {
    title: "Bulk payouts",
    icon: Users,
    text: "Organise multiple recipient payments together and review the complete batch before submission."
  },
  {
    title: "Scheduled payouts",
    icon: CalendarDays,
    text: "Plan upcoming payment obligations around payroll cycles, invoice deadlines and recurring settlements."
  }
];

const faqs = [
  [
    "What is a business payout?",
    "A business payout is an outgoing payment made to an employee, supplier, contractor, partner or another eligible recipient. It differs from collections, which involve receiving money."
  ],
  [
    "Can businesses prepare multiple salary payments together?",
    "Bulk payout workflows help organise multiple recipient payments in a single batch. Check whether batch payments are enabled for your account before submitting payroll."
  ],
  [
    "What should I review before a scheduled payout?",
    "Review the recipient details, approved amount, payment date, available funding and applicable service conditions before the scheduled execution."
  ],
  [
    "What should I do when a payout is pending?",
    "Check the existing transaction status and contact support if needed. Avoid immediately repeating the payment, as the original transaction may still be processing."
  ],
  [
    "How do I reconcile business payouts?",
    "Match the approved payment amount, recipient details and transaction reference with your payroll, invoice or accounting records. Investigate any differences before closing the record."
  ],
  [
    "Does the payout calculator transfer money?",
    "No. The calculator is a planning tool only. It estimates the total amount for equal payments and does not submit transactions or include applicable charges."
  ],
  [
    "Where can I check payout availability and charges?",
    "Review the options and applicable terms available through your FinUnique account or contact support before initiating a payment."
  ]
];

export default function PayoutsWorkspace() {
  const [active, setActive] = useState(0);
  const [count, setCount] = useState("");
  const [amount, setAmount] = useState("");
  const [downloadOpen, setDownloadOpen] = useState(false);

  const selected = workflows[active];
  const recipientCount = Number(count);
  const paymentAmount = Number(amount);
  const total = recipientCount * paymentAmount;

  const valid =
    Number.isSafeInteger(recipientCount) &&
    recipientCount > 0 &&
    Number.isFinite(paymentAmount) &&
    paymentAmount > 0 &&
    Number.isFinite(total);

  const formatted = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR"
  }).format(valid ? total : 0);

  return (
    <main className="bg-[#f2f9fa] text-[#0C3D4C]">

      {/* Unique payout hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 lg:grid-cols-2 lg:px-12 lg:py-20">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-[#0789a6]">
            Business payouts
          </p>

          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
            Manage Business Payouts with Better Control
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">
            From monthly employee salaries to supplier invoices and
            partner settlements, organise outgoing business payments
            with clear preparation, payment references and reconciliation.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#payout-workflows"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0C3D4C] px-6 py-3.5 font-bold text-white transition hover:bg-[#086780]">
              Explore Payouts <ArrowRight size={18}/>
            </a>

            <button type="button"
              onClick={() => setDownloadOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#b8dce3] bg-white px-6 py-3.5 font-bold transition hover:bg-[#e5f5f7]">
              <Smartphone size={18}/> Download App
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-[28px] bg-white shadow-xl">
          <Image
            src="/payouts/payroll-planning.jpg"
            alt="Accountant reviewing business payment documents and calculating expenses"
            width={1200}
            height={800}
            priority
            className="h-auto w-full object-cover"
          />
          <div className="flex items-center gap-3 p-5">
            <CalendarDays className="text-[#0789a6]" size={25}/>
            <p className="font-bold">
              Plan payroll, supplier payments and settlements.
            </p>
          </div>
        </div>
      </section>

      {/* Payout models */}
      <section className="border-y border-[#dbecef] bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-9 md:grid-cols-3 lg:px-12">
          {modes.map(({ title, icon: Icon, text }) => (
            <div key={title} className="flex items-start gap-4">
              <div className="rounded-xl bg-[#e7f5f7] p-3">
                <Icon size={23}/>
              </div>
              <div>
                <h2 className="font-extrabold">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive payout workflows */}
      <section id="payout-workflows"
        className="mx-auto max-w-7xl scroll-mt-28 px-6 py-16 lg:px-12">

        <h2 className="text-3xl font-extrabold">
          Choose Your Payout Workflow
        </h2>

        <p className="mt-3 text-slate-600">
          Explore the preparation required for different business payments.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_2fr]">

          <div className="grid gap-3">
            {workflows.map(({ title, icon: Icon }, index) => (
              <button
                key={title}
                type="button"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
                className={`flex items-center justify-between rounded-2xl border p-5 text-left font-bold transition motion-safe:hover:translate-x-1 ${
                  active === index
                    ? "border-[#086780] bg-[#086780] text-white"
                    : "border-[#dcebee] bg-white hover:bg-[#e7f5f7]"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon size={21}/> {title}
                </span>
                <ArrowRight size={18}/>
              </button>
            ))}
          </div>

          <article key={active}
            className="rounded-3xl border border-[#dcebee] bg-white p-7 shadow-sm sm:p-10">

            <h3 className="text-2xl font-extrabold">
              {selected.heading}
            </h3>

            <p className="mt-4 leading-8 text-slate-600">
              {selected.description}
            </p>

            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {selected.points.map(point => (
                <li key={point} className="flex gap-2 text-sm leading-6">
                  <CheckCircle2 size={19}
                    className="mt-0.5 shrink-0 text-[#168b75]"/>
                  {point}
                </li>
              ))}
            </ul>

            <a href="#payout-calculator"
              className="mt-8 inline-flex items-center gap-2 font-bold text-[#087e9b]">
              Estimate payout amount <ArrowRight size={17}/>
            </a>
          </article>
        </div>
      </section>

      {/* Functional calculation section */}
      <section id="payout-calculator"
        className="scroll-mt-28 bg-[#0C3D4C] text-white">

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:px-12">
          <div>
            <Calculator size={35} className="text-[#9ce1da]"/>

            <h2 className="mt-5 text-3xl font-extrabold">
              Business Payout Budget Calculator
            </h2>

            <p className="mt-5 leading-8 text-slate-200">
              Estimate the amount required for a group of recipients
              receiving equal payments. Use this estimate when preparing
              payroll, incentives or other business disbursements.
            </p>

            <p className="mt-4 text-sm leading-6 text-slate-300">
              This tool does not initiate a payment, collect bank details
              or calculate transaction charges.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-6 text-[#0C3D4C] sm:p-8">
            <label htmlFor="payout-count" className="block text-sm font-bold">
              Number of recipients
            </label>

            <input id="payout-count"
              type="number" min="1" step="1"
              value={count}
              onChange={e => setCount(e.target.value)}
              placeholder="Enter number of recipients"
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-[#0789a6]"/>

            <label htmlFor="payout-amount"
              className="mt-5 block text-sm font-bold">
              Amount per recipient (INR)
            </label>

            <input id="payout-amount"
              type="number" min="0.01" step="0.01"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              placeholder="Enter payout amount"
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-[#0789a6]"/>

            <div aria-live="polite"
              className="mt-6 rounded-2xl bg-[#e7f5f7] p-5">
              <p className="text-sm">Estimated total payout</p>
              <p className="mt-2 break-words text-3xl font-extrabold">
                {valid ? formatted : "—"}
              </p>
              {!valid && (count !== "" || amount !== "") && (
                <p className="mt-2 text-sm text-slate-600">
                  Enter a positive whole recipient count and a valid amount.
                </p>
              )}
            </div>

            <button type="button"
              onClick={() => { setCount(""); setAmount(""); }}
              className="mt-5 rounded-xl border border-[#c5dce1] px-5 py-2.5 text-sm font-bold hover:bg-[#e7f5f7]">
              Reset Calculator
            </button>
          </div>
        </div>
      </section>

      {/* Operational workflow */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
        <h2 className="text-3xl font-extrabold">
          From Payment Preparation to Reconciliation
        </h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [FileText, "Prepare payment records", "Gather approved invoices, salary records or settlement statements."],
            [ShieldCheck, "Review payment details", "Check recipient information, funding and applicable payment conditions."],
            [Clock, "Monitor the outcome", "Review the transaction status after submitting an eligible payment."],
            [CheckCircle2, "Reconcile your records", "Match transaction references and amounts with your accounting records."]
          ].map(([Icon, title, description], index) => (
            <article key={title}
              className="rounded-2xl border border-[#dcebee] bg-white p-6">
              <Icon size={27} className="text-[#0789a6]"/>
              <p className="mt-4 text-xs font-bold text-[#0789a6]">
                STEP 0{index + 1}
              </p>
              <h3 className="mt-2 font-extrabold">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Status and reconciliation */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
          <h2 className="text-3xl font-extrabold">
            Understanding Payout Statuses
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-slate-600">
            Review each transaction individually. Status labels and
            available information may vary by payment provider.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <article className="rounded-2xl border border-emerald-100 bg-emerald-50 p-6">
              <h3 className="font-bold text-emerald-800">Completed</h3>
              <p className="mt-3 text-sm leading-7">
                Review the final payment reference and update the
                corresponding accounting record.
              </p>
            </article>

            <article className="rounded-2xl border border-amber-100 bg-amber-50 p-6">
              <h3 className="font-bold text-amber-800">Pending</h3>
              <p className="mt-3 text-sm leading-7">
                Check the existing transaction before attempting another
                payment to the same recipient.
              </p>
            </article>

            <article className="rounded-2xl border border-rose-100 bg-rose-50 p-6">
              <h3 className="font-bold text-rose-800">Failed or reversed</h3>
              <p className="mt-3 text-sm leading-7">
                Review the reported reason and funding status before
                correcting information or retrying.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* One FAQ section only */}
      <section className="mx-auto max-w-5xl bg-[#EEF4F8] px-6 py-16">
        <h2 className="text-center text-3xl font-extrabold">
          Frequently Asked Questions About Payouts
        </h2>

        <div className="mt-8 grid gap-3">
          {faqs.map(([question, answer]) => (
            <details key={question}
              className="group rounded-2xl border border-[#dcebee] bg-white p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                {question}
                <ChevronDown size={19}
                  className="shrink-0 transition group-open:rotate-180"/>
              </summary>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Working support links */}
      <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-12">
        <div className="rounded-3xl bg-[#0C3D4C] p-8 text-white sm:p-12">
          <h2 className="text-2xl font-extrabold">
            Ready to Organise Your Business Payments?
          </h2>

          <p className="mt-4 leading-7 text-slate-200">
            Explore available services through FinUnique or contact
            our support team for assistance with payout-related questions.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button"
              onClick={() => setDownloadOpen(true)}
              className="rounded-xl bg-white px-6 py-3 font-bold text-[#0C3D4C] hover:bg-[#e7f5f7]">
              Download FinUnique App
            </button>

            <Link href="/contact"
              className="rounded-xl border border-white/40 px-6 py-3 font-bold hover:bg-white/10">
              Contact Support
            </Link>

            <Link href="/refund-policy"
              className="rounded-xl border border-white/40 px-6 py-3 font-bold hover:bg-white/10">
              Refund Policy
            </Link>
          </div>
        </div>
      </section>

      <PaymentAppModal
        open={downloadOpen}
        onClose={() => setDownloadOpen(false)}
        service="Payouts"
      />

    </main>
  );
}
