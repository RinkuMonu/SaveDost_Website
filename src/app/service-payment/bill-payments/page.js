import Image from "next/image";
import Link from "next/link";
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

export const metadata = {
  title: "Bill Payments | finUnique",
  description:
    "Fetch and pay electricity, water, piped gas, broadband, postpaid mobile, DTH, FASTag, and recurring utility bills online with clear confirmation and transaction tracking.",
};

const billCategories = [
  {
    icon: Lightbulb,
    title: "Electricity & Prepaid Meters",
    text: "Clear state and private DISCOM invoices or recharge supported prepaid meters before due dates.",
    href: "/service-payment/electricity",
  },
  {
    icon: Droplets,
    title: "Water Utility Bills",
    text: "Fetch metered or flat-rate municipal water and sewerage dues using your consumer ID.",
    href: "/service-payment/water",
  },
  {
    icon: Fuel,
    title: "Piped Gas & LPG Refills",
    text: "Settle PNG consumption bills by BP number or place domestic LPG cylinder refill bookings.",
    href: "/service-payment/piped-gas",
  },
  {
    icon: Router,
    title: "Broadband & Landline",
    text: "Pay fiber, DSL, and landline invoices before disconnection or speed-throttling cycles.",
    href: "/service-payment/broadband",
  },
  {
    icon: Smartphone,
    title: "Mobile Postpaid & DTH",
    text: "Manage monthly telecom bills and renew television bouquets across supported operators.",
    href: "/service-payment/mobile",
  },
  {
    icon: Tv,
    title: "Recurring & Civic Bills",
    text: "Explore FASTag, credit cards, loan EMIs, housing society charges, and municipal taxes.",
    href: "/bbps",
  },
];

const statusGuide = [
  {
    icon: CheckCircle2,
    tone: "text-emerald-700 bg-emerald-50 border-emerald-200",
    title: "Success — Bill Confirmed",
    text: "Payment has been authorised and confirmed. Download or save the digital receipt and unique reference ID for your records.",
  },
  {
    icon: Clock3,
    tone: "text-amber-700 bg-amber-50 border-amber-200",
    title: "Pending — Awaiting Biller Update",
    text: "Do NOT pay the same bill again right away. The bank or BBPS biller is confirming settlement; check your statement or bill history for status updates.",
  },
  {
    icon: XCircle,
    tone: "text-rose-700 bg-rose-50 border-rose-200",
    title: "Failed — Reversal Initiated",
    text: "If money left your bank or wallet on a failed attempt, reversals are processed automatically per bank and payment-network settlement timelines.",
  },
];

const billFaqs = [
  [
    "How does online bill fetching work?",
    "Select your category and biller, then enter your consumer, CA, BP, or account number. If the biller supports fetch, the current due amount, customer name, and due date appear for review before you pay.",
  ],
  [
    "How soon do paid utility bills reflect with the provider?",
    "Most BBPS-connected billers update instantly or within a few hours. Some municipal boards or non-instant billers may take 1–2 working days to post payments to their ledger.",
  ],
  [
    "Can I pay a bill after its due date?",
    "In many cases yes—however, the biller may include a late-payment surcharge in the fetched total or apply it on the next billing cycle.",
  ],
  [
    "What if my payment shows pending for more than a few minutes?",
    "Avoid making a second payment immediately. Save your transaction reference ID and check your bill history or wallet statement—if unresolved, share the reference with finUnique support.",
  ],
  [
    "Do I get a receipt for every successful bill payment?",
    "Yes. Successful transactions generate a reference number and receipt details you can retain for tax claims, tenant records, or biller verification.",
  ],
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
];

export default function Page() {
  return (
    <>
      <BillPaymentsPage />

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

          {/* BBPS vs Direct Table */}
          <section className="overflow-hidden rounded-[28px] border border-[#d7e9ed] bg-white shadow-[0_14px_35px_rgba(12,61,76,0.06)]">
            <div className="border-b border-[#d7e9ed] bg-[#f3f9fb] px-6 py-5 sm:px-8">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                How Settlement Works
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#0C3D4C]">
                BBPS-enabled vs direct biller payments
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-[#0c3d4c] text-white">
                  <tr>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Feature</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">BBPS-Enabled Billers</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Direct / Partner Billers</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3f0f3]">
                  {[
                    ["Standardised bill fetch & validation", "Available on supported categories", "Depends on partner integration"],
                    ["Confirmation & digital receipt", "Standardised reference ID & receipt", "Partner confirmation reference"],
                    ["Typical ledger posting time", "Instant to a few hours", "Instant to 1–2 working days"],
                    ["Dispute & complaint tracking", "Structured BBPS complaint workflow", "Handled via partner/support ticket"],
                  ].map(([feature, bbps, direct]) => (
                    <tr key={feature} className="hover:bg-[#f7fbfc]">
                      <th scope="row" className="px-6 py-4 font-bold text-[#0C3D4C]">{feature}</th>
                      <td className="px-6 py-4 text-slate-600">{bbps}</td>
                      <td className="px-6 py-4 text-slate-600">{direct}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Status Tracking & FAQs */}
          <section className="rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_14px_35px_rgba(12,61,76,0.06)] sm:p-10">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                <ReceiptText size={21} aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
                  Understanding payment statuses &amp; tracking
                </h2>
                <p className="text-sm text-slate-600">
                  Know what each transaction status means before trying again.
                </p>
              </div>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {statusGuide.map(({ icon: Icon, tone, title, text }) => (
                <article key={title} className={`rounded-2xl border p-5 ${tone}`}>
                  <Icon size={22} aria-hidden="true" />
                  <h3 className="mt-3 text-base font-extrabold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 opacity-90">{text}</p>
                </article>
              ))}
            </div>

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
      </div>
    </>
  );
}

