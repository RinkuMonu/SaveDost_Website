import Link from "next/link";
import {
  Store,
  Landmark,
  Receipt,
  Plane,
  ShieldCheck,
  CreditCard,
  Smartphone,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const UTILITY_SIGNUP_URL =
  process.env.NEXT_PUBLIC_UTILITY_SIGNUP_URL ||
  "https://utility.finuniques.in/signup";

export const metadata = {
  title: "Digi Kendra | finUnique",
  description:
    "Turn your local shop into a finUnique Digi Kendra—offer AePS, Micro ATM, DMT, bill payments, travel bookings, insurance, and 200+ digital services.",
};

const FEATURES = [
  {
    icon: Store,
    title: "Neighborhood Banking (Pados Ka Bank)",
    desc: "Transform your local kirana store, retail shop, or business into an accessible micro-ATM and digital financial hub.",
  },
  {
    icon: Smartphone,
    title: "Multi-Device Accessibility",
    desc: "Operate seamlessly across smartphones, tablets, and desktop computers via the finUnique web portal or mobile app.",
  },
  {
    icon: CreditCard,
    title: "Unified Merchant Dashboard",
    desc: "Manage 200+ services, track daily cash flows, and view real-time commissions from a single intuitive interface.",
  },
  {
    icon: ShieldCheck,
    title: "Financial Inclusion & Earnings",
    desc: "Extend essential banking and utility services to your local community while earning attractive commissions on every transaction.",
  },
];

const SERVICE_CATEGORIES = [
  {
    icon: Landmark,
    title: "Banking & Financial Services",
    items: [
      "AePS (Aadhaar Enabled Payment System) cash withdrawal & balance inquiry",
      "Micro ATM card-based cash withdrawals",
      "DMT (Domestic Money Transfer) to any bank account",
      "Fixed Deposits, Digital Gold & Loan facilitation",
    ],
  },
  {
    icon: Receipt,
    title: "Bills, Recharges & Payments",
    items: [
      "Mobile & DTH recharges across all operators",
      "Electricity, water, gas & broadband bill payments (BBPS)",
      "FASTag recharge & municipal tax payments",
      "School & college fee payments",
    ],
  },
  {
    icon: Plane,
    title: "Travel & Ticketing",
    items: [
      "IRCTC-backed train ticket bookings",
      "Domestic & international flight bookings",
      "Bus & hotel reservations",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Insurance, Citizen & Cards",
    items: [
      "Life, health, car & bike insurance plans",
      "PAN card application & citizen utility services",
      "Expense cards, gift cards & brand vouchers",
    ],
  },
];

export default function DigiKendraPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0C3D4C]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0C3D4C] via-[#104d60] to-[#082f3e] py-16 px-4 text-white sm:px-6">
        <div className="mx-auto max-w-6xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white/90">
            <Store className="h-3.5 w-3.5" />
            finUnique Digi Kendra
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
            Turn your shop into your neighborhood’s trusted digital bank.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            Empower your local community with 200+ banking, bill payment, travel, insurance, and citizen services—and grow your daily income with finUnique Digi Kendra.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={UTILITY_SIGNUP_URL}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#0C3D4C] shadow-sm hover:bg-white/90 transition"
            >
              Become a Digi Kendra
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
            >
              Talk to Our Team
            </Link>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
            Why finUnique Digi Kendra
          </p>
          <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
            Built for local merchants, kirana stores &amp; entrepreneurs
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0C3D4C]/10 text-[#0C3D4C]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-[#6B7280]">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Services Offered */}
      <section className="border-t border-[#E2E8F0] bg-white py-14 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
              200+ Digital Services
            </p>
            <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
              Services you can offer at your Digi Kendra
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {SERVICE_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.title}
                  className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0C3D4C] text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold">{cat.title}</h3>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#374151]">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How to Become a Digi Kendra */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
            Simple 4-Step Onboarding
          </p>
          <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
            How to start your finUnique Digi Kendra
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { step: "01", title: "Sign Up Online", desc: "Register with your mobile number and basic shop details on finUnique." },
            { step: "02", title: "Complete Digital KYC", desc: "Submit PAN, Aadhaar, and shop address verification in minutes." },
            { step: "03", title: "Activate 200+ Services", desc: "Get instant access to AePS, Micro ATM, DMT, BBPS, travel, and insurance." },
            { step: "04", title: "Serve & Earn Commission", desc: "Help local customers with daily transactions and earn on every service." },
          ].map((s) => (
            <div key={s.step} className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
              <span className="text-xs font-bold text-[#0C3D4C]/60">STEP {s.step}</span>
              <h3 className="mt-2 text-base font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-sm text-[#6B7280]">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits for Merchants & Customers */}
      <section className="border-t border-[#E2E8F0] bg-white py-14 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
            <h3 className="text-lg font-bold">Benefits for Shop Owners</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#374151]">
              <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />Additional monthly income from commissions on 200+ services</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />Higher daily footfall as customers visit for banking &amp; bills</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />Real-time settlement, ledger tracking, and 24x7 support</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
            <h3 className="text-lg font-bold">Benefits for Local Customers</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#374151]">
              <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />Cash withdrawal &amp; money transfer without travelling to a bank branch</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />Instant bill payments, recharges, and train/bus ticket bookings</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />Trusted neighborhood assistance with printed/digital receipts</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold sm:text-3xl">Frequently Asked Questions</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            { q: "Who can open a finUnique Digi Kendra?", a: "Any kirana store owner, mobile shop, cyber cafe, medical store, or local entrepreneur with a smartphone or computer can join." },
            { q: "What documents are required to register?", a: "You only need your PAN Card, Aadhaar Card, active bank account, and mobile number for quick digital KYC." },
            { q: "How do I earn with Digi Kendra?", a: "You earn an instant commission or service margin on every AePS, DMT, bill payment, recharge, travel booking, and insurance transaction." },
            { q: "Is training or support provided?", a: "Yes, finUnique provides onboarding guidance, dashboard training, and dedicated partner support." },
            { q: "How long does Digi Kendra onboarding take?", a: "The available timeline depends on successful document verification, KYC checks, and partner activation requirements." },
            { q: "Can I offer services from a shared shop location?", a: "Yes, subject to your location, device availability, operating permissions, and the eligibility requirements of the selected finUnique services." },
          ].map((faq) => (
            <div key={faq.q} className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold">{faq.q}</h3>
              <p className="mt-2 text-sm text-[#6B7280]">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
