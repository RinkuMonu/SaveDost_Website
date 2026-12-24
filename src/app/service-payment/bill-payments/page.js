import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarClock,
  CheckCircle2,
  Clock,
  CircleHelp,
  Clock3,
  CreditCard,
  FileText,
  Droplets,
  Fuel,
  Headphones,
  Lightbulb,
  LockKeyhole,
  Phone,
  ReceiptText,
  Router,
  ShieldCheck,
  Smartphone,
  Tv,
  XCircle,
} from "lucide-react";
import BillPaymentsPage from "../../../../components/payments/BillPaymentsPage";
import BillPaymentsExtras, {
  BillPaymentsHeroVisual,
} from "../../../../components/payments/BillPaymentsExtras";

export const metadata = {
  title: "Bill Payments | Electricity, Water, Gas, Broadband & Utility Bills Online",
  description:
    "Fetch and pay electricity, water, piped gas, broadband, landline, postpaid mobile, and supported municipal bills online with clear status tracking, due-date guidance, and FAQs.",
  keywords: [
    "online bill payments",
    "utility bill payment",
    "electricity bill online",
    "water bill payment",
    "piped gas bill payment",
    "broadband bill payment",
    "landline bill payment",
    "municipal tax payment",
    "BBPS bill payment",
  ],
};

const billCategoryLinks = [
  { icon: Lightbulb, label: "Electricity & Prepaid Meters", href: "/service-payment/electricity" },
  { icon: Droplets, label: "Water & Sewerage", href: "/service-payment/water" },
  { icon: Fuel, label: "Piped Gas & LPG Refills", href: "/service-payment/piped-gas" },
  { icon: Router, label: "Broadband & Landline", href: "/service-payment/broadband" },
  { icon: Smartphone, label: "Postpaid Mobile & DTH", href: "/service-payment/mobile" },
  { icon: Tv, label: "FASTag, EMIs & Civic Dues", href: "/bbps" },
];

const identifierRows = [
  ["Electricity Bill", "Consumer No. / CA No. / K-No.", "Top header of printed or PDF DISCOM bill", "Preserve leading zeroes & state board"],
  ["Water Utility", "Connection ID / K-No. / RR No.", "Latest municipal water board invoice", "Check metered vs flat-rate cycle"],
  ["Piped Gas (PNG)", "BP Number / Customer ID", "CGD welcome letter, SMS, or bill PDF", "Do not confuse with LPG booking"],
  ["LPG Cylinder Refill", "17-digit LPG ID / Reg. Mobile", "Gas passbook (blue book) or refill memo", "Verify agency & delivery address"],
  ["Broadband / Fiber", "Account ID / Customer No. / Reg. Mobile", "ISP monthly GST invoice or app profile", "Ignore router serial or MAC address"],
  ["Landline Telephone", "STD + Landline No. / Account ID", "Telecom billing statement", "Follow exact form format prompt"],
  ["Mobile Postpaid", "10-digit Mobile No. / Account ID", "Carrier billing SMS or PDF statement", "Select current operator if ported"],
  ["Municipal / Property Tax", "Assessment / Property / Ward ID", "Official civic tax notice", "Confirm financial year & owner name"],
  ["DTH / FASTag", "Subscriber ID / Vehicle Reg. No.", "Box Info screen or vehicle RC", "Verify operator/issuing bank first"],
];

const problemRows = [
  [
    "Bill fetch returns no due or error",
    "Verify state/biller name, leading zeroes, and whether the latest invoice cycle has been generated.",
    "Recheck the ID on your latest printed bill or try again after the biller generates the new cycle.",
  ],
  [
    "Fetched name or amount looks wrong",
    "Mismatch in consumer ID digits or wrong regional utility board selected.",
    "Stop immediately—do not pay until you confirm the exact account details with the utility provider.",
  ],
  [
    "Biller missing from directory",
    "Participation depends on the active Bharat Connect (BBPS) and partner catalogue.",
    "Search alternate registered names or check directly with the utility for official payment options.",
  ],
  [
    "Paid after printed due date",
    "Late-payment surcharges are calculated by the utility, either in the fetched total or next cycle.",
    "Review the fetched payable total before paying and check the following bill for any residual fee.",
  ],
  [
    "Paid successfully, utility still shows due",
    "The utility provider's own ledger may update separately after settlement confirmation.",
    "Wait briefly and keep your payment reference ID; share it with the biller or support if unresolved.",
  ],
  [
    "Service still suspended after payment",
    "Reconnection timelines and rules are controlled solely by the utility or telecom provider.",
    "Share the confirmed receipt reference directly with the provider's customer service desk.",
  ],
];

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

const billFaqs = [
  [
    "How does online bill fetching work?",
    "Select your category and biller, then enter your consumer, CA, BP, or account number. If the biller supports fetch, the current due amount, customer name, and due date appear for review before you pay.",
  ],
  [
    "Why is my piped gas bill not showing under LPG cylinder booking?",
    "Piped Natural Gas (PNG) is a metered utility billed periodically using a BP or Customer ID. LPG cylinder booking is a separate domestic refill request tied to your gas distributor and 17-digit LPG ID.",
  ],
  [
    "Can I make a partial payment on an electricity or municipal tax bill?",
    "Partial payment rules are set by each biller. If the form displays a locked fetched amount, only full settlement is accepted through that integration.",
  ],
  [
    "Does a fetched bill total already include late-payment charges?",
    "Some billers include applicable surcharges directly in the fetched payable amount after the due date, while others carry them over to the next billing cycle.",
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
  [
    "Can I pay bills for a rented house or parents living in another city?",
    "Yes. Enter the registered consumer, CA, BP, or account number for that connection, confirm the fetched holder name matches the intended property, and retain the receipt.",
  ],
  [
    "What details should I check before submitting a municipal or property tax payment?",
    "Verify the property/assessment ID, owner name, ward or zone, and financial year on the official civic notice so the receipt applies to the right tax cycle.",
  ],
  [
    "What should I do if a bill gets paid twice by mistake?",
    "Save both transaction reference IDs and check Bill History. Many utilities adjust an excess payment as a credit on the next billing cycle—contact both support and the biller to confirm.",
  ],
  [
    "Where can I find past payment references and statuses?",
    "Open the Bill History page from your account to view recorded transactions, amounts, dates, statuses, and unique reference numbers.",
  ],
  [
    "Which details should I share if I raise a payment-support query?",
    "Share your transaction reference ID, biller name, consumer/account ID, date, and debited amount. Never share OTPs, UPI PINs, passwords, or full card details.",
  ],
];

export default function Page() {
  return (
    <>
    <>
      <BillPaymentsPage />
      <BillPaymentsExtras />

      <div className="billPaymentGuide bg-[#f1f8fa] px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-10">
          {/* 1. Introduction to Online Bill Payment Services */}
          <section
            id="bill-payments-overview"
            className="scroll-mt-24 grid items-center gap-8 rounded-[28px] border border-[#d7e9ed] bg-[linear-gradient(135deg,#eaf8fb_0%,#ffffff_70%,#f0f8ec_100%)] p-6 shadow-[0_14px_35px_rgba(12,61,76,0.06)] sm:p-10 lg:grid-cols-[1.2fr_.8fr]"
          >
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Complete Bill Payment Guide
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                Introduction to Online Bill Payment Services
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Digital bill payment connects Indian households and businesses directly to utility
                boards, telecom operators, gas distributors, and participating civic authorities.
                Instead of queuing at collection counters with cash and paper slips, you fetch the
                official invoice online, review the account holder name and due date, and settle it
                with a permanent digital reference ID.
              </p>
              <Link
                href="/service-payment/bill-history"
                className="mt-5 inline-flex items-center gap-1.5 rounded-xl border border-[#cfe5eb] bg-white px-4 py-2.5 text-xs font-bold text-[#0C3D4C] shadow-sm transition hover:border-[#0289ad] hover:text-[#0289ad]"
              >
                <ReceiptText size={14} aria-hidden="true" />
                View Bill History
              </Link>
            </div>
            <div className="relative mx-auto h-52 w-full max-w-sm overflow-hidden rounded-2xl bg-white/80 p-3 transition-shadow duration-300 hover:shadow-md sm:h-60">
              <Image
                src="/bbps/billpayment.png"
                alt="Online utility bill payments and digital receipt illustration"
                fill
                sizes="(max-width: 1024px) 90vw, 380px"
                className="object-contain p-2 transition-transform duration-500 hover:scale-[1.04]"
              />
            </div>
          </section>

          {/* 2. Types of Bills Customers Can Pay Online */}
          <section
            id="bill-categories"
            className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_14px_35px_rgba(12,61,76,0.06)] sm:p-10"
          >
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Category Directory
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              Types of Bills You Can Manage Online
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">
              Availability depends on the active biller catalogue shown in the tool above. Jump
              straight into any category to fetch dues or explore detailed guidance below.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {billCategoryLinks.map(({ icon: Icon, label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0289ad] hover:bg-white hover:shadow-[0_12px_24px_rgba(12,61,76,0.09)] active:scale-[0.99]"
                >
                  <span className="flex items-center gap-3 text-sm font-bold text-[#0C3D4C]">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#dff3f7] text-[#026381] transition-colors duration-300 group-hover:bg-[#026381] group-hover:text-white">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    {label}
                  </span>
                  <ArrowRight size={15} className="shrink-0 text-[#0289ad] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>

          {/* 3. Electricity, 4. Water, 5. Gas */}
          <section
            id="electricity-utilities"
            className="scroll-mt-24 grid gap-5 lg:grid-cols-3"
          >
            <article
              id="electricity-bill"
              className="group scroll-mt-24 rounded-[24px] border border-[#d7e9ed] bg-white p-6 shadow-[0_10px_28px_rgba(12,61,76,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0289ad]/60 hover:shadow-[0_16px_34px_rgba(12,61,76,0.1)]"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                <Lightbulb size={21} aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-xl font-extrabold text-[#0C3D4C]">
                Electricity Bill Payment Guide
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                State and private DISCOMs identify meters via Consumer No., CA No., K-No., or
                Account ID. Keep leading zeroes intact and verify whether your invoice is for a
                postpaid monthly reading or a prepaid smart-meter top-up.
              </p>
              <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600">
                <li>• Check fixed charges, energy units, subsidies, and arrears on your bill copy.</li>
                <li>• Match the exact state DISCOM subdivision before fetching.</li>
              </ul>
              <Link
                href="/service-payment/electricity"
                className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0289ad] hover:underline"
              >
                Open Electricity Bill <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </article>

            <article
              id="water-bill"
              className="group scroll-mt-24 rounded-[24px] border border-[#d7e9ed] bg-white p-6 shadow-[0_10px_28px_rgba(12,61,76,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0289ad]/60 hover:shadow-[0_16px_34px_rgba(12,61,76,0.1)]"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                <Droplets size={21} aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-xl font-extrabold text-[#0C3D4C]">
                Water Bill Payment Guide
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Municipal water boards bill either on metered kilolitre usage or flat periodic
                rates, using labels such as Connection ID, K-No., or RR No. Always use your latest
                notice rather than an older receipt.
              </p>
              <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600">
                <li>• Verify whether sewerage charges are bundled into the same invoice.</li>
                <li>• Confirm connection address carefully when paying for multiple properties.</li>
              </ul>
              <Link
                href="/service-payment/water"
                className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0289ad] hover:underline"
              >
                Open Water Bill <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </article>

            <article
              id="piped-gas-bill"
              className="group scroll-mt-24 rounded-[24px] border border-[#d7e9ed] bg-white p-6 shadow-[0_10px_28px_rgba(12,61,76,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0289ad]/60 hover:shadow-[0_16px_34px_rgba(12,61,76,0.1)]"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                <Fuel size={21} aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-xl font-extrabold text-[#0C3D4C]">
                Gas Bill Payment Guide
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                City Gas Distribution (CGD) providers bill{" "}
                <strong className="text-[#0C3D4C]">Piped Natural Gas (PNG)</strong> on bi-monthly
                metered SCM consumption using a BP or Customer ID. Domestic{" "}
                <strong id="lpg-cylinder" className="scroll-mt-24 text-[#0C3D4C]">
                  LPG cylinder booking
                </strong>{" "}
                is a separate refill service requiring your 17-digit LPG ID or registered mobile.
              </p>
              <div className="mt-4 flex flex-wrap gap-3 text-xs font-bold text-[#0289ad]">
                <Link href="/service-payment/piped-gas" className="inline-flex items-center gap-1 hover:underline">
                  PNG Bill <ArrowRight size={13} aria-hidden="true" />
                </Link>
                <Link href="/service-payment/cylinder" className="inline-flex items-center gap-1 hover:underline">
                  LPG Booking <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </section>

          {/* 6. Broadband, 7. Landline, 8. Municipal Tax */}
          <section className="grid gap-5 lg:grid-cols-3">
            <article
              id="broadband-landline"
              className="group scroll-mt-24 rounded-[24px] border border-[#d7e9ed] bg-white p-6 shadow-[0_10px_28px_rgba(12,61,76,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0289ad]/60 hover:shadow-[0_16px_34px_rgba(12,61,76,0.1)]"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                <Router size={21} aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-xl font-extrabold text-[#0C3D4C]">
                Broadband &amp; Internet Bills
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Enter your ISP customer ID, billing account number, or registered mobile—never the
                Wi-Fi name or router serial number. Check installation address when paying for both
                home and office fiber lines.
              </p>
              <Link
                href="/service-payment/broadband"
                className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0289ad] hover:underline"
              >
                Open Broadband <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </article>

            <article
              id="landline-bill"
              className="group scroll-mt-24 rounded-[24px] border border-[#d7e9ed] bg-white p-6 shadow-[0_10px_28px_rgba(12,61,76,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0289ad]/60 hover:shadow-[0_16px_34px_rgba(12,61,76,0.1)]"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                <Phone size={21} aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-xl font-extrabold text-[#0C3D4C]">
                Landline &amp; Telephone Bills
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Fixed-line invoices may require the STD code plus landline number or a single
                combined account ID for bundled broadband + voice plans. For postpaid mobile lines,
                always select the current operator if ported (MNP).
              </p>
              <Link
                href="/service-payment/mobile"
                className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0289ad] hover:underline"
              >
                Postpaid Mobile <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </article>

            <article
              id="municipal-tax"
              className="group scroll-mt-24 rounded-[24px] border border-[#d7e9ed] bg-white p-6 shadow-[0_10px_28px_rgba(12,61,76,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0289ad]/60 hover:shadow-[0_16px_34px_rgba(12,61,76,0.1)]"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                <Building2 size={21} aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-xl font-extrabold text-[#0C3D4C]">
                Municipal Tax &amp; Civic Dues
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Property tax, trade licence, and civic dues appear only where the municipal body
                participates. Verify the assessment/property ID, ward, owner name, and financial
                year printed on your official notice before paying.
              </p>
              <Link
                href="/bbps"
                className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0289ad] hover:underline"
              >
                Explore Civic Billers <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </article>
          </section>

          {/* 9. Consumer Numbers & Account IDs Table */}
          <section
            id="bill-identifiers"
            className="scroll-mt-24 overflow-hidden rounded-[28px] border border-[#d7e9ed] bg-white shadow-[0_12px_30px_rgba(12,61,76,0.06)]"
          >
            <div className="border-b border-[#d7e9ed] bg-[#f3f9fb] px-6 py-5 sm:px-8">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Quick Lookup
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#0C3D4C]">
                How to Find Consumer Numbers &amp; Account IDs
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
                <thead className="bg-[#0c3d4c] text-white">
                  <tr>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Bill Type</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Identifier Label</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Where to Find It</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Key Check</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3f0f3]">
                  {identifierRows.map(([type, label, where, check]) => (
                    <tr key={type} className="hover:bg-[#f7fbfc]">
                      <th scope="row" className="px-6 py-3.5 font-bold text-[#0C3D4C]">{type}</th>
                      <td className="px-6 py-3.5 text-slate-600">{label}</td>
                      <td className="px-6 py-3.5 text-slate-600">{where}</td>
                      <td className="px-6 py-3.5 text-slate-600">{check}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 10. Step-by-Step Process */}
          <section
            id="how-it-works"
            className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-[#07566c] p-6 text-white sm:p-10"
          >
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9de4ef]">
              Simple Walkthrough
            </p>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Step-by-Step Online Bill Payment Process
            </h2>
            <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["01", "Select Category & Biller", "Choose your utility category and exact registered board or service provider."],
                ["02", "Enter Account Identifier", "Type the consumer, CA, BP, K-No., or account ID printed on your invoice."],
                ["03", "Inspect Fetched Summary", "Compare the account holder name, billing cycle, due date, and total payable."],
                ["04", "Authorise & Store Receipt", "Complete payment and retain the reference ID in Bill History."],
              ].map(([num, title, text]) => (
                <li key={num} className="rounded-2xl border border-white/12 bg-white/7 p-5">
                  <span className="text-xs font-black tracking-[0.14em] text-[#91d05a]">
                    STEP {num}
                  </span>
                  <h3 className="mt-2 text-base font-extrabold text-white">{title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-white/75">{text}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* 11. Understanding Bill Amounts, Due Dates & Outstanding Balances */}
          <section
            id="bill-amounts"
            className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_30px_rgba(12,61,76,0.06)] sm:p-10"
          >
            <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
              Understanding Bill Amounts, Due Dates &amp; Outstanding Balances
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <article className="rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-5">
                <h3 className="text-base font-extrabold text-[#0C3D4C]">Current Charges vs Arrears</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Your fetched total combines current-cycle consumption, fixed charges, and GST
                  along with any unpaid arrears or adjustments carried forward from earlier bills.
                </p>
              </article>
              <article className="rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-5">
                <h3 className="text-base font-extrabold text-[#0C3D4C]">Due Date &amp; Rebate</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Many utilities offer a small prompt-payment rebate if paid before the printed due
                  date, and add a late-payment surcharge after it passes.
                </p>
              </article>
              <article className="rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-5">
                <h3 className="text-base font-extrabold text-[#0C3D4C]">Outstanding Balance</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  When a biller requires full settlement rather than partial payment, the entire
                  remaining balance on your account must be cleared in one transaction.
                </p>
              </article>
            </div>
            <div className="mt-5 rounded-2xl border border-[#cfe5eb] bg-[#eaf7f9] p-4 text-xs leading-6 text-[#0C3D4C]">
              <strong>Illustrative example:</strong> Current electricity reading ₹1,420 + fixed
              charge ₹180 + unpaid prior balance ₹300 − prompt rebate ₹20 = ₹1,880 payable before
              the due date.
            </div>
          </section>

          {/* 12. Payment Methods & BBPS vs Direct */}
          <section
            id="bill-payment-methods"
            className="scroll-mt-24 overflow-hidden rounded-[28px] border border-[#d7e9ed] bg-white shadow-[0_12px_30px_rgba(12,61,76,0.06)]"
          >
            <div className="flex items-start gap-3 border-b border-[#d7e9ed] bg-[#f3f9fb] px-6 py-5 sm:px-8">
              <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                <CreditCard size={19} aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
                  Payment Methods &amp; BBPS vs Direct Billers
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Supported digital payment modes (such as UPI, cards, net banking, or wallet where
                  enabled) are shown inside the official checkout flow before you confirm.
                </p>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
                <thead className="bg-[#0c3d4c] text-white">
                  <tr>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Feature</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">BBPS-Enabled Billers</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Direct / Partner Billers</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3f0f3]">
                  {[
                    ["Standardised bill fetch", "Available on supported categories", "Depends on partner integration"],
                    ["Receipt & reference ID", "Standardised reference format", "Partner confirmation reference"],
                    ["Ledger posting time", "Varies by biller & settlement", "Varies by partner & settlement"],
                    ["Complaint tracking", "Structured BBPS workflow", "Via partner/support ticket"],
                  ].map(([feature, bbps, direct]) => (
                    <tr key={feature} className="hover:bg-[#f7fbfc]">
                      <th scope="row" className="px-6 py-3.5 font-bold text-[#0C3D4C]">{feature}</th>
                      <td className="px-6 py-3.5 text-slate-600">{bbps}</td>
                      <td className="px-6 py-3.5 text-slate-600">{direct}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 13. Status & 14. Failed Payment Actions */}
          <section className="grid gap-6 lg:grid-cols-2">
            <article
              id="bill-status"
              className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_30px_rgba(12,61,76,0.06)] sm:p-8"
            >
              <h2 className="text-xl font-extrabold text-[#0C3D4C]">
                How to Check Payment Status
              </h2>
              <div className="mt-4 space-y-3">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
                  <p className="flex items-center gap-2 text-sm font-extrabold">
                    <CheckCircle2 size={16} aria-hidden="true" /> Success
                  </p>
                  <p className="mt-1 text-xs leading-5 opacity-90">
                    Confirmed—save the receipt from Bill History for future billing or tax records.
                  </p>
                </div>
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
                  <p className="flex items-center gap-2 text-sm font-extrabold">
                    <Clock3 size={16} aria-hidden="true" /> Pending
                  </p>
                  <p className="mt-1 text-xs leading-5 opacity-90">
                    Awaiting settlement between bank and biller; check Bill History before acting.
                  </p>
                </div>
                <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-900">
                  <p className="flex items-center gap-2 text-sm font-extrabold">
                    <XCircle size={16} aria-hidden="true" /> Failed
                  </p>
                  <p className="mt-1 text-xs leading-5 opacity-90">
                    Bill was not cleared. Retain the reference ID if your bank shows a debit.
                  </p>
                </div>
              </div>
            </article>

            <article
              id="bill-failed"
              className="scroll-mt-24 rounded-[28px] border border-amber-200 bg-amber-50/55 p-6 sm:p-8"
            >
              <div className="flex items-center gap-2.5">
                <AlertTriangle size={20} className="text-amber-800" aria-hidden="true" />
                <h2 className="text-xl font-extrabold text-[#0C3D4C]">
                  What to Do When a Bill Payment Fails
                </h2>
              </div>
              <ol className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
                <li><strong>1. Hold a second payment:</strong> Wait until the status resolves from Pending to Failed or Success.</li>
                <li><strong>2. Check your bank SMS:</strong> Confirm whether funds actually left your account.</li>
                <li><strong>3. Capture proof:</strong> Save the reference ID, biller name, consumer ID, date, and amount.</li>
                <li><strong>4. Raise one support query:</strong> Share the single reference ID so teams can inspect settlement logs.</li>
              </ol>
            </article>
          </section>

          {/* 15. Duplicate Payment & Refund Information */}
          <section
            id="bill-refunds"
            className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_30px_rgba(12,61,76,0.06)] sm:p-10"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                <ShieldCheck size={21} aria-hidden="true" />
              </span>
              <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
                Duplicate Payment &amp; Refund Information
              </h2>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <article className="rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-5">
                <h3 className="text-base font-extrabold text-[#0C3D4C]">Failed-Attempt Debit Reversals</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Any eligible reversal for a failed transaction returns to the original payment
                  source per applicable bank and payment-network settlement cycles.
                </p>
              </article>
              <article className="rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-5">
                <h3 className="text-base font-extrabold text-[#0C3D4C]">Accidental Duplicate Payments</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  If the same invoice was paid twice successfully, keep both reference IDs. Many
                  utilities adjust the surplus against your next billing cycle—check with both
                  support and the biller before raising a bank chargeback.
                </p>
              </article>
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#d7e9ed] bg-[#f3f9fb] px-5 py-4 text-xs text-slate-600">
              <span className="flex items-center gap-2">
                <LockKeyhole size={15} className="shrink-0 text-[#026381]" aria-hidden="true" />
                Never share OTPs, UPI PINs, passwords, or full card numbers with anyone.
              </span>
              <div className="flex gap-2.5">
                <Link
                  href="/refund-policy"
                  className="rounded-lg border border-[#cfe5eb] bg-white px-3.5 py-2 font-bold text-[#0C3D4C] hover:border-[#0289ad]"
                >
                  Refund Policy
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#026381] px-3.5 py-2 font-bold text-white hover:bg-[#0C3D4C]"
                >
                  <Headphones size={13} aria-hidden="true" />
                  Contact Support
                </Link>
              </div>
            </div>
          </section>

          {/* 16. Benefits & 17. Tips for Avoiding Late Payments */}
          <section className="grid gap-6 lg:grid-cols-2">
            <article
              id="bill-benefits"
              className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_30px_rgba(12,61,76,0.06)] sm:p-8"
            >
              <div className="flex items-center gap-2.5">
                <BadgeCheck size={20} className="text-[#0289ad]" aria-hidden="true" />
                <h2 className="text-xl font-extrabold text-[#0C3D4C]">
                  Benefits of Online Bill Payments
                </h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-600">
                {[
                  "One clean workflow for household, office, and family utility invoices.",
                  "Timestamped digital receipts replace faded thermal or paper slips.",
                  "Pre-payment bill fetch lets you catch unexpected jumps or wrong IDs early.",
                  "24×7 access removes trips to bank counters or collection centres.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#65ae31]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article
              id="bill-tips"
              className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_30px_rgba(12,61,76,0.06)] sm:p-8"
            >
              <div className="flex items-center gap-2.5">
                <CalendarClock size={20} className="text-[#026381]" aria-hidden="true" />
                <h2 className="text-xl font-extrabold text-[#0C3D4C]">
                  Tips for Avoiding Late Payments
                </h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-600">
                {[
                  "Set a monthly phone reminder 3–4 days ahead of each utility due date.",
                  "Pay early around weekends and public holidays to leave settlement headroom.",
                  "Note bi-monthly billing cycles for PNG gas and certain municipal water boards.",
                  "Keep your mobile/email updated with utilities so new-bill alerts never miss you.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0289ad]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </section>

          {/* 18. Common Bill Payment Problems & Solutions */}
          <section
            id="bill-help"
            className="scroll-mt-24 overflow-hidden rounded-[28px] border border-[#d7e9ed] bg-white shadow-[0_12px_30px_rgba(12,61,76,0.06)]"
          >
            <div className="border-b border-[#d7e9ed] bg-[#f3f9fb] px-6 py-5 sm:px-8">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0289ad]">
                Troubleshooting Matrix
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#0C3D4C]">
                Common Bill Payment Problems &amp; Solutions
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
                <thead className="bg-[#0c3d4c] text-white">
                  <tr>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Problem</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Likely Cause</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Solution</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3f0f3]">
                  {problemRows.map(([problem, cause, fix]) => (
                    <tr key={problem} className="hover:bg-[#f7fbfc]">
                      <th scope="row" className="px-6 py-3.5 font-bold text-[#0C3D4C]">{problem}</th>
                      <td className="px-6 py-3.5 text-slate-600">{cause}</td>
                      <td className="px-6 py-3.5 text-slate-600">{fix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 19. Frequently Asked Questions */}
          <section
            id="bill-faqs"
            className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_30px_rgba(12,61,76,0.06)] sm:p-10"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                <CircleHelp size={21} aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0289ad]">
                  Quick Answers
                </p>
                <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
                  Bill Payments FAQs ({billFaqs.length})
                </h2>
              </div>
            </div>
            <div className="mt-6 grid gap-3 md:grid-cols-2">
              {billFaqs.map(([q, a]) => (
                <details
                  key={q}
                  className="rounded-xl border border-[#d9edf2] bg-[#f8fbfc] px-5 py-4 transition-all duration-200 hover:border-[#0289ad]/50 open:border-[#0289ad]/60 open:bg-white open:shadow-sm"
                >
                  <summary className="cursor-pointer text-sm font-bold leading-6 text-[#0C3D4C]">
                    {q}
                  </summary>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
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
          <BillPaymentsHeroVisual />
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
        <section className="border-t border-[#dcebed] bg-[#07566c] px-6 py-12 text-white sm:px-10 lg:px-14 lg:py-16">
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
            {billFaqs.map(([q, a]) => (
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
    </>
  );
}
