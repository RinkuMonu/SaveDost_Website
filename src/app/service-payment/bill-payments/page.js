import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  Droplets,
  FileCheck2,
  Fuel,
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
];

export default function Page() {
  return (
    <>
      <BillPaymentsPage />

      <div className="bg-[#f1f8fa] px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-10">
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

            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#d7e9ed] bg-[#f3f9fb] p-4 text-sm text-slate-600">
              <ShieldCheck size={20} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
              <p>
                Always verify the fetched consumer name and due date before clicking Pay. Keep your
                receipt from <Link href="/wallet/statement" className="font-bold text-[#026381] underline">Bill history / Statement</Link> or contact support with your reference ID for any unresolved query.
              </p>
            </div>

            <div className="mt-9">
              <h3 className="text-xl font-extrabold text-[#0C3D4C]">Bill Payments FAQs</h3>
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

