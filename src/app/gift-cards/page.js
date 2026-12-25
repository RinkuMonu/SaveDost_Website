import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Building2,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  Clapperboard,
  CreditCard,
  Gift,
  HeartHandshake,
  LockKeyhole,
  Plane,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  ShoppingBasket,
  Sparkles,
  Utensils,
  WalletCards,
  Zap,
} from "lucide-react";
import GiftCardsHero from "../../../components/payments/GiftCardsHero";
import styles from "../../../components/payments/GiftCardsHero.module.css";

export const metadata = {
  title: "Gift Cards | finUnique",
  description:
    "Explore digital brand and prepaid bank gift cards on finUnique for personal celebrations, festive gifting, and corporate rewards.",
};

const BRANDS = [
  "Amazon Pay",
  "Flipkart",
  "Myntra",
  "Swiggy",
  "Zomato",
  "BookMyShow",
  "MakeMyTrip",
  "Nykaa",
  "BigBasket",
  "Uber",
  "Croma",
  "Dominos",
];

const CATEGORIES = [
  {
    icon: ShoppingBag,
    title: "Shopping & Fashion",
    desc: "Apparel, footwear, electronics, and multi-brand e-commerce digital vouchers.",
  },
  {
    icon: Utensils,
    title: "Food & Dining",
    desc: "Restaurant chains, food-delivery apps, and café vouchers for everyday treats.",
  },
  {
    icon: Plane,
    title: "Travel & Experiences",
    desc: "Flight, hotel, cab, and holiday vouchers for family or business journeys.",
  },
  {
    icon: Clapperboard,
    title: "Entertainment & Streaming",
    desc: "Cinema tickets, OTT subscriptions, and digital entertainment vouchers.",
  },
  {
    icon: ShoppingBasket,
    title: "Groceries & Essentials",
    desc: "Supermarket and quick-commerce vouchers for practical household gifting.",
  },
  {
    icon: Building2,
    title: "Corporate & Bank Prepaid",
    desc: "Prepaid cards suited for employee recognition, incentives, and team gifting.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Select a Card",
    desc: "Browse available brand or prepaid bank cards across everyday categories.",
  },
  {
    step: "02",
    title: "Choose Value & Quantity",
    desc: "Pick an eligible denomination and order quantity that fits your budget.",
  },
  {
    step: "03",
    title: "Complete Checkout",
    desc: "Review the exact order total before confirming payment through supported modes.",
  },
  {
    step: "04",
    title: "Reveal & Share",
    desc: "Access your order in your account, reveal the code when ready, and share securely.",
  },
];

const BENEFITS = [
  {
    icon: Zap,
    title: "Convenient Digital Delivery",
    desc: "Skip physical packaging and courier delays with digital vouchers managed directly in your account.",
  },
  {
    icon: Gift,
    title: "Freedom of Choice",
    desc: "Recipients choose the products, meals, or experiences they genuinely want from eligible options.",
  },
  {
    icon: WalletCards,
    title: "Transparent Order Value",
    desc: "Review the per-card amount, quantity, and total clearly before proceeding to checkout.",
  },
  {
    icon: CreditCard,
    title: "Personal & Business Ready",
    desc: "Equally suited for thoughtful one-off celebrations and recurring team or partner rewards.",
  },
];

const PERSONAL_OCCASIONS = [
  "Birthdays & Milestones",
  "Weddings & Anniversaries",
  "Diwali & Festive Gifting",
  "Graduations & New Jobs",
  "Housewarmings",
  "Thank-You Gestures",
];

const CORPORATE_OCCASIONS = [
  "Employee Recognition",
  "Sales & Partner Incentives",
  "Client Appreciation",
  "Festive Team Bonuses",
  "Referral & Loyalty Perks",
  "Channel Rewards",
];

const REDEMPTION_STEPS = [
  {
    step: "1",
    title: "Open Voucher Details",
    desc: "Locate the completed order inside your account and reveal the code and PIN only when ready to use or share.",
  },
  {
    step: "2",
    title: "Review Acceptance Terms",
    desc: "Confirm whether the voucher works online, in-store, or both, along with validity date and any exclusions.",
  },
  {
    step: "3",
    title: "Apply at Official Checkout",
    desc: "Enter the voucher code and PIN inside the official brand app, website, or participating store billing counter.",
  },
  {
    step: "4",
    title: "Track Remaining Value",
    desc: "For partial-redemption cards, retain the details until the balance is fully used or the expiry date arrives.",
  },
];

const SECURITY_PILLARS = [
  {
    icon: LockKeyhole,
    title: "Masked Until Reveal",
    desc: "Voucher codes and PINs stay hidden in order history until you explicitly choose to reveal them.",
  },
  {
    icon: ShieldCheck,
    title: "Official Redemption Only",
    desc: "Apply codes strictly on the issuing brand's official app, website, or authorised store counter.",
  },
  {
    icon: ShieldAlert,
    title: "Scam-Prevention Awareness",
    desc: "Never share revealed codes or PINs with unknown callers claiming KYC holds, prizes, or refunds.",
  },
  {
    icon: BadgeCheck,
    title: "Order Reference Records",
    desc: "Keep your finUnique order reference handy whenever you need to review or re-access voucher history.",
  },
];

const FAQS = [
  {
    q: "What is a digital gift card?",
    a: "A digital gift card (e-voucher) stores a chosen prepaid value that can be redeemed for eligible products, dining, travel, or entertainment according to the issuing brand or bank's terms.",
  },
  {
    q: "How do I receive my gift card after ordering?",
    a: "Completed digital gift card orders appear inside your finUnique account under My vouchers. Codes and PINs remain hidden for safety until you choose Reveal or Resend.",
  },
  {
    q: "What is the difference between a brand card and a prepaid bank card?",
    a: "A brand card is redeemable at that specific merchant, app, or store chain, while a prepaid bank card can offer broader acceptance across eligible merchants on the issuer network.",
  },
  {
    q: "Can I use gift cards for corporate or bulk gifting?",
    a: "Yes. Businesses can explore prepaid bank and brand vouchers for employee recognition, partner incentives, and festive gifting. Use the corporate enquiry link on this page for larger requirements.",
  },
  {
    q: "Are gift cards redeemable across multiple purchases?",
    a: "Partial redemption depends on the issuing brand. Many e-commerce and bank prepaid cards allow spending the balance across multiple orders until expiry, while some retail vouchers require single-use redemption.",
  },
  {
    q: "How long do digital gift cards remain valid?",
    a: "Validity is defined by the issuing brand or bank—commonly 6 to 12 months from issuance. Always check the expiry date shown in the issuer terms and redeem before it lapses.",
  },
  {
    q: "Can I cancel or get a refund on an issued gift card?",
    a: "Once generated or delivered, digital gift cards and e-vouchers are generally non-refundable and non-cancellable, subject to issuer policy and applicable law.",
  },
  {
    q: "Can multiple gift cards be combined on a single purchase?",
    a: "Stacking rules vary by brand. Some platforms allow adding multiple vouchers to an account wallet, while retail stores may limit the number of vouchers allowed per invoice.",
  },
  {
    q: "What should I check if a voucher code shows invalid?",
    a: "Check carefully for extra spaces or look-alike characters (0 vs O, 1 vs I), confirm you are redeeming in the eligible category or store channel, and contact support with your order reference if the issue persists.",
  },
  {
    q: "How can I keep my digital gift card safe from fraud?",
    a: "Treat revealed voucher codes and PINs like cash. Store them privately, avoid sending screenshots to untrusted parties, and never share codes in response to unsolicited calls or messages.",
  },
];

function SectionHeader({ eyebrow, title, subtitle, align = "left" }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9b7838]">{eyebrow}</p>
      <h2 className={`${styles.serifHeading} mt-2.5 text-2xl font-normal text-[#0B1E36] sm:text-3xl lg:text-[2.15rem]`}>
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-[0.95rem]">{subtitle}</p>
      ) : null}
    </div>
  );
}

export default function Page() {
  return (
    <div className="min-h-screen bg-[#faf7f0] text-[#0B1E36]">
      {/* Classic Navy, Champagne Gold & Ivory Banner */}
      <GiftCardsHero
        primaryHref="#gift-card-categories"
        primaryLabel="Explore Gift Cards"
        secondaryHref="#how-it-works"
        secondaryLabel="How It Works"
      />

      {/* 1. Gift Card Categories + Popular Brands */}
      <section
        id="gift-card-categories"
        className="scroll-mt-24 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="Gift Card Categories"
            title="Curated for every lifestyle & occasion"
            subtitle="Explore popular digital voucher categories designed for everyday shopping, dining, travel, entertainment, and business rewards."
          />
          <Link
            href="/service-payment/gift-card"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-[#0B1E36] bg-[#0B1E36] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#faf6ee] transition hover:bg-[#143357] sm:self-auto"
          >
            Open Gift Card Catalog
            <ArrowRight className="h-4 w-4 text-[#e5cfa0]" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map(({ icon: Icon, title, desc }) => (
            <article
              key={title}
              className="group rounded-2xl border border-[#e6decb] bg-white p-6 shadow-[0_6px_22px_rgba(11,30,54,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#cfa862]/70 hover:shadow-[0_14px_30px_rgba(11,30,54,0.08)]"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#e8d9b8] bg-[#faf4e6] text-[#0B1E36] transition group-hover:bg-[#0B1E36] group-hover:text-[#ead5a7]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-bold text-[#0B1E36]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
            </article>
          ))}
        </div>

        {/* Popular Brands Grid (preserved list) */}
        <div className="mt-12 rounded-2xl border border-[#e6decb] bg-white p-6 shadow-[0_6px_22px_rgba(11,30,54,0.04)] sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h3 className={`${styles.serifHeading} text-xl text-[#0B1E36] sm:text-2xl`}>
                Popular Gift Card Brands
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Sample brand categories commonly sought across online and in-store gifting. Active availability appears in the live catalog.
              </p>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {BRANDS.map((brand) => (
              <div
                key={brand}
                className="flex items-center justify-center rounded-xl border border-[#ebe3d2] bg-[#fcfaf4] px-3 py-3.5 text-center text-sm font-semibold text-[#0B1E36] transition hover:border-[#cfa862]/70 hover:bg-[#faf4e6]"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. How It Works */}
      <section
        id="how-it-works"
        className="scroll-mt-24 border-y border-[#e6decb] bg-[#fbf8ef] py-16 px-4 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="How It Works"
            title="From selection to sharing in four simple steps"
            subtitle="A straightforward digital process keeps ordering transparent, organised, and easy to manage."
            align="center"
          />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <li
                key={s.step}
                className="relative rounded-2xl border border-[#e6decb] bg-[#fcfaf5] p-6 transition hover:border-[#cfa862]/70"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af6a]/60 bg-[#0B1E36] text-xs font-bold tracking-wider text-[#f0dca9]">
                  {s.step}
                </span>
                <h3 className="mt-5 text-base font-bold text-[#0B1E36]">{s.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. Benefits */}
      <section
        id="benefits"
        className="scroll-mt-24 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <SectionHeader
          eyebrow="Benefits"
          title="Why digital gift cards feel effortless"
          subtitle="Thoughtful, flexible, and free from physical delivery hassles for both senders and recipients."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map(({ icon: Icon, title, desc }) => (
            <article
              key={title}
              className="rounded-2xl border border-[#e6decb] bg-white p-6 shadow-[0_6px_20px_rgba(11,30,54,0.04)]"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1E36] text-[#ebd5a4]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-bold text-[#0B1E36]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Perfect Occasions */}
      <section
        id="perfect-occasions"
        className="scroll-mt-24 border-y border-[#e6decb] bg-white py-16 px-4 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Perfect Occasions"
            title="Made for personal moments & corporate milestones"
            subtitle="Choose tailored brand cards for people you know well, or versatile prepaid options for diverse teams."
            align="center"
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-[#e6decb] bg-[#fcfaf5] p-7 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-[#e8d9b8] bg-white text-[#9b7838]">
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9b7838]">
                    For Friends &amp; Family
                  </p>
                  <h3 className={`${styles.serifHeading} text-xl text-[#0B1E36]`}>
                    Personal Celebrations
                  </h3>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                Give loved ones the freedom to choose what truly brings them joy—without worrying about sizing, colour, or duplicate gifts.
              </p>
              <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {PERSONAL_OCCASIONS.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 rounded-xl border border-[#ece3d1] bg-white px-3.5 py-2.5 text-sm font-medium text-[#0B1E36]"
                  >
                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#b9944f]" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-[#d4af6a]/40 bg-[#0B1E36] p-7 text-[#faf6ee] sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-[#d4af6a]/45 bg-[#d4af6a]/15 text-[#eed9ad]">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#e5cfa0]">
                    For Teams &amp; Enterprises
                  </p>
                  <h3 className={`${styles.serifHeading} text-xl text-[#faf6ee]`}>
                    Corporate &amp; Bulk Gifting
                  </h3>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-[#ede3cf]/80">
                Simplify employee recognition, sales incentives, and festive appreciation with organised digital voucher orders and transparent tracking.
              </p>
              <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {CORPORATE_OCCASIONS.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 rounded-xl border border-[#d4af6a]/25 bg-white/[0.06] px-3.5 py-2.5 text-sm font-medium text-[#faf6ee]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#e5cfa0]" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className={`${styles.primaryBtn} mt-7 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold`}
              >
                Enquire for Bulk / Corporate Gifting
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* 5. Redemption Process */}
      <section
        id="redemption-process"
        className="scroll-mt-24 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <SectionHeader
          eyebrow="Redemption Process"
          title="Simple guidance for recipients"
          subtitle="Share these four quick steps so recipients redeem their digital gift card smoothly and well before expiry."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {REDEMPTION_STEPS.map((item) => (
            <article
              key={item.step}
              className="rounded-2xl border border-[#e6decb] bg-white p-6 shadow-[0_6px_20px_rgba(11,30,54,0.04)]"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#d4af6a]/55 bg-[#faf4e6] text-xs font-bold text-[#8c6b2f]">
                {item.step}
              </span>
              <h3 className="mt-4 text-base font-bold text-[#0B1E36]">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.desc}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="flex gap-3.5 rounded-2xl border border-[#e6decb] bg-white p-5">
            <CalendarClock className="mt-0.5 h-5 w-5 shrink-0 text-[#9b7838]" aria-hidden="true" />
            <div>
              <h3 className="text-sm font-bold text-[#0B1E36]">Validity &amp; Expiry</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Each brand or issuing bank sets its own validity window (commonly 6–12 months). Encourage recipients to check the expiry date and redeem well in advance.
              </p>
            </div>
          </div>
          <div className="flex gap-3.5 rounded-2xl border border-[#e6decb] bg-white p-5">
            <CreditCard className="mt-0.5 h-5 w-5 shrink-0 text-[#9b7838]" aria-hidden="true" />
            <div>
              <h3 className="text-sm font-bold text-[#0B1E36]">Online, In-Store &amp; Balance Rules</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Verify whether the card applies online, in-store, or both, plus whether partial balance usage or single-use redemption applies before checking out.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Security */}
      <section
        id="security"
        className="scroll-mt-24 border-y border-[#e6decb] bg-[#f4efe4] py-16 px-4 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="rounded-[28px] border border-[#d4af6a]/40 bg-[#0B1E36] p-7 text-[#faf6ee] shadow-[0_20px_50px_rgba(7,21,38,0.18)] sm:p-10 lg:p-12">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#e5cfa0]">
                Security &amp; Trust
              </p>
              <h2 className={`${styles.serifHeading} mt-2.5 text-2xl font-normal text-[#faf6ee] sm:text-3xl`}>
                Protecting every voucher like cash
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#ede3cf]/80">
                Issued digital gift cards carry real prepaid value. Simple habits and built-in masking keep your codes safe from unauthorised access.
              </p>
            </div>

            <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {SECURITY_PILLARS.map(({ icon: Icon, title, desc }) => (
                <article
                  key={title}
                  className="rounded-2xl border border-[#d4af6a]/28 bg-white/[0.05] p-5"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#e5cfa0]/35 bg-[#d4af6a]/15 text-[#eed9ad]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-sm font-bold text-[#faf6ee]">{title}</h3>
                  <p className="mt-2 text-xs leading-6 text-[#ede3cf]/75">{desc}</p>
                </article>
              ))}
            </div>

            <p className="mt-8 rounded-xl border border-[#e5cfa0]/30 bg-[#d4af6a]/10 px-4 py-3 text-xs leading-6 text-[#f5e7c9]">
              <strong className="text-[#faf6ee]">Important reminder:</strong> finUnique will never call, message, or email asking for your revealed voucher code, PIN, OTP, or password.
            </p>
          </div>
        </div>
      </section>

      {/* 7. FAQs */}
      <section
        id="gift-card-faqs"
        className="scroll-mt-24 mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <SectionHeader
          eyebrow="Frequently Asked Questions"
          title="Everything you need to know"
          subtitle="Clear answers about ordering, validity, redemption, corporate gifting, and voucher safety."
          align="center"
        />
        <div className="mt-10 grid gap-3">
          {FAQS.slice(0, 7).map((faq) => (
            <details
              key={faq.q}
              className={`${styles.detailsCard} group rounded-2xl border border-[#e6decb] bg-white px-5 py-4 sm:px-6`}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-1 text-sm font-bold text-[#0B1E36] sm:text-base">
                <span>{faq.q}</span>
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-[#9b7838] transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="pt-2.5 text-sm leading-7 text-slate-600">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
