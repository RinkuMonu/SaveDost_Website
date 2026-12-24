"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Plane, Car, Laptop, ShoppingBag, CreditCard,
  ReceiptText, ShieldCheck, ArrowRight,
  ChevronDown, CheckCircle2, FileText,
  Wallet, Smartphone, AlertTriangle
} from "lucide-react";

import PaymentAppModal from "../../../components/payments/PaymentAppModal";

const categories = [
  {
    title: "Business travel",
    icon: Plane,
    text: "Plan approved accommodation, transport and other business-trip expenses.",
    color: "#086780"
  },
  {
    title: "Fuel and transport",
    icon: Car,
    text: "Organise vehicle fuel and permitted local travel expenses for field teams.",
    color: "#0799b9"
  },
  {
    title: "Software and subscriptions",
    icon: Laptop,
    text: "Review recurring software purchases and business subscription renewals.",
    color: "#55aaa5"
  },
  {
    title: "Office purchases",
    icon: ShoppingBag,
    text: "Budget for approved supplies, equipment and operational purchases.",
    color: "#87b85f"
  }
];

const workflow = [
  {
    title: "Set the spending purpose",
    text: "Define which purchases are permitted and who is responsible for approving them.",
    icon: FileText
  },
  {
    title: "Review available card controls",
    text: "Check the eligible spending limits and transaction settings offered by your card provider.",
    icon: CreditCard
  },
  {
    title: "Maintain purchase records",
    text: "Retain invoices and receipts with the business reason for each expense.",
    icon: ReceiptText
  },
  {
    title: "Reconcile expenses",
    text: "Match card transactions with approved purchases and investigate any differences.",
    icon: CheckCircle2
  }
];

const faqs = [
  [
    "What is a business expense card?",
    "An expense card is a payment instrument used for authorised business purchases. Its funding arrangements, eligibility and spending controls depend on the card programme."
  ],
  [
    "Which expenses can employees pay using an expense card?",
    "Permitted expenses may include business travel, fuel, software and office supplies, subject to the organisation's expense policy and applicable card restrictions."
  ],
  [
    "Can businesses set spending limits?",
    "Spending controls depend on the card programme and account permissions. Review available limit settings with the provider before assigning cards."
  ],
  [
    "Why should employees keep purchase receipts?",
    "Receipts help finance teams identify the business purpose, purchase amount and supporting documentation for each transaction."
  ],
  [
    "What should I do if an expense card is lost?",
    "Contact the card issuer immediately and use available blocking or freezing controls where supported. Review recent transactions for unfamiliar activity."
  ],
  [
    "Does this expense planner change card limits?",
    "No. The planner estimates business spending using the amounts entered on this page. It does not access an account or change card settings."
  ],
  [
    "How can I learn about FinUnique expense card availability?",
    "Contact FinUnique support for information about eligible services, account requirements and applicable terms."
  ]
];

const money = value =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR"
  }).format(value);

function parseAmount(value) {
  if (value === "") return 0;
  if (!/^\d+(\.\d{0,2})?$/.test(value)) return NaN;

  const number = Number(value);

  return Number.isFinite(number) &&
    Number.isSafeInteger(Math.round(number * 100))
    ? Math.round(number * 100) / 100
    : NaN;
}

export default function ExpenseCardsExperience() {
  const [amounts, setAmounts] = useState(["", "", "", ""]);
  const [budget, setBudget] = useState("");
  const [downloadOpen, setDownloadOpen] = useState(false);

  const values = amounts.map(parseAmount);
  const total = values.reduce((sum, value) => sum + value, 0);
  const target = parseAmount(budget);

  const valid = values.every(Number.isFinite) &&
    Number.isSafeInteger(Math.round(total * 100));

  const validTarget = Number.isFinite(target) && target > 0;
  const hasAmounts = amounts.some(value => value !== "");

  function updateAmount(index, value) {
    setAmounts(previous =>
      previous.map((item, i) => i === index ? value : item)
    );
  }

  function resetPlanner() {
    setAmounts(["", "", "", ""]);
    setBudget("");
  }

  return (
    <main className="bg-white text-[#0C3D4C]">

      {/* Photo-led Expense Cards hero */}
      <section className="relative isolate overflow-hidden bg-[#0C3D4C]">
        <Image
          src="/expense-cards/business-expenses-real.jpg"
          alt="A person reviewing purchase receipts and a payment card beside a laptop"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"/>

        <div className="absolute inset-0 bg-[#0C3D4C]/85 sm:bg-gradient-to-r sm:from-[#0C3D4C] sm:via-[#0C3D4C]/90 sm:to-[#0C3D4C]/15"/>

        <div className="relative mx-auto max-w-7xl px-6 py-20 text-white lg:px-12 lg:py-28">

          <div className="max-w-2xl">
            <h1 className="text-4xl font-extrabold leading-tight sm:text-6xl">
              Business Expense Cards & Spending Management
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-100">
              Organise everyday business purchases, establish clear
              spending guidelines and maintain better expense records
              across employee travel, subscriptions, transport and
              operational purchases.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#expense-planner"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-4 font-bold text-[#0C3D4C] hover:bg-[#e5f5f7]">
                Plan Business Expenses
                <ArrowRight size={19}/>
              </a>

              <button type="button"
                onClick={() => setDownloadOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-white/50 px-6 py-4 font-bold hover:bg-white/10">
                <Smartphone size={19}/>
                Download App
              </button>
            </div>
          </div>

          <p className="mt-12 text-xs text-white/80">
            Illustrative photograph; not a FinUnique-issued card.
          </p>
        </div>
      </section>

      {/* Expense category strip */}
      <section className="border-b border-[#dcebee] bg-[#f0f8fa]">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:px-12">

          {categories.map(({title, icon: Icon, text}) => (
            <article key={title}
              className="border-l-2 border-[#93c8d3] pl-5">

              <Icon size={27} className="text-[#087e9b]"/>

              <h2 className="mt-4 font-extrabold">{title}</h2>

              <p className="mt-2 text-sm leading-7 text-slate-600">
                {text}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Unique category budget planner */}
      <section id="expense-planner"
        className="mx-auto max-w-7xl scroll-mt-28 px-6 py-16 lg:px-12">

        <h2 className="text-3xl font-extrabold sm:text-4xl">
          Build Your Monthly Business Expense Budget
        </h2>

        <p className="mt-4 max-w-3xl leading-7 text-slate-600">
          Enter estimated monthly expenses by category to understand
          how your planned business spending is distributed.
        </p>

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.1fr_1fr]">

          <div className="rounded-3xl border border-[#d8e9ed] bg-[#f8fbfc] p-6 sm:p-8">

            <h3 className="text-xl font-extrabold">
              Monthly expense estimates
            </h3>

            <div className="mt-6 grid gap-5">
              {categories.map(({title, icon: Icon}, index) => (
                <div key={title}>
                  <label htmlFor={`expense-${index}`}
                    className="flex items-center gap-2 text-sm font-bold">
                    <Icon size={18} className="text-[#0789a6]"/>
                    {title}
                  </label>

                  <div className="relative mt-2">
                    <span className="absolute left-4 top-3.5 text-slate-500">
                      ₹
                    </span>

                    <input
                      id={`expense-${index}`}
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="0.00"
                      value={amounts[index]}
                      onChange={event => updateAmount(index, event.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-9 pr-4 outline-[#0789a6]"/>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-[#dcebee] pt-5">
              <label htmlFor="expense-target"
                className="text-sm font-bold">
                Monthly budget target (optional)
              </label>

              <input
                id="expense-target"
                type="number"
                min="0"
                step="0.01"
                value={budget}
                onChange={event => setBudget(event.target.value)}
                placeholder="Enter your budget in INR"
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-[#0789a6]"/>

              {budget !== "" && !validTarget && (
                <p className="mt-2 text-sm text-red-700">
                  Enter a valid positive budget amount.
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={resetPlanner}
              className="mt-6 rounded-xl border border-[#bfdce2] bg-white px-5 py-3 text-sm font-bold hover:bg-[#e5f5f7]">
              Reset Planner
            </button>
          </div>

          {/* Live breakdown */}
          <div className="rounded-3xl bg-[#0C3D4C] p-6 text-white shadow-lg sm:p-9">

            <Wallet size={32} className="text-[#a4e1ea]"/>

            <p className="mt-6 text-sm text-slate-200">
              Estimated monthly spending
            </p>

            <p aria-live="polite"
              className="mt-2 break-words text-4xl font-extrabold">
              {valid && hasAmounts ? money(total) : "—"}
            </p>

            {!valid && (
              <p className="mt-3 text-sm text-amber-200">
                Enter valid non-negative amounts with up to two decimal places.
              </p>
            )}

            <div className="mt-8 grid gap-6">
              {categories.map(({title, color}, index) => {
                const share =
                  valid && total > 0
                    ? values[index] / total * 100
                    : 0;

                return (
                  <div key={title}>

                    <div className="flex flex-wrap justify-between gap-2 text-sm">
                      <span>{title}</span>
                      <span className="font-bold">
                        {valid ? money(values[index]) : "—"}
                      </span>
                    </div>

                    <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/15">
                      <div
                        style={{
                          width: `${share}%`,
                          backgroundColor: color
                        }}
                        className="h-full rounded-full transition-all duration-700 motion-reduce:transition-none"/>
                    </div>

                    <p className="mt-1 text-right text-xs text-slate-300">
                      {Math.round(share)}%
                    </p>
                  </div>
                );
              })}
            </div>

            {valid && validTarget && (
              <div aria-live="polite"
                className="mt-7 rounded-xl bg-white/10 p-4">

                <p className="text-sm">
                  {total <= target
                    ? "Remaining planned budget"
                    : "Amount above planned budget"}
                </p>

                <p className="mt-2 break-words text-xl font-extrabold">
                  {money(Math.abs(target - total))}
                </p>
              </div>
            )}

            <p className="mt-7 text-xs leading-6 text-slate-300">
              Planning estimate only. This tool does not access card
              balances, change limits or initiate payments.
            </p>
          </div>
        </div>
      </section>

      {/* Expense management timeline */}
      <section className="bg-[#edf7f9]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-2 lg:px-12">

          <div>
            <h2 className="text-3xl font-extrabold">
              From Purchase Approval to Expense Reconciliation
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Managing business expenditure requires more than making
              a card payment. An organised review process helps teams
              connect spending with its intended purpose and accounting records.
            </p>

            <div className="mt-7 rounded-2xl border border-[#d5e8ec] bg-white p-6">
              <ReceiptText size={30} className="text-[#0789a6]"/>

              <h3 className="mt-4 font-extrabold">
                Keep supporting documents together
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Store the invoice or receipt, payment reference,
                purchase date and business purpose using your
                organisation&apos;s approved expense process.
              </p>
            </div>
          </div>

          <div className="ml-4 border-l-2 border-[#a4ced7]">
            {workflow.map(({title, text, icon: Icon}) => (
              <article key={title}
                className="relative pb-9 pl-9 last:pb-0">

                <div className="absolute -left-5 top-0 flex h-10 w-10 items-center justify-center rounded-full border-4 border-[#edf7f9] bg-[#086780] text-white">
                  <Icon size={18}/>
                </div>

                <h3 className="font-extrabold">{title}</h3>

                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>


      {/* Expense payment comparison */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-12">

        <h2 className="text-3xl font-extrabold">
          Expense Cards vs Employee Reimbursements
        </h2>

        <p className="mt-4 max-w-3xl leading-8 text-slate-600">
          Businesses can manage approved employee expenses through
          different payment arrangements. The appropriate approach
          depends on the purchase, internal approval process and
          available payment options.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">

          <article className="rounded-3xl border border-[#cce5ea] bg-[#edf7f9] p-8">

            <CreditCard size={32} className="text-[#0789a6]"/>

            <h3 className="mt-5 text-xl font-extrabold">
              Business Expense Cards
            </h3>

            <p className="mt-4 leading-7 text-slate-600">
              Suitable for organisations that prefer designated payment
              instruments for authorised business purchases, subject to
              their card programme and internal spending policy.
            </p>

            <ul className="mt-5 grid gap-3 text-sm leading-7">
              <li>• Organise frequently occurring business purchases.</li>
              <li>• Separate approved business expenses from personal spending.</li>
              <li>• Review transactions against departmental budgets.</li>
              <li>• Apply available card controls where supported.</li>
            </ul>
          </article>

          <article className="rounded-3xl border border-[#dcebee] bg-white p-8">

            <ReceiptText size={32} className="text-[#0789a6]"/>

            <h3 className="mt-5 text-xl font-extrabold">
              Employee Reimbursements
            </h3>

            <p className="mt-4 leading-7 text-slate-600">
              Employees initially pay an approved expense using their
              own funds and submit supporting documents for reimbursement
              according to the organisation&apos;s policy.
            </p>

            <ul className="mt-5 grid gap-3 text-sm leading-7">
              <li>• Useful for occasional employee-paid purchases.</li>
              <li>• Requires expense claims and supporting receipts.</li>
              <li>• Finance teams review reimbursement eligibility.</li>
              <li>• Payment follows the applicable approval process.</li>
            </ul>
          </article>

        </div>
      </section>

      {/* Card transaction guidance */}
      <section className="border-y border-[#dcebee] bg-[#f4fafb]">

        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">

          <h2 className="text-3xl font-extrabold">
            Understand Your Card Transaction Status
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-slate-600">
            Review transaction information carefully before recording
            business expenses. Exact transaction labels may vary
            depending on the card provider.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {[
              ["Completed", "emerald", "Match the transaction amount with the purchase receipt and approved expense record."],
              ["Pending", "amber", "Review the existing transaction before making another payment for the same purchase."],
              ["Declined", "rose", "Check the reported reason and contact the card provider if further clarification is needed."],
              ["Refunded", "blue", "Match the refund reference with the original purchase and update the expense record."]
            ].map(([title, color, text]) => (

              <article key={title}
                className="rounded-2xl border border-[#dcebee] bg-white p-6 transition motion-safe:hover:-translate-y-1 hover:shadow-md">

                <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
                  color === "emerald" ? "bg-emerald-100 text-emerald-800" :
                  color === "amber" ? "bg-amber-100 text-amber-800" :
                  color === "rose" ? "bg-rose-100 text-rose-800" :
                  "bg-blue-100 text-blue-800"
                }`}>
                  {title}
                </span>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {text}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-5">

            <p className="text-sm font-medium">
              Need assistance with an unfamiliar card transaction?
            </p>

            <Link href="/contact"
              className="rounded-xl bg-[#086780] px-5 py-3 text-sm font-bold text-white hover:bg-[#0C3D4C]">
              Contact Support
            </Link>
          </div>
        </div>
      </section>

      {/* Card security */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-12">

        <div className="grid gap-8 rounded-3xl border border-[#dcebee] p-7 lg:grid-cols-[1fr_1.3fr] lg:p-10">

          <div>
            <ShieldCheck size={38} className="text-[#0789a6]"/>

            <h2 className="mt-5 text-3xl font-extrabold">
              Responsible Card Usage
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Protect card credentials and follow approved business
              spending procedures when making purchases.
            </p>
          </div>

          <ul className="grid gap-4">
            {[
              "Never disclose your card PIN, CVV or OTP to another person.",
              "Avoid entering card details on unfamiliar payment websites.",
              "Review card transactions regularly for unrecognised purchases.",
              "Report a lost card or suspected fraud to the issuer immediately."
            ].map(item => (
              <li key={item}
                className="flex items-start gap-3 rounded-xl bg-[#f0f8fa] p-4 text-sm leading-6">
                <CheckCircle2 size={20}
                  className="mt-0.5 shrink-0 text-[#0789a6]"/>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ section */}
      <section className="bg-[#f4fafb]">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-16 lg:grid-cols-[1fr_2fr] lg:px-12">

          <h2 className="text-3xl font-extrabold">
            Frequently Asked Questions About Expense Cards
          </h2>

          <div className="grid gap-3">
            {faqs.map(([question, answer]) => (
              <details key={question}
                className="group rounded-xl border border-[#dcebee] bg-white p-5">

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
        </div>
      </section>

      {/* Final app and support CTA */}
      <section className="bg-[#0C3D4C] text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-6 py-12 lg:flex-row lg:items-center lg:px-12">

          <div>
            <h2 className="text-2xl font-extrabold">
              Explore FinUnique Business Expense Services
            </h2>

            <p className="mt-3 max-w-xl leading-7 text-slate-200">
              Contact our team to learn about available expense card
              services, eligibility and account requirements.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/contact"
              className="rounded-xl bg-white px-6 py-3 font-bold text-[#0C3D4C] hover:bg-[#e7f5f7]">
              Contact Support
            </Link>

            <button type="button"
              onClick={() => setDownloadOpen(true)}
              className="rounded-xl border border-white/40 px-6 py-3 font-bold hover:bg-white/10">
              Download App
            </button>
          </div>
        </div>
      </section>

      <PaymentAppModal
        open={downloadOpen}
        onClose={() => setDownloadOpen(false)}
        service="Expense Cards"
      />

    </main>
  );
}
