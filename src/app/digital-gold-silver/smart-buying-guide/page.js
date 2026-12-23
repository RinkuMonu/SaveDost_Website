import Link from "next/link";
import ContactBanner from "../../../../components/ContactBanner";
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Lightbulb,
  Percent,
  PieChart,
  ReceiptText,
} from "lucide-react";

export const metadata = {
  title: "Smart Buying Guide | Digital Gold & Silver | finUnique",
  description:
    "Learn smart strategies for buying digital gold and silver—SIP vs lump sum, understanding GST & spreads, and tax record-keeping.",
};

const strategies = [
  {
    icon: Calculator,
    title: "SIP vs Lump-Sum Buying",
    text: "Use a monthly SIP to smooth out price volatility over time. Reserve lump-sum purchases for specific festive goals or when you have surplus savings.",
  },
  {
    icon: Percent,
    title: "Factor in 3% GST & Spread",
    text: "Precious-metal purchases attract 3% GST, and live buy/sell quotes include a partner spread. Plan for a medium-to-long holding horizon rather than short-term flipping.",
  },
  {
    icon: PieChart,
    title: "Balanced Portfolio Allocation",
    text: "Many savers treat gold and silver as a 5%–15% diversification sleeve alongside bank deposits, mutual funds, or equities—not as a single-asset bet.",
  },
  {
    icon: ReceiptText,
    title: "Keep Invoices for Tax Filing",
    text: "Save every digital purchase and redemption invoice. Accurate cost-basis records make capital-gains reporting straightforward when you sell.",
  },
];

const mistakesToAvoid = [
  {
    mistake: "Buying & selling within days",
    why: "Short-term trades rarely overcome the 3% GST and buy-sell spread unless prices move sharply.",
  },
  {
    mistake: "Ignoring minimum redemption limits",
    why: "If your goal is physical coin delivery, check the partner's minimum gram requirement and minting charges upfront.",
  },
  {
    mistake: "Forgetting holding-period rules",
    why: "Check whether partner vault custody limits or fees apply after extended holding periods.",
  },
];

export default function SmartBuyingGuidePage() {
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
            <span className="font-semibold text-white">Smart Buying Guide</span>
          </nav>

          <div className="mt-6 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#bfeef8]">
              <Lightbulb size={14} aria-hidden="true" />
              Buying Strategy
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Smart Buying Guide
            </h1>
            <p className="mt-4 text-sm leading-6 text-[#d9f1f7] sm:text-base">
              Make sharper decisions when buying digital gold and silver—understand spreads,
              compare SIP vs lump-sum approaches, and avoid common pitfalls.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Smart Habits
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              4 principles for informed bullion buying
            </h2>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {strategies.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                  <Icon size={21} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7fbfc] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Watch Out For
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              Common mistakes to avoid
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {mistakesToAvoid.map(({ mistake, why }) => (
              <div
                key={mistake}
                className="rounded-2xl border border-[#d7e9ed] bg-white p-6"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-[#0289ad]"
                    aria-hidden="true"
                  />
                  <h3 className="text-base font-extrabold text-[#0C3D4C]">{mistake}</h3>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">{why}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#d7e9ed] bg-white p-6">
            <Link
              href="/digital-gold-silver"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#026381] hover:text-[#0C3D4C]"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Back to Digital Golds and Silver
            </Link>
            <Link
              href="/digital-gold-silver/learning-centre"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0289ad] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#026381]"
            >
              Explore Learning Centre
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <ContactBanner />
    </main>
  );
}
