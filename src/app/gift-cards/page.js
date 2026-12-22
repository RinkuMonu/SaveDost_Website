import Link from "next/link";
import { Gift, Zap, Building2, ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Gift Cards | finUnique",
  description: "Browse, purchase, and manage gift cards and brand vouchers on finUnique.",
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

const FEATURES = [
  {
    icon: Zap,
    title: "Instant Digital Delivery",
    desc: "Receive voucher codes and PINs immediately via SMS, email, and your finUnique account.",
  },
  {
    icon: Gift,
    title: "100+ Top Indian Brands",
    desc: "Choose from shopping, food delivery, travel, entertainment, and lifestyle gift cards.",
  },
  {
    icon: Building2,
    title: "Corporate & Bulk Gifting",
    desc: "Reward employees, dealers, and customers with customized bulk digital vouchers.",
  },
  {
    icon: ShieldCheck,
    title: "Zero Hidden Charges",
    desc: "Pay only the voucher value (minus any active brand discount) with secure UPI & card checkout.",
  },
];

const STEPS = [
  { step: "01", title: "Choose a Brand", desc: "Pick from top shopping, dining, travel, or entertainment brands." },
  { step: "02", title: "Select Voucher Value", desc: "Choose a denomination that fits your occasion and budget." },
  { step: "03", title: "Pay Securely", desc: "Complete checkout using UPI, debit/credit card, or finUnique wallet." },
  { step: "04", title: "Share & Redeem", desc: "Forward the digital voucher code to your recipient for instant use." },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0C3D4C]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0C3D4C] via-[#104d60] to-[#082f3e] py-16 px-4 text-white sm:px-6">
        <div className="mx-auto max-w-6xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white/90">
            <Gift className="h-3.5 w-3.5" />
            finUnique Gift Cards &amp; Vouchers
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
            Instant brand vouchers for every celebration.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            Send digital gift cards from India’s most loved brands in seconds—perfect for birthdays, festivals, and corporate rewards.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#0C3D4C] shadow-sm hover:bg-white/90 transition"
            >
              Enquire for Bulk / Corporate Gifting
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0C3D4C]/10 text-[#0C3D4C]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-base font-semibold">{f.title}</h2>
                <p className="mt-2 text-sm text-[#6B7280]">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Popular Brands */}
      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 space-y-8">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold sm:text-2xl">Popular Gift Card Brands</h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            Redeemable online and in-store across leading categories.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {BRANDS.map((brand) => (
              <div
                key={brand}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm font-semibold text-[#0C3D4C]"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold sm:text-2xl">Explore Gift Card Categories</h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            Pick the perfect digital voucher across everyday lifestyle categories.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Shopping & E-Commerce", desc: "Amazon Pay, Flipkart, Myntra, and Croma vouchers for everyday shopping." },
              { title: "Food & Dining", desc: "Swiggy, Zomato, and Dominos gift cards for meals and treats." },
              { title: "Travel & Hotels", desc: "MakeMyTrip and Uber vouchers for flights, stays, and daily rides." },
              { title: "Entertainment & OTT", desc: "BookMyShow and streaming vouchers for movies and shows." },
              { title: "Beauty & Wellness", desc: "Nykaa and lifestyle vouchers for self-care and gifting." },
              { title: "Grocery & Essentials", desc: "BigBasket vouchers for monthly household groceries." },
            ].map((cat) => (
              <div key={cat.title} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <h3 className="text-sm font-semibold text-[#0C3D4C]">{cat.title}</h3>
                <p className="mt-1 text-xs text-[#6B7280]">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-y border-[#E2E8F0] bg-white py-14 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold sm:text-3xl">How Gift Cards Work</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <div key={s.step} className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                <span className="text-xs font-bold text-[#0C3D4C]/60">STEP {s.step}</span>
                <h3 className="mt-2 text-base font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-sm text-[#6B7280]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Rewards & API Features */}
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
            Corporate Rewards &amp; APIs
          </p>
          <h2 className="mt-1 text-xl font-bold sm:text-2xl">
            Built for Employee Recognition, Loyalty &amp; Partner Incentives
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#6B7280]">
            Eliminate physical procurement and logistics—issue branded digital e-vouchers with status tracking, balance checks, and API automation.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Employee Recognition & Retention", desc: "Reward performance, work anniversaries, and milestones for remote and in-office teams." },
              { title: "Festive & Occasion Gifting", desc: "Seamless corporate gifting for Diwali, Christmas, birthdays, and team celebrations." },
              { title: "Customer Loyalty & Campaigns", desc: "Incentivize customer actions, referrals, and promotional campaigns to boost retention." },
              { title: "Partner & Channel Incentives", desc: "Motivate dealers, distributors, and sales partners with instant brand vouchers." },
              { title: "Customization & Branding", desc: "Personalize gift cards with custom messages and brand identity for higher visibility." },
              { title: "API-Driven Management", desc: "Automate issuance, track card status, and check balances via finUnique REST APIs." },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <h3 className="text-sm font-semibold text-[#0C3D4C]">{item.title}</h3>
                <p className="mt-1.5 text-xs text-[#6B7280]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold sm:text-3xl">Gift Card FAQs</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            { q: "How will I receive my gift card?", a: "Your digital voucher code and PIN are delivered instantly to your finUnique account and registered email/SMS." },
            { q: "Can I use gift cards for corporate gifting?", a: "Yes, finUnique supports bulk and individual brand vouchers for employee rewards, partner incentives, and festive gifting." },
            { q: "What payment methods are supported?", a: "You can purchase gift cards using UPI, debit/credit cards, netbanking, or your finUnique wallet." },
            { q: "Are there any extra charges?", a: "No hidden fees—you pay the voucher value (minus any applicable brand discount)." },
          ].map((faq) => (
            <div key={faq.q} className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
              <h3 className="flex items-start gap-2 text-base font-semibold">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                <span>{faq.q}</span>
              </h3>
              <p className="mt-2 text-sm text-[#6B7280]">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
