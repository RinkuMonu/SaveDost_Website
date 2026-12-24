"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2, ShieldCheck, Clock,
  Smartphone, FileText, ArrowRight
} from "lucide-react";
import styles from "./DomesticMoneyTransferGuide.module.css";

const modes = [
  {
    name: "IMPS",
    fullName: "Immediate Payment Service",
    description: "IMPS is a real-time interbank transfer system available around the clock through participating institutions. It can be useful when funds need to reach an eligible bank account promptly.",
    details: [
      "Check the recipient account details.",
      "Review the transfer limit and applicable charges.",
      "Confirm the final transaction status."
    ],
    link: "https://www.npci.org.in/product/imps"
  },
  {
    name: "NEFT",
    fullName: "National Electronic Funds Transfer",
    description: "NEFT is operated by the Reserve Bank of India and processes transactions in half-hourly settlement batches throughout the day. It can be suitable for planned domestic bank transfers.",
    details: [
      "Confirm the beneficiary's bank and account number.",
      "Verify the branch IFSC.",
      "Retain the available transaction reference."
    ],
    link: "https://rbi.org.in/scripts/FAQDisplay.aspx?Id=60"
  },
  {
    name: "UPI",
    fullName: "Unified Payments Interface",
    description: "UPI enables eligible bank-to-bank payments through participating applications. The supported payment identifiers and authorisation process depend on the application and transaction type.",
    details: [
      "Verify the recipient's payment identifier.",
      "Review the recipient name and amount.",
      "Never share your UPI PIN."
    ],
    link: "https://www.npci.org.in/what-we-do/upi/faqs"
  }
];

const articles = [
  {
    title: "Domestic Money Transfers for Families",
    text: "Domestic transfers help people send financial support to family members living in different parts of India. Whether the money is intended for household expenses, education or everyday needs, confirming the recipient's account details before sending helps reduce avoidable errors."
  },
  {
    title: "Manage Business and Supplier Payments",
    text: "Business owners may use supported transfer methods to pay suppliers, service providers and contractors. Keep invoices and payment references together so that each transfer can be matched against the relevant business expense."
  },
  {
    title: "Understand Beneficiary Verification",
    text: "A beneficiary is the person or organisation receiving a transfer. Review the recipient's registered name, bank account identifier and other required details. Do not rely solely on forwarded screenshots or payment instructions received from unfamiliar contacts."
  },
  {
    title: "Bank Account Numbers and IFSC Codes",
    text: "When an account-based bank transfer requires an IFSC, verify it against reliable bank information. The IFSC identifies a participating branch. Check the account number independently and review any recipient information displayed during the transfer process."
  },
  {
    title: "Review Transfer Charges and Limits",
    text: "Available transfer methods, applicable fees and permitted amounts can vary according to the service provider, account eligibility and banking arrangements. Review the actual terms displayed by the authorised payment service before confirming a transaction."
  },
  {
    title: "Maintain Your Money Transfer Records",
    text: "Keep available transaction references, amounts, dates and relevant payment confirmations in a secure location. Organised records help households and businesses reconcile their transfers and provide useful information when contacting authorised support."
  }
];

const checklist = [
  "Confirm the recipient's identity.",
  "Verify the account number, IFSC or payment identifier.",
  "Check the transfer amount and applicable charges.",
  "Keep OTPs, passwords and payment PINs confidential.",
  "Review the final status and retain the available reference."
];

const questions = [
  [
    "Do I need to enter a UPI PIN to receive money?",
    "No. Entering a UPI PIN to authorise a payment is not required simply to receive money. Be cautious of messages requesting a PIN or QR scan to receive a reward or refund."
  ],
  [
    "What if the beneficiary changes their bank account?",
    "Confirm the updated account details directly with the recipient through a trusted communication channel before attempting another transfer."
  ],
  [
    "Are transfer fees the same for every payment method?",
    "Not necessarily. Review the applicable fees and service terms before authorisation, because they may vary according to the provider and transaction."
  ],
  [
    "Does the transfer mode selector initiate a payment?",
    "No. The selector provides educational information about payment systems. It does not access your bank account or initiate any transaction."
  ],
  [
    "What information should I retain for a support request?",
    "Keep the available transaction reference, date, amount and status. Share relevant details only through authorised support channels, without disclosing passwords, OTPs or PINs."
  ]
];

export default function DomesticMoneyTransferGuide() {
  const pathname = usePathname();
  const [active, setActive] = useState(0);
  const [completed, setCompleted] = useState([]);

  if (
    pathname !== "/money-transfer" &&
    pathname !== "/money-transfer/"
  ) return null;

  const selected = modes[active];

  return (
    <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">

      <div className="overflow-hidden rounded-[28px] border border-[#d9e9ec] bg-white shadow-sm">

        <section className="grid items-center gap-8 bg-[#eef8fa] px-6 py-12 sm:px-10 lg:grid-cols-2 lg:px-14">

          <div>
            <h2 className="text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              Domestic Money Transfer for Everyday Needs
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              From supporting family members to paying local suppliers,
              domestic bank transfers connect people and businesses across
              India through participating payment networks.
            </p>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              Understand supported payment methods, review beneficiary
              information and keep your transaction records organised
              before and after sending money.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#dmt-transfer-modes"
                className="rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white hover:bg-[#0C3D4C]"
              >
                Explore Transfer Modes
              </a>

              <a
                href="#dmt-checklist"
                className="rounded-xl border border-[#026381] bg-white px-5 py-3 text-sm font-bold text-[#026381]"
              >
                Transfer Checklist
              </a>
            </div>
          </div>

          <div className={`${styles.floating} relative aspect-[4/3] overflow-hidden rounded-2xl bg-white`}>
            <Image
              src="/dmt/Newdmt.png"
              alt="Domestic money transfer service illustration"
              fill
              sizes="(max-width: 768px) 90vw, 500px"
              className="object-contain p-5"
            />
          </div>

        </section>

        <section
          id="dmt-transfer-modes"
          className="scroll-mt-28 bg-white px-6 py-12 sm:px-10 lg:px-14"
        >

          <h2 className="text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
            Understand Different Money Transfer Methods
          </h2>

          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Explore the general characteristics of IMPS, NEFT and UPI.
            Availability on FinUnique depends on the active service and account eligibility.
          </p>

          <div className="mt-6 grid grid-cols-3 gap-3">
            {modes.map((mode, index) => (
              <button
                key={mode.name}
                type="button"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
                className={`rounded-xl border px-4 py-3 font-bold transition-colors ${
                  active === index
                    ? "border-[#026381] bg-[#026381] text-white"
                    : "border-[#d9e9ec] bg-[#f6fbfc] text-[#0C3D4C] hover:bg-[#dff3f7]"
                }`}
              >
                {mode.name}
              </button>
            ))}
          </div>

          <div
            key={selected.name}
            className={`${styles.fadeIn} mt-5 grid gap-6 rounded-2xl border border-[#d9e9ec] bg-[#eef8fa] p-6 lg:grid-cols-2`}
            aria-live="polite"
          >

            <div>
              <h3 className="text-xl font-extrabold text-[#0C3D4C]">
                {selected.fullName}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {selected.description}
              </p>

              <a
                href={selected.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#026381]"
              >
                Read official information
                <ArrowRight size={16} />
              </a>
            </div>

            <div className="rounded-2xl bg-white p-5">
              <h4 className="font-bold text-[#0C3D4C]">Before you transfer</h4>

              <ul className="mt-4 space-y-4">
                {selected.details.map(detail => (
                  <li key={detail} className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle2 size={18} className="shrink-0 text-green-600" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </section>

        <section className="bg-[#0C3D4C] px-6 py-12 text-white sm:px-10 lg:px-14">

          <h2 className="text-2xl font-extrabold sm:text-3xl">
            What to Do After Sending Money
          </h2>

          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: FileText,
                title: "Save Transaction Details",
                text: "Keep the available reference number, amount and transfer date for future enquiries."
              },
              {
                icon: Clock,
                title: "Review Payment Status",
                text: "Do not repeat a pending transfer until you understand its final status."
              },
              {
                icon: ShieldCheck,
                title: "Contact Authorised Support",
                text: "If the outcome remains unclear, contact the relevant bank or authorised support channel."
              }
            ].map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-white/15 bg-white/10 p-6">
                <Icon size={26} className="text-[#9de4ef]" />
                <h3 className="mt-4 font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/80">{text}</p>
              </article>
            ))}
          </div>

        </section>

        <section className="px-6 py-12 sm:px-10 lg:px-14">

          <h2 className="text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
            A Practical Guide to Domestic Money Transfers
          </h2>

          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {articles.map(item => (
              <article
                key={item.title}
                className="rounded-2xl border border-[#d9e9ec] bg-[#f7fbfc] p-6 transition-shadow hover:shadow-md"
              >
                <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.text}
                </p>
              </article>
            ))}
          </div>

        </section>

        <section
          id="dmt-checklist"
          className="scroll-mt-28 grid items-start gap-8 bg-[#eef8fa] px-6 py-12 sm:px-10 lg:grid-cols-2 lg:px-14"
        >

          <div>
            <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
              Money Transfer Safety Checklist
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              Review each important detail before authorising a payment.
              This checklist does not access your bank account or verify
              any actual beneficiary.
            </p>

            <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-2xl bg-white">
              <Image
                src="/about/dmt3d.png"
                alt="Money transfer illustration"
                fill
                sizes="(max-width: 768px) 90vw, 500px"
                className="object-contain p-5"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-[#d9e9ec] bg-white p-6">

            <p className="font-bold text-[#026381]" aria-live="polite">
              {completed.length} of {checklist.length} completed
            </p>

            <div
              role="progressbar"
              aria-label="Transfer checklist progress"
              aria-valuemin={0}
              aria-valuemax={checklist.length}
              aria-valuenow={completed.length}
              className="mt-3 h-3 overflow-hidden rounded-full bg-[#e1edef]"
            >
              <div
                className="h-full rounded-full bg-[#026381] transition-all"
                style={{ width: `${completed.length / checklist.length * 100}%` }}
              />
            </div>

            {checklist.map((item, index) => (
              <label key={item} className="flex cursor-pointer items-start gap-3 border-b border-slate-100 py-4 text-sm leading-6 text-slate-700">
                <input
                  type="checkbox"
                  checked={completed.includes(index)}
                  onChange={event => {
                    const checked = event.target.checked;
                    setCompleted(previous => checked
                      ? [...previous, index]
                      : previous.filter(value => value !== index));
                  }}
                  className="mt-1 h-4 w-4 accent-[#026381]"
                />

                {item}
              </label>
            ))}

            <button
              type="button"
              onClick={() => setCompleted([])}
              className="mt-5 rounded-lg border border-[#026381] px-4 py-2 text-sm font-bold text-[#026381]"
            >
              Reset Checklist
            </button>

          </div>

        </section>

        <section className="bg-white px-6 py-12 sm:px-10 lg:px-14">

          <div className="rounded-2xl border border-[#d9e9ec] bg-[#f6fbfc] p-6">
            <h2 className="flex items-center gap-3 text-xl font-extrabold text-[#0C3D4C]">
              <Smartphone size={25} />
              Stay Alert Against Payment Fraud
            </h2>

            <ul className="mt-5 list-disc space-y-3 pl-5 text-sm leading-7 text-slate-600">
              <li>Never share your OTP, password or payment PIN.</li>
              <li>Verify unexpected requests for money independently.</li>
              <li>Do not scan an unfamiliar QR code or authorise a payment to receive rewards.</li>
              <li>Contact your bank promptly if you notice an unauthorised transaction.</li>
            </ul>

            <a
              href="https://www.npci.org.in/fraud-awareness"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block text-sm font-bold text-[#026381]"
            >
              Read NPCI fraud awareness guidance
            </a>
          </div>

        </section>

        <section className="border-t border-[#d9e9ec] bg-[#f6fafb] px-6 py-12 sm:px-10 lg:px-14">

          <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
            More Questions About Domestic Money Transfer
          </h2>

          <div className="mt-6 space-y-3">
            {questions.map(([question, answer]) => (
              <details key={question} className="rounded-xl border border-[#d9e9ec] bg-white p-5">
                <summary className="cursor-pointer text-sm font-bold text-[#0C3D4C]">
                  {question}
                </summary>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {answer}
                </p>
              </details>
            ))}
          </div>

        </section>

        <section className="bg-[#0C3D4C] px-6 py-10 text-center text-white">

          <h2 className="text-2xl font-extrabold">
            Need Help With Domestic Money Transfers?
          </h2>

          <p className="mt-3 text-sm text-white/80">
            Contact our team for information about available transfer
            services and transaction support.
          </p>

          <Link
            href="/contact"
            className="mt-6 inline-block rounded-xl bg-white px-6 py-3 font-bold text-[#0C3D4C]"
          >
            Contact Support
          </Link>

        </section>

      </div>
    </section>
  );
}
