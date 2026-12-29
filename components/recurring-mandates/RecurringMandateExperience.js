import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "../ScrollReveal";
import {
  Smartphone,
  Landmark,
  ShieldCheck,
  CalendarDays,
  CheckCircle2,
  Clock3,
  ReceiptText,
  ArrowRight,
  LockKeyhole,
  FileText,
  Repeat2,
  ChevronDown,
  BellRing,
  SlidersHorizontal,
  Building2,
  Sparkles,
  Zap,
  CreditCard,
  PauseCircle,
  XCircle,
} from "lucide-react";

const methods = [
  {
    icon: Smartphone,
    title: "UPI AutoPay",
    text: "Authorize recurring payments through a supported UPI application. Suitable for eligible subscriptions, utility bills, insurance premiums and loan instalments.",
    points: [
      "Approval through a supported UPI app",
      "Fixed or maximum mandate amount",
      "Mandate controls through supported applications",
    ],
  },
  {
    icon: Landmark,
    title: "Electronic NACH (eNACH)",
    text: "Register a bank account mandate electronically for authorized recurring collections, such as loan repayments, insurance premiums and investment contributions.",
    points: [
      "Bank account-based authorization",
      "Recurring collections under approved terms",
      "Mandate management through the bank or collecting organization",
    ],
  },
];

const automationUseCases = [
  [
    Zap,
    "Utility & Telecom Bills",
    "Set predictable maximum limits for monthly electricity, broadband, and mobile postpaid bills.",
  ],
  [
    CreditCard,
    "OTT & App Subscriptions",
    "Keep entertainment and cloud renewals uninterrupted without re-entering payment details.",
  ],
  [
    Landmark,
    "Loan EMIs & Insurance",
    "Support timely instalment and premium collections to reduce missed due dates.",
  ],
  [
    Repeat2,
    "SIP & Savings Plans",
    "Automate periodic contributions into eligible recurring deposit or investment plans.",
  ],
];

const alertHighlights = [
  [
    "Advance Pre-Debit Notification",
    "Supported banks and UPI apps notify customers ahead of upcoming scheduled debits where applicable.",
  ],
  [
    "Defined Maximum Cap",
    "Variable mandates stay bounded by the maximum amount approved during registration.",
  ],
  [
    "Transparent Reference Trail",
    "Every scheduled debit carries an identifier so users can reconcile statements effortlessly.",
  ],
];

const businessBenefits = [
  {
    label: "Collections",
    value: "Predictable",
    detail: "Reduce manual follow-ups on scheduled dues and renewals.",
  },
  {
    label: "Onboarding",
    value: "Paperless",
    detail: "Electronic mandate setup speeds up customer activation.",
  },
  {
    label: "Tracking",
    value: "Structured",
    detail: "Monitor registration, debit, and rejection statuses cleanly.",
  },
];

const controlActions = [
  [
    PauseCircle,
    "Pause Temporarily",
    "Eligible UPI AutoPay mandates can often be paused through the supporting app during budget changes.",
  ],
  [
    SlidersHorizontal,
    "Review Frequency & Cap",
    "Inspect approved amount limits, billing dates, and validity windows directly inside your mandate dashboard.",
  ],
  [
    XCircle,
    "Cancel Anytime via Official Flow",
    "Use the bank or UPI app cancellation flow—and notify the merchant separately if ending a service agreement.",
  ],
];

const checklist = [
  "Confirm the identity of the merchant, lender or collecting organization.",
  "Review the maximum debit amount, frequency and mandate validity.",
  "Understand the payment agreement before providing authorization.",
  "Maintain adequate account balance before scheduled debits.",
  "Keep the mandate reference and payment confirmations.",
  "Never share your UPI PIN, banking password or OTP with another person.",
];

const faqs = [
  [
    "Do I need to approve every recurring debit?",
    "Eligible recurring debits can be processed under an active mandate. Additional authentication may be required depending on applicable limits, transaction categories and banking rules.",
  ],
  [
    "Can the recurring payment amount change?",
    "Some mandates specify a fixed amount, while others allow variable debits within an approved maximum. Review the amount arrangement before authorizing.",
  ],
  [
    "How can I manage or stop a mandate?",
    "For UPI AutoPay, check the mandate controls in your supported UPI application. For eNACH, use the cancellation or amendment process provided by the bank or collecting organization. Confirm the final status.",
  ],
  [
    "Does cancelling a mandate also cancel my loan or subscription?",
    "No. Cancelling debit authorization does not automatically terminate the underlying agreement or remove outstanding payment obligations. Contact the relevant provider separately.",
  ],
  [
    "Can I change the bank account linked to a mandate?",
    "The process depends on the payment method and provider. You may need to amend the existing mandate or register a new one.",
  ],
];

function Heading({ children, subtitle }) {
  return (
    <div>
      <h2 className="text-2xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-3xl">
        {children}
      </h2>
      {subtitle ? (
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

function ImageShowcase({ src, alt, badge, caption }) {
  return (
    <figure className="group overflow-hidden rounded-3xl border border-[#dcebed] bg-white shadow-[0_18px_45px_rgba(12,61,76,0.10)] motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#eef8fa]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 92vw, 600px"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {badge ? (
          <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3.5 py-1.5 text-xs font-bold text-[#0C3D4C] shadow-md backdrop-blur">
            <Sparkles size={13} className="text-[#65ae31]" />
            {badge}
          </div>
        ) : null}
      </div>
      {caption ? (
        <figcaption className="border-t border-[#dcebed] px-5 py-3 text-xs leading-5 text-slate-500">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export default function RecurringMandateExperience({ serviceSlug }) {
  const isEnach = ["enach", "e-nach"].includes(serviceSlug);

  const steps = [
    {
      icon: FileText,
      title: "Review payment details",
      text: "Check the payment recipient, amount, frequency and validity.",
    },
    {
      icon: isEnach ? Landmark : Smartphone,
      title: "Authorize the mandate",
      text: isEnach
        ? "Complete the bank-supported electronic authentication process."
        : "Approve the request through your supported UPI application.",
    },
    {
      icon: CheckCircle2,
      title: "Confirm registration",
      text: "Wait for the mandate registration result before relying on scheduled payments.",
    },
    {
      icon: CalendarDays,
      title: "Monitor future debits",
      text: "Review payment notifications and verify each debit against your account records.",
    },
  ];

  return (
    <div className="mt-12 space-y-8 text-[#0C3D4C]">
      {/* Section 1: Hero / Overview */}
      <section className="overflow-hidden rounded-[28px] border border-[#d9e9ec] bg-gradient-to-br from-[#edf8fa] to-white p-6 shadow-sm sm:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <ScrollReveal direction="left">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#dceff2] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#026381]">
              <Repeat2 size={16} aria-hidden="true" />
              Automated Mandates
            </div>

            <div className="mt-4">
              <Heading>
                {isEnach
                  ? "Electronic bank mandates for recurring payments"
                  : "Manage recurring payments with UPI AutoPay & eNACH"}
              </Heading>
            </div>

            <p className="mt-4 text-base leading-8 text-slate-600">
              A recurring payment mandate is an authorization that allows
              eligible future payments under agreed conditions. Instead of
              manually repeating the payment each time, customers can authorize
              a defined amount or limit, payment frequency and validity period.
            </p>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#cce4e8] bg-white p-4 shadow-sm">
              <ShieldCheck
                className="mt-1 shrink-0 text-[#026381]"
                aria-hidden="true"
              />
              <p className="text-sm leading-6 text-slate-600">
                Service availability depends on the participating bank, payment
                provider and supported mandate arrangement.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <ImageShowcase
              src="/recurring-mandates/autopay-planning.jpg"
              alt="Person calculating and planning recurring payments on smartphone over bills"
              badge="Smart Scheduling"
              caption="Set up approved recurring authorizations with clear limits and validity."
            />
          </ScrollReveal>
        </div>
      </section>

      {/* Section 2: UPI AutoPay vs eNACH */}
      <section className="rounded-[28px] border border-[#d9e9ec] bg-[#FFF2EA] p-6 sm:p-9">
        <ScrollReveal>
          <Heading subtitle="Understand the two authorization methods before setting up a recurring payment.">
            UPI AutoPay vs eNACH
          </Heading>
        </ScrollReveal>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {methods.map(({ icon: Icon, title, text, points }, i) => (
            <ScrollReveal key={title} delay={i * 0.1}>
              <article className="h-full rounded-2xl border border-[#dcebed] bg-[#f7fbfc] p-6 motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg">
                <Icon
                  size={30}
                  className="mb-4 text-[#026381]"
                  aria-hidden="true"
                />
                <h3 className="text-xl font-bold text-[#0C3D4C]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>

                <ul className="mt-5 space-y-3">
                  {points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm leading-6 text-slate-600"
                    >
                      <CheckCircle2
                        size={17}
                        className="mt-1 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* NEW SECTION 1: Subscriptions, Utility Bills & EMI Automation */}
      <section className="grid items-center gap-8 rounded-[28px] border border-[#dcebed] bg-[linear-gradient(135deg,#f4fbfc_0%,#ffffff_55%,#f4faee_100%)] p-6 shadow-sm sm:p-10 lg:grid-cols-2">
        <ScrollReveal direction="left" className="order-2 lg:order-1">
          <ImageShowcase
            src="/bill-payments/custom/electricity-meter.jpg"
            alt="Utility meter representing automated monthly electricity and bill payments"
            badge="Everyday Automation"
            caption="Never miss monthly utilities, renewals, EMIs, or recurring savings dates."
          />
        </ScrollReveal>

        <ScrollReveal direction="right" className="order-1 lg:order-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#e5f4db] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#46871b]">
            <CalendarDays size={15} />
            Seamless Scheduling
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Automate Utilities, Renewals &amp; Monthly Dues
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
            From household electricity bills and streaming memberships to loan
            EMIs and insurance premiums, recurring mandates turn repetitive
            payment dates into a calm, structured routine.
          </p>

          <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
            {automationUseCases.map(([Icon, title, text], idx) => (
              <ScrollReveal key={title} delay={idx * 0.07}>
                <div className="h-full rounded-2xl border border-[#dcebed] bg-white p-4 shadow-sm motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:shadow-md">
                  <Icon size={21} className="text-[#026381]" />
                  <h3 className="mt-2.5 text-sm font-bold text-[#0C3D4C]">
                    {title}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    {text}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* Section 3: How a recurring mandate works */}
      <section className="rounded-[28px] bg-[#0C3D4C] p-6 sm:p-9">
        <ScrollReveal>
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            How a recurring mandate works
          </h2>
        </ScrollReveal>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <ScrollReveal key={title} delay={i * 0.09}>
              <article className="h-full rounded-2xl border border-white/15 bg-white/10 p-5 motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1.5 hover:bg-white/15">
                <Icon
                  size={27}
                  className="mb-5 text-[#a6dc79]"
                  aria-hidden="true"
                />
                <p className="text-xs font-semibold text-[#a6dc79]">
                  Step {i + 1}
                </p>
                <h3 className="mt-2 font-bold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/80">{text}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* NEW SECTION 2: Pre-Debit Notifications & Transparent Limits */}
      <section className="grid items-center gap-8 rounded-[28px] border border-[#dcebed] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2">
        <ScrollReveal direction="left">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#e3f4f7] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#026381]">
            <BellRing size={15} />
            Stay Informed
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Timely Pre-Debit Alerts &amp; Clear Cap Protection
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
            Every active mandate stays visible. Customers receive reminders
            before eligible debits execute and remain protected by the maximum
            amount and end date they explicitly approved.
          </p>

          <div className="mt-6 space-y-4">
            {alertHighlights.map(([title, desc], idx) => (
              <ScrollReveal key={title} delay={idx * 0.08}>
                <div className="flex items-start gap-3.5 rounded-2xl border border-[#dcebed] bg-[#f8fbfc] p-4 motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-0.5 hover:shadow-md">
                  <LockKeyhole
                    size={20}
                    className="mt-0.5 shrink-0 text-[#026381]"
                  />
                  <div>
                    <h3 className="font-bold text-[#0C3D4C]">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right">
          <ImageShowcase
            src="/recurring-mandates/enach-records.jpg"
            alt="Hands reviewing bank statement, calculator and laptop for upcoming mandate debits"
            badge="Advance Alerts"
            caption="Stay ahead of every upcoming mandate debit with timely reminders."
          />
        </ScrollReveal>
      </section>

      {/* Section 4: Before You Authorize Checklist */}
      <section className="rounded-[28px] border border-[#d9e9ec] bg-white p-6 sm:p-9">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <ScrollReveal direction="left">
            <ImageShowcase
              src="/account-hub/monthly-checkup.jpg"
              alt="Person reviewing monthly recurring expenses and account checkup carefully"
              badge="Safety Checklist"
              caption="Always verify mandate amount, frequency, and validity before authorizing."
            />
          </ScrollReveal>

          <ScrollReveal direction="right">
            <Heading>Before you authorize a mandate</Heading>

            <ul className="mt-6 space-y-4">
              {checklist.map((text) => (
                <li
                  key={text}
                  className="flex items-start gap-3 text-sm leading-7 text-slate-600"
                >
                  <CheckCircle2
                    size={20}
                    className="mt-1 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  {text}
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      {/* NEW SECTION 3: Business & Lender Collection Reliability */}
      <section className="grid items-center gap-8 rounded-[28px] bg-[linear-gradient(135deg,#082d38_0%,#0C3D4C_60%,#115165_100%)] p-6 text-white shadow-lg sm:p-10 lg:grid-cols-2">
        <ScrollReveal direction="left" className="order-2 lg:order-1">
          <ImageShowcase
            src="/account-hub/tab-balance-settlements.jpg"
            alt="Structured financial balance and settlement reporting for recurring collections"
            badge="Reliable Settlements"
            caption="Organized reconciliation keeps businesses, NBFCs, and subscription teams aligned."
          />
        </ScrollReveal>

        <ScrollReveal direction="right" className="order-1 lg:order-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#a6dc79]">
            <Building2 size={15} />
            For Organizations
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Predictable Cash Flow for Lenders &amp; Subscription Teams
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/80 sm:text-base">
            Electronic mandates cut manual reminder cycles, streamline monthly
            reconciliation, and help organizations deliver a smoother repayment
            or renewal experience to every customer.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-3">
            {businessBenefits.map(({ label, value, detail }, i) => (
              <ScrollReveal key={label} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#a6dc79]">
                    {label}
                  </p>
                  <p className="mt-1.5 text-xl font-extrabold text-white">
                    {value}
                  </p>
                  <p className="mt-1.5 text-xs leading-5 text-white/75">
                    {detail}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* NEW SECTION 4: Full Pause, Modify & Cancel Controls */}
      <section className="grid items-center gap-8 rounded-[28px] border border-[#dcebed] bg-[linear-gradient(135deg,#eef8fa_0%,#ffffff_55%,#f2f9ed_100%)] p-6 shadow-sm sm:p-10 lg:grid-cols-2">
        <ScrollReveal direction="left">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#e3f4f7] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#026381]">
            <SlidersHorizontal size={15} />
            User Control
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Manage, Pause or Revoke Mandates Anytime
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
            Authorizing a recurring payment never locks you in permanently.
            Supported platforms give clear visibility into active mandates so
            you can review, pause, or submit cancellation requests through
            official channels.
          </p>

          <div className="mt-6 space-y-4">
            {controlActions.map(([Icon, title, desc], idx) => (
              <ScrollReveal key={title} delay={idx * 0.08}>
                <div className="flex items-start gap-4 rounded-2xl border border-[#dcebed] bg-white p-4 shadow-sm motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-0.5 hover:shadow-md">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#eef8fa] text-[#026381]">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3 className="font-bold text-[#0C3D4C]">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right">
          <ImageShowcase
            src="/account-hub/tab-profile-security.jpg"
            alt="Secure account profile and recurring mandate management settings"
            badge="Full Visibility"
            caption="Review active authorizations and keep complete control over scheduled payments."
          />
        </ScrollReveal>
      </section>

      {/* Section 5: Mandate activation and debit status */}
      <section className="rounded-[28px] border border-[#d9e9ec] bg-[#f1f9fa] p-6 sm:p-9">
        <ScrollReveal>
          <Heading subtitle="Mandate approval and payment completion are separate events. An active mandate does not mean that a scheduled payment has already been collected.">
            Mandate activation and debit status
          </Heading>
        </ScrollReveal>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            {
              icon: CheckCircle2,
              title: "Registered",
              color: "bg-emerald-50 border-emerald-200 text-emerald-800",
              text: "The mandate has been accepted. Check its validity and scheduled payment conditions.",
            },
            {
              icon: Clock3,
              title: "Pending",
              color: "bg-amber-50 border-amber-200 text-amber-800",
              text: "The request is awaiting a final response. Verify its status before submitting another request.",
            },
            {
              icon: ReceiptText,
              title: "Rejected or debit failed",
              color: "bg-red-50 border-red-200 text-red-800",
              text: "Review the rejection or payment failure reason and contact the relevant provider if unresolved.",
            },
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
            Need help with a mandate request? Keep the reference number
            available when contacting support.
          </p>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#026381] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0C3D4C]"
          >
            Contact FinUnique <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Section 6: FAQs */}
      <section className="rounded-[28px] border border-[#d9e9ec] bg-white p-6 sm:p-9">
        <Heading>Common questions about recurring mandates</Heading>

        <div className="mt-6 space-y-3">
          {faqs.map(([question, answer]) => (
            <details
              key={question}
              className="group rounded-xl border border-[#dcebed] bg-[#f8fbfc] px-5 py-4 transition-colors hover:border-[#026381] open:bg-white"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold leading-6 text-[#0C3D4C]">
                {question}
                <ChevronDown
                  size={19}
                  className="shrink-0 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-4 text-sm leading-7 text-slate-600">{answer}</p>
            </details>
          ))}
        </div>

        <p className="mt-6 text-xs leading-6 text-slate-500">
          Further information:{" "}
          <a
            href="https://www.npci.org.in/product/bhim"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            NPCI UPI guidance
          </a>
          {" · "}
          <a
            href="https://www.npci.org.in/what-we-do/nach/faqs/emandate-esign-variant/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            NPCI electronic mandate guidance
          </a>
        </p>
      </section>
    </div>
  );
}
