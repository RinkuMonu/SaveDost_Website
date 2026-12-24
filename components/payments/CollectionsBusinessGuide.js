"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  QrCode, Smartphone, FileText, CheckCircle2,
  ShieldCheck, Clock, ArrowRight
} from "lucide-react";
import PaymentAppModal from "./PaymentAppModal";
import styles from "./CollectionsBusinessGuide.module.css";

const methods = [
  {
    name: "Counter QR",
    title: "Collect Payments at Your Business Counter",
    text: "A merchant QR can help retail shops and service counters accept eligible digital payments. Customers review the merchant information before paying. The business should confirm the actual payment status through its authorised payment records before releasing goods or services.",
    points: [
      "Display your verified merchant QR.",
      "Ask customers to review the correct merchant name.",
      "Confirm the payment through your own records."
    ],
    icon: QrCode
  },
  {
    name: "Payment Links",
    title: "Receive Payments from Remote Customers",
    text: "Where payment links are supported, businesses can share an authorised payment request with customers purchasing remotely. Include a clear description of the payable amount and related order or invoice. Verify the resulting transaction before considering the invoice settled.",
    points: [
      "Create a request through an eligible service.",
      "Share the link with the intended customer.",
      "Match confirmation with the relevant invoice."
    ],
    icon: Smartphone
  },
  {
    name: "Collection Orders",
    title: "Organise Invoice-Based Collections",
    text: "Collection orders can help businesses associate eligible payments with specific invoices, customers or order references. Maintaining consistent references helps finance teams identify received payments and review outstanding customer obligations.",
    points: [
      "Record an identifiable invoice reference.",
      "Review the amount and order details.",
      "Reconcile received payments against the invoice."
    ],
    icon: FileText
  }
];

const articles = [
  {
    title: "Digital Collections for Small Businesses",
    text: "Retail stores, local service providers and growing businesses can benefit from an organised process for recording incoming payments. Maintain separate business payment records, verify customer transactions and review daily collections before closing your business accounts."
  },
  {
    title: "Collect Payments Against Customer Invoices",
    text: "When accepting payments against an invoice, maintain the invoice number, customer reference and payable amount. Matching each received payment to its related invoice helps reduce confusion, especially when multiple customers pay similar amounts."
  },
  {
    title: "Manage Wholesale and Delivery Collections",
    text: "Businesses accepting payments for deliveries or wholesale orders should maintain clear order references and payment instructions. Confirm the transaction status using authorised records and keep relevant invoices and delivery evidence available for reconciliation."
  },
  {
    title: "Understand Gross and Net Collections",
    text: "Gross collections represent the recorded incoming payments before applicable deductions. Actual bank settlements may differ because of refunds, applicable charges, adjustments or payments awaiting settlement. Review your provider's settlement statement rather than assuming every collected amount reaches your account immediately."
  },
  {
    title: "End-of-Day Payment Reconciliation",
    text: "Review completed payment records at the end of the business day. Compare customer invoices, transaction references and applicable settlement information. Investigate missing or unmatched entries before finalising accounting records."
  },
  {
    title: "Manage Customer Payment Queries",
    text: "When a customer reports a delayed confirmation or possible duplicate payment, collect the relevant transaction references through an authorised support process. Check each recorded transaction separately before issuing a refund or requesting another payment."
  },
  {
    title: "Protect Your Business Payment QR",
    text: "Regularly inspect physical merchant QR displays and ensure they have not been replaced or altered. Train employees to verify incoming payment records instead of relying on screenshots or messages presented by customers."
  },
  {
    title: "Maintain Organised Settlement Records",
    text: "Keep invoices, payment confirmations and settlement records in a secure and consistent filing system. This supports financial reviews and customer enquiries. Settlement schedules, available reports and supported payment methods depend on the applicable service and account."
  }
];

const checks = [
  "Verify your approved merchant payment QR or link.",
  "Confirm the customer invoice or order reference.",
  "Review the expected payment amount.",
  "Confirm the actual transaction status.",
  "Match collected payments with settlement records."
];

const faqs = [
  [
    "Is the FinUnique app download QR a merchant payment QR?",
    "No. The app download QR is intended to help users install the FinUnique application. It is not a merchant collection QR and does not accept a payment."
  ],
  [
    "Can I use the collection calculator to receive money?",
    "No. The calculator is an informational reconciliation tool. It only calculates the amounts entered by you and does not connect to a bank or collect payments."
  ],
  [
    "How can I check whether a customer payment is complete?",
    "Review the transaction through the authorised payment service and its available records. Do not rely only on a customer screenshot."
  ],
  [
    "Why might collections differ from bank settlements?",
    "Applicable deductions, refunds, settlement schedules and unresolved transactions may cause differences. Review the actual settlement statement for clarification."
  ],
  [
    "What should I do if a customer pays the wrong amount?",
    "Compare the payment with the original invoice and confirm the transaction status. Follow the supported adjustment or refund process before requesting any further payment."
  ]
];

export default function CollectionsBusinessGuide() {
  const pathname = usePathname();
  const [active, setActive] = useState(0);
  const [qrOpen, setQrOpen] = useState(false);
  const [gross, setGross] = useState("");
  const [deductions, setDeductions] = useState("");
  const [credited, setCredited] = useState("");
  const [completed, setCompleted] = useState([]);

  if (
    pathname !== "/collections" &&
    pathname !== "/collections/"
  ) return null;

  const method = methods[active];

  const valid = [gross, deductions, credited].every(
    value => value !== "" &&
      Number.isFinite(Number(value)) &&
      Number(value) >= 0
  ) && Number(deductions) <= Number(gross);

  const expected = Number(gross) - Number(deductions);
  const difference = Number(credited) - expected;

  const money = value => value.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2
  });

  return (
    <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">

      <div className="overflow-hidden rounded-[28px] border border-[#d9e9ec] bg-white shadow-sm">

        <section className="grid items-center gap-8 bg-[#eef8fa] px-6 py-12 sm:px-10 lg:grid-cols-2 lg:px-14">

          <div>
            <h2 className="text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              Simplify Digital Payment Collections for Your Business
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Organise incoming customer payments, maintain clear
              invoice references and review your business settlement
              records through supported collection services.
            </p>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              Explore practical collection methods for retail counters,
              remote customers, delivery teams and everyday business
              operations.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">

              <button
                type="button"
                onClick={() => setQrOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white hover:bg-[#0C3D4C]"
              >
                <Smartphone size={18} />
                Continue in FinUnique App
              </button>

              <a
                href="#collection-methods"
                className="rounded-xl border border-[#026381] bg-white px-5 py-3 text-sm font-bold text-[#026381]"
              >
                Explore Collections
              </a>

            </div>
          </div>

          <div className={`${styles.floating} relative aspect-[4/3] overflow-hidden rounded-2xl bg-white`}>

            <Image
              src="/image/easy-payment.png"
              alt="Digital business payment collection illustration"
              fill
              sizes="(max-width: 768px) 90vw, 500px"
              className="object-contain p-5"
            />

          </div>

        </section>

        <section
          id="collection-methods"
          className="scroll-mt-28 bg-white px-6 py-12 sm:px-10 lg:px-14"
        >

          <h2 className="text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
            Choose the Right Collection Method
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            Explore different business collection methods.
            Availability depends on your eligible account and
            supported payment services.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">

            {methods.map(({ name, icon: Icon }, index) => (
              <button
                key={name}
                type="button"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
                className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-4 text-sm font-bold transition-colors ${
                  active === index
                    ? "border-[#026381] bg-[#026381] text-white"
                    : "border-[#d9e9ec] bg-[#f6fbfc] text-[#0C3D4C] hover:bg-[#dff3f7]"
                }`}
              >
                <Icon size={20} />
                {name}
              </button>
            ))}

          </div>

          <div
            key={method.name}
            aria-live="polite"
            className={`${styles.fadeIn} mt-6 grid gap-6 rounded-2xl border border-[#d9e9ec] bg-[#eef8fa] p-6 lg:grid-cols-2`}
          >

            <div>
              <h3 className="text-xl font-extrabold text-[#0C3D4C]">
                {method.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-600">
                {method.text}
              </p>
            </div>

            <div className="rounded-xl bg-white p-5">

              <h4 className="font-bold text-[#0C3D4C]">
                Collection checklist
              </h4>

              <ul className="mt-4 space-y-4">

                {method.points.map(point => (
                  <li key={point} className="flex gap-3 text-sm leading-6 text-slate-600">
                    <CheckCircle2 size={18} className="shrink-0 text-green-600" />
                    {point}
                  </li>
                ))}

              </ul>

            </div>

          </div>

        </section>

        <section className="bg-[#0C3D4C] px-6 py-12 text-white sm:px-10 lg:px-14">

          <h2 className="text-2xl font-extrabold sm:text-3xl">
            Daily Collection Reconciliation Calculator
          </h2>

          <p className="mt-3 text-sm leading-7 text-white/80">
            Enter amounts from your actual records to compare
            expected net collections and recorded bank credits.
            Enter zero if there are no applicable deductions.
          </p>

          <div className="mt-7 grid gap-6 lg:grid-cols-2">

            <div className="space-y-4">

              {[
                ["Gross Collections (₹)", gross, setGross],
                ["Known Deductions (₹)", deductions, setDeductions],
                ["Recorded Bank Credits (₹)", credited, setCredited]
              ].map(([label, value, setter]) => (
                <label key={label} className="block text-sm font-semibold">

                  {label}

                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="Enter amount"
                    value={value}
                    onChange={event => setter(event.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-300"
                  />

                </label>
              ))}

            </div>

            <div className="rounded-2xl bg-white p-6 text-[#0C3D4C]">

              <p className="text-sm font-semibold">
                Expected Net Collection
              </p>

              <p className="mt-2 break-words text-3xl font-extrabold text-[#026381]">
                {valid ? money(expected) : "—"}
              </p>

              <p className="mt-5 text-sm font-semibold">
                Bank Credit Difference
              </p>

              <p className="mt-2 break-words text-2xl font-bold">
                {valid ? money(difference) : "—"}
              </p>

              <p aria-live="polite" className="mt-3 text-sm leading-6 text-slate-600">
                {valid
                  ? "Recorded bank credits minus your expected net collection."
                  : "Enter valid non-negative amounts. Deductions cannot exceed gross collections."}
              </p>

              <button
                type="button"
                onClick={() => {
                  setGross("");
                  setDeductions("");
                  setCredited("");
                }}
                className="mt-5 rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white"
              >
                Reset Calculator
              </button>

              <p className="mt-4 text-xs leading-5 text-slate-500">
                Informational calculation only. This does not retrieve
                actual transactions, calculate provider fees or confirm
                bank settlements.
              </p>

            </div>

          </div>

        </section>

        <section className="px-6 py-12 sm:px-10 lg:px-14">

          <h2 className="text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
            A Practical Guide to Business Payment Collections
          </h2>

          <div className="mt-7 grid gap-5 md:grid-cols-2">

            {articles.map(item => (
              <article
                key={item.title}
                className="rounded-2xl border border-[#d9e9ec] bg-[#f7fbfc] p-6 transition-shadow hover:shadow-md"
              >

                <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.text}
                </p>

              </article>
            ))}

          </div>

        </section>

        <section className="bg-[#eef8fa] px-6 py-12 sm:px-10 lg:px-14">

          <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
            Verify Collection and Settlement Status
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-3">

            {[
              {
                icon: CheckCircle2,
                title: "Confirmed Payment",
                text: "Match the verified payment record with the correct customer order and amount."
              },
              {
                icon: Clock,
                title: "Awaiting Confirmation",
                text: "Check the latest status before requesting another payment or treating the invoice as paid."
              },
              {
                icon: ShieldCheck,
                title: "Payment Discrepancy",
                text: "Review available references and contact authorised support to investigate the difference."
              }
            ].map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-[#d9e9ec] bg-white p-5">

                <Icon size={26} className="text-[#026381]" />

                <h3 className="mt-3 font-extrabold text-[#0C3D4C]">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {text}
                </p>

              </article>
            ))}

          </div>

        </section>

        <section className="grid items-start gap-8 px-6 py-12 sm:px-10 lg:grid-cols-2 lg:px-14">

          <div>

            <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
              Business Collection Safety Checklist
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              Review these important steps for organising payment
              collections and reducing avoidable errors.
            </p>

            <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-2xl bg-[#eef8fa]">

              <Image
                src="/image/merchant-banner.jpg"
                alt="Business merchant services"
                fill
                sizes="(max-width: 768px) 90vw, 500px"
                className="object-contain"
              />

            </div>

          </div>

          <div className="rounded-2xl border border-[#d9e9ec] bg-[#f7fbfc] p-6">

            <p className="font-bold text-[#026381]" aria-live="polite">
              {completed.length} of {checks.length} completed
            </p>

            <div
              role="progressbar"
              aria-label="Collection checklist progress"
              aria-valuemin={0}
              aria-valuemax={checks.length}
              aria-valuenow={completed.length}
              className="mt-3 h-3 overflow-hidden rounded-full bg-[#e1edef]"
            >
              <div
                className="h-full rounded-full bg-[#026381] transition-all"
                style={{ width: `${completed.length / checks.length * 100}%` }}
              />
            </div>

            {checks.map((item, index) => (
              <label key={item} className="flex cursor-pointer items-start gap-3 border-b border-slate-200 py-4 text-sm leading-6 text-slate-700">

                <input
                  type="checkbox"
                  checked={completed.includes(index)}
                  onChange={event => {
                    const checked = event.target.checked;
                    setCompleted(previous => checked
                      ? [...previous, index]
                      : previous.filter(value => value !== index));
                  }}
                  className="mt-1 h-4 w-4 accent-[#026381]"
                />

                {item}

              </label>
            ))}

            <button
              type="button"
              onClick={() => setCompleted([])}
              className="mt-5 rounded-lg border border-[#026381] px-4 py-2 text-sm font-bold text-[#026381]"
            >
              Reset Checklist
            </button>

          </div>

        </section>

        <section className="bg-[#f6fafb] px-6 py-12 sm:px-10 lg:px-14">

          <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
            More Questions About Payment Collections
          </h2>

          <div className="mt-6 space-y-3">

            {faqs.map(([question, answer]) => (
              <details key={question} className="rounded-xl border border-[#d9e9ec] bg-white p-5">

                <summary className="cursor-pointer text-sm font-bold text-[#0C3D4C]">
                  {question}
                </summary>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {answer}
                </p>

              </details>
            ))}

          </div>

        </section>

        <section className="bg-[#0C3D4C] px-6 py-10 text-center text-white">

          <h2 className="text-2xl font-extrabold">
            Explore FinUnique Collection Services
          </h2>

          <p className="mt-3 text-sm text-white/80">
            Continue in the FinUnique app or contact our team
            for information about available collection services.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">

            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-[#0C3D4C]"
            >
              Download FinUnique App
              <ArrowRight size={18} />
            </button>

            <Link
              href="/contact"
              className="rounded-xl border border-white px-6 py-3 font-bold text-white"
            >
              Contact Support
            </Link>

          </div>

        </section>

      </div>

      <PaymentAppModal
        open={qrOpen}
        onClose={() => setQrOpen(false)}
        service="Collections"
      />

    </section>
  );
}
