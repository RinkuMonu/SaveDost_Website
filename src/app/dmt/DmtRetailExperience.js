"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  Store, Smartphone, Users, Landmark,
  ArrowRight, ShieldCheck, ReceiptText,
  FileText, CheckCircle2, Clock,
  AlertTriangle, ChevronDown, UserRound,
  Wallet
} from "lucide-react";

import PaymentAppModal from "../../../components/payments/PaymentAppModal";

const UTILITY_SIGNUP_URL =
  process.env.NEXT_PUBLIC_UTILITY_SIGNUP_URL ||
  "https://utility.finuniques.in/signup";

const workflow = [
  {
    title: "Identify the Sender",
    icon: UserRound,
    heading: "Begin with the applicable sender verification",
    text: "Confirm the intended sender and follow the registration and identity verification requirements of the authorised remittance service.",
    points: [
      "Review the sender registration requirements.",
      "Use the official authentication channel.",
      "Obtain the sender's authorisation."
    ]
  },
  {
    title: "Review Beneficiary",
    icon: Landmark,
    heading: "Check the intended bank account",
    text: "Review the recipient's name, account number and IFSC before proceeding. Accurate beneficiary information helps reduce avoidable transfer errors.",
    points: [
      "Confirm the intended recipient.",
      "Check the account number carefully.",
      "Review the applicable bank and branch details."
    ]
  },
  {
    title: "Review Transfer",
    icon: Wallet,
    heading: "Understand the amount and service conditions",
    text: "Select an available transfer method and review the amount, applicable charges and transaction limits with the customer before authorisation.",
    points: [
      "Confirm the amount to be transferred.",
      "Explain applicable service charges.",
      "Review the available payment method."
    ]
  },
  {
    title: "Record the Outcome",
    icon: ReceiptText,
    heading: "Maintain the transaction reference",
    text: "Review the resulting transaction status and retain the payment reference or receipt when available. Resolve uncertain outcomes before repeating a payment.",
    points: [
      "Review the final or current status.",
      "Retain the available transaction reference.",
      "Direct unresolved concerns to authorised support."
    ]
  }
];

const comparisons = [
  {
    label: "Processing",
    imps: "Designed for real-time fund transfers through participating institutions.",
    neft: "Processes electronic fund transfers through scheduled half-hourly settlement batches."
  },
  {
    label: "Availability",
    imps: "The IMPS network operates around the clock, subject to applicable service availability.",
    neft: "The NEFT network operates throughout the day, including holidays, subject to service availability."
  },
  {
    label: "Beneficiary Details",
    imps: "Account-based transfers use the beneficiary account number and IFSC.",
    neft: "Requires relevant beneficiary information, including bank account number and IFSC."
  },
  {
    label: "Practical Considerations",
    imps: "Review supported transfer amounts, service charges and the final credit status.",
    neft: "Consider batch processing and the applicable account and service conditions."
  }
];

const onboarding = [
  {
    title: "Register your interest",
    text: "Use the official utility signup portal to begin the applicable registration process."
  },
  {
    title: "Prepare business information",
    text: "Review the requested business, contact and identity information before submitting it through the authorised channel."
  },
  {
    title: "Complete applicable checks",
    text: "Follow the provider's instructions for documentation, verification and onboarding requirements."
  },
  {
    title: "Review service activation",
    text: "Confirm which services are enabled for your account, together with applicable fees, limits and operational requirements."
  }
];

const faqs = [
  [
    "What is Domestic Money Transfer (DMT)?",
    "DMT refers to transferring funds to an intended recipient within India through an eligible payment service."
  ],
  [
    "Who can explore assisted DMT services?",
    "Retail businesses and prospective service operators can review available onboarding options. Eligibility and activation depend on the applicable provider requirements."
  ],
  [
    "What details are needed for an account-based remittance?",
    "The required information commonly includes the beneficiary name, bank account number and IFSC, along with any additional information requested by the service."
  ],
  [
    "What is the difference between IMPS and NEFT?",
    "IMPS supports real-time fund transfers. NEFT processes electronic transfers through scheduled settlement batches. Actual outcomes depend on the participating institutions and service conditions."
  ],
  [
    "Does sender registration require identity verification?",
    "Applicable requirements depend on the service. The RBI framework for cash pay-in remittances includes sender registration using a verified mobile number and an appropriate identity document."
  ],
  [
    "Are there charges or transfer limits?",
    "Applicable limits and charges depend on the enabled service, banking partner and account conditions. Review them before authorising a transfer."
  ],
  [
    "What should I do if a transfer remains pending?",
    "Review the original transaction status and retain the reference before attempting another transfer. Contact the authorised provider if assistance is required."
  ],
  [
    "Does the registration button guarantee agent approval?",
    "No. Registration is the beginning of the onboarding process. Approval and service activation depend on the provider's requirements."
  ],
  [
    "Can I use this page to initiate an actual transfer?",
    "No. This public page explains DMT services and provides access to the official registration and app download channels."
  ]
];

export default function DmtRetailExperience() {
  const [stage, setStage] = useState(0);
  const [comparison, setComparison] = useState(0);
  const [downloadOpen, setDownloadOpen] = useState(false);

  const active = workflow[stage];
  const selected = comparisons[comparison];

  return (
    <main className="bg-white text-[#0C3D4C]">

      {/* Retail-focused DMT hero */}
      <section className="bg-[#edf7f9]">

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 lg:grid-cols-[1.1fr_1fr] lg:px-12 lg:py-20">

          <div>

            <p className="text-sm font-bold tracking-wide text-[#0789a6]">
              Assisted Domestic Money Transfer
            </p>

            <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">
              Bring Money Transfer Services Closer to Your Community
            </h1>

            <p className="mt-6 max-w-xl leading-8 text-slate-600">
              Explore domestic money transfer services for retail
              businesses and assisted payment counters. Understand
              customer registration, beneficiary preparation and
              responsible remittance handling.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              <Link href={UTILITY_SIGNUP_URL}
                className="inline-flex items-center gap-2 rounded-xl bg-[#086780] px-7 py-4 font-bold text-white hover:bg-[#0C3D4C]">

                Register Now <ArrowRight size={19}/>
              </Link>

              <a href="#dmt-workflow"
                className="rounded-xl border border-[#b9dce3] bg-white px-7 py-4 font-bold hover:bg-[#e4f3f6]">
                Explore DMT Services
              </a>
            </div>

            <p className="mt-5 text-xs leading-6 text-slate-500">
              Registration and service activation are subject to
              applicable eligibility and onboarding requirements.
            </p>
          </div>

          <div className="group overflow-hidden rounded-[30px] bg-white shadow-xl">

            <Image
              src="/dmt/modern-retail-shop.jpg"
              width={1200}
              height={800}
              alt="Indian shopkeeper arranging products outside a local retail shop"
              priority
              className="h-[340px] w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105 sm:h-[440px]"/>

            <div className="flex items-center gap-4 p-6">

              <Store size={30}
                className="shrink-0 text-[#0789a6]"/>

              <div>

                <p className="font-extrabold">
                  Retail businesses and local communities
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Illustrative retail photograph.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Assisted DMT explanation */}
      <section className="border-y border-[#dcebee] bg-white">

        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 lg:grid-cols-[1fr_1.5fr] lg:px-12">

          <h2 className="text-3xl font-extrabold">
            What Is Assisted Domestic Money Transfer?
          </h2>

          <div>

            <p className="leading-8 text-slate-600">
              Assisted DMT provides a way for customers to access
              eligible remittance services with assistance from an
              authorised service outlet. It can be relevant for
              individuals who need help understanding payment details
              or completing the applicable transfer process.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Retail operators should understand the enabled services,
              customer verification requirements, transaction conditions
              and available support processes before offering assistance.
            </p>
          </div>
        </div>
      </section>

      {/* Retail onboarding */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-12">

        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">

          <div className="rounded-3xl bg-[#0C3D4C] p-8 text-white">

            <Store size={42} className="text-[#9ee0e8]"/>

            <h2 className="mt-5 text-3xl font-extrabold">
              Getting Started as a Retail Service Operator
            </h2>

            <p className="mt-5 leading-8 text-slate-200">
              Learn about the available onboarding process and
              prepare the required information before registering
              for assisted payment services.
            </p>

            <Link href={UTILITY_SIGNUP_URL}
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-[#0C3D4C]">

              Start Registration <ArrowRight size={18}/>
            </Link>
          </div>

          <div className="divide-y divide-[#dcebee]">

            {onboarding.map((item, index) => (

              <article key={item.title}
                className="flex items-start gap-5 py-6 first:pt-0">

                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e5f3f6] text-lg font-extrabold text-[#086780]">

                  {index + 1}
                </span>

                <div>

                  <h3 className="text-lg font-extrabold">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {item.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive assisted transfer workflow */}
      <section id="dmt-workflow"
        className="scroll-mt-28 bg-[#edf7f9]">

        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">

          <h2 className="text-center text-3xl font-extrabold">
            Explore the Assisted Money Transfer Journey
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-center leading-7 text-slate-600">
            Select a stage to understand the general preparation
            and review activities involved in an assisted remittance.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">

            {workflow.map(({title, icon: Icon}, index) => (

              <button key={title}
                type="button"
                aria-pressed={stage === index}
                onClick={() => setStage(index)}
                className={`rounded-2xl border p-5 text-center transition-all motion-safe:hover:-translate-y-1 ${
                  stage === index
                    ? "border-[#086780] bg-[#086780] text-white"
                    : "border-[#dcebee] bg-white hover:shadow-md"
                }`}>

                <Icon size={30} className="mx-auto"/>

                <span className="mt-4 block text-sm font-extrabold sm:text-base">
                  {title}
                </span>
              </button>
            ))}
          </div>

          <div aria-hidden="true"
            className="mt-5 h-1.5 overflow-hidden rounded-full bg-[#d0e6eb]">

            <div
              style={{ width: `${(stage + 1) / workflow.length * 100}%` }}
              className="h-full rounded-full bg-[#0789a6] transition-all duration-500 motion-reduce:transition-none"/>
          </div>

          <div className="mt-8 grid gap-8 rounded-3xl border border-[#dcebee] bg-white p-7 lg:grid-cols-2 lg:p-10">

            <div>

              <h3 className="text-2xl font-extrabold">
                {active.heading}
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                {active.text}
              </p>
            </div>

            <ul className="grid gap-4">

              {active.points.map(point => (

                <li key={point}
                  className="flex items-start gap-3 rounded-xl bg-[#f2f9fa] p-4 text-sm leading-7">

                  <CheckCircle2 size={20}
                    className="mt-1 shrink-0 text-[#0789a6]"/>

                  {point}
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-5 text-sm leading-7 text-slate-500">
            This is an educational workflow. It does not collect
            banking details or initiate an actual transaction.
          </p>
        </div>
      </section>

      {/* Interactive IMPS and NEFT comparison */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-12">

        <h2 className="text-3xl font-extrabold">
          Compare IMPS and NEFT Money Transfer Methods
        </h2>

        <p className="mt-4 max-w-3xl leading-8 text-slate-600">
          Understand the differences between the two payment
          systems before selecting an available transfer method.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">

          {comparisons.map((item, index) => (

            <button key={item.label}
              type="button"
              aria-pressed={comparison === index}
              onClick={() => setComparison(index)}
              className={`rounded-xl border px-5 py-3 text-sm font-bold transition ${
                comparison === index
                  ? "border-[#086780] bg-[#086780] text-white"
                  : "border-[#dcebee] bg-white hover:bg-[#edf7f9]"
              }`}>

              {item.label}
            </button>
          ))}
        </div>

        <div aria-live="polite"
          className="mt-6 grid gap-5 md:grid-cols-2">

          <article className="rounded-3xl border border-[#c9e4e9] bg-[#edf7f9] p-8">

            <Landmark size={34} className="text-[#0789a6]"/>

            <h3 className="mt-5 text-2xl font-extrabold">
              IMPS
            </h3>

            <p className="mt-2 text-sm font-medium">
              Immediate Payment Service
            </p>

            <p className="mt-5 leading-8 text-slate-600">
              {selected.imps}
            </p>
          </article>

          <article className="rounded-3xl bg-[#0C3D4C] p-8 text-white">

            <Clock size={34} className="text-[#a4e1ea]"/>

            <h3 className="mt-5 text-2xl font-extrabold">
              NEFT
            </h3>

            <p className="mt-2 text-sm font-medium">
              National Electronic Funds Transfer
            </p>

            <p className="mt-5 leading-8 text-slate-200">
              {selected.neft}
            </p>
          </article>
        </div>

        <p className="mt-5 text-sm leading-7 text-slate-600">
          Network availability does not guarantee uninterrupted
          service or a specific transfer completion time.
        </p>
      </section>

      {/* Customer and retailer use cases */}
      <section className="border-y border-[#dcebee] bg-[#f4fafb]">

        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">

          <h2 className="text-3xl font-extrabold">
            Domestic Remittance for Everyday Needs
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">

            {[
              [
                Users,
                "Family support",
                "Customers may use eligible remittance services to send funds to relatives and support household expenses."
              ],
              [
                Store,
                "Local retail service outlets",
                "Authorised outlets may assist customers with supported remittance services and explain the applicable process."
              ],
              [
                UserRound,
                "Customers who need assistance",
                "Assisted counters can be useful when individuals need guidance understanding beneficiary information or transaction outcomes."
              ]
            ].map(([Icon, title, text]) => (

              <article key={title}
                className="rounded-2xl border border-[#dcebee] bg-white p-7 transition motion-safe:hover:-translate-y-1 hover:shadow-md">

                <Icon size={30} className="text-[#0789a6]"/>

                <h3 className="mt-5 text-lg font-extrabold">
                  {title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Transaction conditions and compliance */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-12">

        <h2 className="text-3xl font-extrabold">
          Important Information for Assisted Remittance
        </h2>

        <div className="mt-8 grid gap-8 md:grid-cols-2">

          <article className="rounded-3xl border border-[#dcebee] p-8">

            <ShieldCheck size={32} className="text-[#0789a6]"/>

            <h3 className="mt-5 text-xl font-extrabold">
              Sender Registration and Authentication
            </h3>

            <p className="mt-4 leading-8 text-slate-600">
              The RBI framework for cash pay-in domestic remittances
              requires sender registration with a verified mobile
              number and an appropriate officially valid document.
              Each such transaction requires additional authentication.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Follow the current instructions of the authorised
              service provider when completing registration
              and transaction verification.
            </p>
          </article>

          <article className="rounded-3xl border border-[#dcebee] p-8">

            <Wallet size={32} className="text-[#0789a6]"/>

            <h3 className="mt-5 text-xl font-extrabold">
              Transfer Charges and Applicable Limits
            </h3>

            <p className="mt-4 leading-8 text-slate-600">
              Review the applicable remittance limits, charges
              and service conditions before accepting a customer
              transfer request.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              The amount a customer can transfer depends on the
              relevant service rules and account eligibility.
              Retail operators should confirm the current terms
              rather than relying on previous transaction conditions.
            </p>
          </article>
        </div>
      </section>

      {/* Transaction record guidance */}
      <section className="bg-[#0C3D4C] text-white">

        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">

          <h2 className="text-3xl font-extrabold">
            Handling DMT Transaction Outcomes
          </h2>

          <p className="mt-4 max-w-3xl leading-8 text-slate-200">
            Review the transaction outcome using the available
            reference and follow the authorised service provider&apos;s
            instructions when further assistance is required.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">

            {[
              [
                CheckCircle2,
                "Completed",
                "Retain the available payment reference or receipt and follow the appropriate confirmation process."
              ],
              [
                Clock,
                "Pending",
                "Check the existing transaction outcome before attempting another transfer for the same customer."
              ],
              [
                AlertTriangle,
                "Failed or reversed",
                "Review the reported reason and funding status. Contact the authorised provider before making a replacement payment."
              ]
            ].map(([Icon, title, text]) => (

              <article key={title}
                className="rounded-2xl border border-white/15 bg-white/10 p-7">

                <Icon size={28} className="text-[#9ce1da]"/>

                <h3 className="mt-5 text-lg font-extrabold">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-200">
                  {text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Fraud prevention */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-12">

        <div className="grid gap-8 rounded-3xl border border-[#dcebee] bg-[#edf7f9] p-8 lg:grid-cols-[1fr_1.3fr] lg:p-12">

          <div>

            <ShieldCheck size={38} className="text-[#0789a6]"/>

            <h2 className="mt-5 text-3xl font-extrabold">
              Responsible Money Transfer Practices
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Protect customer information and use only the
              authorised payment and verification channels.
              Keep customer communication clear throughout
              the remittance process.
            </p>
          </div>

          <ul className="grid gap-4">

            {[
              "Never request a customer's banking password or PIN.",
              "Do not retain unnecessary copies of sensitive customer documents.",
              "Verify beneficiary details before payment authorisation.",
              "Do not make repeated transfers while the original outcome is uncertain.",
              "Report suspected fraud through authorised banking or service support channels."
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

        <div className="mt-6 flex flex-wrap gap-5 text-sm font-bold text-[#086780]">

          <a
            href="https://www.rbi.org.in/scripts/RTGS_Notification.aspx?Id=12707"
            target="_blank"
            rel="noopener noreferrer">
            RBI Domestic Money Transfer Framework
          </a>

          <a
            href="https://rbi.org.in/scripts/FAQDisplay.aspx?Id=60"
            target="_blank"
            rel="noopener noreferrer">
            Official NEFT Guide
          </a>

          <a
            href="https://www.npci.org.in/product/imps"
            target="_blank"
            rel="noopener noreferrer">
            Official IMPS Information
          </a>
        </div>
      </section>

      {/* Single FAQ section */}
      <section className="border-t border-[#dcebee] bg-[#f4fafb]">

        <div className="mx-auto max-w-5xl px-6 py-16">

          <h2 className="text-3xl font-extrabold">
            Frequently Asked Questions About DMT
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

      {/* Actual registration and support links */}
      <section className="bg-[#0C3D4C] px-6 py-16 text-center text-white">

        <h2 className="text-3xl font-extrabold">
          Explore FinUnique DMT Services for Your Business
        </h2>

        <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-200">
          Review available registration options, discover
          eligible services and contact our support team
          for further onboarding information.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">

          <Link href={UTILITY_SIGNUP_URL}
            className="rounded-xl bg-white px-7 py-4 font-bold text-[#0C3D4C] hover:bg-[#e5f5f7]">

            Register Now
          </Link>

          <button
            type="button"
            onClick={() => setDownloadOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-7 py-4 font-bold hover:bg-white/10">

            <Smartphone size={19}/>
            Download App
          </button>

          <Link href="/contact"
            className="rounded-xl border border-white/40 px-7 py-4 font-bold hover:bg-white/10">
            Contact Support
          </Link>

        </div>
      </section>

      <PaymentAppModal
        open={downloadOpen}
        onClose={() => setDownloadOpen(false)}
        service="DMT / Money Transfer"
      />

    </main>
  );
}
