"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  CreditCard,
  FileText,
  Home,
  Lock,
  MapPin,
  Receipt,
  ShieldCheck,
  Store,
  TrendingUp,
  UserCheck,
  Wallet,
} from "lucide-react";
import MatmFaqs from "./MatmFaqs";
import MatmScrollProgress from "./MatmScrollProgress";
import { matmContent } from "./matmContent";
import styles from "./MatmExperience.module.css";

const faqSection = matmContent.sections.find((s) => s.id === "faq");
const comparisonSection = matmContent.sections.find((s) => s.id === "comparison");

const matmSteps = [
  {
    num: "01",
    title: "Visit an Authorised Point",
    text: "Walk into a nearby Finunique mATM shop, kirana store, or rural outlet.",
    icon: MapPin,
  },
  {
    num: "02",
    title: "Choose Your Service",
    text: "Tell the merchant you need cash withdrawal, balance enquiry, or a mini statement.",
    icon: Wallet,
  },
  {
    num: "03",
    title: "Insert or Tap Debit Card",
    text: "Use your own RuPay, Visa, or Mastercard debit card on the handheld device.",
    icon: CreditCard,
  },
  {
    num: "04",
    title: "Enter Your PIN Privately",
    text: "Type your PIN yourself—it is encrypted and never shared with the merchant.",
    icon: Lock,
  },
  {
    num: "05",
    title: "Confirm Transaction",
    text: "Review the amount and applicable charges shown on the device before confirming.",
    icon: CheckCircle2,
  },
  {
    num: "06",
    title: "Collect Cash & Receipt",
    text: "Take your cash, debit card, and instant printed or digital receipt.",
    icon: Receipt,
  },
];

const services = [
  {
    tag: "Core Service",
    title: "Cash Withdrawal",
    text: "Withdraw cash directly from your linked bank account using any supported debit card and PIN.",
    icon: CreditCard,
  },
  {
    tag: "Instant Check",
    title: "Balance Enquiry",
    text: "Check your available bank account balance on the spot without visiting a branch.",
    icon: Banknote,
  },
  {
    tag: "Recent Activity",
    title: "Mini Statement",
    text: "View or print a mini statement of your latest transactions with dates and amounts.",
    icon: FileText,
  },
  {
    tag: "Wide Support",
    title: "All Major Banks",
    text: "Supports debit cards from public sector, private, regional rural, and cooperative banks.",
    icon: Building2,
  },
  {
    tag: "Proof",
    title: "Instant Receipt",
    text: "Every completed transaction generates an immediate confirmation or receipt with reference ID.",
    icon: Receipt,
  },
  {
    tag: "Encrypted",
    title: "Private PIN Entry",
    text: "Customers enter their own PIN directly on the terminal—never seen or stored by the merchant.",
    icon: ShieldCheck,
  },
];

const benefits = [
  {
    title: "Banking Close to Home",
    text: "Essential cash and account services right at neighbourhood outlets instead of distant branches.",
    icon: Home,
  },
  {
    title: "Completed in Minutes",
    text: "Fast, guided card-and-PIN transactions save travel time during everyday shopping visits.",
    icon: Clock,
  },
  {
    title: "Transparent Charges",
    text: "Any applicable service charge is displayed before confirmation so you always know the cost upfront.",
    icon: Receipt,
  },
  {
    title: "Partner Earning Opportunity",
    text: "Eligible Finunique merchants earn by offering reliable assisted banking to local customers.",
    icon: TrendingUp,
  },
];

const userRoles = [
  {
    title: "Shopkeepers",
    text: "Offer cash withdrawal and balance checks at your counter to attract regular footfall.",
    icon: Store,
  },
  {
    title: "Retailers",
    text: "Add an assisted banking desk at your outlet without installing a full-sized ATM machine.",
    icon: Building2,
  },
  {
    title: "Rural Agents",
    text: "Bring reliable basic banking to villages and semi-urban locations far from bank branches.",
    icon: Home,
  },
  {
    title: "Small Businesses",
    text: "Give customers and staff convenient access to cash and mini statements on site.",
    icon: Briefcase,
  },
];

const securityHabits = [
  "Keep your debit card with you—insert or tap it yourself on the device.",
  "Type your PIN privately and never share it with the merchant or anyone else.",
  "Verify the amount and charges displayed before confirming any transaction.",
  "Count your cash and keep the receipt until the entry reflects in your bank SMS.",
  "Transact only at authorised Finunique mATM service points.",
];

export default function MatmExperience() {
  return (
    <div className="bg-[#f3f7fa] pb-16">
      <MatmScrollProgress />

      {/* 1. MATM Hero Section — Deep Navy/Teal Product Showcase */}
      <section className={`${styles.heroBg} relative overflow-hidden text-white`}>
        <div className={`${styles.meshOverlay} pointer-events-none absolute inset-0`} />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pb-24 lg:pt-10">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-200 transition hover:text-white"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Back to Home
          </Link>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.06fr_0.94fr]">
            <div className={styles.revealUp}>
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-200">
                <span className={`${styles.pulseRing} h-2 w-2 rounded-full bg-emerald-400`} />
                mATM Banking Services
              </span>

              <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                Micro ATM (mATM) Banking at Your Neighbourhood
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-7 text-cyan-50/85">
                Cash withdrawal, balance enquiry, and mini statement using a debit card and PIN at
                authorised Finunique service points—simple, fast, and close to home.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#how-matm-works"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-extrabold text-[#071426] shadow-lg transition hover:-translate-y-0.5 hover:bg-emerald-400"
                >
                  See How It Works
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
                >
                  Enquire About mATM
                </Link>
              </div>

              <div className="mt-8 grid max-w-lg grid-cols-3 gap-4 border-t border-white/15 pt-6">
                {[
                  ["RuPay / Visa", "Major debit cards"],
                  ["Instant Receipt", "Every transaction"],
                  ["Private PIN", "Encrypted flow"],
                ].map(([head, sub]) => (
                  <div key={head}>
                    <p className="text-sm font-extrabold text-white">{head}</p>
                    <p className="mt-0.5 text-xs text-cyan-100/70">{sub}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-lg">
              <div
                className={`${styles.heroFloat} overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-md`}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#071426]">
                  <Image
                    src="/matm/matm-hero.jpg"
                    alt="Handheld Finunique Micro ATM device with contactless debit card"
                    fill
                    sizes="(max-width: 1024px) 90vw, 520px"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl space-y-14 px-4 pt-14 sm:px-6 lg:px-8">
        {/* 2. What is MATM? — Editorial Split */}
        <section className="grid items-center gap-10 rounded-3xl border border-[#d6e4ec] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Understand Micro ATM
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0b1f3a] sm:text-3xl">
              What is mATM?
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              A Micro ATM (mATM) is a compact, handheld, bank-authorised device that brings basic
              ATM-style banking to neighbourhood shops, kirana stores, rural outlets, and small
              business counters where a full bank branch is hard to reach.
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Using an active debit card and your own PIN, you can withdraw cash, check your
              available balance, and view or print a mini statement—processed securely over the
              banking network with an instant receipt.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {["No Finunique account needed", "RuPay, Visa & Mastercard", "Authorised points"].map(
                (chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf5f8] px-3.5 py-1.5 text-xs font-bold text-[#0b1f3a]"
                  >
                    <CheckCircle2 size={13} className="text-emerald-600" aria-hidden="true" />
                    {chip}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#d6e4ec] shadow-md">
            <Image
              src="/matm/matm-rural.jpg"
              alt="Customer receiving cash and printed receipt at a neighbourhood mATM service point"
              fill
              sizes="(max-width: 1024px) 90vw, 540px"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        </section>

        {/* 3. How MATM Works — 6-Step Visual Grid */}
        <section
          id="how-matm-works"
          className="scroll-mt-24 rounded-3xl bg-[#0b1f3a] p-6 text-white shadow-sm sm:p-10"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-300">
              Step-by-Step Process
            </p>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">How mATM Works</h2>
            <p className="mt-2 text-sm text-cyan-50/75">
              Six straightforward steps from entering an authorised outlet to leaving with your cash
              and receipt.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {matmSteps.map(({ num, title, text, icon: Icon }) => (
              <article
                key={num}
                className={`${styles.hoverLift} rounded-2xl border border-white/10 bg-white/[0.06] p-5`}
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-400/15 text-cyan-300">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="text-xs font-black tracking-[0.16em] text-emerald-300">
                    STEP {num}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-extrabold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-cyan-50/75">{text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 4. MATM Services & Features */}
        <section className="rounded-3xl border border-[#d6e4ec] bg-white p-6 shadow-sm sm:p-10">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Capabilities
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0b1f3a] sm:text-3xl">
              mATM Services &amp; Features
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ tag, title, text, icon: Icon }) => (
              <article
                key={title}
                className={`${styles.hoverLift} rounded-2xl border border-[#ddeaf0] bg-[#f7fbfd] p-5 hover:border-[#0289ad] hover:bg-white`}
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#dff2f7] text-[#026381]">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#026381]">
                    {tag}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-extrabold text-[#0b1f3a]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 5. Benefits of MATM — Clean Horizontal Band */}
        <section className="rounded-3xl border border-[#d6e4ec] bg-gradient-to-br from-[#eaf5f8] to-white p-6 shadow-sm sm:p-10">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Key Advantages
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0b1f3a] sm:text-3xl">
              Benefits of Using Finunique mATM
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ title, text, icon: Icon }) => (
              <div
                key={title}
                className={`${styles.hoverLift} rounded-2xl border border-white bg-white p-5 shadow-sm`}
              >
                <Icon size={22} className="text-emerald-600" aria-hidden="true" />
                <h3 className="mt-3 text-base font-extrabold text-[#0b1f3a]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. MATM for Retailers & Business Owners — Feature Photo Split */}
        <section className="grid items-center gap-10 rounded-3xl border border-[#d6e4ec] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#d6e4ec] shadow-md">
            <Image
              src="/matm/matm-retailer.jpg"
              alt="Indian retail shopkeeper assisting a customer with a handheld Micro ATM device"
              fill
              sizes="(max-width: 1024px) 90vw, 520px"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>

          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              For Partners &amp; Merchants
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0b1f3a] sm:text-3xl">
              Built for Retailers &amp; Business Owners
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Authorised shopkeepers, kirana stores, and rural agents can turn an existing counter
              into a trusted assisted banking point—no bulky ATM installation required.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
              {[
                "Serve walk-in customers with cash withdrawal, balance checks, and mini statements.",
                "Settlement follows the standard cycle agreed with Finunique and the partner bank.",
                "Instant transaction receipts keep records transparent for both merchant and customer.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={17}
                    className="mt-0.5 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0b1f3a] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#026381]"
            >
              Become an mATM Point
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* 7. Transaction Process & Security — Isometric Split */}
        <section className="grid items-center gap-10 rounded-3xl border border-[#d6e4ec] bg-[#eef6f9] p-6 shadow-sm sm:p-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Authentication &amp; Safety
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0b1f3a] sm:text-3xl">
              Transaction Process &amp; Security
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Transactions travel over encrypted banking networks with customer-entered PIN
              authentication and instant confirmation receipts.
            </p>

            <ul className="mt-6 space-y-3">
              {securityHabits.map((tip) => (
                <li
                  key={tip}
                  className="flex items-start gap-3 rounded-xl border border-white bg-white p-3.5 text-sm leading-6 text-slate-700 shadow-sm"
                >
                  <ShieldCheck
                    size={17}
                    className="mt-0.5 shrink-0 text-[#026381]"
                    aria-hidden="true"
                  />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white bg-[#f0f7fa] shadow-md">
            <Image
              src="/matm/matm-security.jpg"
              alt="Encrypted debit card PIN security and verified banking shield illustration"
              fill
              sizes="(max-width: 1024px) 90vw, 520px"
              className="object-cover"
            />
          </div>
        </section>

        {/* 8. Who Can Use MATM Services? */}
        <section className="rounded-3xl border border-[#d6e4ec] bg-white p-6 shadow-sm sm:p-10">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Eligibility &amp; Users
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0b1f3a] sm:text-3xl">
                Who Can Use Finunique mATM Services?
              </h2>
            </div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500">
              <UserCheck size={15} className="text-emerald-600" aria-hidden="true" />
              Any active debit card holder can transact
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {userRoles.map(({ title, text, icon: Icon }) => (
              <article
                key={title}
                className={`${styles.hoverLift} rounded-2xl border border-[#ddeaf0] bg-[#f7fbfd] p-5 text-center`}
              >
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[#0b1f3a] text-cyan-300">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-extrabold text-[#0b1f3a]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 9. Why Choose finUnique MATM — Comparison Table */}
        {comparisonSection && (
          <section className="overflow-hidden rounded-3xl border border-[#d6e4ec] bg-white shadow-sm">
            <div className="bg-[#0b1f3a] px-6 py-7 text-white sm:px-10">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-cyan-300">
                Why Choose Finunique mATM
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold sm:text-3xl">
                mATM vs Regular ATM vs AEPS
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-cyan-50/75">{comparisonSection.intro}</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-[#f1f7fa] text-xs uppercase tracking-wider text-[#0b1f3a]">
                  <tr>
                    {comparisonSection.columns.map((column) => (
                      <th key={column} scope="col" className="px-6 py-4 font-bold">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3edf2]">
                  {comparisonSection.rows.map((row) => (
                    <tr key={row[0]} className="hover:bg-[#f8fbfd]">
                      <th scope="row" className="px-6 py-4 font-bold text-[#0b1f3a]">
                        {row[0]}
                      </th>
                      {row.slice(1).map((cell, index) => (
                        <td key={index} className="px-6 py-4 text-slate-600">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* 10. Frequently Asked Questions — ONLY ONCE at the very bottom */}
        {faqSection && (
          <section
            id="matm-faq"
            className="rounded-3xl border border-[#d6e4ec] bg-[#FFF2EA] p-6 shadow-sm sm:p-10"
          >
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Helpful Answers ({faqSection.faqs.length})
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0b1f3a] sm:text-3xl">
                Frequently Asked Questions
              </h2>
            </div>
            <MatmFaqs faqs={faqSection.faqs} />
          </section>
        )}
      </main>
    </div>
  );
}
