import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "../ScrollReveal";
import {
  Smartphone,
  ShieldCheck,
  Wallet,
  ListChecks,
  CheckCircle2,
  Clock3,
  XCircle,
  Landmark,
  BadgeIndianRupee,
  LockKeyhole,
  MapPin,
  BarChart3,
  ReceiptText,
  Users,
  ArrowRight,
  Sparkles,
  FileCheck2,
  Handshake,
} from "lucide-react";

const steps = [
  [
    Smartphone,
    "Enter withdrawal details",
    "Provide your mobile number, withdrawal amount and UPI ID using the form above.",
  ],
  [
    ListChecks,
    "Review the request",
    "Confirm outlet eligibility, cash availability, applicable charges and limits.",
  ],
  [
    ShieldCheck,
    "Authorize payment",
    "Verify the payment details and approve through the supported UPI app.",
  ],
  [
    Wallet,
    "Collect your cash",
    "Collect cash after confirmation and retain your transaction reference.",
  ],
];

const faqs = [
  [
    "Can every UPI-enabled shop offer cash withdrawals?",
    "No. The outlet must be eligible for a supported cash withdrawal arrangement.",
  ],
  [
    "Is a physical debit card required?",
    "The UPI-based withdrawal flow uses a supported UPI application for payment authorization.",
  ],
  [
    "Are withdrawal limits and charges fixed?",
    "Applicable limits and charges depend on the supported arrangement and relevant rules.",
  ],
  [
    "How can retailers offer this service?",
    "Contact FinUnique to confirm availability, eligibility and onboarding requirements.",
  ],
];

const cashAccessHighlights = [
  {
    icon: MapPin,
    title: "Neighborhood Convenience",
    text: "Bring assisted cash withdrawal closer to residential streets, local markets, and transit hubs.",
  },
  {
    icon: Clock3,
    title: "Extended Store Hours",
    text: "Eligible retail counters often stay open longer than traditional bank branches, supporting urgent needs.",
  },
  {
    icon: Handshake,
    title: "Guided Human Support",
    text: "First-time digital users receive clear step-by-step assistance from a trained store attendant.",
  },
];

const liquidityFeatures = [
  {
    label: "Daily Ledger",
    value: "Automated",
    detail: "Track every approved payout alongside reference IDs.",
  },
  {
    label: "Reconciliation",
    value: "Real-Time",
    detail: "Match physical cash drawer totals with settled balances.",
  },
  {
    label: "Audit Trail",
    value: "Verified",
    detail: "Retain clear closing records for partner review.",
  },
];

const securityPillars = [
  [
    "PIN-Free Verification for Payouts",
    "Cashpoint attendants never ask for your UPI PIN, OTP, or banking password at any step.",
  ],
  [
    "Reference-Backed Receipts",
    "Every completed transaction generates a verifiable reference ID for both customer and merchant.",
  ],
  [
    "Transparent Pre-Approval Check",
    "Customers review outlet identity, withdrawal amount, and applicable fees before approving.",
  ],
];

const onboardingPhases = [
  [
    "01",
    "Submit Store Profile",
    "Share basic business details, outlet location, and contact preferences with the onboarding team.",
  ],
  [
    "02",
    "Eligibility & KYC Review",
    "Complete standard verification and confirm participation guidelines for assisted cash services.",
  ],
  [
    "03",
    "Activate & Serve",
    "Receive orientation materials, reconciliation guidance, and go live as a supported FinUnique cashpoint.",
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

export default function UpiCashpointExperience() {
  return (
    <div className="mt-12 space-y-8 text-[#0C3D4C]">
      {/* Section 1: Understanding UPI Cashpoint (Replaced Real Image) */}
      <section className="grid items-center gap-8 rounded-[28px] border border-[#dcebed] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2">
        <ScrollReveal direction="left">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#eef8fa] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#026381]">
            <BadgeIndianRupee size={16} />
            Assisted Cash Access
          </div>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Understanding UPI Cashpoint
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            UPI Cashpoint is an assisted cash withdrawal arrangement that allows
            eligible customers to authorize a UPI transaction and receive
            physical cash at a supported outlet.
          </p>

          <p className="mt-3 leading-7 text-slate-600">
            Availability depends on the participating provider, bank, outlet and
            applicable withdrawal requirements.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#d6eef2] bg-[#eef8fa] p-5 motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:shadow-md">
              <Smartphone className="mb-3 text-[#026381]" />
              <h3 className="font-bold">For Customers</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                An alternative way to access cash at eligible locations.
              </p>
            </div>

            <div className="rounded-2xl border border-[#dcefd3] bg-[#f0f8ec] p-5 motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:shadow-md">
              <Landmark className="mb-3 text-[#65ae31]" />
              <h3 className="font-bold">For Retailers</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Explore eligibility for offering assisted withdrawal services.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-[#dcebed] bg-[#f8fbfc] p-5">
            <h3 className="flex items-center gap-2 text-lg font-bold text-[#0C3D4C]">
              <Wallet size={22} className="text-[#026381]" />
              Retailer Cash Management
            </h3>

            <ul className="mt-4 space-y-3.5">
              {[
                [
                  "Maintain Withdrawal Records",
                  "Record the transaction reference and actual cash amount handed to the customer.",
                ],
                [
                  "Reconcile Transactions",
                  "Match confirmed payouts with cash balances and available settlement records.",
                ],
                [
                  "Manage Transaction Disputes",
                  "Follow the supported provider process when a payment or cash payout is disputed.",
                ],
              ].map(([title, desc]) => (
                <li key={title} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-1 shrink-0 text-[#65ae31]"
                  />
                  <div>
                    <h4 className="text-sm font-bold">{title}</h4>
                    <p className="mt-0.5 text-sm leading-6 text-slate-600">
                      {desc}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right">
          <ImageShowcase
            src="/upi-cashpoint/indian-retail-store.jpg"
            alt="Modern Indian assisted retail cashpoint interior with attendant helping customer"
            badge="Verified Retail Outlet"
            caption="Modern assisted cashpoint counter built for smooth, transparent customer service."
          />
        </ScrollReveal>
      </section>

      {/* Section 2: How It Works */}
      <section className="rounded-[28px] border border-[#dcebed] bg-white p-6 sm:p-10">
        <ScrollReveal>
          <Heading subtitle="Submitting a request does not by itself confirm a cash withdrawal.">
            How UPI Cashpoint Works
          </Heading>
        </ScrollReveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {steps.map(([Icon, title, description], index) => (
            <ScrollReveal key={title} delay={index * 0.08} className="h-full">
              <article className="h-full rounded-2xl border border-[#dcebed] bg-[#f8fbfc] p-6 motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1.5 hover:border-[#026381]/40 hover:shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#e2f3f6] text-[#026381]">
                    <Icon size={24} />
                  </span>
                  <span className="text-xl font-extrabold text-[#026381]/80">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {description}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* NEW PAGE SECTION 1: Community & Semi-Urban Cash Access */}
      <section className="grid items-center gap-8 rounded-[28px] border border-[#dcebed] bg-[linear-gradient(135deg,#f4fbfc_0%,#ffffff_55%,#f4faee_100%)] p-6 shadow-sm sm:p-10 lg:grid-cols-2">
        <ScrollReveal direction="left" className="order-2 lg:order-1">
          <ImageShowcase
            src="/upi-cashpoint/cashpoint-rural-access.jpg"
            alt="Local Indian merchant assisting semi-urban community members with cash access"
            badge="Community Reach"
            caption="Extending dependable digital-to-cash convenience beyond metro ATM corridors."
          />
        </ScrollReveal>

        <ScrollReveal direction="right" className="order-1 lg:order-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#e5f4db] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#46871b]">
            <MapPin size={15} />
            Last-Mile Access
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Bridging Cash Access in Every Town &amp; Locality
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
            Across semi-urban markets and fast-growing neighborhoods, eligible
            local stores act as reliable touchpoints where customers can convert
            digital UPI balances into everyday cash without long travel queues.
          </p>

          <div className="mt-6 space-y-4">
            {cashAccessHighlights.map(({ icon: Icon, title, text }, idx) => (
              <ScrollReveal key={title} delay={idx * 0.08}>
                <div className="flex items-start gap-4 rounded-2xl border border-[#dcebed] bg-white p-4 shadow-sm transition-all hover:border-[#026381]/30 hover:shadow-md">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#eef8fa] text-[#026381]">
                    <Icon size={21} />
                  </span>
                  <div>
                    <h3 className="font-bold text-[#0C3D4C]">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {text}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* NEW PAGE SECTION 2: Instant Liquidity & Daily Settlement Tracker */}
      <section className="grid items-center gap-8 rounded-[28px] border border-[#dcebed] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2">
        <ScrollReveal direction="left">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#e3f4f7] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#026381]">
            <BarChart3 size={15} />
            Smart Operations
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Clear Liquidity &amp; Daily Settlement Visibility
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
            Running an efficient cashpoint means knowing your exact payout
            volume, digital credits, and drawer cash position at every shift
            close. Structured digital logs keep store accounting effortless and
            error-free.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-3">
            {liquidityFeatures.map(({ label, value, detail }, i) => (
              <ScrollReveal key={label} delay={i * 0.1}>
                <div className="h-full rounded-2xl border border-[#dcebed] bg-[#f8fbfc] p-4 text-left motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:shadow-md">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#026381]">
                    {label}
                  </p>
                  <p className="mt-1.5 text-xl font-extrabold text-[#0C3D4C]">
                    {value}
                  </p>
                  <p className="mt-1.5 text-xs leading-5 text-slate-600">
                    {detail}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right">
          <ImageShowcase
            src="/upi-cashpoint/cashpoint-retailer-dashboard.jpg"
            alt="Store owner reviewing daily cashpoint reconciliation charts on laptop"
            badge="Real-Time Logs"
            caption="Organized payout reporting helps merchants balance cash drawers smoothly every evening."
          />
        </ScrollReveal>
      </section>

      {/* Section: Compare Cash Withdrawal Methods */}
      <section className="rounded-[28px] border border-[#dcebed] bg-white p-6 sm:p-10">
        <Heading>Compare Cash Withdrawal Methods</Heading>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            [
              "UPI Cashpoint",
              "Eligible assisted outlet",
              "Supported UPI application",
            ],
            [
              "ATM / UPI-ATM",
              "Participating ATM",
              "Debit card and PIN or supported UPI withdrawal",
            ],
            [
              "AePS",
              "Authorized AePS touchpoint",
              "Aadhaar-linked account and biometric authentication",
            ],
          ].map(([title, location, method], index) => (
            <ScrollReveal key={title} delay={index * 0.08}>
              <article className="h-full rounded-2xl border border-[#dcebed] bg-[#f7fbfc] p-6 motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:shadow-md">
                <h3 className="text-xl font-bold text-[#026381]">{title}</h3>
                <p className="mt-4 text-sm font-semibold">Location</p>
                <p className="mt-1 text-sm text-slate-600">{location}</p>
                <p className="mt-4 text-sm font-semibold">Authorization</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {method}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* NEW PAGE SECTION 3: Multi-Layer Security & Receipt Verification */}
      <section className="grid items-center gap-8 rounded-[28px] bg-[linear-gradient(135deg,#082d38_0%,#0C3D4C_60%,#115165_100%)] p-6 text-white shadow-lg sm:p-10 lg:grid-cols-2">
        <ScrollReveal direction="left" className="order-2 lg:order-1">
          <ImageShowcase
            src="/upi-cashpoint/cashpoint-security-verify.jpg"
            alt="Store attendant handing verified thermal receipt and cash over clean counter"
            badge="Verified Handover"
            caption="Every assisted withdrawal pairs digital confirmation with transparent cash handover."
          />
        </ScrollReveal>

        <ScrollReveal direction="right" className="order-1 lg:order-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#a6dc79]">
            <ReceiptText size={15} />
            Trust &amp; Verification
          </div>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Every Rupee Backed by Clear Verification
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/80 sm:text-base">
            Confidence starts with transparency. Before cash changes hands, both
            customer and outlet confirm the exact status, amount, and reference
            number directly inside the supported workflow.
          </p>

          <div className="mt-6 space-y-4">
            {securityPillars.map(([title, desc], idx) => (
              <ScrollReveal key={title} delay={idx * 0.08}>
                <div className="flex gap-3.5 rounded-2xl border border-white/12 bg-white/5 p-4 backdrop-blur-sm">
                  <FileCheck2
                    size={22}
                    className="mt-0.5 shrink-0 text-[#a6dc79]"
                  />
                  <div>
                    <h3 className="font-bold text-white">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-white/75">
                      {desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* Section: Secure Withdrawal Guidelines */}
      <section className="rounded-[28px] bg-[#0C3D4C] p-6 text-white sm:p-10">
        <ScrollReveal>
          <LockKeyhole size={32} className="mb-4 text-[#a6dc79]" />
          <h2 className="text-3xl font-extrabold">
            Secure Withdrawal Guidelines
          </h2>
        </ScrollReveal>

        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {[
            "Never share your UPI PIN, OTP or banking password.",
            "Verify the recipient and amount before approving payment.",
            "Avoid unexpected payment links and unverified QR codes.",
            "Contact your bank or UPI app support if transaction details appear incorrect.",
          ].map((tip) => (
            <div
              key={tip}
              className="flex gap-3 rounded-xl border border-white/10 bg-white/5 p-5 motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:scale-[1.015] hover:bg-white/10"
            >
              <CheckCircle2 size={21} className="shrink-0 text-[#a6dc79]" />
              <p className="text-sm leading-6">{tip}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section: Transaction Status */}
      <section className="rounded-[28px] border border-[#dcebed] bg-white p-6 sm:p-10">
        <Heading>Understand Your Transaction Status</Heading>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {[
            [
              CheckCircle2,
              "Success",
              "Confirm the cash received and retain your transaction reference.",
              "bg-green-50 text-green-700",
            ],
            [
              Clock3,
              "Pending",
              "Check the status in your UPI app before attempting another payment.",
              "bg-amber-50 text-amber-700",
            ],
            [
              XCircle,
              "Failed",
              "Check whether your account was debited and report any unresolved debit to your bank.",
              "bg-red-50 text-red-700",
            ],
          ].map(([Icon, title, description, color]) => (
            <article key={title} className={"rounded-2xl p-6 " + color}>
              <Icon size={27} />
              <h3 className="mt-4 text-xl font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-700">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* NEW PAGE SECTION 4: Partner Onboarding & Store Network Growth */}
      <section className="grid items-center gap-8 rounded-[28px] border border-[#dcebed] bg-[linear-gradient(135deg,#eef8fa_0%,#ffffff_55%,#f2f9ed_100%)] p-6 shadow-sm sm:p-10 lg:grid-cols-2">
        <ScrollReveal direction="left">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#e3f4f7] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#026381]">
            <Users size={15} />
            Partner Network
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Grow Your Store Footfall as a Cashpoint Partner
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
            Adding assisted digital financial services turns everyday retail
            counters into trusted neighborhood hubs—attracting repeat visits and
            building stronger community loyalty.
          </p>

          <div className="mt-6 space-y-4">
            {onboardingPhases.map(([num, title, desc], idx) => (
              <ScrollReveal key={num} delay={idx * 0.08}>
                <div className="flex items-start gap-4 rounded-2xl border border-[#dcebed] bg-white p-4 shadow-sm">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#026381] text-sm font-extrabold text-white">
                    {num}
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

          <Link
            href="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#026381] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#0C3D4C]"
          >
            Become a Cashpoint Partner <ArrowRight size={17} />
          </Link>
        </ScrollReveal>

        <ScrollReveal direction="right">
          <ImageShowcase
            src="/upi-cashpoint/retail-counter.jpg"
            alt="Indian small-business owners reviewing digital cashpoint setup with onboarding specialist"
            badge="Guided Onboarding"
            caption="Dedicated onboarding specialists help eligible retailers launch smoothly."
          />
        </ScrollReveal>
      </section>

      {/* Section: FAQs */}
      <section className="rounded-[28px] border border-[#dcebed] bg-[#EEF4F8] p-6 sm:p-10">
        <Heading>Frequently Asked Questions</Heading>

        <div className="mt-6 space-y-3">
          {faqs.map(([question, answer]) => (
            <details
              key={question}
              className="group rounded-xl border border-[#dcebed] bg-[#f8fbfc] p-5 transition-colors hover:border-[#026381]/40"
            >
              <summary className="cursor-pointer font-bold">{question}</summary>
              <p className="mt-3 text-sm leading-7 text-slate-600">{answer}</p>
            </details>
          ))}
        </div>

        <Link
          href="/contact"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#026381] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#0C3D4C]"
        >
          Contact FinUnique <ArrowRight size={16} />
        </Link>

        <p className="mt-5 text-xs text-slate-500">
          Official guidance:{" "}
          <a
            className="underline"
            href="https://www.rbi.org.in/CommonPerson/English/scripts/FAQs.aspx?Id=3149"
          >
            RBI
          </a>
          {" | "}
          <a className="underline" href="https://www.npci.org.in/product/upi">
            NPCI
          </a>
        </p>
      </section>
    </div>
  );
}
