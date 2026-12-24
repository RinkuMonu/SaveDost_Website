"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeIndianRupee,
  Building2,
  CalendarCheck2,
  CreditCard,
  Landmark,
  ShieldCheck,
} from "lucide-react";

const guides = [
  {
    id: "loan-emi",
    title: "Loan EMI",
    icon: BadgeIndianRupee,
    description:
      "Prepare for your next loan instalment by checking your repayment schedule and the amount requested by your lender.",
    checklist: [
      "Check your lender and loan account reference.",
      "Review the instalment amount and due date.",
      "Verify the details displayed before continuing.",
    ],
    record:
      "Keep the payment reference with your loan repayment records.",
    button: "Continue to Loan EMI",
  },
  {
    id: "credit-card-bill",
    title: "Credit Card Bill",
    icon: CreditCard,
    description:
      "Review your latest credit card statement so that you can identify the correct account, billed amount and payment due date.",
    checklist: [
      "Identify the correct card issuer.",
      "Review your latest billing statement.",
      "Check the amount before authorising payment.",
    ],
    record:
      "Retain the confirmation and check the updated account status with your issuer.",
    button: "Continue to Credit Card Bill",
  },
  {
    id: "insurance",
    title: "Insurance Premium",
    icon: ShieldCheck,
    description:
      "Use your policy documents or renewal notice to identify the insurance premium you intend to pay.",
    checklist: [
      "Confirm the insurer and policy number.",
      "Review the premium amount and renewal period.",
      "Check the displayed policy information.",
    ],
    record:
      "Keep the receipt with your insurance policy documents.",
    button: "Continue to Insurance Premium",
  },
  {
    id: "nps",
    title: "NPS Contribution",
    icon: Landmark,
    description:
      "Prepare your pension contribution details and review the applicable provider instructions before proceeding.",
    checklist: [
      "Check your registered PRAN and account information.",
      "Review the contribution details and amount.",
      "Confirm the information before submitting.",
    ],
    record:
      "Retain the contribution reference for your personal records.",
    button: "Explore NPS Contribution",
  },
  {
    id: "recurring-deposit",
    title: "Recurring Deposit",
    icon: CalendarCheck2,
    description:
      "Identify the deposit account and instalment you intend to pay using the information provided by your deposit institution.",
    checklist: [
      "Check your institution and deposit account details.",
      "Review the instalment amount and payment date.",
      "Verify the information in the selected payment flow.",
    ],
    record:
      "Keep the confirmation alongside your deposit records.",
    button: "Explore Recurring Deposit",
  },
  {
    id: "rental-payment",
    title: "Rental Payment",
    icon: Building2,
    description:
      "Review your rental agreement and recipient information before initiating a rental payment.",
    checklist: [
      "Confirm the recipient and rental period.",
      "Review the agreed rental amount.",
      "Check all payment details before continuing.",
    ],
    record:
      "Save the confirmation for the relevant rental month.",
    button: "Continue to Rental Payment",
  },
];

export default function FinancialPaymentGuide() {
  const [selected, setSelected] = useState("loan-emi");
  const [checked, setChecked] = useState({});

  const active = guides.find((item) => item.id === selected);
  const ActiveIcon = active.icon;

  const completed = checked[selected] || [];
  const percentage = Math.round(
    (completed.length / active.checklist.length) * 100
  );

  function toggleCheck(index) {
    setChecked((previous) => {
      const current = previous[selected] || [];

      return {
        ...previous,
        [selected]: current.includes(index)
          ? current.filter((item) => item !== index)
          : [...current, index],
      };
    });
  }

  function resetChecklist() {
    setChecked((previous) => ({
      ...previous,
      [selected]: [],
    }));
  }

  return (
    <section
      id="financial-payment-guide"
      className="scroll-mt-28 bg-[#f1f8fa] px-5 py-12 sm:px-8 lg:py-16"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0c3d4c] sm:text-4xl">
            Prepare for your next payment
          </h2>

          <p className="mt-3 text-base leading-7 text-slate-600">
            Select a financial service to understand what you need
            to check before continuing.
          </p>
        </div>

        <div className="mt-9 overflow-hidden rounded-3xl border border-[#d7e9ed] bg-white shadow-sm">

          <div className="grid lg:grid-cols-[300px_1fr]">

            <div className="border-b border-[#d7e9ed] bg-[#f8fcfd] p-4 sm:p-6 lg:border-r lg:border-b-0">

              <h3 className="mb-4 text-sm font-bold text-[#0c3d4c]">
                Select your payment
              </h3>

              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">

                {guides.map(({ id, title, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={selected === id}
                    onClick={() => setSelected(id)}
                    className={
                      "flex min-h-14 items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0289ad] " +
                      (selected === id
                        ? "bg-[#026381] text-white shadow-sm"
                        : "border border-[#e1edef] bg-white text-[#0c3d4c] hover:border-[#0289ad] hover:bg-[#eaf6f7]")
                    }
                  >
                    <Icon size={20} className="shrink-0" />
                    <span>{title}</span>
                  </button>
                ))}

              </div>
            </div>

            <div className="p-5 sm:p-8 lg:p-10">

              <div className="flex items-center gap-4">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#e4f5f7] text-[#026381]">
                  <ActiveIcon size={29} />
                </span>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0289ad]">
                    Payment preparation
                  </p>

                  <h3 className="mt-1 text-2xl font-extrabold text-[#0c3d4c] sm:text-3xl">
                    {active.title}
                  </h3>
                </div>
              </div>

              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">
                {active.description}
              </p>

              <div className="mt-7 rounded-2xl border border-[#dcebed] bg-[#f8fcfd] p-5">

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h4 className="font-bold text-[#0c3d4c]">
                    Your payment checklist
                  </h4>

                  <span
                    aria-live="polite"
                    className="text-xs font-semibold text-[#026381]"
                  >
                    {completed.length} of {active.checklist.length} checked
                  </span>
                </div>

                <div
                  role="progressbar"
                  aria-label="Checklist completion"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={percentage}
                  className="mt-4 h-2.5 overflow-hidden rounded-full bg-[#dcebed]"
                >
                  <div
                    className="h-full rounded-full bg-[#0289ad] transition-all duration-300"
                    style={{ width: percentage + "%" }}
                  />
                </div>

                <div className="mt-5 space-y-3">

                  {active.checklist.map((item, index) => (
                    <label
                      key={selected + index}
                      className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#e2edef] bg-white p-3.5 text-sm leading-6 text-slate-700 hover:border-[#94cad4]"
                    >
                      <input
                        type="checkbox"
                        checked={completed.includes(index)}
                        onChange={() => toggleCheck(index)}
                        className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[#026381]"
                      />

                      <span>{item}</span>
                    </label>
                  ))}

                </div>

                <button
                  type="button"
                  onClick={resetChecklist}
                  className="mt-4 text-sm font-semibold text-[#026381] underline underline-offset-4 hover:text-[#0c3d4c]"
                >
                  Reset checklist
                </button>

              </div>

              <div className="mt-5 rounded-xl bg-[#eaf7f8] p-4">
                <p className="text-sm font-bold text-[#0c3d4c]">
                  Keep your payment records organised
                </p>

                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {active.record}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">

                <Link
                  href={"/service-payment/" + selected}
                  className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0c3d4c]"
                >
                  {active.button}
                  <ArrowRight size={18} className="transition group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/contact"
                  className="text-sm font-semibold text-[#026381] hover:underline"
                >
                  Need help?
                </Link>

              </div>

              <p className="mt-4 text-xs leading-5 text-slate-500">
                This checklist is for preparation only and does not initiate
                or confirm a payment.
              </p>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
