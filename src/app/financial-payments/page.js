import FinancialPaymentGuide from "./FinancialPaymentGuide";
import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeIndianRupee,
  Building2,
  CalendarCheck2,
  CheckCircle2,
  CreditCard,
  Landmark,
  ShieldCheck,
} from "lucide-react";

import ContactBanner from "../../../components/ContactBanner";
import FAQ from "../../../components/Bike Insurance/FAQ";

const originalPageMetadata = {
  title: "Financial Payments | finUnique",
  description:
    "Explore supported financial payment categories including loan EMI, credit-card bills, insurance premiums, NPS contributions, recurring deposits and rent.",
};



const paymentCategories = [
  {
    icon: BadgeIndianRupee,
    title: "Loan EMI",
    text: "Review and pay eligible loan instalments using your lender and loan account details.",
    requirement: "Lender and loan account number",
    href: "/service-payment/loan-emi",
    image: "/financial-payments/loan-emi.png",
    tone: "bg-[#e9f7fb]",
    button: "Pay Loan EMI",
  },
  {
    icon: CreditCard,
    title: "Credit Card Bill",
    text: "Manage your credit card dues and review the bill amount before continuing.",
    requirement: "Card issuer and requested details",
    href: "/service-payment/credit-card-bill",
    image: "/financial-payments/credit-card-bill.png",
    tone: "bg-[#f2efff]",
    button: "Pay Credit Card Bill",
  },
  {
    icon: ShieldCheck,
    title: "Insurance Premium",
    text: "Review and pay eligible insurance premiums through supported providers.",
    requirement: "Insurer and policy number",
    href: "/service-payment/insurance",
    image: "/financial-payments/insurance-premium.png",
    tone: "bg-[#eef8ed]",
    button: "Pay Insurance Premium",
  },
  {
    icon: Landmark,
    title: "NPS Contribution",
    text: "Explore eligible National Pension System contributions for your retirement savings.",
    requirement: "PRAN and contribution details",
    href: "/service-payment/nps",
    image: "/financial-payments/nps-contribution.png",
    tone: "bg-[#fff6e6]",
    button: "View NPS Options",
  },
  {
    icon: CalendarCheck2,
    title: "Recurring Deposit",
    text: "Manage supported recurring deposit instalments and review payment details.",
    requirement: "Deposit account details",
    href: "/service-payment/recurring-deposit",
    image: "/financial-payments/recurring-deposit.png",
    tone: "bg-[#eaf6f7]",
    button: "View Deposit Options",
  },
  {
    icon: Building2,
    title: "Rental Payment",
    text: "Review rental payment details before continuing with an eligible payment.",
    requirement: "Tenant and recipient details",
    href: "/service-payment/rental-payment",
    image: "/financial-payments/rental-payment.png",
    tone: "bg-[#fff0f2]",
    button: "Pay Rent",
  },
];

const steps = [
  {
    title: "Choose a payment",
    text: "Select the financial service you need.",
  },
  {
    title: "Review your details",
    text: "Enter the requested information and check the payment amount.",
  },
  {
    title: "Continue to payment",
    text: "Follow the available payment process and retain your confirmation.",
  },
];

const faqs = [
  {
    question: "Which financial payments can I access?",
    answer:
      "Explore loan EMI, credit card bills, insurance premiums, NPS contributions, recurring deposits and rental payments. Availability depends on the selected provider.",
  },
  {
    question: "What information do I need before making a payment?",
    answer:
      "Depending on the service, you may need a loan account number, policy number, PRAN, deposit account details or recipient information.",
  },
  {
    question: "Can I review the details before confirming?",
    answer:
      "Yes. Review the information and amount displayed in the relevant payment flow before proceeding.",
  },
  {
    question: "What should I do if my payment is pending?",
    answer:
      "Check the transaction status before attempting another payment. Contact support with your transaction reference if needed.",
  },
];

export default function FinancialPaymentsPage() {
  return (
    <main className="bg-white">

      {/* Hero */}
      <section className="bg-linear-to-br from-[#edf9fa] via-white to-[#dff3f7] px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">

          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-[#0289ad]">
              Financial Payment Services
            </p>

            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-[#0c3d4c] sm:text-5xl lg:text-6xl">
              Financial payments made simple.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
              Manage your loan EMIs, credit card bills, insurance premiums and
              everyday financial payments in one place.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">

              <a
                href="#payment-categories"
                className="inline-flex items-center gap-2 rounded-xl bg-[#026381] px-6 py-3.5 font-semibold text-white transition hover:bg-[#0c3d4c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0289ad]"
              >
                Explore Payments
                <ArrowRight size={18} />
              </a>

              <a
                href="#how-it-works"
                className="inline-flex items-center rounded-xl border border-[#bcdde3] bg-white px-6 py-3.5 font-semibold text-[#0c3d4c] transition hover:bg-[#eaf6f7]"
              >
                How it works
              </a>

            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-white bg-white/60 p-3 shadow-xl">
            <Image
              src="/financial-payments-hero-v2.png"
              alt="Financial payment dashboard and payment card"
              width={1536}
              height={1024}
              priority
              className="aspect-3/2 w-full rounded-2xl object-cover"
            />
          </div>

        </div>
      </section>

      {/* Payment services */}
      <section
        id="payment-categories"
        className="scroll-mt-28 bg-[#f5fafb] px-5 py-12 sm:px-8 lg:py-16"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0c3d4c] sm:text-4xl">
              Choose your payment
            </h2>

            <p className="mt-3 text-base leading-7 text-slate-600">
              Select a service to view its available payment options.
            </p>
          </div>

          <div className="mt-9 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {paymentCategories.map(({
              icon: Icon,
              title,
              text,
              requirement,
              href,
              image,
              tone,
              button,
            }) => (

              <article
                key={title}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#d7e9ed] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className={"relative aspect-[16/9] overflow-hidden " + tone}>
                  <Image
                    src={image}
                    alt={title + " illustration"}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-contain"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">

                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#e9f7fb] text-[#027f9f]">
                      <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                    </span>

                    <h3 className="text-xl font-extrabold text-[#0c3d4c]">
                      {title}
                    </h3>
                  </div>

                  <p className="mt-4 text-sm leading-6 text-slate-600">
                    {text}
                  </p>

                  <div className="my-4 flex items-start gap-2 border-t border-[#e3edef] pt-4 text-sm leading-6 text-slate-600">
                    <CheckCircle2
                      size={17}
                      className="mt-1 shrink-0 text-[#0289ad]"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="font-semibold text-[#0c3d4c]">Keep ready:</span>
                      {" "}{requirement}
                    </span>
                  </div>

                  <Link
                    href={href}
                    className="group mt-auto flex min-h-12 items-center justify-between gap-3 rounded-xl bg-[#026381] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0c3d4c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0289ad]"
                  >
                    {button}
                    <ArrowRight
                      size={17}
                      className="shrink-0 transition group-hover:translate-x-1"
                    />
                  </Link>

                </div>
              </article>
            ))}

          </div>

        </div>
      </section>

      {/* Simple payment steps */}
      <section
        id="how-it-works"
        className="scroll-mt-28 px-5 py-12 sm:px-8 lg:py-16"
      >
        <div className="mx-auto max-w-7xl">

          <h2 className="text-center text-3xl font-extrabold text-[#0c3d4c] sm:text-4xl">
            How it works
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-3">

            {steps.map((step, index) => (
              <article
                key={step.title}
                className="rounded-2xl border border-[#dcebed] bg-[#f8fcfd] p-6"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#026381] font-bold text-white">
                  {index + 1}
                </span>

                <h3 className="mt-4 text-lg font-extrabold text-[#0c3d4c]">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {step.text}
                </p>
              </article>
            ))}

          </div>

          <div className="mt-7 flex items-start gap-4 rounded-2xl border border-[#d7e9ed] bg-[#eaf7f8] p-5">

            <ShieldCheck
              size={25}
              className="mt-1 shrink-0 text-[#026381]"
              aria-hidden="true"
            />

            <div>
              <h3 className="font-bold text-[#0c3d4c]">
                Check before you pay
              </h3>

              <p className="mt-1 text-sm leading-6 text-slate-600">
                Verify your account details and payment amount.
                Never share your OTP or payment PIN with anyone.
              </p>
            </div>

          </div>

        </div>
      </section>




      <FinancialPaymentGuide />

      <FAQ
        faqs={faqs.slice(0, 7)}
        label="Payment Help"
        title="Frequently Asked Questions"
        subheading="Helpful answers about financial payments."
      />

      <ContactBanner />

    </main>
  );
}

export const metadata = buildApprovedPageMetadata("/financial-payments", originalPageMetadata);
