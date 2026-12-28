import BillPaymentsExtras, { BillPaymentsHeroVisual } from "./BillPaymentsExtras";
import styles from "./BillPaymentsExtras.module.css";
﻿import Link from "next/link";
import { ArrowLeft, CheckCircle2, Fuel, Lightbulb, Droplets, Router, Smartphone, Tv, ShieldCheck, FileText, Clock } from "lucide-react";

const billCategories = [
  {
    icon: Lightbulb,
    title: "Electricity & Prepaid Meters",
    text: "Clear state and private DISCOM invoices or recharge supported prepaid meters before due dates.",
  },
  {
    icon: Droplets,
    title: "Water Utility Bills",
    text: "Fetch metered or flat-rate municipal water and sewerage dues using your consumer ID.",
  },
  {
    icon: Fuel,
    title: "Piped Gas & LPG Refills",
    text: "Settle PNG consumption bills by BP number or place domestic LPG cylinder refill bookings.",
  },
  {
    icon: Router,
    title: "Broadband & Landline",
    text: "Pay fiber, DSL, and landline invoices before disconnection or speed-throttling cycles.",
  },
  {
    icon: Smartphone,
    title: "Mobile Postpaid & DTH",
    text: "Manage monthly telecom bills and renew television bouquets across supported operators.",
  },
  {
    icon: Tv,
    title: "Recurring & Civic Bills",
    text: "Explore FASTag, credit cards, loan EMIs, housing society charges, and municipal taxes.",
  },
];

const benefits = [
  {
    icon: CheckCircle2,
    title: "Payment confirmation",
    text: "Review the available transaction confirmation before considering a bill settled.",
  },
  {
    icon: ShieldCheck,
    title: "Secure transactions",
    text: "Review the payment details and use the authorised payment flow.",
  },
  {
    icon: FileText,
    title: "All billers in one place",
    text: "Electricity, water, gas, broadband, DTH, FASTag, credit cards, and loan EMIs—all managed from a single screen.",
  },
  {
    icon: Clock,
    title: "Payment receipt",
    text: "Keep the available receipt and transaction reference for your records.",
  },
];

const steps = [
  { title: "Pick your biller", text: "Choose a supported bill category and provider." },
  { title: "Enter your details", text: "Provide your consumer, CA, BP, or account number so the bill can be fetched and reviewed." },
  { title: "Confirm and pay", text: "Review the fetched customer name and due date, then complete the payment and save your receipt." },
];

const faqs = [
  [
    "How does online bill fetching work?",
    "Select your category and biller, then enter your consumer, CA, BP, or account number. If the biller supports fetch, the current due amount, customer name, and due date appear for review before you pay.",
  ],
  [
    "How soon do paid utility bills reflect with the provider?",
    "Posting times vary by provider. Check the latest transaction status and the biller account before paying again.",
  ],
  [
    "Can I pay a bill after its due date?",
    "In many cases yes—however, the biller may include a late-payment surcharge in the fetched total or apply it on the next billing cycle.",
  ],
  [
    "Do I get a receipt for every successful bill payment?",
    "Keep the transaction reference and any available receipt after a successful payment.",
  ],
];

export default function BillPaymentsInfo() {
  return (
    <div className={styles.billPage}>
      <div className={styles.billShell}>
        {/* Back link */}
        <section data-bill-section="back" className="px-6 py-8 sm:px-10 lg:px-14">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#026381] hover:text-[#0C3D4C]"
          >
            <ArrowLeft size={17} /> Back
          </Link>
        </section>

        {/* Intro */}
        <section data-bill-section="hero" className="grid items-center gap-10 bg-[#eef8fa] px-6 py-12 sm:px-10 lg:grid-cols-[1.08fr_.92fr] lg:px-14 lg:py-16">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
              Utility &amp; recurring bills on FinUnique
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Bill Payments
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
              Manage household utilities and recurring bills in one place. Explore supported billers,
              review account details and plan your monthly expenses before making a payment.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#bill-category-guide" className="rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white hover:bg-[#0C3D4C]">
                Explore Bill Categories
              </a>
              <a href="#bill-budget" className="rounded-xl border border-[#026381] bg-white px-5 py-3 text-sm font-bold text-[#026381] hover:bg-[#dff3f7]">
                Calculate Monthly Bills
              </a>
            </div>
          </div>
          <BillPaymentsHeroVisual />
        </section>

        {/* Categories */}
        <section data-bill-section="categories" className="border-t border-[#dcebed] bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
              Supported bill categories
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-3xl">
              Bills you can manage
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Choose the relevant utility or recurring bill category and review the provider details before paying.
            </p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {billCategories.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="flex flex-col rounded-2xl border border-[#dcebed] bg-[#f7fbfc] p-5"
              >
                <span data-bill-icon className="grid h-12 w-12 place-items-center rounded-xl shrink-0 mb-4">
                  <Icon size={23} aria-hidden="true" />
                </span>
                <h3 className="mb-2 text-base font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Benefits */}
        <section data-bill-section="benefits" className="border-t border-[#dcebed] bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
              Why pay bills with FinUnique
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-3xl">
              Key benefits
            </h2>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="flex flex-col rounded-2xl border border-[#dcebed] bg-[#f7fbfc] p-5"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#dff3f7] text-[#026381] shrink-0 mb-4">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="text-base font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Steps */}
        <section data-bill-section="steps" className="border-t border-[#dcebed] bg-[#0C3D4C] px-6 py-12 text-white sm:px-10 lg:px-14 lg:py-16">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#9de4ef]">
            How it works
          </p>
          <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
            Simple steps to pay a bill
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {steps.map(({ title, text }, index) => (
              <article key={title} className="rounded-2xl border border-white/12 bg-white/7 p-5">
                <span className="text-xs font-black tracking-[.15em] text-[#91d05a]">
                  STEP 0{index + 1}
                </span>
                <h3 className="mt-2.5 text-base font-extrabold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/75">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <BillPaymentsExtras additionalQuestions={faqs} />
      </div>
    </div>
  );
}
