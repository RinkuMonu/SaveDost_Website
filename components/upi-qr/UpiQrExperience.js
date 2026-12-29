import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "../ScrollReveal";
import {
  ScanLine,
  Smartphone,
  ShieldCheck,
  ReceiptText,
  CheckCircle2,
  Clock3,
  XCircle,
  Wallet,
  ListChecks,
  LockKeyhole,
  ArrowRight,
  Store,
  Truck,
  Volume2,
  ShieldAlert,
  Sparkles,
  Coffee,
  ShoppingBag,
  Stethoscope,
  Utensils,
} from "lucide-react";

const steps = [
  [
    ScanLine,
    "Scan the Payment QR",
    "Open a supported UPI application and scan the verified payment QR displayed by the merchant.",
  ],
  [
    ListChecks,
    "Review Payment Details",
    "Check the recipient name and confirm the payment amount before continuing.",
  ],
  [
    LockKeyhole,
    "Authorize the Payment",
    "Complete the authorization requested by your UPI application.",
  ],
  [
    ReceiptText,
    "Confirm the Transaction",
    "Check the payment status and retain the available transaction reference.",
  ],
];

const faqs = [
  [
    "Does the customer need the same UPI app as the merchant?",
    "Generally, interoperable UPI QR codes can be scanned using different supported UPI applications.",
  ],
  [
    "Can a business use a personal UPI QR?",
    "Businesses should check the merchant onboarding and account requirements of their bank or payment provider.",
  ],
  [
    "Can a printed QR code stop working?",
    "A QR code may become unusable if damaged or if the associated payment account becomes inactive. Request an updated code through your provider.",
  ],
  [
    "Are QR payment charges and limits the same for everyone?",
    "Applicable payment limits and charges depend on the transaction type, bank, payment arrangement and relevant rules.",
  ],
];

const businessVerticals = [
  [Coffee, "Cafes & QSRs", "Table-top QR tents keep table turns fast and splitting bills effortless."],
  [ShoppingBag, "Retail Boutiques", "Accept interoperable payments from any supported UPI app at checkout."],
  [Stethoscope, "Clinics & Pharmacies", "Contactless payment confirmation minimizes counter congestion."],
  [Utensils, "Bakeries & Dining", "Instant receipts help staff pack and dispatch orders without delays."],
];

const doorstepPoints = [
  [
    "Order-Linked Amounts",
    "Dynamic QR codes can carry the exact payable amount to reduce typing errors at the doorstep.",
  ],
  [
    "Reduced Cash Handling",
    "Executives carry less loose change and close evening route reconciliations faster.",
  ],
  [
    "Instant Dispatch Sync",
    "Customers approve directly from their phone while the delivery agent confirms completion immediately.",
  ],
];

const soundboxBenefits = [
  {
    title: "Instant Voice Confirmation",
    text: "Audible payment alerts let busy staff confirm receipts hands-free without unlocking a phone.",
  },
  {
    title: "Built for Peak Hours",
    text: "Keep queues moving smoothly during festival rushes, lunch hours, and evening grocery peaks.",
  },
  {
    title: "Less Screenshot Reliance",
    text: "Verify genuine incoming credits directly through merchant alerts instead of visual screenshots.",
  },
];

const qrIntegritySteps = [
  [
    "Inspect Counter Displays Daily",
    "Ensure official standees remain intact and free from pasted stickers or altered codes.",
  ],
  [
    "Match Merchant Display Name",
    "Encourage customers to verify the registered business name inside their UPI app before paying.",
  ],
  [
    "Request Replacements via Official Channels",
    "Always replace faded or damaged standees through your authorized FinUnique support team.",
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

export default function UpiQrExperience() {
  return (
    <div className="mt-12 space-y-8 text-[#0C3D4C]">
      {/* Section 1: UPI QR Introduction (Replaced Real Image) */}
      <section className="grid items-center gap-8 rounded-[28px] border border-[#dcebed] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2">
        <ScrollReveal direction="left">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#e3f4f7] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#026381]">
            <ScanLine size={16} />
            Interoperable Acceptance
          </div>

          <div className="mt-4">
            <Heading>Digital Payments Through UPI QR</Heading>
          </div>

          <p className="mt-4 text-base leading-8 text-slate-600">
            UPI QR payments allow customers to scan an eligible payment code
            using a supported UPI application and authorize a transfer to the
            intended recipient.
          </p>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            QR-based payment acceptance can be used at retail counters and other
            eligible businesses, depending on their payment provider and
            merchant arrangements.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#d6eef2] bg-[#eef8fa] p-5 motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:shadow-md">
              <Smartphone size={25} className="mb-3 text-[#026381]" />
              <h3 className="font-bold">For Customers</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Scan the displayed payment code without manually entering the
                complete recipient account details.
              </p>
            </div>

            <div className="rounded-2xl border border-[#dcefd3] bg-[#f0f8ec] p-5 motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:shadow-md">
              <Wallet size={25} className="mb-3 text-[#65ae31]" />
              <h3 className="font-bold">For Merchants</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Accept eligible digital payments through an approved merchant
                payment arrangement.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right">
          <ImageShowcase
            src="/upi-qr/qr-cafe-hospitality.jpg"
            alt="Customer scanning countertop QR standee at modern Indian bakery and grocery counter"
            badge="Fast Checkout"
            caption="Seamless scan-and-pay acceptance across modern retail counters."
          />
        </ScrollReveal>
      </section>

      {/* Section 2: Static vs Dynamic QR Comparison */}
      <section className="rounded-[28px] border border-[#dcebed] bg-white p-6 sm:p-10">
        <ScrollReveal>
          <Heading subtitle="Understand how reusable merchant codes differ from transaction-specific payment codes.">
            Static QR vs Dynamic QR
          </Heading>
        </ScrollReveal>

        <div className="mt-7 grid gap-5 md:grid-cols-2">
          <ScrollReveal direction="left" className="h-full">
            <article className="h-full overflow-hidden rounded-2xl border border-[#dcebed] bg-[#f8fbfc] motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg">
              <div className="bg-[#026381] p-6 text-white">
                <ScanLine size={32} />
                <h3 className="mt-4 text-2xl font-extrabold">Static QR</h3>
                <p className="mt-2 text-sm text-white/80">
                  Reusable merchant payment code
                </p>
              </div>
              <div className="space-y-4 p-6">
                {[
                  [
                    "QR Usage",
                    "The same code can be used for multiple customer payments.",
                  ],
                  [
                    "Payment Amount",
                    "Customers often enter the required amount manually.",
                  ],
                  [
                    "Common Use",
                    "Retail counters, small stores and service businesses.",
                  ],
                  [
                    "Record Matching",
                    "Payments may need to be matched manually against individual sales.",
                  ],
                ].map(([title, text]) => (
                  <div
                    key={title}
                    className="border-b border-[#dcebed] pb-3 last:border-0"
                  >
                    <h4 className="text-sm font-bold">{title}</h4>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          </ScrollReveal>

          <ScrollReveal direction="right" className="h-full">
            <article className="h-full overflow-hidden rounded-2xl border border-[#dcebed] bg-[#f8fbfc] motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg">
              <div className="bg-[#0C3D4C] p-6 text-white">
                <ReceiptText size={32} className="text-[#a6dc79]" />
                <h3 className="mt-4 text-2xl font-extrabold">Dynamic QR</h3>
                <p className="mt-2 text-sm text-white/80">
                  Transaction-specific payment code
                </p>
              </div>
              <div className="space-y-4 p-6">
                {[
                  [
                    "QR Usage",
                    "Generated for a particular payment or order.",
                  ],
                  [
                    "Payment Amount",
                    "The amount can be included in the code when configured.",
                  ],
                  [
                    "Common Use",
                    "Billing counters, invoices and integrated checkout systems.",
                  ],
                  [
                    "Record Matching",
                    "An associated order reference can help identify the relevant payment.",
                  ],
                ].map(([title, text]) => (
                  <div
                    key={title}
                    className="border-b border-[#dcebed] pb-3 last:border-0"
                  >
                    <h4 className="text-sm font-bold">{title}</h4>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          </ScrollReveal>
        </div>

        <p className="mt-5 rounded-xl bg-[#eef8fa] p-4 text-sm leading-6 text-slate-600">
          Available QR features depend on the merchant payment provider and its
          supported configuration.
        </p>
      </section>

      {/* NEW PAGE SECTION 1: QR Across Everyday Businesses */}
      <section className="grid items-center gap-8 rounded-[28px] border border-[#dcebed] bg-[linear-gradient(135deg,#f4fbfc_0%,#ffffff_55%,#f4faee_100%)] p-6 shadow-sm sm:p-10 lg:grid-cols-2">
        <ScrollReveal direction="left" className="order-2 lg:order-1">
          <ImageShowcase
            src="/upi-cashpoint/cash-rural-access.jpg"
            alt="Friends scanning minimalist wooden QR tent card at a bright Indian cafe table"
            badge="Every Vertical"
            caption="Interoperable QR acceptance adapts naturally to cafes, retail stores, and clinics."
          />
        </ScrollReveal>

        <ScrollReveal direction="right" className="order-1 lg:order-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#e5f4db] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#46871b]">
            <Store size={15} />
            Built for Every Business
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            From Neighborhood Cafes to High-Volume Retail
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
            One unified QR display lets customers pay effortlessly from their
            preferred UPI app—whether at a cozy cafe table, boutique counter, or
            busy pharmacy desk.
          </p>

          <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
            {businessVerticals.map(([Icon, title, text], idx) => (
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

      {/* Section 3: Payment Process */}
      <section className="rounded-[28px] bg-[#0C3D4C] p-6 text-white sm:p-10">
        <ScrollReveal>
          <h2 className="text-2xl font-extrabold sm:text-3xl">
            From Scanning to Payment Confirmation
          </h2>
        </ScrollReveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {steps.map(([Icon, title, text], index) => (
            <ScrollReveal key={title} delay={index * 0.09} className="h-full">
              <article className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1.5 hover:bg-white/10">
                <div className="flex items-center justify-between">
                  <Icon size={28} className="text-[#a6dc79]" />
                  <span className="font-bold text-[#a6dc79]">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/80">{text}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* NEW PAGE SECTION 2: Doorstep & On-the-Go Dynamic QR Collections */}
      <section className="grid items-center gap-8 rounded-[28px] border border-[#dcebed] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2">
        <ScrollReveal direction="left">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#e3f4f7] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#026381]">
            <Truck size={15} />
            Mobile Collections
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Effortless Doorstep &amp; Field QR Payments
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
            Take digital acceptance beyond the shop counter. Delivery teams and
            service technicians can collect exact invoice amounts right at the
            customer&apos;s doorstep with dynamic QR screens.
          </p>

          <div className="mt-6 space-y-4">
            {doorstepPoints.map(([title, desc], idx) => (
              <ScrollReveal key={title} delay={idx * 0.08}>
                <div className="flex items-start gap-3.5 rounded-2xl border border-[#dcebed] bg-[#f8fbfc] p-4">
                  <CheckCircle2
                    size={21}
                    className="mt-0.5 shrink-0 text-[#65ae31]"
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
            src="/upi-qr/qr-delivery-doorstep.jpg"
            alt="Indian delivery executive showing dynamic QR screen to homeowner at apartment door"
            badge="Pay on Delivery"
            caption="Dynamic QR codes simplify contactless collections for field and delivery teams."
          />
        </ScrollReveal>
      </section>

      {/* Section 4: Merchant Records (Replaced Real Image) */}
      <section className="grid items-center gap-8 rounded-[28px] border border-[#dcebed] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2">
        <ScrollReveal direction="left">
          <ImageShowcase
            src="/upi-qr/qr-records-counter.jpg"
            alt="Clean checkout desk with payment analytics tablet, thermal receipt printer, and ledger"
            badge="Smart Reconciliation"
            caption="Structured digital logs help merchants match every incoming payment with sales records."
          />
        </ScrollReveal>

        <ScrollReveal direction="right">
          <Heading subtitle="Merchants should match digital payments with their sales records before treating an order as paid.">
            Manage QR Payment Records
          </Heading>

          <div className="mt-6 space-y-5">
            {[
              [
                "Verify Incoming Payments",
                "Check the payment confirmation in the merchant application or bank records rather than relying only on a customer screenshot.",
              ],
              [
                "Match Payments with Orders",
                "Use the payment amount and available reference to reconcile the relevant invoice or sale.",
              ],
              [
                "Review Settlement Records",
                "Compare confirmed transactions with bank credits according to the provider settlement arrangement.",
              ],
              [
                "Handle Refunds Properly",
                "Follow the approved payment-provider process when a refund or payment dispute is required.",
              ],
            ].map(([title, text]) => (
              <div key={title} className="flex items-start gap-3">
                <CheckCircle2
                  size={22}
                  className="mt-0.5 shrink-0 text-[#65ae31]"
                />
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

      {/* NEW PAGE SECTION 3: Audio Confirmation & Peak-Hour Checkout Flow */}
      <section className="grid items-center gap-8 rounded-[28px] bg-[linear-gradient(135deg,#082d38_0%,#0C3D4C_60%,#115165_100%)] p-6 text-white shadow-lg sm:p-10 lg:grid-cols-2">
        <ScrollReveal direction="left">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#a6dc79]">
            <Volume2 size={15} />
            Voice Alert Speed
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Stay Focused on Customers During Rush Hours
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/80 sm:text-base">
            During peak evenings at pharmacies, groceries, and quick-service
            counters, audible payment confirmations help teams verify transactions
            instantly without interrupting packing or service.
          </p>

          <div className="mt-6 space-y-4">
            {soundboxBenefits.map(({ title, text }, idx) => (
              <ScrollReveal key={title} delay={idx * 0.08}>
                <div className="rounded-2xl border border-white/12 bg-white/5 p-4 backdrop-blur-sm">
                  <h3 className="font-bold text-[#a6dc79]">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-white/80">{text}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right">
          <ImageShowcase
            src="/upi-cashpoint/cash-currency-handling.jpg"
            alt="Busy Indian pharmacy counter with pharmacist and compact payment soundbox"
            badge="Peak-Hour Ready"
            caption="Instant audio cues keep high-traffic checkout counters confident and speedy."
          />
        </ScrollReveal>
      </section>

      {/* NEW PAGE SECTION 4: Smart QR Protection & Official Onboarding */}
      <section className="grid items-center gap-8 rounded-[28px] border border-[#dcebed] bg-[linear-gradient(135deg,#eef8fa_0%,#ffffff_55%,#f2f9ed_100%)] p-6 shadow-sm sm:p-10 lg:grid-cols-2">
        <ScrollReveal direction="left" className="order-2 lg:order-1">
          <ImageShowcase
            src="/upi-cashpoint/cash-daily-closing.jpg"
            alt="Store manager placing official laminated acrylic QR standee onto clean glass counter"
            badge="Tamper Awareness"
            caption="Regular checks and official merchant kits protect both customers and store revenue."
          />
        </ScrollReveal>

        <ScrollReveal direction="right" className="order-1 lg:order-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#e3f4f7] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#026381]">
            <ShieldAlert size={15} />
            Counter Integrity
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Keep Your Printed QR Secure &amp; Official
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
            Simple daily habits keep merchant QR displays trustworthy and reduce
            the risk of unauthorized sticker tampering or misdirected payments.
          </p>

          <div className="mt-6 space-y-4">
            {qrIntegritySteps.map(([title, desc], idx) => (
              <ScrollReveal key={title} delay={idx * 0.08}>
                <div className="flex items-start gap-3.5 rounded-2xl border border-[#dcebed] bg-white p-4 shadow-sm">
                  <ShieldCheck
                    size={21}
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
      </section>

      {/* Section 5: QR Security */}
      <section className="rounded-[28px] border border-[#dcebed] bg-white p-6 sm:p-10">
        <ScrollReveal>
          <Heading subtitle="Follow these precautions when paying or accepting QR payments.">
            Protect Yourself Against QR Payment Fraud
          </Heading>
        </ScrollReveal>

        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {[
            [
              "Never Enter a PIN to Receive Money",
              "A normal incoming UPI payment does not require the recipient to enter a UPI PIN.",
            ],
            [
              "Check for QR Tampering",
              "Inspect printed QR displays for unfamiliar stickers or unauthorized replacements.",
            ],
            [
              "Avoid Unknown QR Links",
              "Do not scan QR codes sent by unknown people claiming to offer refunds or rewards.",
            ],
            [
              "Keep Your Credentials Private",
              "Never disclose your UPI PIN, OTP or banking password to another person.",
            ],
          ].map(([title, text]) => (
            <article
              key={title}
              className="flex gap-4 rounded-xl border border-[#dcebed] bg-[#f8fbfc] p-5 motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:shadow-md"
            >
              <ShieldCheck size={25} className="shrink-0 text-[#026381]" />
              <div>
                <h3 className="font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 6: Payment Status */}
      <section className="rounded-[28px] border border-[#dcebed] bg-white p-6 sm:p-10">
        <Heading>Understand Your UPI QR Payment Status</Heading>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {[
            [
              CheckCircle2,
              "Successful",
              "The payment is reported as completed. Retain the transaction reference and confirm the order where applicable.",
              "bg-green-50 text-green-700",
            ],
            [
              Clock3,
              "Pending",
              "Wait for the transaction status to update before attempting another payment for the same order.",
              "bg-amber-50 text-amber-700",
            ],
            [
              XCircle,
              "Failed",
              "Check whether the bank account was debited. Contact the bank or payment provider for an unresolved transaction.",
              "bg-red-50 text-red-700",
            ],
          ].map(([Icon, title, text, color]) => (
            <article key={title} className={"rounded-2xl p-6 " + color}>
              <Icon size={28} />
              <h3 className="mt-4 text-lg font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-700">{text}</p>
            </article>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#eef8fa] p-5">
          <p className="text-sm text-slate-600">
            Keep your transaction reference and payment details ready when
            contacting support.
          </p>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-[#026381] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0C3D4C]"
          >
            Contact Support <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* Section 7: FAQs */}
      <section className="rounded-[28px] border border-[#dcebed] bg-[#FAF8F2] p-6 sm:p-10">
        <Heading>UPI QR Payment FAQs</Heading>

        <div className="mt-6 space-y-3">
          {faqs.map(([question, answer]) => (
            <details
              key={question}
              className="group rounded-xl border border-[#dcebed] bg-[#f8fbfc] p-5 transition-all hover:border-[#026381]"
            >
              <summary className="cursor-pointer font-semibold">
                {question}
              </summary>
              <p className="mt-3 text-sm leading-7 text-slate-600">{answer}</p>
            </details>
          ))}
        </div>

        <p className="mt-6 text-xs leading-6 text-slate-500">
          Official guidance:{" "}
          <a
            className="underline"
            href="https://www.npci.org.in/what-we-do/upi/faqs"
          >
            NPCI UPI FAQs
          </a>
          {" | "}
          <a className="underline" href="https://www.npci.org.in/fraud-awareness">
            NPCI Fraud Awareness
          </a>
        </p>
      </section>
    </div>
  );
}
