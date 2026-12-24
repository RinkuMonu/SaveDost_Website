"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ShieldCheck, Fingerprint, Landmark, Building2,
  FileText, Download, ArrowRight, ChevronDown,
  LockKeyhole, UserRound, CheckCircle2,
  AlertTriangle, Clock, Smartphone
} from "lucide-react";

import PaymentAppModal from "../../../components/payments/PaymentAppModal";

const checks = [
  {
    id: "pan",
    title: "PAN and Name Verification",
    icon: Fingerprint,
    description: "PAN verification helps review information associated with a Permanent Account Number. The official Income Tax Department service allows eligible users to check their PAN details and status.",
    purpose: "Preparing personal or business identification information for an eligible financial service.",
    documents: [
      "Valid PAN information",
      "Name as recorded in official documents",
      "Date of birth or incorporation, where requested",
      "Access to the authorised verification channel"
    ],
    note: "A PAN verification result alone does not establish complete KYC or eligibility for a financial product."
  },
  {
    id: "bank",
    title: "Bank Account Verification",
    icon: Landmark,
    description: "Bank account checks may help review submitted bank details before supported account registration or payment activities. The information returned depends on the verification provider.",
    purpose: "Preparing correct bank information before eligible account registration, settlements or payment services.",
    documents: [
      "Bank account holder name",
      "Correct bank account number",
      "Applicable branch IFSC",
      "Supporting bank document, if requested by the provider"
    ],
    note: "A successful account check does not automatically prove that every payment is authorised."
  },
  {
    id: "business",
    title: "Business Identity Verification",
    icon: Building2,
    description: "Business identity checks help organisations prepare information about their legal business name, registration and authorised representatives before relevant onboarding activities.",
    purpose: "Preparing business information for eligible merchant, partner or financial service onboarding.",
    documents: [
      "Registered business name",
      "Applicable business registration information",
      "Business PAN or GST information, where required",
      "Authorised representative information"
    ],
    note: "Document requirements vary according to the business structure, service and applicable rules."
  }
];

const outcomes = [
  {
    title: "Information matched",
    icon: CheckCircle2,
    style: "text-emerald-700 bg-emerald-50",
    text: "Review which information has matched and whether the provider requires further documentation. A match does not automatically confirm approval for another service."
  },
  {
    title: "Review in progress",
    icon: Clock,
    style: "text-amber-800 bg-amber-50",
    text: "Keep the existing verification reference and review the provider's instructions before submitting another request."
  },
  {
    title: "Additional information required",
    icon: FileText,
    style: "text-[#086780] bg-[#eaf6f8]",
    text: "Check the requested information and correct any genuine mismatch using the appropriate official or authorised channel."
  }
];

const faqs = [
  [
    "What are identity checks?",
    "Identity checks involve reviewing information to establish whether submitted personal, bank or business details correspond with the relevant verification requirements."
  ],
  [
    "Is PAN verification the same as KYC?",
    "No. PAN verification checks specific information associated with PAN. KYC is a broader customer identification and due diligence process."
  ],
  [
    "Which documents are required for identity verification?",
    "Requirements depend on the selected verification type and service provider. Review the applicable instructions before submitting documents."
  ],
  [
    "What if my name does not match the official record?",
    "Check spelling, initials and the details recorded in the relevant official documents. Use the authorised correction process where necessary."
  ],
  [
    "Can an identity check guarantee financial service approval?",
    "No. Final eligibility and approval depend on the applicable service requirements and provider's assessment."
  ],
  [
    "Can I verify another person's information?",
    "Only use verification services for an authorised purpose and with appropriate permission or consent where required."
  ],
  [
    "Does this preparation guide verify my documents?",
    "No. It provides educational information and downloadable preparation lists without collecting identity details."
  ],
  [
    "Where can I get assistance with a verification request?",
    "Contact the relevant verification provider or FinUnique support and keep your reference number available. Do not share OTPs or passwords."
  ]
];

export default function IdentityChecksExperience() {
  const [expanded, setExpanded] = useState("pan");
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [notice, setNotice] = useState("");

  function downloadChecklist(item) {
    try {
      const content = [
        "FinUnique - " + item.title,
        "",
        "Preparation guide only",
        item.description,
        "",
        "Items to prepare:",
        ...item.documents.map((text, index) => `${index + 1}. ${text}`),
        "",
        "Important:",
        item.note,
        "Use only an authorised verification channel.",
        "Do not share OTPs, passwords or unnecessary identity information.",
        "This checklist does not perform an actual verification."
      ].join("\n");

      const blob = new Blob([content], {
        type: "text/plain;charset=utf-8"
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `finunique-${item.id}-preparation-checklist.txt`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => URL.revokeObjectURL(url), 1000);

      setNotice(`${item.title} checklist download started.`);
    } catch {
      setNotice("Unable to download. You can review the checklist on this page.");
    }
  }

  return (
    <main className="bg-white text-[#0C3D4C]">

      {/* Editorial identity verification hero */}
      <section className="bg-[#edf7f9]">

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 lg:grid-cols-[0.8fr_1.2fr] lg:px-12 lg:py-20">

          <div className="group relative overflow-hidden rounded-[32px]">

            <Image
              src="/identity-checks/document-review-real.jpg"
              alt="A person reviewing paperwork at an office desk"
              width={800}
              height={1200}
              priority
              className="h-[380px] w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105 sm:h-[520px]"/>

            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 p-5 shadow-lg">

              <div className="flex items-center gap-3">
                <ShieldCheck size={29} className="text-[#0789a6]"/>

                <div>
                  <p className="font-extrabold">
                    Prepare before you verify
                  </p>

                  <p className="text-xs leading-6 text-slate-600">
                    Protect your personal and business information.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#0789a6]">
              Identity and document verification
            </p>

            <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">
              Understand Your Identity Verification Requirements
            </h1>

            <p className="mt-6 leading-8 text-slate-600">
              Prepare personal, banking and business information for
              eligible verification processes. Understand the purpose
              of each identity check, review your documents and learn
              how to handle verification outcomes responsibly.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Accurate information can support financial service
              onboarding and help reduce avoidable document mismatches.
              Requirements depend on the selected service and provider.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              <a href="#identity-explorer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#086780] px-6 py-4 font-bold text-white hover:bg-[#0C3D4C]">
                Explore Verification Types
                <ArrowRight size={18}/>
              </a>

              <button type="button"
                onClick={() => setDownloadOpen(true)}
                className="rounded-xl border border-[#b9dce3] bg-white px-6 py-4 font-bold hover:bg-[#e4f3f6]">
                Download App
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy strip */}
      <section className="border-b border-[#dcebee]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-5 px-6 py-6 lg:px-12">

          <LockKeyhole size={25} className="text-[#0789a6]"/>

          <p className="flex-1 text-sm leading-7 text-slate-600">
            This public information page does not request PAN numbers,
            Aadhaar details, bank credentials, passwords or OTPs.
          </p>

          <Link href="/privacy-policy"
            className="font-bold text-[#086780]">
            Privacy Policy
          </Link>
        </div>
      </section>

      {/* Interactive document explorer */}
      <section id="identity-explorer"
        className="mx-auto max-w-6xl scroll-mt-28 px-6 py-16 lg:py-20">

        <h2 className="text-3xl font-extrabold sm:text-4xl">
          Find the Right Verification Guide
        </h2>

        <p className="mt-4 max-w-3xl leading-8 text-slate-600">
          Explore the purpose and preparation requirements of
          different checks. Download a general checklist to review
          before using an authorised service.
        </p>

        <div className="mt-9 grid gap-4">

          {checks.map(item => {
            const Icon = item.icon;
            const isOpen = expanded === item.id;

            return (
              <article key={item.id}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? "border-[#8ec6d2] bg-[#f4fafb]"
                    : "border-[#dcebee] bg-white"
                }`}>

                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`identity-${item.id}`}
                  onClick={() => setExpanded(isOpen ? "" : item.id)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-7">

                  <span className="flex items-center gap-4">

                    <span className="rounded-xl bg-[#e1f1f4] p-3">
                      <Icon size={26} className="text-[#086780]"/>
                    </span>

                    <span className="text-base font-extrabold sm:text-xl">
                      {item.title}
                    </span>
                  </span>

                  <ChevronDown size={22}
                    className={`shrink-0 transition-transform duration-300 motion-reduce:transition-none ${
                      isOpen ? "rotate-180" : ""
                    }`}/>
                </button>

                <div id={`identity-${item.id}`}
                  hidden={!isOpen}>

                  <div className="grid gap-7 border-t border-[#dcebee] p-6 lg:grid-cols-2 lg:p-8">

                    <div>
                      <h3 className="font-extrabold">
                        What this check helps you understand
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-slate-600">
                        {item.description}
                      </p>

                      <h3 className="mt-6 font-extrabold">
                        When it may be useful
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-slate-600">
                        {item.purpose}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-white p-6">

                      <h3 className="font-extrabold">
                        Preparation checklist
                      </h3>

                      <ul className="mt-4 grid gap-4">
                        {item.documents.map(document => (
                          <li key={document}
                            className="flex items-start gap-3 text-sm leading-6">

                            <FileText size={18}
                              className="mt-1 shrink-0 text-[#0789a6]"/>

                            {document}
                          </li>
                        ))}
                      </ul>

                      <button
                        type="button"
                        onClick={() => downloadChecklist(item)}
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0C3D4C] px-5 py-3 text-sm font-bold text-white hover:bg-[#086780]">

                        <Download size={18}/>
                        Download Checklist
                      </button>
                    </div>

                    <p className="text-sm leading-7 text-slate-600 lg:col-span-2">
                      {item.note}
                    </p>

                    {item.id === "pan" && (
                      <a
                        href="https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/verify-your-pan/verify-pan-UM"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-bold text-[#086780]">

                        Official Income Tax PAN verification guide
                      </a>
                    )}

                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p role="status" className="mt-4 text-sm text-[#086780]">
          {notice}
        </p>
      </section>

      {/* Educational identity and KYC information */}
      <section className="bg-[#f1f8fa]">

        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">

          <h2 className="text-3xl font-extrabold">
            Identity Checks and KYC: Understand the Difference
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2">

            <article className="rounded-3xl border border-[#dcebee] bg-white p-8">

              <Fingerprint size={32} className="text-[#0789a6]"/>

              <h3 className="mt-4 text-xl font-extrabold">
                Individual Identity Checks
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                An individual check focuses on particular submitted
                identity information, such as a name or PAN detail.
                The result should be interpreted according to the
                purpose and scope of that specific check.
              </p>
            </article>

            <article className="rounded-3xl bg-[#0C3D4C] p-8 text-white">

              <ShieldCheck size={32} className="text-[#a8e0e7]"/>

              <h3 className="mt-4 text-xl font-extrabold">
                Know Your Customer (KYC)
              </h3>

              <p className="mt-4 leading-8 text-slate-200">
                KYC is a broader process used by regulated financial
                entities to identify customers and review relevant
                information. Depending on the relationship, it may
                include identity, address, business and other due
                diligence requirements.
              </p>
            </article>
          </div>

          <p className="mt-6 text-sm leading-7 text-slate-600">
            Completing a particular identity check does not necessarily
            fulfil every requirement of a full KYC process.
          </p>
        </div>
      </section>

      {/* Common onboarding scenarios */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-12">

        <h2 className="text-3xl font-extrabold">
          Where Identity Verification Can Help
        </h2>

        <div className="mt-8 divide-y divide-[#dcebee] border-y border-[#dcebee]">

          {[
            [
              UserRound,
              "Individual customer onboarding",
              "Prepare accurate personal details before requesting an eligible financial service. Review the required information and avoid using outdated documents."
            ],
            [
              Building2,
              "Merchant and business registration",
              "Organise legal business information and authorised representative details to support applicable merchant onboarding requirements."
            ],
            [
              Landmark,
              "Banking information review",
              "Check the accuracy of submitted bank details before relevant verification processes. Keep documentation available when additional review is required."
            ]
          ].map(([Icon, title, text]) => (

            <article key={title}
              className="grid items-start gap-4 py-7 md:grid-cols-[1fr_1.6fr]">

              <h3 className="flex items-center gap-3 font-extrabold">
                <Icon size={24}
                  className="shrink-0 text-[#0789a6]"/>
                {title}
              </h3>

              <p className="text-sm leading-8 text-slate-600">
                {text}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Document preparation guidance */}
      <section className="bg-[#0C3D4C] text-white">

        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">

          <h2 className="text-3xl font-extrabold">
            Avoid Common Verification Errors
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-slate-200">
            Review the information you intend to submit before
            beginning a verification request.
          </p>

          <div className="mt-9 grid gap-8 sm:grid-cols-2">

            {[
              [
                "Name differences",
                "Check spelling, initials and name order against the relevant official records."
              ],
              [
                "Incorrect identification information",
                "Review characters and digits carefully instead of relying on previously copied information."
              ],
              [
                "Outdated business records",
                "Use the current legal business information and applicable registration details."
              ],
              [
                "Unclear or incomplete documents",
                "Where documents are requested, follow the official instructions regarding quality and completeness."
              ]
            ].map(([title, text]) => (

              <article key={title}
                className="border-l-2 border-[#79c7d5] pl-5">

                <h3 className="font-extrabold">{title}</h3>

                <p className="mt-3 text-sm leading-7 text-slate-200">
                  {text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Verification outcomes */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-12">

        <h2 className="text-3xl font-extrabold">
          Understanding Verification Outcomes
        </h2>

        <p className="mt-4 leading-7 text-slate-600">
          The exact status and meaning depend on the verification
          provider and the selected service.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-3">

          {outcomes.map(({title, icon: Icon, style, text}) => (

            <article key={title}
              className="rounded-2xl border border-[#dcebee] bg-white p-6 transition motion-safe:hover:-translate-y-1 hover:shadow-md">

              <div className={`inline-flex rounded-xl p-3 ${style}`}>
                <Icon size={24}/>
              </div>

              <h3 className="mt-5 font-extrabold">{title}</h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {text}
              </p>
            </article>
          ))}
        </div>
      </section>


      {/* Verification record management */}
      <section className="border-y border-[#dcebee] bg-[#f4fafb]">

        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">

          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.4fr]">

            <div>
              <FileText size={36} className="text-[#0789a6]"/>

              <h2 className="mt-5 text-3xl font-extrabold">
                Maintaining Identity Verification Records
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                Maintaining organised verification records can help
                individuals and businesses follow up on submitted
                requests without unnecessarily sharing sensitive
                documents again.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                Keep only the information needed for a legitimate
                purpose and follow the applicable record-handling
                requirements.
              </p>
            </div>

            <div className="overflow-hidden rounded-3xl border border-[#dcebee] bg-white">

              {[
                [
                  "Verification reference",
                  "Retain the reference provided for your request so that it can be identified during a follow-up."
                ],
                [
                  "Verification purpose",
                  "Record whether the check relates to customer onboarding, business registration or bank information review."
                ],
                [
                  "Submission date",
                  "Maintain the request date to help distinguish between recent and older verification requests."
                ],
                [
                  "Follow-up requirements",
                  "Note any additional information requested through the authorised verification channel."
                ]
              ].map(([title, text]) => (

                <article key={title}
                  className="border-b border-[#dcebee] p-6 last:border-b-0">

                  <h3 className="flex items-center gap-3 font-extrabold">
                    <CheckCircle2 size={20}
                      className="shrink-0 text-[#0789a6]"/>
                    {title}
                  </h3>

                  <p className="mt-3 pl-8 text-sm leading-7 text-slate-600">
                    {text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Updating identity information */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-12">

        <h2 className="text-3xl font-extrabold">
          When Should You Update Your Identity Information?
        </h2>

        <p className="mt-4 max-w-3xl leading-8 text-slate-600">
          Personal and business information may change over time.
          Review the relevant provider&apos;s instructions when your
          previously submitted details are no longer accurate.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">

          {[
            [
              UserRound,
              "Changes in personal information",
              "If your legal name or address changes, review the appropriate official correction process and update relevant financial service records where necessary."
            ],
            [
              Building2,
              "Changes in business details",
              "A change in business structure, registered address or authorised representative may require a review of previously submitted business information."
            ],
            [
              Landmark,
              "Changes in banking information",
              "When changing a registered bank account, confirm the new account details and follow the provider's applicable update and verification process."
            ]
          ].map(([Icon, title, text]) => (

            <article key={title}
              className="rounded-2xl border border-[#dcebee] bg-white p-7 transition motion-safe:hover:-translate-y-1 hover:shadow-lg">

              <div className="inline-flex rounded-xl bg-[#e5f3f6] p-3">
                <Icon size={26} className="text-[#086780]"/>
              </div>

              <h3 className="mt-5 text-lg font-extrabold">
                {title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-600">
                {text}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-[#eaf6f8] p-6">

          <p className="max-w-2xl text-sm leading-7">
            Need guidance on updating previously submitted information?
            Contact support to understand the applicable process.
          </p>

          <Link href="/contact"
            className="rounded-xl bg-[#086780] px-6 py-3 font-bold text-white hover:bg-[#0C3D4C]">
            Get Assistance
          </Link>
        </div>
      </section>

      {/* Privacy and responsible handling */}
      <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-12">

        <div className="grid gap-8 rounded-3xl border border-[#dcebee] bg-[#edf7f9] p-8 lg:grid-cols-[1fr_1.3fr] lg:p-12">

          <div>
            <LockKeyhole size={38} className="text-[#0789a6]"/>

            <h2 className="mt-5 text-3xl font-extrabold">
              Your Identity Information Deserves Protection
            </h2>

            <p className="mt-4 leading-8 text-slate-600">
              Share information only for a legitimate purpose
              through an authorised verification channel.
              Understand why a document is being requested before
              providing it.
            </p>
          </div>

          <ul className="grid gap-4">

            {[
              "Never share your OTPs, passwords or banking PINs.",
              "Obtain appropriate permission before requesting checks involving another person's information.",
              "Avoid submitting identity documents through unfamiliar links or public messaging groups.",
              "Share only the information necessary for the intended verification.",
              "Report suspected misuse to the relevant authorised provider."
            ].map(text => (

              <li key={text}
                className="flex items-start gap-3 rounded-xl bg-white p-4 text-sm leading-7">

                <CheckCircle2 size={19}
                  className="mt-1 shrink-0 text-[#0789a6]"/>

                {text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Single FAQ section */}
      <section className="border-t border-[#dcebee] bg-[#f7fbfc]">

        <div className="mx-auto max-w-5xl px-6 py-16">

          <h2 className="text-3xl font-extrabold">
            Frequently Asked Questions About Identity Checks
          </h2>

          <div className="mt-8 grid gap-3">

            {faqs.map(([question, answer]) => (

              <details key={question}
                className="group rounded-xl border border-[#dcebee] bg-white p-5">

                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">

                  {question}

                  <ChevronDown size={20}
                    className="shrink-0 transition-transform group-open:rotate-180"/>

                </summary>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#0C3D4C] px-6 py-14 text-center text-white">

        <ShieldCheck size={36} className="mx-auto text-[#a4e1ea]"/>

        <h2 className="mt-5 text-3xl font-extrabold">
          Need Assistance With Identity Checks?
        </h2>

        <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-200">
          Explore eligible FinUnique services or contact our team for
          information about available verification options and
          preparation requirements.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">

          <button type="button"
            onClick={() => setDownloadOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-[#0C3D4C] hover:bg-[#e5f5f7]">

            <Smartphone size={19}/>
            Download App
          </button>

          <Link href="/contact"
            className="rounded-xl border border-white/40 px-6 py-3 font-bold hover:bg-white/10">
            Contact Support
          </Link>

          <Link href="/privacy-policy"
            className="rounded-xl border border-white/40 px-6 py-3 font-bold hover:bg-white/10">
            Privacy Policy
          </Link>
        </div>
      </section>

      <PaymentAppModal
        open={downloadOpen}
        onClose={() => setDownloadOpen(false)}
        service="Identity Checks"
      />

    </main>
  );
}
