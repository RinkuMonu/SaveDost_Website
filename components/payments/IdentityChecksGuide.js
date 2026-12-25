"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  FileText, ShieldCheck, CheckCircle2,
  Building2, Landmark, CreditCard, Clock
} from "lucide-react";
import styles from "./IdentityChecksGuide.module.css";

const types = [
  {
    name: "PAN Verification",
    icon: CreditCard,
    title: "Understand PAN Verification",
    text: "PAN verification helps check whether submitted PAN information corresponds with the relevant records. The Income Tax Department provides an official service for checking PAN details and status. Requirements vary depending on the verification process.",
    details: [
      "Keep the relevant PAN information available.",
      "Review the registered name carefully.",
      "Use the official or authorised verification service."
    ]
  },
  {
    name: "Bank Verification",
    icon: Landmark,
    title: "Prepare for Bank Account Verification",
    text: "Bank verification may involve reviewing the account identifier, bank details or available account-holder information. The required information and result depend on the supported verification service. Use accurate records and confirm the purpose of the check.",
    details: [
      "Review the correct bank account information.",
      "Confirm the required bank or branch details.",
      "Never disclose banking PINs or passwords."
    ]
  },
  {
    name: "Business Verification",
    icon: Building2,
    title: "Prepare Your Business Verification Details",
    text: "Business onboarding can require information about the business, its authorised representatives and relevant registration records. The documents required depend on the organisation, service and applicable onboarding requirements.",
    details: [
      "Review the legal business name.",
      "Prepare applicable registration information.",
      "Confirm who is authorised to provide the records."
    ]
  }
];

const articles = [
  {
    title: "What Is Identity Verification?",
    text: "Identity verification is the process of reviewing information provided by an individual or organisation against relevant records. It helps service providers understand who they are dealing with. The scope of each check depends on the purpose, available verification methods and applicable requirements."
  },
  {
    title: "Why Accurate Information Matters",
    text: "Differences in document numbers, registered names or outdated details can affect verification outcomes. Reviewing the original records before submission helps reduce avoidable mistakes. When information has changed, follow the applicable process for updating the relevant records."
  },
  {
    title: "The Difference Between Identity Checks and KYC",
    text: "An individual identity check can review a specific record or piece of information. Know Your Customer procedures may involve broader checks required by a regulated financial institution. Completing one identity check does not automatically complete every KYC requirement."
  },
  {
    title: "Prepare for Customer Onboarding",
    text: "Before applying for a service, understand which documents are required and why. Keep accurate information available and use the authorised submission channel. Avoid supplying additional personal information that is not needed for the requested process."
  },
  {
    title: "Handle Identity Mismatches Carefully",
    text: "A mismatch may result from differences in spelling, document details or the records used during verification. Review the information and the reported outcome before making another request. Contact the relevant provider when an explanation or correction is needed."
  },
  {
    title: "Protect Personal and Business Documents",
    text: "Identity records may contain sensitive information. Store documents securely, restrict access and avoid sharing them through public messages or unfamiliar websites. Follow the applicable service requirements when handling or retaining verification records."
  }
];

const commonChecks = [
  "Understand the purpose of the verification.",
  "Prepare the requested information.",
  "Review document names and identifiers.",
  "Use an authorised verification channel.",
  "Keep sensitive credentials and documents protected."
];

/*
const questions = [
  [
    "What is the purpose of identity verification?",
    "It helps review specific identity information for eligible services. The type and purpose depend on the service provider."
  ],
  [
    "Can I verify my own PAN online?",
    "The Income Tax Department offers an official PAN verification service for reviewing PAN details and status."
  ],
  [
    "Does every verification require the same documents?",
    "No. Requirements vary according to the verification type, applicant and service provider."
  ],
  [
    "Why might my identity details not match?",
    "Possible reasons include incorrect information, differences in names or outdated records. Review the actual provider response."
  ],
  [
    "What if the verification remains pending?",
    "Check the request status and follow the authorised provider's instructions before attempting another verification."
  ],
  [
    "Does identity verification guarantee a loan or account approval?",
    "No. The relevant institution may apply additional eligibility, verification and approval requirements."
  ],
  [
    "Can I share my OTP with someone offering verification assistance?",
    "Do not disclose your OTP or other confidential credentials to another person. Enter credentials only through the intended authorised process."
  ],
  [
    "Does this checklist perform a real identity check?",
    "No. It is an informational document readiness checklist. It does not collect identity information or generate a verification result."
  ]
];
*/

export default function IdentityChecksGuide() {
  const pathname = usePathname();
  const [active, setActive] = useState(0);
  const [checked, setChecked] = useState([]);

  if (
    pathname !== "/identity-checks" &&
    pathname !== "/identity-checks/"
  ) return null;

  const selected = types[active];

  return (
    <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">

      <div className="overflow-hidden rounded-[28px] border border-[#d9e9ec] bg-white shadow-sm">

        <section className="grid items-center gap-8 bg-[#eef8fa] px-6 py-12 sm:px-10 lg:grid-cols-2 lg:px-14">

          <div>
            <h2 className="text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              Prepare for Identity Verification with Confidence
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Start by understanding the verification you need,
              preparing the relevant documents and reviewing
              the information before submission.
            </p>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              Explore PAN, bank account and business checks
              without entering sensitive personal information
              on this guide page.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">

              <a
                href="#identity-verification-types"
                className="rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white hover:bg-[#0C3D4C]"
              >
                Explore Verification Types
              </a>

              <a
                href="#identity-checklist"
                className="rounded-xl border border-[#026381] bg-white px-5 py-3 text-sm font-bold text-[#026381]"
              >
                Document Checklist
              </a>

            </div>

          </div>

          <div className={`${styles.floating} relative aspect-[4/3] overflow-hidden rounded-2xl bg-white`}>

            <Image
              src="/privacy/kyc-img.png"
              alt="KYC and document verification illustration"
              fill
              sizes="(max-width: 768px) 90vw, 500px"
              className="object-contain p-5"
            />

          </div>

        </section>

        <section
          id="identity-verification-types"
          className="scroll-mt-28 px-6 py-12 sm:px-10 lg:px-14"
        >

          <h2 className="text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
            Select a Verification Type
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            Choose a category to understand what the check
            generally involves and how to prepare.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">

            {types.map(({ name, icon: Icon }, index) => (
              <button
                key={name}
                type="button"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
                className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-4 text-sm font-bold transition-colors ${
                  active === index
                    ? "border-[#026381] bg-[#026381] text-white"
                    : "border-[#d9e9ec] bg-[#f6fbfc] text-[#0C3D4C] hover:bg-[#dff3f7]"
                }`}
              >
                <Icon size={20} aria-hidden="true" />
                {name}
              </button>
            ))}

          </div>

          <div
            key={selected.name}
            aria-live="polite"
            className={`${styles.fadeIn} mt-6 grid gap-6 rounded-2xl border border-[#d9e9ec] bg-[#eef8fa] p-6 lg:grid-cols-2`}
          >

            <div>
              <h3 className="text-xl font-extrabold text-[#0C3D4C]">
                {selected.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-600">
                {selected.text}
              </p>

              {active === 0 && (
                <a
                  href="https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/verify-your-pan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-block text-sm font-bold text-[#026381] underline"
                >
                  Official PAN Verification Guide
                </a>
              )}

              {active !== 0 && (
                <Link
                  href="/contact"
                  className="mt-5 inline-block text-sm font-bold text-[#026381]"
                >
                  Ask About Verification Services
                </Link>
              )}
            </div>

            <div className="rounded-xl bg-white p-5">

              <h4 className="font-bold text-[#0C3D4C]">
                Before you begin
              </h4>

              <ul className="mt-4 space-y-4">

                {selected.details.map(detail => (
                  <li key={detail} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                    <CheckCircle2 size={18} className="shrink-0 text-green-600" />
                    {detail}
                  </li>
                ))}

              </ul>

            </div>

          </div>

        </section>

        <section
          id="identity-checklist"
          className="scroll-mt-28 grid gap-8 bg-[#0C3D4C] px-6 py-12 text-white sm:px-10 lg:grid-cols-2 lg:px-14"
        >

          <div>

            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Interactive Document Readiness Checklist
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/80">
              Review the important steps before beginning an
              authorised identity verification process.
            </p>

            <p className="mt-5 font-bold" aria-live="polite">
              {checked.length} of {commonChecks.length} completed
            </p>

            <div
              role="progressbar"
              aria-label="Document readiness checklist progress"
              aria-valuenow={checked.length}
              aria-valuemin={0}
              aria-valuemax={commonChecks.length}
              className="mt-3 h-3 overflow-hidden rounded-full bg-white/20"
            >
              <div
                className="h-full rounded-full bg-[#91d05a] transition-all"
                style={{ width: `${checked.length / commonChecks.length * 100}%` }}
              />
            </div>

            <p className="mt-4 text-xs leading-6 text-white/75">
              This is a preparation checklist only.
              Completing it does not verify an identity.
            </p>

          </div>

          <div className="rounded-2xl bg-white p-6 text-[#0C3D4C]">

            {commonChecks.map((item, index) => (
              <label key={item} className="flex cursor-pointer items-start gap-3 border-b border-slate-200 py-4 text-sm leading-6">

                <input
                  type="checkbox"
                  checked={checked.includes(index)}
                  onChange={event => {
                    const isChecked = event.target.checked;
                    setChecked(previous => isChecked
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
              onClick={() => setChecked([])}
              className="mt-5 rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white"
            >
              Reset Checklist
            </button>

          </div>

        </section>

        <section className="px-6 py-12 sm:px-10 lg:px-14">

          <h2 className="text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
            Everything You Should Know About Identity Checks
          </h2>

          <div className="mt-7 grid gap-5 md:grid-cols-2">

            {articles.map(item => (
              <article
                key={item.title}
                className="rounded-2xl border border-[#d9e9ec] bg-[#f7fbfc] p-6 transition-all motion-safe:hover:-translate-y-1 hover:shadow-md"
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

        <section className="bg-[#eef8fa] px-6 py-12 sm:px-10 lg:px-14">

          <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
            What to Do After a Verification Request
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-3">

            {[
              {
                icon: CheckCircle2,
                title: "Information Matched",
                text: "Review the reported outcome and continue according to the applicable service requirements."
              },
              {
                icon: Clock,
                title: "Verification Pending",
                text: "Check the latest request status before submitting the information again."
              },
              {
                icon: FileText,
                title: "Information Requires Review",
                text: "Review the submitted details and follow the relevant correction or support process."
              }
            ].map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-[#d9e9ec] bg-white p-6">

                <Icon size={26} className="text-[#026381]" />

                <h3 className="mt-4 font-extrabold text-[#0C3D4C]">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {text}
                </p>

              </article>
            ))}

          </div>

        </section>

        <section className="px-6 py-12 sm:px-10 lg:px-14">

          <div className="rounded-2xl border border-[#d9e9ec] bg-[#f6fbfc] p-6">

            <h2 className="flex items-center gap-3 text-xl font-extrabold text-[#0C3D4C]">
              <ShieldCheck size={26} />
              Your Identity Information Matters
            </h2>

            <ul className="mt-5 list-disc space-y-3 pl-5 text-sm leading-7 text-slate-600">

              <li>Do not share personal documents in public groups.</li>

              <li>Verify the identity of anyone requesting your documents.</li>

              <li>Never disclose passwords, PINs or OTPs.</li>

              <li>Use official or authorised verification channels.</li>

              <li>Understand the required purpose before submitting personal information.</li>

            </ul>

            <Link
              href="/contact"
              className="mt-6 inline-block rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white"
            >
              Contact Support
            </Link>

          </div>

        </section>

        {/*
        <section className="border-t border-[#d9e9ec] bg-[#f6fafb] px-6 py-12 sm:px-10 lg:px-14">

          <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
            Frequently Asked Questions About Identity Checks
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
        */}

        <section className="bg-[#0C3D4C] px-6 py-10 text-center text-white">

          <h2 className="text-2xl font-extrabold">
            Need Help Preparing for Identity Verification?
          </h2>

          <p className="mt-3 text-sm text-white/80">
            Contact our team to understand the available services
            and applicable verification requirements.
          </p>

          <Link
            href="/contact"
            className="mt-6 inline-block rounded-xl bg-white px-6 py-3 font-bold text-[#0C3D4C]"
          >
            Get Verification Assistance
          </Link>

        </section>

      </div>
    </section>
  );
}
