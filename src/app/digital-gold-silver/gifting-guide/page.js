import Link from "next/link";
import ContactBanner from "../../../../components/ContactBanner";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  ChevronRight,
  Gift,
  HeartHandshake,
  Sparkles,
  Truck,
} from "lucide-react";

export const metadata = {
  title: "Gold & Silver Gifting Guide | Digital Gold & Silver | finUnique",
  description:
    "Explore occasion-based gold and silver gifting ideas—weddings, festivals, birthdays, and corporate rewards with digital & physical options.",
};

const occasions = [
  {
    icon: Sparkles,
    title: "Festivals & Auspicious Days",
    text: "Celebrate Dhanteras, Akshaya Tritiya, Diwali, or Eid with instant digital gold/silver gifts or e-gift vouchers—no crowded jewellery stores.",
  },
  {
    icon: HeartHandshake,
    title: "Weddings & Anniversaries",
    text: "Gift lasting value that newlyweds or couples can hold as digital bullion, convert to coins, or redeem whenever they choose.",
  },
  {
    icon: Award,
    title: "Birthdays & Baby Showers",
    text: "Start a child's or loved one's precious-metal savings early with small, meaningful silver or gold contributions.",
  },
  {
    icon: Briefcase,
    title: "Corporate & Milestone Rewards",
    text: "Recognize employees, partners, or clients with flexible brand gift cards and bullion-backed rewards.",
  },
];

const giftingFormats = [
  {
    format: "Digital Gold / Silver Gift",
    bestFor: "Instant delivery & zero making charges",
    howItWorks:
      "Send a rupee or gram value digitally; the recipient claims it into their verified account and can hold, sell, or redeem.",
  },
  {
    format: "E-Gift Cards & Vouchers",
    bestFor: "Flexible choice across brands",
    howItWorks:
      "Pick a denomination, add a personal note, and deliver via email or message for instant redemption.",
  },
  {
    format: "Minted Coins & Bars",
    bestFor: "Traditional in-person presentation",
    howItWorks:
      "Redeem accumulated digital grams into tamper-proof, assay-certified coins delivered to your doorstep.",
  },
];

const giftingChecklist = [
  "Double-check the recipient's name, mobile number, or email before sending a digital gift.",
  "Account for 3% GST on precious-metal purchases when planning your gift budget.",
  "For physical coin delivery during peak festivals, order 5–7 days in advance.",
  "Keep the digital gift receipt for your personal records.",
];

export default function GiftingGuidePage() {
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
            <span className="font-semibold text-white">Gold &amp; Silver Gifting Guide</span>
          </nav>

          <div className="mt-6 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#bfeef8]">
              <Gift size={14} aria-hidden="true" />
              Gifting Guide
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Gold &amp; Silver Gifting Guide
            </h1>
            <p className="mt-4 text-sm leading-6 text-[#d9f1f7] sm:text-base">
              Make every celebration memorable with timeless gold and silver gifts—whether you
              prefer instant digital transfers, e-gift vouchers, or delivered coins.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Occasions
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              Thoughtful gifting for every milestone
            </h2>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {occasions.map(({ icon: Icon, title, text }) => (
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
              Ways to Gift
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              Choose the right gifting format
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {giftingFormats.map(({ format, bestFor, howItWorks }) => (
              <div
                key={format}
                className="rounded-2xl border border-[#d7e9ed] bg-white p-6"
              >
                <span className="inline-block rounded-full bg-[#dff3f7] px-3 py-1 text-xs font-bold text-[#026381]">
                  {bestFor}
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{format}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{howItWorks}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-[#d7e9ed] bg-white p-6">
            <div className="flex items-center gap-2.5">
              <Truck size={20} className="text-[#0289ad]" aria-hidden="true" />
              <h3 className="text-lg font-extrabold text-[#0C3D4C]">Quick Gifting Checklist</h3>
            </div>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {giftingChecklist.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-[#e3f0f3] bg-[#f7fbfc] px-4 py-3 text-xs leading-5 text-slate-600"
                >
                  {item}
                </li>
              ))}
            </ul>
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
              href="/digital-gold-silver/smart-buying-guide"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0289ad] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#026381]"
            >
              Next: Smart Buying Guide
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <ContactBanner />
    </main>
  );
}
