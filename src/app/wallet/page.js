import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";
import Link from "next/link";
import { Wallet, PlusCircle, Send, ShieldCheck, History, ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Wallet | finUnique",
  description: "Add money, pay bills, send money, and track your finUnique Wallet transactions in real time.",
};

const FEATURES = [
  {
    icon: PlusCircle,
    title: "Instant Add Money",
    desc: "Load your finUnique Wallet in seconds via UPI, debit/credit cards, or netbanking with zero hassle.",
  },
  {
    icon: Send,
    title: "1-Tap Bill Pay & Transfers",
    desc: "Use your wallet balance for mobile recharges, BBPS utility bills, travel bookings, and payouts.",
  },
  {
    icon: History,
    title: "Real-Time Passbook & Ledger",
    desc: "Track every credit, debit, cashback, and merchant settlement with downloadable digital receipts.",
  },
  {
    icon: ShieldCheck,
    title: "Bank-Grade Security",
    desc: "Protected with MPIN/OTP verification, encrypted transactions, and instant fraud alerts.",
  },
];

const STEPS = [
  { step: "01", title: "Add Money to Wallet", desc: "Top up using UPI, bank transfer, or card." },
  { step: "02", title: "Pay or Transfer", desc: "Pay bills, recharge, or send money to contacts." },
  { step: "03", title: "Earn Rewards", desc: "Get cashback and partner commissions on eligible transactions." },
  { step: "04", title: "Track Everything", desc: "View instant passbook updates and settlement history." },
];

function OriginalPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0C3D4C]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0C3D4C] via-[#104d60] to-[#082f3e] py-16 px-4 text-white sm:px-6">
        <div className="mx-auto max-w-6xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white/90">
            <Wallet className="h-3.5 w-3.5" />
            finUnique Digital Wallet
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
            One smart wallet for all your payments, bills &amp; settlements.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            Load money instantly, pay utility bills and recharges in one tap, and track every rupee with finUnique’s real-time digital passbook.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/service-payment/bill-payments"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#0C3D4C] shadow-sm hover:bg-white/90 transition"
            >
              Pay Bills Now
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/service-payment/mobile"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
            >
              Mobile Recharge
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

      {/* How It Works */}
      <section className="border-y border-[#E2E8F0] bg-white py-14 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold sm:text-3xl">How finUnique Wallet Works</h2>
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

      {/* Supported Use Cases */}
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold sm:text-2xl">Where You Can Use finUnique Wallet</h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            One balance for everyday personal payments and merchant settlements.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Mobile & DTH Recharges",
              "Electricity, Water & Gas Bills",
              "Flight, Train & Bus Bookings",
              "Brand Gift Cards & Vouchers",
              "Merchant Payouts & Transfers",
              "Instant Failed-Order Refunds",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm font-medium"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold sm:text-3xl">Wallet FAQs</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            { q: "How do I add money to my finUnique Wallet?", a: "You can add money anytime using UPI, debit/credit cards, or netbanking with instant balance credit." },
            { q: "Where can I use my wallet balance?", a: "Use it for mobile/DTH recharges, BBPS utility bills, flight/bus/train bookings, and gift cards." },
            { q: "Is my wallet balance safe?", a: "Yes, all wallet transactions are protected with OTP/MPIN verification and bank-grade encryption." },
            { q: "Where can I check my transaction history?", a: "Every credit, debit, and refund is recorded in your real-time finUnique passbook." },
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

export default function Page() {
  return (
    <>
      <OriginalPage />
      <PaymentServiceGuide slug="wallet" />
    </>
  );
}
