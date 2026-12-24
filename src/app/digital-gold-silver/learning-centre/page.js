import Link from "next/link";
import ContactBanner from "../../../../components/ContactBanner";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronRight,
  Coins,
  FileCheck2,
  Scale,
  ShieldCheck,
  Vault,
} from "lucide-react";

export const metadata = {
  title: "Gold & Silver Learning Centre | Digital Gold & Silver | finUnique",
  description:
    "Learn how digital gold and silver work, 24K & 999 purity standards, insured vaulting, buy-sell spreads, and key bullion terms.",
};

const purityCards = [
  {
    icon: Coins,
    title: "24K Digital Gold (99.9%–99.99%)",
    detail:
      "Digital gold is typically backed by 24-karat investment-grade bullion (999 or 999.9 fineness), meaning virtually zero alloy impurities compared to 22K jewellery.",
  },
  {
    icon: Scale,
    title: "999 Fine Digital Silver",
    detail:
      "Digital silver holdings generally represent 99.9% pure silver bullion, allowing you to accumulate silver by weight without worrying about tarnish or storage space.",
  },
  {
    icon: Vault,
    title: "Insured Third-Party Vaults",
    detail:
      "Every gram you purchase through a supported partner is matched by physical bullion stored in high-security, insured vaults overseen by independent trustees.",
  },
  {
    icon: FileCheck2,
    title: "Audits & Hallmarking",
    detail:
      "Partner vault custodians undergo periodic physical-to-digital reconciliation audits, and minted coins/bars delivered physically carry standard purity assay certification.",
  },
];

const comparisonRows = [
  {
    feature: "Minimum Entry",
    digital: "Starts from ₹100+",
    physical: "Typically 1g+ coin/bar cost",
    etf: "1 unit (~market NAV) + demat",
  },
  {
    feature: "Making Charges",
    digital: "None at purchase",
    physical: "5%–15% on coins/jewellery",
    etf: "Expense ratio + brokerage",
  },
  {
    feature: "Storage & Security",
    digital: "Insured partner vault",
    physical: "Self-custody / bank locker",
    etf: "Demat account",
  },
  {
    feature: "Physical Delivery",
    digital: "Available (subject to min. grams)",
    physical: "Immediate at purchase",
    etf: "Not available for retail",
  },
];

const glossary = [
  {
    term: "Buy-Sell Spread",
    meaning:
      "The difference between the live buy quote and sell quote. It covers vaulting, insurance, liquidity, and partner operational costs.",
  },
  {
    term: "Fineness (999 / 999.9)",
    meaning:
      "A parts-per-thousand measure of precious-metal purity. 999 fineness equals 99.9% pure metal.",
  },
  {
    term: "Rupee-Cost Averaging",
    meaning:
      "Investing a fixed rupee amount at regular intervals (like a monthly SIP) so you buy more grams when prices dip and fewer when prices rise.",
  },
  {
    term: "Minting & Delivery Fee",
    meaning:
      "A one-time charge applied only if you convert your digital balance into physical minted coins or bars delivered to your address.",
  },
];

export default function LearningCentrePage() {
  return (
    <main>
      <section className="bg-gradient-to-br from-[#0C3D4C] via-[#0a4b5e] to-[#026381] px-4 py-12 text-white sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#b9e6f2]"
          >
            <Link href="/bill-payments" className="hover:text-white transition">
              Recharge &amp; Bills
            </Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link href="/digital-gold-silver" className="hover:text-white transition">
              Digital Golds and Silver
            </Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span className="font-semibold text-white">Gold &amp; Silver Learning Centre</span>
          </nav>

          <div className="mt-6 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#bfeef8]">
              <BookOpen size={14} aria-hidden="true" />
              Learning Centre
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Gold &amp; Silver Learning Centre
            </h1>
            <p className="mt-4 text-sm leading-6 text-[#d9f1f7] sm:text-base">
              Everything you need to know about digital bullion—from 24K and 999 purity standards
              to insured vaulting, spreads, and how digital gold compares to physical coins.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Core Concepts
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              Purity, vaulting &amp; backing explained
            </h2>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {purityCards.map(({ icon: Icon, title, detail }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                  <Icon size={21} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7fbfc] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Side-by-Side
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              Digital Gold vs Physical Gold vs Gold ETFs
            </h2>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-[#d7e9ed] bg-white">
            <table className="w-full min-w-[640px] text-left text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
              <thead className="bg-[#dff3f7] text-xs font-bold uppercase tracking-wider text-[#0C3D4C]">
                <tr>
                  <th className="px-6 py-4">Feature</th>
                  <th className="px-6 py-4">Digital Gold &amp; Silver</th>
                  <th className="px-6 py-4">Physical Coins / Jewellery</th>
                  <th className="px-6 py-4">Gold ETFs</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e3f0f3]">
                {comparisonRows.map((row) => (
                  <tr key={row.feature}>
                    <td className="px-6 py-4 font-bold text-[#0C3D4C]">{row.feature}</td>
                    <td className="px-6 py-4 text-slate-700">{row.digital}</td>
                    <td className="px-6 py-4 text-slate-600">{row.physical}</td>
                    <td className="px-6 py-4 text-slate-600">{row.etf}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Quick Glossary
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              Key terms to know
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {glossary.map(({ term, meaning }) => (
              <div
                key={term}
                className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6"
              >
                <div className="flex items-center gap-2 text-[#026381]">
                  <ShieldCheck size={18} aria-hidden="true" />
                  <h3 className="text-base font-extrabold text-[#0C3D4C]">{term}</h3>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">{meaning}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6">
            <Link
              href="/digital-gold-silver"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#026381] hover:text-[#0C3D4C]"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Back to Digital Golds and Silver
            </Link>
            <Link
              href="/digital-gold-silver/your-journey"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0289ad] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#026381]"
            >
              Next: Your Gold &amp; Silver Journey
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <ContactBanner />
    </main>
  );
}
