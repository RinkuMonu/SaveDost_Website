"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Smartphone, Landmark, UserRound, ArrowRight,
  ArrowLeft, ShieldCheck, CheckCircle2, Clock,
  AlertTriangle, ChevronDown, Home, HeartHandshake,
  ReceiptText
} from "lucide-react";
import PaymentAppModal from "../../../components/payments/PaymentAppModal";

const methods = [
  {
    name: "IMPS",
    title: "Immediate Payment Service",
    description: "A real-time electronic fund transfer system available through participating financial institutions.",
    requirements: "For account-based transfers, check the recipient account number and IFSC."
  },
  {
    name: "NEFT",
    title: "National Electronic Funds Transfer",
    description: "An electronic bank transfer system that processes transactions in scheduled settlement batches.",
    requirements: "Keep the recipient name, bank account number and branch IFSC available."
  },
  {
    name: "UPI",
    title: "Unified Payments Interface",
    description: "A digital payment system for transferring funds between eligible bank accounts using supported UPI applications.",
    requirements: "Check the recipient UPI ID or other supported payment identifier."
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

      {/* Distinct transfer journey hero */}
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
            <button type="button"
              onClick={() => setDownloadOpen(true)}
              className="rounded-xl bg-white px-7 py-4 font-bold text-[#0C3D4C] hover:bg-[#e7f5f7]">
              Get the FinUnique App
            </button>

            <a href="#transfer-guide"
              className="rounded-xl border border-white/40 px-7 py-4 font-bold hover:bg-white/10">
              Prepare a Transfer
            </a>
          </div>

          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-3 items-center gap-3 sm:gap-8">
            {[
              [Smartphone, "Sender"],
              [Landmark, "Payment network"],
              [UserRound, "Recipient"]
            ].map(([Icon, label], index) => (
              <div key={label}
                className="relative rounded-2xl border border-white/20 bg-white/10 px-2 py-6 sm:p-8">
                <Icon className="mx-auto text-[#a4e1ea]" size={33}/>
                <p className="mt-4 text-xs font-bold sm:text-base">
                  {label}
                </p>

                {index < 2 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="absolute -right-5 top-1/3 z-10 hidden text-[#a4e1ea] motion-safe:animate-pulse sm:block"
                    size={28}/>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive transfer preparation */}
      <section id="transfer-guide"
        className="mx-auto max-w-6xl scroll-mt-28 px-6 py-16 lg:py-20">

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
                <div key={title}
                  className="flex items-center gap-3">
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-bold ${
                    step >= index + 1
                      ? "bg-[#086780] text-white"
                      : "bg-[#e8f5f7] text-[#0C3D4C]"
                  }`}>
                    {step > index + 1
                      ? <CheckCircle2 size={20}/>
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
                className="h-full rounded-full bg-[#0789a6] transition-all duration-300 motion-reduce:transition-none"/>
            </div>

            {step === 1 && (
              <div className="mt-6">
                <h3 className="text-xl font-extrabold">
                  Choose a method to explore
                </h3>

                <div className="mt-5 grid grid-cols-3 gap-2">
                  {methods.map(item => (
                    <button key={item.name}
                      type="button"
                      aria-pressed={item.name === method}
                      onClick={() => {
                        setMethod(item.name);
                        setChecked([]);
                      }}
                      className={`rounded-xl border p-3 font-bold transition ${
                        item.name === method
                          ? "border-[#086780] bg-[#086780] text-white"
                          : "border-[#d7e9ed] bg-white hover:bg-[#e8f5f7]"
                      }`}>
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

                <button type="button"
                  onClick={() => setStep(2)}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0C3D4C] p-4 font-bold text-white hover:bg-[#086780]">
                  Continue <ArrowRight size={18}/>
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
                    <label key={item}
                      className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#deedef] bg-white p-4">

                      <input
                        type="checkbox"
                        checked={checked.includes(index)}
                        onChange={() => toggle(index)}
                        className="mt-1 h-4 w-4 shrink-0 accent-[#086780]"/>

                      <span className="text-sm leading-6">{item}</span>
                    </label>
                  ))}
                </div>

                <p aria-live="polite" className="mt-4 text-sm text-slate-600">
                  {checked.length} of {checklist.length} preparation checks completed
                </p>

                <div className="mt-6 flex gap-3">
                  <button type="button"
                    onClick={() => setStep(1)}
                    className="rounded-xl border border-[#c9dfe4] bg-white px-4 font-bold">
                    <ArrowLeft size={20}/>
                    <span className="sr-only">Back</span>
                  </button>

                  <button type="button"
                    disabled={checked.length !== checklist.length}
                    onClick={() => setStep(3)}
                    className="flex-1 rounded-xl bg-[#0C3D4C] p-4 font-bold text-white disabled:cursor-not-allowed disabled:opacity-40">
                    Review Preparation
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="mt-7">
                <CheckCircle2 size={42} className="text-emerald-700"/>

                <h3 className="mt-4 text-2xl font-extrabold">
                  Preparation Checklist Complete
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  You have completed the preparation guide.
                  This does not verify a bank account or create a transaction.
                  Review available payment services in the official app.
                </p>

                <button type="button"
                  onClick={() => setDownloadOpen(true)}
                  className="mt-6 w-full rounded-xl bg-[#086780] p-4 font-bold text-white">
                  Download FinUnique App
                </button>

                <button type="button"
                  onClick={resetGuide}
                  className="mt-3 w-full rounded-xl border border-[#c9dfe4] bg-white p-3 font-bold">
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

      {/* Real lifestyle photograph and use cases */}
      <section className="bg-[#eaf6f8]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:px-12">

          <Image
            src="/dmt/domestic-transfer-real.jpg"
            width={1200}
            height={800}
            alt="Man at home using a smartphone"
            className="h-auto w-full rounded-3xl object-cover shadow-md"/>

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
                  <Icon size={25} className="mt-1 shrink-0 text-[#0789a6]"/>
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

      {/* Transaction outcome guidance */}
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
            <article key={title}
              className="grid gap-3 py-6 sm:grid-cols-[1fr_2fr]">
              <h3 className="flex items-center gap-3 font-extrabold">
                <Icon size={23} className="text-[#0789a6]"/>
                {title}
              </h3>
              <p className="leading-7 text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Fraud awareness */}
      <section className="mx-auto max-w-6xl px-6 pb-12">
        <div className="rounded-3xl border border-[#cbe4e9] bg-[#f4fafb] p-7 sm:p-10">
          <ShieldCheck size={32} className="text-[#086780]"/>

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
                <CheckCircle2 size={18} className="mt-1 shrink-0 text-[#0789a6]"/>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Single FAQ section */}
      <section className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="text-3xl font-extrabold">
          Domestic Money Transfer FAQs
        </h2>

        <div className="mt-7 divide-y divide-[#dcebee]">
          {questions.map(([question, answer]) => (
            <details key={question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                {question}
                <ChevronDown size={20}
                  className="shrink-0 transition group-open:rotate-180"/>
              </summary>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Support and app download */}
      <section className="border-t border-[#dcebee] bg-[#eaf6f8] px-6 py-14 text-center">
        <h2 className="text-3xl font-extrabold">
          Need Help With a Money Transfer?
        </h2>

        <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
          Explore available FinUnique services or contact support for
          assistance with payment-related questions.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button type="button"
            onClick={() => setDownloadOpen(true)}
            className="rounded-xl bg-[#086780] px-6 py-3 font-bold text-white hover:bg-[#0C3D4C]">
            Download App
          </button>

          <Link href="/contact"
            className="rounded-xl border border-[#b9dce3] bg-white px-6 py-3 font-bold">
            Contact Support
          </Link>

          <Link href="/refund-policy"
            className="rounded-xl border border-[#b9dce3] bg-white px-6 py-3 font-bold">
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
