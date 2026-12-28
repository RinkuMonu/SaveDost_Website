import Link from "next/link";
import ContactBanner from "../../../../components/ContactBanner";
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  CheckCircle2,
  ChevronRight,
  Compass,
  PackageCheck,
  Repeat2,
  UserCheck,
  Wallet,
} from "lucide-react";

export const metadata = {
  title: "Your Gold & Silver Journey | Digital Gold & Silver | finUnique",
  description:
    "Follow the step-by-step lifecycle of digital gold and silver—from starting with ₹100 to building a SIP and redeeming via bank or delivery.",
};

const journeySteps = [
  {
    step: "01",
    icon: UserCheck,
    title: "Quick Account & KYC Setup",
    summary:
      "Verify your mobile number and complete basic KYC as required by the partner platform so your holdings are securely registered in your name.",
    highlights: ["Takes a few minutes", "PAN required above partner thresholds", "Linked to your verified profile"],
  },
  {
    step: "02",
    icon: Wallet,
    title: "Start Small from ₹100",
    summary:
      "Choose Digital Gold or Digital Silver, enter an amount in rupees or grams, review the live quote and GST breakdown, and pay via UPI or net banking.",
    highlights: ["No making charges", "Instant digital credit in grams", "Downloadable GST invoice"],
  },
  {
    step: "03",
    icon: Repeat2,
    title: "Build a Habit with SIP",
    summary:
      "Set up a recurring monthly or weekly SIP to accumulate bullion steadily without trying to time daily market highs and lows.",
    highlights: ["Rupee-cost averaging", "Pause or modify anytime", "Ideal for long-term goals"],
  },
  {
    step: "04",
    icon: Banknote,
    title: "Sell Anytime to Bank / UPI",
    summary:
      "When you need liquidity, sell part or all of your holdings at the live partner sell price and receive proceeds directly in your linked bank account.",
    highlights: ["Transparent live sell quote", "Fast partner settlement", "No physical visit needed"],
  },
  {
    step: "05",
    icon: PackageCheck,
    title: "Or Redeem as Physical Coins & Bars",
    summary:
      "Once your balance meets the partner's minimum gram threshold, convert your digital holdings into hallmarked coins or bars delivered to your doorstep.",
    highlights: ["Insured doorstep delivery", "Assay-certified purity", "Minting & delivery fees apply"],
  },
];

const milestones = [
  {
    goal: "First 1 Gram",
    tip: "Use round-ups or ₹500/month SIPs to reach your first gram milestone effortlessly.",
  },
  {
    goal: "Festive Reserve",
    tip: "Accumulate throughout the year so you can redeem coins or gift vouchers before Diwali or Dhanteras.",
  },
  {
    goal: "Emergency Cushion",
    tip: "Keep a liquid bullion reserve that can be sold digitally into your bank account when needed.",
  },
];

export default function YourJourneyPage() {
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
            <span className="font-semibold text-white">Your Gold &amp; Silver Journey</span>
          </nav>

          <div className="mt-6 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#bfeef8]">
              <Compass size={14} aria-hidden="true" />
              Step-by-Step Roadmap
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Your Gold &amp; Silver Journey
            </h1>
            <p className="mt-4 text-sm leading-6 text-[#d9f1f7] sm:text-base">
              See how your digital bullion journey unfolds—from your very first ₹100 purchase to
              building a disciplined SIP and redeeming for cash or physical coins.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#eaf7f9] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              5-Stage Lifecycle
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              From first purchase to redemption
            </h2>
          </div>

          <div className="mt-10 space-y-6">
            {journeySteps.map(({ step, icon: Icon, title, summary, highlights }) => (
              <article
                key={step}
                className="grid gap-6 rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6 md:grid-cols-[auto_1fr] md:items-start"
              >
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-black text-[#0289ad]">{step}</span>
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{summary}</p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {highlights.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#d7e9ed] bg-white px-3 py-1 text-xs font-semibold text-[#0C3D4C]"
                      >
                        <CheckCircle2 size={13} className="text-[#65ae31]" aria-hidden="true" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7fbfc] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Goal Ideas
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              Milestones you can plan for
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {milestones.map(({ goal, tip }) => (
              <div
                key={goal}
                className="rounded-2xl border border-[#d7e9ed] bg-white p-6"
              >
                <h3 className="text-lg font-extrabold text-[#0C3D4C]">{goal}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{tip}</p>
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
              href="/digital-gold-silver/gifting-guide"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0289ad] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#026381]"
            >
              Next: Gold &amp; Silver Gifting Guide
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <ContactBanner />
    </main>
  );
}
