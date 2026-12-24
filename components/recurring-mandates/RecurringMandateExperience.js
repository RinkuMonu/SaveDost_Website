import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "../ScrollReveal";
import {
  Smartphone, Landmark, ShieldCheck, CalendarDays,
  CheckCircle2, Clock3, ReceiptText, Wallet,
  ArrowRight, LockKeyhole, FileText, Repeat2,
  ChevronDown
} from "lucide-react";

const methods = [
  {
    icon: Smartphone,
    title: "UPI AutoPay",
    text: "Authorize recurring payments through a supported UPI application. Suitable for eligible subscriptions, utility bills, insurance premiums and loan instalments.",
    points: [
      "Approval through a supported UPI app",
      "Fixed or maximum mandate amount",
      "Mandate controls through supported applications"
    ]
  },
  {
    icon: Landmark,
    title: "Electronic NACH (eNACH)",
    text: "Register a bank account mandate electronically for authorized recurring collections, such as loan repayments, insurance premiums and investment contributions.",
    points: [
      "Bank account-based authorization",
      "Recurring collections under approved terms",
      "Mandate management through the bank or collecting organization"
    ]
  }
];

const checklist = [
  "Confirm the identity of the merchant, lender or collecting organization.",
  "Review the maximum debit amount, frequency and mandate validity.",
  "Understand the payment agreement before providing authorization.",
  "Maintain adequate account balance before scheduled debits.",
  "Keep the mandate reference and payment confirmations.",
  "Never share your UPI PIN, banking password or OTP with another person."
];

const faqs = [
  [
    "Do I need to approve every recurring debit?",
    "Eligible recurring debits can be processed under an active mandate. Additional authentication may be required depending on applicable limits, transaction categories and banking rules."
  ],
  [
    "Can the recurring payment amount change?",
    "Some mandates specify a fixed amount, while others allow variable debits within an approved maximum. Review the amount arrangement before authorizing."
  ],
  [
    "How can I manage or stop a mandate?",
    "For UPI AutoPay, check the mandate controls in your supported UPI application. For eNACH, use the cancellation or amendment process provided by the bank or collecting organization. Confirm the final status."
  ],
  [
    "Does cancelling a mandate also cancel my loan or subscription?",
    "No. Cancelling debit authorization does not automatically terminate the underlying agreement or remove outstanding payment obligations. Contact the relevant provider separately."
  ],
  [
    "Can I change the bank account linked to a mandate?",
    "The process depends on the payment method and provider. You may need to amend the existing mandate or register a new one."
  ]
];

function Heading({ children }) {
  return (
    <h2 className="text-2xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-3xl">
      {children}
    </h2>
  );
}

function Photo({ bank = false }) {
  const src = bank
    ? "/recurring-mandates/enach-records.jpg"
    : "/recurring-mandates/autopay-planning.jpg";

  return (
    <figure className="group overflow-hidden rounded-[24px] border border-[#dcebed] bg-white">
      <div className="overflow-hidden">
        <Image
          src={src}
          alt={bank
            ? "Person reviewing financial documents alongside a laptop"
            : "Person reviewing expenses using a smartphone"}
          width={1500}
          height={1000}
          sizes="(max-width: 768px) 100vw, 45vw"
          className="h-[240px] w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105 sm:h-[330px]"
        />
      </div>
      <figcaption className="px-4 py-3 text-xs leading-5 text-slate-500">
        Illustrative photograph.{" "}
        <a
          href={bank
            ? "https://www.pexels.com/photo/white-papers-on-the-table-7821708/"
            : "https://www.pexels.com/photo/a-person-holding-a-smartphone-6927547/"}
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          {bank ? "RDNE Stock project" : "Polina Tankilevitch"} / Pexels
        </a>
      </figcaption>
    </figure>
  );
}

export default function RecurringMandateExperience({ serviceSlug }) {
  const isEnach = ["enach", "e-nach"].includes(serviceSlug);

  const steps = [
    {
      icon: FileText,
      title: "Review payment details",
      text: "Check the payment recipient, amount, frequency and validity."
    },
    {
      icon: isEnach ? Landmark : Smartphone,
      title: "Authorize the mandate",
      text: isEnach
        ? "Complete the bank-supported electronic authentication process."
        : "Approve the request through your supported UPI application."
    },
    {
      icon: CheckCircle2,
      title: "Confirm registration",
      text: "Wait for the mandate registration result before relying on scheduled payments."
    },
    {
      icon: CalendarDays,
      title: "Monitor future debits",
      text: "Review payment notifications and verify each debit against your account records."
    }
  ];

  return (
    <div className="mt-12 space-y-6 sm:space-y-8">

      <section className="overflow-hidden rounded-[28px] border border-[#d9e9ec] bg-gradient-to-br from-[#edf8fa] to-white p-6 sm:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <ScrollReveal direction="left">
            <div className="mb-5 inline-flex rounded-2xl bg-[#dceff2] p-4 text-[#026381]">
              <Repeat2 size={30} aria-hidden="true" />
            </div>

            <Heading>
              {isEnach
                ? "Electronic bank mandates for recurring payments"
                : "Manage recurring payments with UPI AutoPay & eNACH"}
            </Heading>

            <p className="mt-4 text-base leading-8 text-slate-600">
              A recurring payment mandate is an authorization that
              allows eligible future payments under agreed conditions.
              Instead of manually repeating the payment each time,
              customers can authorize a defined amount or limit,
              payment frequency and validity period.
            </p>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#cce4e8] bg-white p-4">
              <ShieldCheck className="mt-1 shrink-0 text-[#026381]" aria-hidden="true" />
              <p className="text-sm leading-6 text-slate-600">
                Service availability depends on the participating bank,
                payment provider and supported mandate arrangement.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <Photo bank={isEnach} />
          </ScrollReveal>
        </div>
      </section>

      <section className="rounded-[28px] border border-[#d9e9ec] bg-white p-6 sm:p-9">
        <ScrollReveal>
          <Heading>UPI AutoPay vs eNACH</Heading>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Understand the two authorization methods before setting up a recurring payment.
          </p>
        </ScrollReveal>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {methods.map(({ icon: Icon, title, text, points }, i) => (
            <ScrollReveal key={title} delay={i * 0.1}>
              <article className="h-full rounded-2xl border border-[#dcebed] bg-[#f7fbfc] p-6 motion-safe:transition-all motion-safe:hover:-translate-y-1 hover:shadow-lg">
                <Icon size={30} className="mb-4 text-[#026381]" aria-hidden="true" />
                <h3 className="text-xl font-bold text-[#0C3D4C]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>

                <ul className="mt-5 space-y-3">
                  {points.map(point => (
                    <li key={point} className="flex items-start gap-2 text-sm leading-6 text-slate-600">
                      <CheckCircle2 size={17} className="mt-1 shrink-0 text-emerald-600" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="rounded-[28px] bg-[#0C3D4C] p-6 sm:p-9">
        <ScrollReveal>
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            How a recurring mandate works
          </h2>
        </ScrollReveal>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <ScrollReveal key={title} delay={i * 0.09}>
              <article className="h-full rounded-2xl border border-white/15 bg-white/10 p-5 motion-safe:transition-transform motion-safe:hover:-translate-y-1">
                <Icon size={27} className="mb-5 text-[#a6dc79]" aria-hidden="true" />
                <p className="text-xs font-semibold text-[#a6dc79]">Step {i + 1}</p>
                <h3 className="mt-2 font-bold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/80">{text}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="rounded-[28px] border border-[#d9e9ec] bg-white p-6 sm:p-9">
        <div className="grid items-center gap-8 lg:grid-cols-2">

          <ScrollReveal direction="left">
            <Photo bank={!isEnach} />
          </ScrollReveal>

          <ScrollReveal direction="right">
            <Heading>Before you authorize a mandate</Heading>

            <ul className="mt-6 space-y-4">
              {checklist.map(text => (
                <li key={text} className="flex items-start gap-3 text-sm leading-7 text-slate-600">
                  <CheckCircle2 size={20} className="mt-1 shrink-0 text-emerald-600" aria-hidden="true" />
                  {text}
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      <section className="rounded-[28px] border border-[#d9e9ec] bg-[#f1f9fa] p-6 sm:p-9">
        <ScrollReveal>
          <Heading>Mandate activation and debit status</Heading>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Mandate approval and payment completion are separate events.
            An active mandate does not mean that a scheduled payment has already been collected.
          </p>
        </ScrollReveal>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            {
              icon: CheckCircle2,
              title: "Registered",
              color: "bg-emerald-50 border-emerald-200 text-emerald-800",
              text: "The mandate has been accepted. Check its validity and scheduled payment conditions."
            },
            {
              icon: Clock3,
              title: "Pending",
              color: "bg-amber-50 border-amber-200 text-amber-800",
              text: "The request is awaiting a final response. Verify its status before submitting another request."
            },
            {
              icon: ReceiptText,
              title: "Rejected or debit failed",
              color: "bg-red-50 border-red-200 text-red-800",
              text: "Review the rejection or payment failure reason and contact the relevant provider if unresolved."
            }
          ].map(({ icon: Icon, title, color, text }, i) => (
            <ScrollReveal key={title} delay={i * 0.08}>
              <article className={`h-full rounded-2xl border p-5 ${color}`}>
                <Icon size={25} aria-hidden="true" />
                <h3 className="mt-4 font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6">{text}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-[#dcebed] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-6 text-slate-600">
            Need help with a mandate request? Keep the reference
            number available when contacting support.
          </p>
          <Link href="/contact" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#026381] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0C3D4C]">
            Contact FinUnique <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="rounded-[28px] border border-[#d9e9ec] bg-white p-6 sm:p-9">
        <Heading>Common questions about recurring mandates</Heading>

        <div className="mt-6 space-y-3">
          {faqs.map(([question, answer]) => (
            <details key={question} className="group rounded-xl border border-[#dcebed] bg-[#f8fbfc] px-5 py-4 transition-colors hover:border-[#026381] open:bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold leading-6 text-[#0C3D4C]">
                {question}
                <ChevronDown size={19} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="mt-4 text-sm leading-7 text-slate-600">{answer}</p>
            </details>
          ))}
        </div>

        <p className="mt-6 text-xs leading-6 text-slate-500">
          Further information:{" "}
          <a href="https://www.npci.org.in/product/bhim" target="_blank" rel="noopener noreferrer" className="underline">
            NPCI UPI guidance
          </a>
          {" · "}
          <a href="https://www.npci.org.in/what-we-do/nach/faqs/emandate-esign-variant/" target="_blank" rel="noopener noreferrer" className="underline">
            NPCI electronic mandate guidance
          </a>
        </p>
      </section>

    </div>
  );
}
