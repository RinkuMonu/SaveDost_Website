import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "../ScrollReveal";

import {
  ScanLine, Smartphone, ShieldCheck, ReceiptText,
  CheckCircle2, Clock3, XCircle, Wallet,
  ListChecks, LockKeyhole, ArrowRight
} from "lucide-react";

const steps = [
  [ScanLine, "Scan the Payment QR", "Open a supported UPI application and scan the verified payment QR displayed by the merchant."],
  [ListChecks, "Review Payment Details", "Check the recipient name and confirm the payment amount before continuing."],
  [LockKeyhole, "Authorize the Payment", "Complete the authorization requested by your UPI application."],
  [ReceiptText, "Confirm the Transaction", "Check the payment status and retain the available transaction reference."]
];

const faqs = [
  [
    "Does the customer need the same UPI app as the merchant?",
    "Generally, interoperable UPI QR codes can be scanned using different supported UPI applications."
  ],
  [
    "Can a business use a personal UPI QR?",
    "Businesses should check the merchant onboarding and account requirements of their bank or payment provider."
  ],
  [
    "Can a printed QR code stop working?",
    "A QR code may become unusable if damaged or if the associated payment account becomes inactive. Request an updated code through your provider."
  ],
  [
    "Are QR payment charges and limits the same for everyone?",
    "Applicable payment limits and charges depend on the transaction type, bank, payment arrangement and relevant rules."
  ]
];

function Heading({ children }) {
  return (
    <h2 className="text-2xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-3xl">
      {children}
    </h2>
  );
}

export default function UpiQrExperience() {

  return (
    <div className="mt-12 space-y-8 text-[#0C3D4C]">

      {/* UPI QR Introduction */}

      <section className="grid items-center gap-8 rounded-[28px] border border-[#dcebed] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2">

        <ScrollReveal direction="left">

          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#e3f4f7] text-[#026381]">
            <ScanLine size={30} />
          </span>

          <div className="mt-5">
            <Heading>Digital Payments Through UPI QR</Heading>
          </div>

          <p className="mt-5 text-base leading-8 text-slate-600">
            UPI QR payments allow customers to scan an eligible payment code
            using a supported UPI application and authorize a transfer to
            the intended recipient.
          </p>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            QR-based payment acceptance can be used at retail counters
            and other eligible businesses, depending on their payment
            provider and merchant arrangements.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">

            <div className="rounded-2xl bg-[#eef8fa] p-5">

              <Smartphone size={25} className="mb-3 text-[#026381]" />

              <h3 className="font-bold">For Customers</h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Scan the displayed payment code without manually entering
                the complete recipient account details.
              </p>

            </div>

            <div className="rounded-2xl bg-[#f0f8ec] p-5">

              <Wallet size={25} className="mb-3 text-[#65ae31]" />

              <h3 className="font-bold">For Merchants</h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Accept eligible digital payments through an approved
                merchant payment arrangement.
              </p>

            </div>

          </div>

        </ScrollReveal>

        <ScrollReveal direction="right">

          <figure className="overflow-hidden rounded-2xl border border-[#dcebed] shadow-lg">

            <div className="relative aspect-[4/3] overflow-hidden">

              <Image
                src="/upi-qr/qr-payment-counter.jpg"
                alt="Customer using a smartphone and QR scanner at a retail payment counter"
                fill
                sizes="(max-width: 1024px) 90vw, 600px"
                className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:scale-105"
              />

            </div>

            <figcaption className="p-3 text-xs leading-5 text-slate-500">
              Illustrative QR payment photograph. Not a payment QR.{" "}
              <a
                className="underline"
                href="https://www.pexels.com/photo/a-close-up-shot-of-a-person-scanning-a-qr-code-12935051/"
              >
                iMin Technology / Pexels
              </a>
            </figcaption>

          </figure>

        </ScrollReveal>

      </section>

      {/* Static and Dynamic QR Comparison */}

      <section className="rounded-[28px] border border-[#dcebed] bg-white p-6 sm:p-10">

        <ScrollReveal>

          <Heading>Static QR vs Dynamic QR</Heading>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            Understand how reusable merchant codes differ from
            transaction-specific payment codes.
          </p>

        </ScrollReveal>

        <div className="mt-7 grid gap-5 md:grid-cols-2">

          <ScrollReveal direction="left" className="h-full">

            <article className="h-full overflow-hidden rounded-2xl border border-[#dcebed] bg-[#f8fbfc]">

              <div className="bg-[#026381] p-6 text-white">

                <ScanLine size={32} />

                <h3 className="mt-4 text-2xl font-extrabold">
                  Static QR
                </h3>

                <p className="mt-2 text-sm text-white/80">
                  Reusable merchant payment code
                </p>

              </div>

              <div className="space-y-4 p-6">

                {[
                  ["QR Usage", "The same code can be used for multiple customer payments."],
                  ["Payment Amount", "Customers often enter the required amount manually."],
                  ["Common Use", "Retail counters, small stores and service businesses."],
                  ["Record Matching", "Payments may need to be matched manually against individual sales."]
                ].map(([title, text]) => (

                  <div key={title} className="border-b border-[#dcebed] pb-3 last:border-0">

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

            <article className="h-full overflow-hidden rounded-2xl border border-[#dcebed] bg-[#f8fbfc]">

              <div className="bg-[#0C3D4C] p-6 text-white">

                <ReceiptText size={32} className="text-[#a6dc79]" />

                <h3 className="mt-4 text-2xl font-extrabold">
                  Dynamic QR
                </h3>

                <p className="mt-2 text-sm text-white/80">
                  Transaction-specific payment code
                </p>

              </div>

              <div className="space-y-4 p-6">

                {[
                  ["QR Usage", "Generated for a particular payment or order."],
                  ["Payment Amount", "The amount can be included in the code when configured."],
                  ["Common Use", "Billing counters, invoices and integrated checkout systems."],
                  ["Record Matching", "An associated order reference can help identify the relevant payment."]
                ].map(([title, text]) => (

                  <div key={title} className="border-b border-[#dcebed] pb-3 last:border-0">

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
          Available QR features depend on the merchant payment provider
          and its supported configuration.
        </p>

      </section>

      {/* Payment Process */}

      <section className="rounded-[28px] bg-[#0C3D4C] p-6 text-white sm:p-10">

        <ScrollReveal>

          <h2 className="text-2xl font-extrabold sm:text-3xl">
            From Scanning to Payment Confirmation
          </h2>

        </ScrollReveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

          {steps.map(([Icon, title, text], index) => (

            <ScrollReveal key={title} delay={index * 0.10} className="h-full">

              <article className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:bg-white/10">

                <div className="flex items-center justify-between">

                  <Icon size={28} className="text-[#a6dc79]" />

                  <span className="font-bold text-[#a6dc79]">
                    0{index + 1}
                  </span>

                </div>

                <h3 className="mt-5 text-lg font-bold">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/80">
                  {text}
                </p>

              </article>

            </ScrollReveal>

          ))}

        </div>

      </section>

      {/* Merchant Records */}

      <section className="grid items-center gap-8 rounded-[28px] border border-[#dcebed] bg-white p-6 sm:p-10 lg:grid-cols-2">

        <ScrollReveal direction="left">

          <figure className="overflow-hidden rounded-2xl border border-[#dcebed]">

            <div className="relative aspect-[4/3] overflow-hidden">

              <Image
                src="/upi-qr/merchant-payment-records.jpg"
                alt="Retail payment terminal and printed receipt at a checkout counter"
                fill
                sizes="(max-width: 1024px) 90vw, 550px"
                className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:scale-105"
              />

            </div>

            <figcaption className="p-3 text-xs text-slate-500">
              Illustrative retail checkout.{" "}
              <a
                className="underline"
                href="https://www.pexels.com/photo/person-holding-a-payment-digital-device-12935065/"
              >
                iMin Technology / Pexels
              </a>
            </figcaption>

          </figure>

        </ScrollReveal>

        <ScrollReveal direction="right">

          <Heading>Manage QR Payment Records</Heading>

          <p className="mt-4 text-sm leading-7 text-slate-600">
            Merchants should match digital payments with their sales
            records before treating an order as paid.
          </p>

          <div className="mt-6 space-y-5">

            {[
              ["Verify Incoming Payments", "Check the payment confirmation in the merchant application or bank records rather than relying only on a customer screenshot."],
              ["Match Payments with Orders", "Use the payment amount and available reference to reconcile the relevant invoice or sale."],
              ["Review Settlement Records", "Compare confirmed transactions with bank credits according to the provider settlement arrangement."],
              ["Handle Refunds Properly", "Follow the approved payment-provider process when a refund or payment dispute is required."]
            ].map(([title, text]) => (

              <div key={title} className="flex items-start gap-3">

                <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-[#65ae31]" />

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

      {/* QR Security */}

      <section className="rounded-[28px] border border-[#dcebed] bg-white p-6 sm:p-10">

        <ScrollReveal>

          <Heading>Protect Yourself Against QR Payment Fraud</Heading>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            Follow these precautions when paying or accepting QR payments.
          </p>

        </ScrollReveal>

        <div className="mt-7 grid gap-4 sm:grid-cols-2">

          {[
            ["Never Enter a PIN to Receive Money", "A normal incoming UPI payment does not require the recipient to enter a UPI PIN."],
            ["Check for QR Tampering", "Inspect printed QR displays for unfamiliar stickers or unauthorized replacements."],
            ["Avoid Unknown QR Links", "Do not scan QR codes sent by unknown people claiming to offer refunds or rewards."],
            ["Keep Your Credentials Private", "Never disclose your UPI PIN, OTP or banking password to another person."]
          ].map(([title, text]) => (

            <article key={title} className="flex gap-4 rounded-xl border border-[#dcebed] bg-[#f8fbfc] p-5">

              <ShieldCheck size={25} className="shrink-0 text-[#026381]" />

              <div>

                <h3 className="font-bold">{title}</h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {text}
                </p>

              </div>

            </article>

          ))}

        </div>

      </section>

      {/* Payment Status */}

      <section className="rounded-[28px] border border-[#dcebed] bg-white p-6 sm:p-10">

        <Heading>Understand Your UPI QR Payment Status</Heading>

        <div className="mt-7 grid gap-4 md:grid-cols-3">

          {[
            [CheckCircle2, "Successful", "The payment is reported as completed. Retain the transaction reference and confirm the order where applicable.", "bg-green-50 text-green-700"],
            [Clock3, "Pending", "Wait for the transaction status to update before attempting another payment for the same order.", "bg-amber-50 text-amber-700"],
            [XCircle, "Failed", "Check whether the bank account was debited. Contact the bank or payment provider for an unresolved transaction.", "bg-red-50 text-red-700"]
          ].map(([Icon, title, text, color]) => (

            <article key={title} className={"rounded-2xl p-6 " + color}>

              <Icon size={28} />

              <h3 className="mt-4 text-lg font-bold">{title}</h3>

              <p className="mt-3 text-sm leading-7 text-slate-700">
                {text}
              </p>

            </article>

          ))}

        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#eef8fa] p-5">

          <p className="text-sm text-slate-600">
            Keep your transaction reference and payment details ready
            when contacting support.
          </p>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-[#026381] px-5 py-3 text-sm font-bold text-white hover:bg-[#0C3D4C]"
          >
            Contact Support <ArrowRight size={17} />
          </Link>

        </div>

      </section>

      {/* FAQs */}

      <section className="rounded-[28px] border border-[#dcebed] bg-white p-6 sm:p-10">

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

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {answer}
              </p>

            </details>

          ))}

        </div>

        <p className="mt-6 text-xs leading-6 text-slate-500">

          Official guidance:{" "}

          <a className="underline" href="https://www.npci.org.in/what-we-do/upi/faqs">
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
