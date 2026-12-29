"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "../ScrollReveal";

import {
  Landmark, ArrowRight, Smartphone, ShieldCheck,
  Clock3, CheckCircle2, XCircle, ListChecks,
  ReceiptText, Wallet, FileText, LockKeyhole
} from "lucide-react";

const modes = [
  {
    name: "IMPS",
    full: "Immediate Payment Service",
    icon: Smartphone,
    processing: "Real-time processing",
    amount: "Up to ₹5 lakh under the NPCI limit, except SMS and IVR channels. Bank or provider limits may be lower.",
    usage: "Suitable for time-sensitive domestic transfers when supported by the bank.",
  },
  {
    name: "NEFT",
    full: "National Electronic Funds Transfer",
    icon: Landmark,
    processing: "Batch-based settlement",
    amount: "RBI does not impose a system-wide amount limit. Banks and payment providers may apply their own limits.",
    usage: "Suitable for routine bank transfers and scheduled personal or business payments.",
  },
  {
    name: "RTGS",
    full: "Real Time Gross Settlement",
    icon: Wallet,
    processing: "Individual real-time settlement",
    amount: "Minimum ₹2 lakh. RBI does not impose an upper system-level limit.",
    usage: "Designed primarily for high-value bank transfers and settlements.",
  }
];

const steps = [
  [Landmark, "Choose a Transfer Mode", "Select an available IMPS, NEFT or RTGS option according to your requirements."],
  [FileText, "Enter Beneficiary Details", "Provide the recipient account number, IFSC and other requested information."],
  [ShieldCheck, "Review and Authorize", "Check the recipient, transfer amount and applicable charges before approval."],
  [ReceiptText, "Track the Transfer", "Review the transaction status and retain the available reference number."]
];

const faqs = [
  [
    "Can a completed transfer be reversed?",
    "Contact your bank or payment provider immediately if incorrect details were used. Recovery is not guaranteed."
  ],
  [
    "Does the recipient need to use the same payment application?",
    "A domestic bank-account transfer is directed to an eligible receiving bank account. The recipient generally does not need the same application."
  ],
  [
    "What is the difference between an account number and IFSC?",
    "The account number identifies an account, while IFSC identifies the participating bank branch for relevant electronic transfers."
  ],
  [
    "Can I use these transfer methods internationally?",
    "This guide covers domestic bank transfers in India. International remittances use separate arrangements and requirements."
  ]
];

function Heading({ children }) {
  return (
    <h2 className="text-2xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-3xl">
      {children}
    </h2>
  );
}

export default function BankTransferExperience() {

  const [selected, setSelected] = useState(0);
  const mode = modes[selected];

  return (
    <div className="mt-12 space-y-8 text-[#0C3D4C]">

      {/* Introduction */}

      <section className="grid items-center gap-8 rounded-[28px] border border-[#dcebed] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2">

        <ScrollReveal direction="left">

          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#e3f4f7] text-[#026381]">
            <Landmark size={30} />
          </span>

          <div className="mt-5">
            <Heading>Bank-to-Bank Transfers in India</Heading>
          </div>

          <p className="mt-5 text-base leading-8 text-slate-600">
            Electronic bank transfers allow individuals and businesses to move
            money between eligible bank accounts using payment networks such as
            IMPS, NEFT and RTGS.
          </p>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            The right transfer method depends on the amount, processing
            requirements and available bank or payment-provider options.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">

            <div className="rounded-xl bg-[#eef8fa] p-5">
              <Smartphone className="mb-3 text-[#026381]" />
              <h3 className="font-bold">Personal Transfers</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Transfer funds for family needs, rent or everyday obligations.
              </p>
            </div>

            <div className="rounded-xl bg-[#f0f8ec] p-5">
              <Wallet className="mb-3 text-[#65ae31]" />
              <h3 className="font-bold">Business Payments</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Manage eligible supplier invoices and business settlements.
              </p>
            </div>

          </div>

        </ScrollReveal>

        <ScrollReveal direction="right">

          <figure className="overflow-hidden rounded-2xl border border-[#dcebed] shadow-lg">

            <div className="relative aspect-[4/3] overflow-hidden">

              <Image
                src="/bank-transfer/digital-banking.jpg"
                alt="Person using a smartphone for digital payment beside a laptop"
                fill
                sizes="(max-width: 1024px) 90vw, 600px"
                className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:scale-105"
              />

            </div>

            <figcaption className="p-3 text-xs text-slate-500">
              Illustrative digital payment photograph.{" "}
              <a className="underline" href="https://www.pexels.com/photo/a-person-holding-black-android-smartphone-7793102/">
                Yan Krukau / Pexels
              </a>
            </figcaption>

          </figure>

        </ScrollReveal>

      </section>

      {/* Interactive transfer mode comparison */}

      <section className="rounded-[28px] border border-[#dcebed] bg-[#EFF3ED] p-6 sm:p-10">

        <ScrollReveal>

          <Heading>Choose the Right Transfer Method</Heading>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            Select a payment network to understand its processing method,
            amount requirements and typical use.
          </p>

        </ScrollReveal>

        <div className="mt-7 grid gap-3 sm:grid-cols-3">

          {modes.map((item, index) => {

            const Icon = item.icon;

            return (
              <button
                type="button"
                key={item.name}
                aria-pressed={selected === index}
                onClick={() => setSelected(index)}
                className={
                  "rounded-2xl border p-5 text-left transition-all duration-300 " +
                  (selected === index
                    ? "border-[#026381] bg-[#e7f6f8] shadow-md"
                    : "border-[#dcebed] bg-[#f8fbfc] hover:border-[#026381]")
                }
              >
                <Icon size={25} className="text-[#026381]" />

                <h3 className="mt-3 text-xl font-extrabold">
                  {item.name}
                </h3>

                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {item.full}
                </p>

                <p className="mt-3 text-xs font-semibold text-[#026381]">
                  {item.processing}
                </p>

              </button>
            );
          })}

        </div>

        <div className="mt-5 rounded-2xl border border-[#dcebed] bg-[#f4fafb] p-6">

          <h3 className="text-xl font-bold">
            {mode.name} Transfer Details
          </h3>

          <div className="mt-5 grid gap-4 md:grid-cols-2">

            <div className="rounded-xl bg-white p-4">

              <p className="text-sm font-bold">Amount Requirements</p>

              <p className="mt-2 text-sm leading-7 text-slate-600">
                {mode.amount}
              </p>

            </div>

            <div className="rounded-xl bg-white p-4">

              <p className="text-sm font-bold">When to Consider It</p>

              <p className="mt-2 text-sm leading-7 text-slate-600">
                {mode.usage}
              </p>

            </div>

          </div>

          <p className="mt-4 flex items-start gap-2 text-sm text-slate-600">
            <Clock3 size={19} className="shrink-0 text-[#026381]" />
            These payment networks operate around the clock, subject to bank
            and service availability.
          </p>

        </div>

      </section>

      {/* Transfer process */}

      <section className="rounded-[28px] bg-[#0C3D4C] p-6 text-white sm:p-10">

        <ScrollReveal>

          <h2 className="text-2xl font-extrabold sm:text-3xl">
            How a Bank Transfer Works
          </h2>

          <p className="mt-3 text-sm text-white/80">
            Review each stage before continuing with your transfer.
          </p>

        </ScrollReveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

          {steps.map(([Icon, title, text], index) => (

            <ScrollReveal key={title} delay={index * 0.08} className="h-full">

              <article className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1">

                <div className="flex items-center justify-between">

                  <Icon size={27} className="text-[#a6dc79]" />

                  <span className="text-xl font-bold text-[#a6dc79]">
                    0{index + 1}
                  </span>

                </div>

                <h3 className="mt-5 text-lg font-bold">{title}</h3>

                <p className="mt-3 text-sm leading-7 text-white/80">
                  {text}
                </p>

              </article>

            </ScrollReveal>

          ))}

        </div>

      </section>

      {/* Beneficiary verification */}

      <section className="rounded-[28px] border border-[#dcebed] bg-white p-6 sm:p-10">

        <Heading>Check Beneficiary Details Before Sending</Heading>

        <div className="mt-7 grid gap-4 sm:grid-cols-2">

          {[
            ["Account Number", "Compare the account number with details provided directly by the intended recipient."],
            ["IFSC Code", "Confirm the correct branch code using official bank information."],
            ["Beneficiary Identity", "Review the account holder name using the available verification facility."],
            ["Banking Credentials", "Never disclose your OTP, banking password or payment PIN."]
          ].map(([title, text]) => (

            <article key={title} className="flex gap-4 rounded-xl border border-[#dcebed] bg-[#f8fbfc] p-5">

              <ShieldCheck size={23} className="shrink-0 text-[#65ae31]" />

              <div>
                <h3 className="font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {text}
                </p>
              </div>

            </article>

          ))}

        </div>

      </section>

      {/* Business finance */}

      <section className="grid items-center gap-8 rounded-[28px] border border-[#dcebed] bg-white p-6 sm:p-10 lg:grid-cols-2">

        <ScrollReveal direction="left">

          <figure className="overflow-hidden rounded-2xl border border-[#dcebed]">

            <div className="relative aspect-[4/3] overflow-hidden">

              <Image
                src="/bank-transfer/business-finance.jpg"
                alt="Business professional reviewing financial records using a calculator"
                fill
                sizes="(max-width: 1024px) 90vw, 550px"
                className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:scale-105"
              />

            </div>

            <figcaption className="p-3 text-xs text-slate-500">
              <a className="underline" href="https://www.pexels.com/photo/a-man-using-a-calculator-8297126/">
                Mikhail Nilov / Pexels
              </a>
            </figcaption>

          </figure>

        </ScrollReveal>

        <ScrollReveal direction="right">

          <Heading>Manage Business Transfer Records</Heading>

          <p className="mt-4 text-sm leading-7 text-slate-600">
            Maintaining accurate payment records helps businesses reconcile
            outgoing transfers with invoices and financial accounts.
          </p>

          <div className="mt-6 space-y-4">

            {[
              ["Invoice Reconciliation", "Match outgoing payments with the relevant supplier or vendor invoice."],
              ["Payment Documentation", "Retain the transaction reference, date and transferred amount."],
              ["Account Review", "Compare completed transactions with bank statements and accounting records."]
            ].map(([title, text]) => (

              <div key={title} className="flex gap-3">

                <CheckCircle2 size={21} className="mt-1 shrink-0 text-[#65ae31]" />

                <div>
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {text}
                  </p>
                </div>

              </div>

            ))}

          </div>

        </ScrollReveal>

      </section>

      {/* Transaction status */}

      <section className="rounded-[28px] border border-[#dcebed] bg-white p-6 sm:p-10">

        <Heading>Bank Transfer Status and Reference Tracking</Heading>

        <div className="mt-7 grid gap-4 md:grid-cols-3">

          {[
            [CheckCircle2, "Successful", "Save the available receipt or reference and confirm the recipient has received the funds.", "bg-green-50 text-green-700"],
            [Clock3, "Pending", "Check the current status before retrying. Avoid creating duplicate transfers.", "bg-amber-50 text-amber-700"],
            [XCircle, "Failed", "Check whether the account was debited and contact your bank or payment provider regarding an unresolved debit.", "bg-red-50 text-red-700"]
          ].map(([Icon, title, text, color]) => (

            <article key={title} className={"rounded-2xl p-6 " + color}>

              <Icon size={27} />

              <h3 className="mt-4 text-lg font-bold">{title}</h3>

              <p className="mt-3 text-sm leading-7 text-slate-700">
                {text}
              </p>

            </article>

          ))}

        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#eef8fa] p-5">

          <p className="text-sm text-slate-600">
            Keep your UTR or applicable transaction reference ready when contacting support.
          </p>

          <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-[#026381] px-5 py-3 text-sm font-bold text-white hover:bg-[#0C3D4C]">
            Contact Support <ArrowRight size={17} />
          </Link>

        </div>

      </section>

      {/* Single FAQ section */}

      <section className="rounded-[28px] border border-[#dcebed] bg-white p-6 sm:p-10">

        <Heading>Bank Transfer FAQs</Heading>

        <div className="mt-6 space-y-3">

          {faqs.map(([q, a]) => (

            <details key={q} className="group rounded-xl border border-[#dcebed] bg-[#f8fbfc] p-5 transition-all hover:border-[#026381]">

              <summary className="cursor-pointer font-semibold">
                {q}
              </summary>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {a}
              </p>

            </details>

          ))}

        </div>

        <p className="mt-6 text-xs leading-6 text-slate-500">
          Official payment-network information:{" "}
          <a className="underline" href="https://www.npci.org.in/product/imps">NPCI IMPS</a>
          {" | "}
          <a className="underline" href="https://rbi.org.in/scripts/FAQDisplay.aspx?Id=60">RBI NEFT</a>
          {" | "}
          <a className="underline" href="https://rbi.org.in/SCRIPTs/FAQDisplay.aspx?Id=65">RBI RTGS</a>
        </p>

      </section>

    </div>
  );
}
