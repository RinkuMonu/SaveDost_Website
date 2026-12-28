
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Smartphone, Landmark, UserRound, ArrowRight,
  ArrowLeft, ShieldCheck, CheckCircle2, Clock,
  AlertTriangle, ChevronDown, Home, HeartHandshake,
  ReceiptText, Wallet, Building2, RefreshCw,
  BadgeCheck, CircleDollarSign, Users, LockKeyhole
} from "lucide-react";
import PaymentAppModal from "../../../components/payments/PaymentAppModal";

const methods = [
  {
    name: "IMPS",
    title: "Immediate Payment Service",
    description:
      "A real-time electronic fund transfer system available through participating financial institutions.",
    requirements:
      "For account-based transfers, check the recipient account number and IFSC."
  },
  {
    name: "NEFT",
    title: "National Electronic Funds Transfer",
    description:
      "An electronic bank transfer system that processes transactions in scheduled settlement batches.",
    requirements:
      "Keep the recipient name, bank account number and branch IFSC available."
  },
  {
    name: "UPI",
    title: "Unified Payments Interface",
    description:
      "A digital payment system for transferring funds between eligible bank accounts using supported UPI applications.",
    requirements:
      "Check the recipient UPI ID or other supported payment identifier."
  }
];

const questions = [
  [
    "What is Domestic Money Transfer?",
    "Domestic Money Transfer refers to sending money to a recipient within India using an eligible payment service. Available methods depend on the account and payment provider."
  ],
  [
    "What information is required for a bank transfer?",
    "Account-based transfers commonly require the recipient name, account number and IFSC. Additional information may be required by the payment provider."
  ],
  [
    "How are IMPS, NEFT and UPI different?",
    "IMPS and UPI support real-time payments, while NEFT processes transfers through settlement batches. Available options, limits and charges depend on the applicable service."
  ],
  [
    "Can I cancel money sent to the wrong account?",
    "A completed transfer may not be reversible. Contact your bank or payment provider immediately and retain your transaction reference."
  ],
  [
    "What if money is debited but the transfer is pending?",
    "Review the transaction status and contact the payment provider if necessary. Avoid repeating the payment before understanding the original transaction outcome."
  ],
  [
    "Where can I review transfer charges and limits?",
    "Check the applicable payment information and account conditions before authorising a transfer."
  ],
  [
    "Does this website checklist send money?",
    "No. The checklist helps you prepare for a transfer. Actual payment authorisation must take place through an eligible payment service."
  ]
];

const imageStyle =
  "h-full w-full object-cover transition-transform duration-700 group-hover:scale-105";

export default function DomesticTransferExperience() {
  const [method, setMethod] = useState("IMPS");
  const [step, setStep] = useState(1);
  const [checked, setChecked] = useState([]);
  const [downloadOpen, setDownloadOpen] = useState(false);

  const selected = methods.find(item => item.name === method);

  const checklist = [
    "I have confirmed the intended recipient.",
    method === "UPI"
      ? "I have checked the recipient UPI details."
      : "I have checked the account number and IFSC.",
    "I have reviewed the intended amount and applicable charges.",
    "I will authorise the payment only through an official payment service."
  ];

  function toggle(index) {
    setChecked(previous =>
      previous.includes(index)
        ? previous.filter(item => item !== index)
        : [...previous, index]
    );
  }

  function resetGuide() {
    setStep(1);
    setChecked([]);
    setMethod("IMPS");
  }

  return (
    <main className="bg-white text-[#0C3D4C]">

      {/* HERO SECTION */}
      <section className="overflow-hidden bg-[#0C3D4C] text-white">
        <div className="mx-auto max-w-6xl px-6 py-16 text-center lg:py-24">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#9adce5]">
            Domestic Money Transfer
          </p>

          <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-extrabold leading-tight sm:text-6xl">
            Send Money Across India,
            One Transfer at a Time
          </h1>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-200">
            Support your family, manage personal payments and send funds
            to intended recipients. Understand your transfer options,
            review payment details and stay informed about transaction outcomes.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setDownloadOpen(true)}
              className="rounded-xl bg-white px-7 py-4 font-bold text-[#0C3D4C] hover:bg-[#e7f5f7]"
            >
              Get the FinUnique App
            </button>

            <a
              href="#transfer-guide"
              className="rounded-xl border border-white/40 px-7 py-4 font-bold hover:bg-white/10"
            >
              Prepare a Transfer
            </a>
          </div>

          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-3 items-center gap-3 sm:gap-8">
            {[
              [Smartphone, "Sender"],
              [Landmark, "Payment network"],
              [UserRound, "Recipient"]
            ].map(([Icon, label], index) => (
              <div
                key={label}
                className="relative rounded-2xl border border-white/20 bg-white/10 px-2 py-6 sm:p-8"
              >
                <Icon className="mx-auto text-[#a4e1ea]" size={33} />
                <p className="mt-4 text-xs font-bold sm:text-base">{label}</p>

                {index < 2 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="absolute -right-5 top-1/3 z-10 hidden text-[#a4e1ea] sm:block"
                    size={28}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRANSFER GUIDE */}
      <section
        id="transfer-guide"
        className="mx-auto max-w-6xl scroll-mt-28 px-6 py-16 lg:py-20"
      >
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.5fr]">

          <div>
            <h2 className="text-3xl font-extrabold">
              Prepare Your Money Transfer
            </h2>

            <p className="mt-4 leading-8 text-slate-600">
              Work through this short guide before initiating a transfer.
              No bank details, OTPs or personal information are collected here.
            </p>

            <div className="mt-8 grid gap-4">
              {[
                "Understand the transfer method",
                "Review the recipient details",
                "Continue to the official app"
              ].map((title, index) => (
                <div key={title} className="flex items-center gap-3">
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-bold ${step >= index + 1
                    ? "bg-[#086780] text-white"
                    : "bg-[#e8f5f7] text-[#0C3D4C]"
                    }`}>
                    {step > index + 1
                      ? <CheckCircle2 size={20} />
                      : index + 1}
                  </span>
                  <p className="font-bold">{title}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#d7e9ed] bg-[#f4fafb] p-6 shadow-sm sm:p-9">
            <p className="text-sm font-bold text-[#087e9b]">
              Step {step} of 3
            </p>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#d6e9ed]">
              <div
                style={{ width: `${step / 3 * 100}%` }}
                className="h-full rounded-full bg-[#0789a6] transition-all"
              />
            </div>

            {step === 1 && (
              <div className="mt-6">
                <h3 className="text-xl font-extrabold">
                  Choose a method to explore
                </h3>

                <div className="mt-5 grid grid-cols-3 gap-2">
                  {methods.map(item => (
                    <button
                      key={item.name}
                      type="button"
                      aria-pressed={item.name === method}
                      onClick={() => {
                        setMethod(item.name);
                        setChecked([]);
                      }}
                      className={`rounded-xl border p-3 font-bold transition ${item.name === method
                        ? "border-[#086780] bg-[#086780] text-white"
                        : "border-[#d7e9ed] bg-white hover:bg-[#e8f5f7]"
                        }`}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>

                <article className="mt-5 rounded-xl bg-white p-5">
                  <h4 className="font-extrabold">{selected.title}</h4>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {selected.description}
                  </p>
                  <p className="mt-3 text-sm font-medium">
                    {selected.requirements}
                  </p>
                </article>

                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0C3D4C] p-4 font-bold text-white hover:bg-[#086780]"
                >
                  Continue <ArrowRight size={18} />
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="mt-6">
                <h3 className="text-xl font-extrabold">
                  Review your {method} preparation
                </h3>

                <div className="mt-5 grid gap-3">
                  {checklist.map((item, index) => (
                    <label
                      key={item}
                      className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#deedef] bg-white p-4"
                    >
                      <input
                        type="checkbox"
                        checked={checked.includes(index)}
                        onChange={() => toggle(index)}
                        className="mt-1 h-4 w-4 shrink-0 accent-[#086780]"
                      />
                      <span className="text-sm leading-6">{item}</span>
                    </label>
                  ))}
                </div>

                <p aria-live="polite" className="mt-4 text-sm text-slate-600">
                  {checked.length} of {checklist.length} preparation checks completed
                </p>

                <div className="mt-6 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="rounded-xl border border-[#c9dfe4] bg-white px-4 font-bold"
                  >
                    <ArrowLeft size={20} />
                    <span className="sr-only">Back</span>
                  </button>

                  <button
                    type="button"
                    disabled={checked.length !== checklist.length}
                    onClick={() => setStep(3)}
                    className="flex-1 rounded-xl bg-[#0C3D4C] p-4 font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Review Preparation
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="mt-7">
                <CheckCircle2 size={42} className="text-emerald-700" />

                <h3 className="mt-4 text-2xl font-extrabold">
                  Preparation Checklist Complete
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  You have completed the preparation guide.
                  This does not verify a bank account or create a transaction.
                  Review available payment services in the official app.
                </p>

                <button
                  type="button"
                  onClick={() => setDownloadOpen(true)}
                  className="mt-6 w-full rounded-xl bg-[#086780] p-4 font-bold text-white"
                >
                  Download FinUnique App
                </button>

                <button
                  type="button"
                  onClick={resetGuide}
                  className="mt-3 w-full rounded-xl border border-[#c9dfe4] bg-white p-3 font-bold"
                >
                  Start Again
                </button>
              </div>
            )}
          </div>
        </div>

        <p className="mt-6 text-xs leading-6 text-slate-500">
          The methods above describe general payment systems.
          Availability, limits and fees depend on the enabled service
          and account conditions.
        </p>
      </section>

      {/* EVERYDAY TRANSFERS */}
      <section className="bg-[#eaf6f8]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:px-12">

          <Image
            src="/dmt/domestic-transfer-real.jpg"
            width={1200}
            height={800}
            alt="Man at home using a smartphone"
            className="h-auto w-full rounded-3xl object-cover shadow-md"
          />

          <div>
            <h2 className="text-3xl font-extrabold">
              Money Transfers for Everyday Needs
            </h2>

            <div className="mt-7 grid gap-7">
              {[
                [Home, "Family and household support", "Send funds for everyday household expenses and family needs. Confirm the intended recipient and retain the payment reference."],
                [HeartHandshake, "Personal reimbursements", "Return shared expenses to friends or relatives after agreeing on the correct amount."],
                [ReceiptText, "Individual service payments", "Keep a record when paying an eligible service provider, and match the transfer with the relevant invoice or agreement."]
              ].map(([Icon, title, description]) => (
                <article key={title} className="flex gap-4">
                  <Icon size={25} className="mt-1 shrink-0 text-[#0789a6]" />
                  <div>
                    <h3 className="font-extrabold">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TRANSACTION OUTCOMES */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-extrabold">
          What to Do After Sending Money
        </h2>

        <div className="mt-8 divide-y divide-[#dcebee] border-y border-[#dcebee]">
          {[
            [CheckCircle2, "Successful transfer", "Keep the final transaction reference and confirm receipt with the intended recipient when necessary."],
            [Clock, "Pending transaction", "Check the status through your payment provider before initiating another transfer."],
            [AlertTriangle, "Failed or disputed payment", "Retain the transaction reference, contact the provider and review the debit or reversal information."]
          ].map(([Icon, title, description]) => (
            <article key={title} className="grid gap-3 py-6 sm:grid-cols-[1fr_2fr]">
              <h3 className="flex items-center gap-3 font-extrabold">
                <Icon size={23} className="text-[#0789a6]" />
                {title}
              </h3>
              <p className="leading-7 text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* NEW SECTION 1 - UNDERSTANDING TRANSFERS */}
      <section className="overflow-hidden bg-[#f4fafb]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-12 lg:py-24">

          <div className="group relative overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85"
              alt="Person making a digital payment using a smartphone"
              className={`${imageStyle} min-h-[320px]`}
              loading="lazy"
            />
            <div className="absolute bottom-5 left-5 rounded-xl bg-white/95 px-5 py-3 text-sm font-bold text-[#0C3D4C]">
              Digital Payment Experience
            </div>
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-[.18em] text-[#0789a6]">
              Know the Process
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
              Understanding How Domestic Money Transfers Work
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Sending money within India involves a sender, a selected payment
              method and an intended recipient. Digital banking networks help
              eligible users initiate electronic fund transfers through
              participating financial institutions.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Before confirming a payment, review the recipient information,
              amount and payment details. The transaction is then handled
              according to the rules and processing arrangements of the
              selected payment system.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#d9eaed] bg-white p-5">
                <Smartphone className="text-[#0789a6]" size={27} />
                <h3 className="mt-3 font-extrabold">Digital initiation</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Start through an eligible banking or payment application.
                </p>
              </div>

              <div className="rounded-2xl border border-[#d9eaed] bg-white p-5">
                <Landmark className="text-[#0789a6]" size={27} />
                <h3 className="mt-3 font-extrabold">Bank processing</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  The selected payment network processes the authorised request.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* NEW SECTION 2 - TRANSFER JOURNEY */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12 lg:py-24">

          <div className="grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">

            <div>
              <span className="text-xs font-bold uppercase tracking-[.18em] text-[#0789a6]">
                Simple Payment Journey
              </span>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
                From Your Account to the Intended Recipient
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                A well-prepared transfer starts with accurate information.
                Understanding each stage can help you avoid common mistakes
                and make more informed payment decisions.
              </p>

              <div className="mt-8 space-y-6">
                {[
                  ["01", "Choose a payment method", "Review available methods such as IMPS, NEFT or UPI."],
                  ["02", "Verify recipient information", "Carefully check the beneficiary details before proceeding."],
                  ["03", "Review and authorise", "Confirm the amount and applicable charges through your payment provider."],
                  ["04", "Track transaction status", "Keep the transaction reference and check the final payment status."]
                ].map(([number, title, description]) => (
                  <div key={number} className="flex gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#e8f5f7] font-extrabold text-[#087e9b]">
                      {number}
                    </span>

                    <div>
                      <h3 className="font-extrabold">{title}</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-600">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-3xl">
              <img
                src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=85"
                alt="Digital payment and financial transaction using a card"
                className={`${imageStyle} min-h-[450px]`}
                loading="lazy"
              />
            </div>

          </div>
        </div>
      </section>

      {/* NEW SECTION 3 - SMART TRANSFER TIPS */}
      <section className="bg-[#0C3D4C] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-12 lg:py-24">

          <div className="group relative overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85"
              alt="Person working with digital technology"
              className={`${imageStyle} min-h-[350px]`}
              loading="lazy"
            />
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-[.18em] text-[#9adce5]">
              Better Payment Habits
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
              Smart Tips for Hassle-Free Money Transfers
            </h2>

            <p className="mt-5 leading-8 text-slate-200">
              A little attention before making a payment can help prevent
              avoidable errors. Follow these practical habits whenever
              you transfer money digitally.
            </p>

            <div className="mt-8 space-y-5">
              {[
                [BadgeCheck, "Double-check beneficiary details", "Verify the recipient's name and payment identifier before confirming."],
                [LockKeyhole, "Keep confidential details private", "Never disclose your OTP, UPI PIN or banking password to anyone."],
                [CircleDollarSign, "Review the payment amount", "Check the amount and applicable fees before authorising a transaction."],
                [ReceiptText, "Keep transaction records", "Save the reference number and confirmation details for future reference."]
              ].map(([Icon, title, description]) => (
                <div key={title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#9adce5]">
                    <Icon size={23} />
                  </span>

                  <div>
                    <h3 className="font-extrabold">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-300">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* NEW SECTION 4 - TRANSFER METHOD COMPARISON */}
      <section className="overflow-hidden bg-[#f4fafb]">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12 lg:py-24">

          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>
              <span className="text-xs font-bold uppercase tracking-[.18em] text-[#0789a6]">
                Explore Payment Options
              </span>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
                Know Your Transfer Better: IMPS, NEFT and UPI
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                Different payment methods are designed for different
                transaction requirements. Understanding their basic
                features can help you select an appropriate option
                through your participating bank or payment provider.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  {
                    title: "IMPS",
                    subtitle: "Immediate electronic transfers",
                    description: "Designed for real-time interbank fund transfers through participating institutions."
                  },
                  {
                    title: "NEFT",
                    subtitle: "Scheduled settlement processing",
                    description: "Transfers are processed through the NEFT settlement system."
                  },
                  {
                    title: "UPI",
                    subtitle: "Convenient mobile payments",
                    description: "Supports eligible account-to-account payments using UPI-enabled applications."
                  }
                ].map(item => (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-[#d8e9ec] bg-white p-5 transition hover:border-[#0789a6]"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-extrabold">{item.title}</h3>
                        <p className="mt-1 text-sm font-semibold text-[#0789a6]">
                          {item.subtitle}
                        </p>
                      </div>

                      <ArrowRight className="shrink-0 text-[#0789a6]" />
                    </div>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>

              <p className="mt-5 text-xs leading-6 text-slate-500">
                Actual availability, transaction limits, fees and processing
                conditions depend on the payment provider and applicable rules.
              </p>
            </div>

            <div className="group relative overflow-hidden rounded-3xl">
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85"
                alt="Person using digital payment technology on a smartphone"
                className={`${imageStyle} min-h-[500px]`}
                loading="lazy"
              />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/95 p-5 text-[#0C3D4C]">
                <p className="font-extrabold">
                  Choose an appropriate payment method
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Understand the features before authorising your transfer.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FRAUD AWARENESS */}
      <section className="mx-auto max-w-6xl px-6 pb-12 pt-16">
        <div className="rounded-3xl border border-[#cbe4e9] bg-[#f4fafb] p-7 sm:p-10">
          <ShieldCheck size={32} className="text-[#086780]" />

          <h2 className="mt-4 text-2xl font-extrabold">
            Protect Yourself Against Payment Fraud
          </h2>

          <ul className="mt-6 grid gap-4 text-sm leading-7 sm:grid-cols-2">
            {[
              "Never share your UPI PIN, OTP or banking passwords.",
              "Do not enter a UPI PIN to receive money.",
              "Avoid unknown payment links and unexpected collect requests.",
              "If you suspect fraud, contact your bank or provider immediately."
            ].map(item => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2
                  size={18}
                  className="mt-1 shrink-0 text-[#0789a6]"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="text-3xl font-extrabold">
          Domestic Money Transfer FAQs
        </h2>

        <div className="mt-7 divide-y divide-[#dcebee]">
          {questions.map(([question, answer]) => (
            <details key={question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                {question}
                <ChevronDown
                  size={20}
                  className="shrink-0 transition group-open:rotate-180"
                />
              </summary>

              <p className="mt-4 text-sm leading-7 text-slate-600">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* SUPPORT */}
      <section className="border-t border-[#dcebee] bg-[#eaf6f8] px-6 py-14 text-center">
        <h2 className="text-3xl font-extrabold">
          Need Help With a Money Transfer?
        </h2>

        <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
          Explore available FinUnique services or contact support for
          assistance with payment-related questions.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setDownloadOpen(true)}
            className="rounded-xl bg-[#086780] px-6 py-3 font-bold text-white hover:bg-[#0C3D4C]"
          >
            Download App
          </button>

          <Link
            href="/contact"
            className="rounded-xl border border-[#b9dce3] bg-white px-6 py-3 font-bold"
          >
            Contact Support
          </Link>

          <Link
            href="/refund-policy"
            className="rounded-xl border border-[#b9dce3] bg-white px-6 py-3 font-bold"
          >
            Refund Policy
          </Link>
        </div>
      </section>

      <PaymentAppModal
        open={downloadOpen}
        onClose={() => setDownloadOpen(false)}
        service="Domestic Money Transfer"
      />

    </main>
  );
}
