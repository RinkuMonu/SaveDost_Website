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

      {/* Financial payment information */}
      <section className="bg-white px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-[#0289ad]">
              Pay with clarity
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0c3d4c] sm:text-4xl">
              Financial payment methods and processes explained
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              A financial payment is easier to manage when the payer, payee,
              amount, reference details and settlement status are checked before
              money leaves the account. Use the information below to choose a
              suitable method and keep a clear record of every Indian rupee paid.
            </p>
          </div>

          <div className="mt-9 grid gap-6 lg:grid-cols-2">
            <article className="rounded-3xl border border-[#d7e9ed] bg-[#f8fcfd] p-6 sm:p-8">
              <h3 className="text-xl font-extrabold text-[#0c3d4c]">
                Digital payment methods commonly used in India
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Supported options can vary by provider and transaction. The
                method selected should match the urgency, limit and record
                requirement of the payment.
              </p>
              <dl className="mt-5 space-y-4">
                <div className="rounded-2xl border border-[#dcebed] bg-white p-4">
                  <dt className="font-bold text-[#0c3d4c]">UPI and UPI-linked bank accounts</dt>
                  <dd className="mt-1 text-sm leading-6 text-slate-600">
                    Useful for quick app-based payments through a UPI ID or QR
                    code. For example, a customer can pay a monthly rental
                    instalment after confirming the recipient&apos;s verified
                    name and amount. UPI availability, limits and transaction
                    status depend on the issuing bank and app.
                  </dd>
                </div>
                <div className="rounded-2xl border border-[#dcebed] bg-white p-4">
                  <dt className="font-bold text-[#0c3d4c]">Debit cards, credit cards and net banking</dt>
                  <dd className="mt-1 text-sm leading-6 text-slate-600">
                    These options suit payments where the provider supports
                    card or bank checkout. Credit card dues are generally
                    better reviewed against the issuer&apos;s statement, while
                    debit card and net-banking payments should be checked for
                    the exact merchant and billed amount.
                  </dd>
                </div>
                <div className="rounded-2xl border border-[#dcebed] bg-white p-4">
                  <dt className="font-bold text-[#0c3d4c]">NEFT, IMPS and scheduled bank instructions</dt>
                  <dd className="mt-1 text-sm leading-6 text-slate-600">
                    Bank transfer routes can be appropriate for a verified
                    recipient or a lender account. Confirm the beneficiary
                    name, account number and IFSC code carefully. IMPS may
                    provide faster transfer availability; NEFT follows
                    settlement windows and bank operating conditions.
                  </dd>
                </div>
                <div className="rounded-2xl border border-[#dcebed] bg-white p-4">
                  <dt className="font-bold text-[#0c3d4c]">Standing instructions and NACH/e-mandates</dt>
                  <dd className="mt-1 text-sm leading-6 text-slate-600">
                    Recurring instalments may be authorised through a registered
                    mandate. Review the mandate amount, frequency, start date,
                    end date and cancellation rules before approving it.
                  </dd>
                </div>
              </dl>
            </article>

            <article className="rounded-3xl border border-[#d7e9ed] bg-[#eef8fa] p-6 sm:p-8">
              <h3 className="text-xl font-extrabold text-[#0c3d4c]">
                A practical payment process
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Following the same sequence for every financial payment reduces
                duplicate charges and makes exceptions easier to resolve.
              </p>
              <ol className="mt-5 space-y-4">
                {[
                  ["Identify the obligation", "Confirm the lender, insurer, card issuer, deposit institution or recipient and the period covered."],
                  ["Collect the right reference", "Use the loan account number, policy number, PRAN, card reference or rental period shown in the official statement or notice."],
                  ["Verify amount and due date", "Check whether interest, late fees, part-payment rules or minimum-due requirements apply before selecting the amount."],
                  ["Review the checkout", "Match the payee name, account reference and amount with the intended obligation. Do not rely only on a sender-provided screenshot."],
                  ["Authorise securely", "Complete the payment through the provider's authorised channel using your own device and verified credentials."],
                  ["Save proof and reconcile", "Retain the reference number, date, amount and acknowledgement; then confirm that the lender or service provider has updated the account."],
                ].map(([title, text], index) => (
                  <li key={title} className="flex gap-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#026381] text-sm font-bold text-white">
                      {index + 1}
                    </span>
                    <div>
                      <h4 className="font-bold text-[#0c3d4c]">{title}</h4>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-5 rounded-2xl bg-white p-4 text-sm leading-6 text-slate-600">
                <span className="font-bold text-[#0c3d4c]">Practical example:</span>{" "}
                If a loan EMI is due on 5 August for ₹12,500, confirm the lender
                account reference and due-date statement first. Keep the payment
                receipt and check whether the lender shows the EMI as received;
                do not create a second payment merely because the app is still
                displaying a pending status.
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-[#f1f8fa] px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div className="lg:sticky lg:top-28">
              <p className="text-sm font-bold uppercase tracking-wider text-[#0289ad]">
                Benefits and management
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0c3d4c] sm:text-4xl">
                Make financial payments easier to track
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Digital financial payments can improve convenience, but the
                biggest advantage comes from disciplined records and timely
                reconciliation. A single organised routine helps individuals,
                families and small businesses know what has been paid, what is
                due and what still needs follow-up.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {[
                {
                  title: "Fewer missed due dates",
                  text: "A payment calendar for loan EMI, credit card bills, insurance renewal and recurring deposits helps identify dates before funds are committed.",
                },
                {
                  title: "Clear transaction references",
                  text: "A saved reference number gives support teams and providers the exact trail needed to investigate a delayed, failed or duplicated payment.",
                },
                {
                  title: "Better cash-flow planning",
                  text: "Review upcoming obligations and available balance together. This is especially useful in India when several monthly dues fall near salary or business receipt dates.",
                },
                {
                  title: "Simplified reconciliation",
                  text: "Match the payment acknowledgement with the bank debit and provider account update. If only one of these is visible, keep the transaction pending until its status is clear.",
                },
              ].map((item) => (
                <article key={item.title} className="rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-sm">
                  <h3 className="font-extrabold text-[#0c3d4c]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-3xl border border-[#d7e9ed] bg-white p-6 sm:p-8">
            <h3 className="text-xl font-extrabold text-[#0c3d4c]">
              A simple monthly payment management routine
            </h3>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {[
                ["Plan", "List dues, due dates, minimum amounts, planned payment dates and account references in one place."],
                ["Pay", "Complete payments through verified provider or bank channels and avoid re-entering the same transaction after a pending result."],
                ["Verify", "Check the bank statement and provider account, then save the receipt with the date, amount and reference."],
              ].map(([title, text]) => (
                <div key={title} className="rounded-2xl bg-[#f8fcfd] p-5">
                  <h4 className="font-bold text-[#026381]">{title}</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-2">
            <article className="rounded-3xl border border-[#d7e9ed] bg-[#eef8fa] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-[#026381]">
                  <ShieldCheck size={23} aria-hidden="true" />
                </span>
                <h2 className="text-2xl font-extrabold text-[#0c3d4c]">
                  Transaction security checklist
                </h2>
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-600">
                {[
                  "Open the provider or bank app directly instead of following an unverified payment link received in a message.",
                  "Confirm the recipient name and account or reference details before authorising. A successful OTP does not correct a wrong beneficiary.",
                  "Never share your OTP, UPI PIN, card PIN or CVV. The person receiving funds may not need or request these details.",
                  "Use a private network and a device protected with a PIN or biometric lock when completing a financial payment.",
                  "Check SMS, email and in-app notifications, then retain the transaction reference for the due period.",
                  "If a payment is unexpected or credentials may be compromised, contact the bank or provider immediately and follow its fraud-reporting process.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2 size={18} className="mt-1 shrink-0 text-[#0289ad]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-3xl border border-[#d7e9ed] bg-[#f8fcfd] p-6 sm:p-8">
              <h2 className="text-2xl font-extrabold text-[#0c3d4c]">
                Common payment queries
              </h2>
              <div className="mt-5 space-y-4">
                {[
                  {
                    question: "Why may a payment remain pending?",
                    answer: "The bank, payment gateway or provider may still be confirming it. Waiting for the final status avoids duplicate debits and gives the settlement system time to reconcile.",
                  },
                  {
                    question: "What should I do after a failed payment?",
                    answer: "Check whether money was actually debited, note the reference and review the provider's status. If funds were deducted, allow the applicable reversal timeline before raising a complaint; do not immediately retry the exact payment.",
                  },
                  {
                    question: "Can I cancel or change a completed financial payment?",
                    answer: "It depends on the provider and payment type. A completed EMI or premium is generally not reversed merely by cancelling in the app. Contact the lender or provider promptly and ask about refund, adjustment or correction rules.",
                  },
                  {
                    question: "How long should I keep payment records?",
                    answer: "Keep receipts until the relevant statement or policy record has been updated. For tax, insurance, loan or rental matters, retain records for the period required by the provider or applicable Indian record-retention requirements.",
                  },
                  {
                    question: "What if the recipient details look different?",
                    answer: "Stop and verify through an official, independently obtained contact point. Do not use the account name or phone number included only in an unexpected message.",
                  },
                ].map((item) => (
                  <div key={item.question} className="border-b border-[#dcebed] pb-4 last:border-b-0 last:pb-0">
                    <h3 className="font-bold text-[#0c3d4c]">{item.question}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.answer}</p>
                  </div>
                ))}
              </div>
            </article>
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
