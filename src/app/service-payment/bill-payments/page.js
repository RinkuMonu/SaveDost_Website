import { buildApprovedPageMetadata } from "../../../../components/SEO/approvedPageSeo";
import BillPaymentsExtras from "../../../../components/payments/BillPaymentsExtras";
import Image from "next/image";
import Link from "next/link";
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
];

const originalPageMetadata = {
  title: "Online Bill Payments & Utility Bills | FinUnique",
  description: "Explore electricity, water, gas, broadband and mobile bill payments. Review bill details and plan your monthly utility expenses with FinUnique.",
};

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

        {/* Intro */}
        <section className="grid items-center gap-10 bg-[#eef8fa] px-6 py-12 sm:px-10 lg:grid-cols-[1.08fr_.92fr] lg:px-14 lg:py-16">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
              Utility &amp; recurring bills on FinUnique
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Bill Payments
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
              Pay electricity, water, piped gas, broadband, postpaid mobile, DTH, FASTag, credit
              cards, loan EMIs, and recurring utility bills online with FinUnique. Verify the fetched
              customer name and due date before confirming, and keep every receipt in one place.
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
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#cde3e8] bg-white shadow-md">
            <Image
              src="/bill-payments/custom/bill-payments-hero.jpg"
              alt="Homeowner reviewing monthly utility bills online at a sunlit desk"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 520px"
              className="object-cover"
            />
          </div>
        </section>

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

        <BillPaymentsExtras />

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
      </div>
    </div>
  );
}

export const metadata = buildApprovedPageMetadata("/service-payment/bill-payments", originalPageMetadata);
