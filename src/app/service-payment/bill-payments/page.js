import Image from "next/image";
import Link from "next/link";
<<<<<<< HEAD
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  Droplets,
  FileCheck2,
  Fuel,
  Headphones,
  Lightbulb,
  ReceiptText,
  Router,
  ShieldCheck,
  Smartphone,
  Tv,
  XCircle,
} from "lucide-react";
import BillPaymentsPage from "../../../../components/payments/BillPaymentsPage";
=======
import { ArrowLeft, CheckCircle2, Fuel, Lightbulb, Droplets, Router, Smartphone, Tv, ShieldCheck, FileText, Clock } from "lucide-react";
>>>>>>> origin/main

export const metadata = {
  title: "Bill Payments | Finunique",
  description:
    "Pay electricity, water, piped gas, broadband, postpaid mobile, DTH, FASTag, credit card, loan EMI, and recurring utility bills online with Finunique.",
};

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
    title: "Instant payment",
    text: "Bills are confirmed quickly so your connection stays active without delays.",
  },
  {
    icon: ShieldCheck,
    title: "Secure transactions",
    text: "Every payment is processed through protected, verified channels with a digital record.",
  },
  {
    icon: FileText,
    title: "All billers in one place",
    text: "Electricity, water, gas, broadband, DTH, FASTag, credit cards, and loan EMIs—all managed from a single screen.",
  },
  {
    icon: Clock,
    title: "Payment receipt",
    text: "Save your transaction reference and receipt for tax claims, tenant records, or biller verification.",
  },
];

const steps = [
  { title: "Pick your biller", text: "Choose the bill category you want to pay from the list above." },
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
    "Most connected billers update instantly or within a few hours. Some municipal boards or non-instant billers may take 1–2 working days to post payments.",
  ],
  [
    "Can I pay a bill after its due date?",
    "In many cases yes—however, the biller may include a late-payment surcharge in the fetched total or apply it on the next billing cycle.",
  ],
  [
    "Do I get a receipt for every successful bill payment?",
    "Yes. Successful transactions generate a reference number and receipt details you can retain for tax claims, tenant records, or biller verification.",
  ],
<<<<<<< HEAD
  [
    "Why can't I find a specific biller in the list?",
    "Biller availability depends on the active BBPS and partner directory. Double-check the state and exact registered name of your utility provider.",
  ],
  [
    "Can I pay bills for family members or rented properties?",
    "Yes. Enter the registered consumer, CA, BP, or account ID for that connection, double-check the fetched holder name and due date, and save the receipt for reference.",
  ],
  [
    "Which details should I keep handy before raising a bill-payment support query?",
    "Share the transaction reference ID, biller name, consumer/account number, date, and amount debited so the team can verify bank and biller settlement logs quickly.",
  ],
  [
    "Is paying utility bills online safer than keeping cash receipts?",
    "Digital bill payments create permanent, timestamped records with unique reference IDs that are far easier to search for tax claims, tenant handovers, or billing disputes than faded paper slips.",
  ],
=======
>>>>>>> origin/main
];

export default function Page() {
  return (
    <div className="bg-[#f1f8fa] px-4 pb-16 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-[#d9e9ec] bg-white shadow-[0_18px_45px_rgba(12,61,76,.07)]">
        {/* Back link */}
        <section className="px-6 py-8 sm:px-10 lg:px-14">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#026381] hover:text-[#0C3D4C]"
          >
            <ArrowLeft size={17} /> Back
          </Link>
        </section>

<<<<<<< HEAD
      <div className="bg-[#f1f8fa] px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-10">
          {/* Overview Strip */}
          <section className="grid items-center gap-8 rounded-[28px] border border-[#d7e9ed] bg-[linear-gradient(135deg,#eaf8fb_0%,#ffffff_70%,#f0f8ec_100%)] p-6 shadow-[0_14px_35px_rgba(12,61,76,0.06)] sm:p-10 lg:grid-cols-[1.15fr_.85fr]">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Bill Payments Overview
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                Fetch, review &amp; settle household bills with confidence
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Paying electricity, water, piped gas, broadband, DTH, and postpaid bills digitally
                eliminates late-fee surprises and scattered paper slips. Whenever a participating
                biller supports bill fetch, you can inspect the customer name, bill cycle, and
                payable amount before authorising payment.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  "Review fetched name & due date first",
                  "Track Success, Pending & Failed clearly",
                  "Keep unique reference IDs for disputes",
                  "Access BBPS-enabled utility categories",
                ].map((point) => (
                  <p key={point} className="flex items-center gap-2 text-xs font-bold text-[#0C3D4C]">
                    <CheckCircle2 size={15} className="shrink-0 text-[#65ae31]" aria-hidden="true" />
                    <span>{point}</span>
                  </p>
                ))}
              </div>
            </div>
            <div className="relative mx-auto h-56 w-full max-w-sm overflow-hidden rounded-2xl bg-white/75 p-3 sm:h-64">
              <Image
                src="/bbps/billpayment.png"
                alt="Online utility bill payments and digital receipt illustration"
                fill
                sizes="(max-width: 1024px) 90vw, 380px"
                className="object-contain p-2"
              />
            </div>
          </section>

          {/* How It Works */}
          <section className="rounded-[28px] border border-[#d7e9ed] bg-[#0C3D4C] p-6 text-white sm:p-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9de4ef]">
              How It Works
            </p>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Pay any supported utility bill in 4 simple steps
            </h2>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["STEP 01", "Pick Category & Biller", "Choose electricity, water, gas, broadband, or telecom and select your exact registered provider."],
                ["STEP 02", "Enter Customer Identifier", "Type your Consumer No., CA No., BP No., K-No., or Account ID printed on your latest invoice."],
                ["STEP 03", "Review Fetched Bill", "Confirm the account holder name, billing period, due date, and total payable amount before proceeding."],
                ["STEP 04", "Pay & Save Receipt", "Complete payment and store the reference ID from your receipt or bill history for future tracking."],
              ].map(([step, title, text]) => (
                <article key={title} className="rounded-2xl border border-white/12 bg-white/7 p-5">
                  <span className="text-xs font-black tracking-[0.14em] text-[#91d05a]">{step}</span>
                  <h3 className="mt-2.5 text-base font-extrabold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/75">{text}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Categories Guide */}
          <section className="rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_14px_35px_rgba(12,61,76,0.06)] sm:p-10">
            <div className="max-w-3xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                One Place for Household Dues
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                Utility &amp; recurring bills you can manage
              </h2>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Fetch supported dues directly from participating billers, verify the customer name
                and due date before confirming, and keep every receipt in one place.
              </p>
            </div>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {billCategories.map(({ icon: Icon, title, text, href }) => (
                <Link
                  key={title}
                  href={href}
                  className="group rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-5 transition hover:-translate-y-0.5 hover:border-[#0289ad] hover:bg-white hover:shadow-md"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-base font-extrabold text-[#0C3D4C]">{title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">{text}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0289ad]">
                    Open service <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
=======
        {/* Intro */}
        <section className="grid items-center gap-10 bg-[#eef8fa] px-6 py-12 sm:px-10 lg:grid-cols-[1.08fr_.92fr] lg:px-14 lg:py-16">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
              Utility &amp; recurring bills on Finunique
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Bill Payments
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
              Pay electricity, water, piped gas, broadband, postpaid mobile, DTH, FASTag, credit
              cards, loan EMIs, and recurring utility bills online with Finunique. Verify the fetched
              customer name and due date before confirming, and keep every receipt in one place.
            </p>
          </div>
        </section>
>>>>>>> origin/main

        {/* Categories */}
        <section className="border-t border-[#dcebed] bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
              Supported bill categories
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-3xl">
              Bills you can manage
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Each category is supported with clear details so you can review the amount before paying.
            </p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {billCategories.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="flex flex-col rounded-2xl border border-[#dcebed] bg-[#f7fbfc] p-5"
              >
                <span className="mb-3 w-max rounded-full bg-[#dff3f7] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#026381]">
                  {title}
                </span>
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#dff3f7] text-[#026381] shrink-0 mb-4">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <p className="text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Benefits */}
        <section className="border-t border-[#dcebed] bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
              Why pay bills with Finunique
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

<<<<<<< HEAD
            <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-[#d7e9ed] bg-[#f3f9fb] p-5 text-sm text-slate-600 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <ShieldCheck size={20} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
                <p>
                  Always verify the fetched consumer name and due date before clicking Pay. Keep your
                  receipt from <Link href="/wallet/statement" className="font-bold text-[#026381] underline">Bill history / Statement</Link> or contact support with your reference ID for any unresolved query.
                </p>
              </div>
              <div className="flex shrink-0 gap-2.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#026381] px-4 py-2 text-xs font-bold text-white hover:bg-[#0C3D4C]"
                >
                  <Headphones size={14} aria-hidden="true" />
                  Support
                </Link>
                <Link
                  href="/refund-policy"
                  className="inline-flex items-center rounded-xl border border-[#cfe5eb] bg-white px-4 py-2 text-xs font-bold text-[#0C3D4C] hover:border-[#0289ad]"
                >
                  Refund Policy
                </Link>
              </div>
            </div>

            <div className="mt-9">
              <h3 className="text-xl font-extrabold text-[#0C3D4C]">
                Bill Payments FAQs ({billFaqs.length})
              </h3>
              <div className="mt-4 grid gap-3">
                {billFaqs.map(([q, a]) => (
                  <details
                    key={q}
                    className="rounded-xl border border-[#d9edf2] bg-[#f8fbfc] px-5 py-3.5 open:bg-white"
                  >
                    <summary className="cursor-pointer font-bold text-[#0C3D4C]">{q}</summary>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </div>
=======
        {/* Steps */}
        <section className="border-t border-[#dcebed] bg-[#0C3D4C] px-6 py-12 text-white sm:px-10 lg:px-14 lg:py-16">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#9de4ef]">
            How it works
          </p>
          <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
            Simple steps to pay a bill
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

        {/* FAQs */}
        <section className="border-t border-[#e1edef] bg-[#f6fafb] px-6 py-12 sm:px-10 lg:px-14 lg:py-14">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
            Bill Payments FAQs
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-3xl">
            Common questions
          </h2>
          <div className="mt-6 grid gap-3">
            {faqs.map(([q, a]) => (
              <details
                key={q}
                className="rounded-2xl border border-[#d9edf2] bg-white px-5 py-4 open:shadow-[0_8px_22px_rgba(12,61,76,.05)]"
              >
                <summary className="cursor-pointer text-sm font-extrabold text-[#0C3D4C] sm:text-base">
                  {q}
                </summary>
                <p className="mt-2.5 text-sm leading-6 text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </section>
>>>>>>> origin/main
      </div>
    </div>
  );
}
