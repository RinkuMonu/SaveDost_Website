"use client";

import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  CreditCard,
  FileCheck2,
  Lock,
  QrCode,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  UserCheck,
  Wallet,
} from "lucide-react";

const paymentChannels = [
  {
    icon: QrCode,
    title: "UPI & QR Payments",
    text: "Pay utility and recurring bills in seconds using any supported UPI app or QR flow.",
  },
  {
    icon: CreditCard,
    title: "Debit & Credit Cards",
    text: "Complete eligible bill payments with supported RuPay, Visa, or Mastercard cards.",
  },
  {
    icon: Building2,
    title: "Net Banking",
    text: "Authorize direct bank-account debits through supported retail and corporate net banking.",
  },
  {
    icon: Wallet,
    title: "Digital Wallets & Cash",
    text: "Use supported wallets online or pay in cash at authorized finUnique Digi Kendra counters.",
  },
];

const audienceCards = [
  {
    icon: UserCheck,
    badge: "For Households",
    title: "Individuals & Families",
    description:
      "Manage electricity, water, gas, DTH, broadband, and FASTag from one unified dashboard without juggling multiple apps.",
    points: [
      "Fetch exact bill amount before paying",
      "Avoid late-payment penalties with timely settlement",
      "Access instant digital receipts anytime",
    ],
  },
  {
    icon: Store,
    badge: "For Partners",
    title: "Retailers & Digi Kendra",
    description:
      "Serve walk-in customers in your neighbourhood with assisted bill payments, clear status tracking, and printable/shareable receipts.",
    points: [
      "One counter for 20+ biller categories",
      "Transparent transaction history for daily tally",
      "Reliable support for pending or failed cases",
    ],
  },
  {
    icon: Building2,
    badge: "For Enterprises",
    title: "Shops, Offices & MSMEs",
    description:
      "Keep commercial utility, internet, and recurring service bills organized with verifiable BBPS reference numbers.",
    points: [
      "Centralized record of office utility payments",
      "Standardized BBPS reference IDs for accounting",
      "Fast reconciliation across multiple connections",
    ],
  },
];

const safetyChecklist = [
  {
    phase: "Before You Pay",
    icon: FileCheck2,
    items: [
      "Verify the exact biller name and state/circle from the dropdown list.",
      "Double-check your Consumer Number, CA Number, or Subscriber ID.",
      "Review the fetched customer name and due date before confirming.",
    ],
  },
  {
    phase: "During Payment",
    icon: Lock,
    items: [
      "Use only official finUnique channels or authorized Digi Kendra outlets.",
      "Never share your OTP, UPI PIN, or card CVV with anyone.",
      "Wait for the confirmation screen instead of refreshing mid-transaction.",
    ],
  },
  {
    phase: "After Payment",
    icon: ShieldCheck,
    items: [
      "Save or screenshot the BBPS Transaction Reference ID.",
      "Check payment status in your history if network connectivity drops.",
      "Use the reference ID if you ever need to raise a dispute or query.",
    ],
  },
];

export default function BBPSExtendedSections() {
  return (
    <>
      {/* Section 1: Supported Payment Modes & Security */}
      <section className="bg-[#f4fafb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Flexible Payment Modes
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
                Pay your way with NPCI-backed security
              </h2>
              <p className="mt-3 text-base leading-7 text-slate-600">
                Whether you prefer instant UPI, cards, net banking, or assisted cash payments at a
                local counter, BBPS supports multiple channels with standardized security controls.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#cde4ea] bg-white px-4 py-2 text-xs font-bold text-[#0C3D4C] shadow-sm">
              <Clock size={15} className="text-[#0289ad]" />
              24x7 Bill Fetch &amp; Instant Confirmation
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {paymentChannels.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="group rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-[0_8px_24px_rgba(12,61,76,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#8dcbd8] hover:shadow-[0_16px_32px_rgba(12,61,76,0.1)]"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#026381] transition group-hover:bg-[#026381] group-hover:text-white">
                  <Icon size={22} />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Who Can Use BBPS (Use Cases) */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Built For Everyone
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              How individuals, retailers &amp; businesses use BBPS
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              From single-click household utility payments to high-volume neighbourhood service
              counters, finUnique adapts to every bill-payment workflow.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {audienceCards.map(({ icon: Icon, badge, title, description, points }) => (
              <article
                key={title}
                className="flex flex-col justify-between rounded-[24px] border border-[#d7e9ed] bg-[#f7fbfc] p-7 shadow-[0_10px_28px_rgba(12,61,76,0.05)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#026381] text-white">
                      <Icon size={22} />
                    </span>
                    <span className="rounded-full bg-[#dff3f7] px-3 py-1 text-xs font-bold text-[#026381]">
                      {badge}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-extrabold text-[#0C3D4C]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                  <ul className="mt-5 space-y-2.5">
                    {points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2
                          size={17}
                          className="mt-0.5 shrink-0 text-[#0289ad]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/service-payment/electricity"
                  className="group mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#026381] hover:text-[#0C3D4C]"
                >
                  Start a bill payment
                  <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Smart Bill Payment Checklist & Safety */}
      <section className="bg-[#eef7f9] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Best Practices
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
                Quick checklist for error-free bill payments
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl bg-[#0C3D4C] px-4 py-2.5 text-xs font-semibold text-white">
              <Sparkles size={15} className="text-[#91d05a]" />
              Recommended for every BBPS transaction
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {safetyChecklist.map(({ phase, icon: Icon, items }) => (
              <article
                key={phase}
                className="rounded-2xl border border-[#d4e8ed] bg-white p-6 shadow-[0_10px_28px_rgba(12,61,76,0.06)]"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#e2f3f6] text-[#026381]">
                    <Icon size={20} />
                  </span>
                  <h3 className="text-lg font-extrabold text-[#0C3D4C]">{phase}</h3>
                </div>
                <ul className="mt-5 space-y-3">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl bg-[#f7fbfc] p-3 text-sm leading-6 text-slate-600"
                    >
                      <ShieldAlert
                        size={16}
                        className="mt-1 shrink-0 text-[#0289ad]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
