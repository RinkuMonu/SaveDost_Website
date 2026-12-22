import Link from "next/link";
import { Send, Zap, ShieldCheck, Landmark, Receipt, ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Money Transfer | finUnique",
  description:
    "Send money instantly to any bank account or UPI ID across India 24x7 with finUnique Money Transfer.",
};

const FEATURES = [
  {
    icon: Zap,
    title: "24x7 Instant IMPS & UPI",
    desc: "Transfer money anytime—including weekends and bank holidays—with instant credit to any Indian bank.",
  },
  {
    icon: Landmark,
    title: "Bank Account & IFSC Transfers",
    desc: "Send funds directly using Account Number + IFSC or via NEFT for larger settlements.",
  },
  {
    icon: ShieldCheck,
    title: "Account & Name Verification",
    desc: "Verify recipient account holder name before sending money to prevent failed or wrong transfers.",
  },
  {
    icon: Receipt,
    title: "Instant UTR & Digital Receipts",
    desc: "Get a unique UTR reference number and downloadable receipt for every completed transfer.",
  },
];

const STEPS = [
  { step: "01", title: "Select Recipient", desc: "Pick a saved beneficiary from Contact Book or enter bank/UPI details." },
  { step: "02", title: "Verify Account", desc: "Confirm the recipient's verified name before initiating the transfer." },
  { step: "03", title: "Enter Amount & Mode", desc: "Choose IMPS, UPI, or NEFT and authorize securely with OTP/MPIN." },
  { step: "04", title: "Instant Confirmation", desc: "Receive your UTR number and digital receipt immediately." },
];

export default function MoneyTransferPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0C3D4C]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0C3D4C] via-[#104d60] to-[#082f3e] py-16 px-4 text-white sm:px-6">
        <div className="mx-auto max-w-6xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white/90">
            <Send className="h-3.5 w-3.5" />
            finUnique Money Transfer
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
            Send money anywhere in India—instantly and securely.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            Transfer funds 24x7 to any bank account or UPI ID with instant beneficiary verification, transparent fees, and real-time UTR receipts.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact-book"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#0C3D4C] shadow-sm hover:bg-white/90 transition"
            >
              Open Contact Book
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/dmt"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
            >
              Explore DMT Services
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

      {/* 4-Step Process */}
      <section className="border-y border-[#E2E8F0] bg-white py-14 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold sm:text-3xl">How Money Transfer Works</h2>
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

      {/* Transfer Modes & Use Cases */}
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 space-y-8">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold sm:text-2xl">Supported Transfer Modes</h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            Pick the right rail for instant personal transfers or high-value business payments.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { mode: "IMPS", desc: "Instant 24x7 bank-to-bank transfers up to ₹5 Lakh per transaction." },
              { mode: "UPI", desc: "Send money to any VPA/UPI ID or mobile number in seconds." },
              { mode: "NEFT", desc: "Reliable settlements for invoices, rent, and scheduled payments." },
              { mode: "RTGS", desc: "Real-time gross settlement for ₹2 Lakh+ high-value transfers." },
            ].map((item) => (
              <div key={item.mode} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <h3 className="text-base font-bold text-[#0C3D4C]">{item.mode}</h3>
                <p className="mt-1.5 text-xs text-[#6B7280]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold sm:text-2xl">Common Money Transfer Use Cases</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Family & Home Remittances",
              "Monthly Rent & Maintenance",
              "Vendor & Supplier Payments",
              "Freelancer & Staff Payouts",
              "Emergency Medical Transfers",
              "Kirana & Merchant Settlements",
            ].map((useCase) => (
              <div
                key={useCase}
                className="flex items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm font-medium"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
                <span>{useCase}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold sm:text-3xl">Money Transfer FAQs</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            { q: "How fast is a money transfer on finUnique?", a: "IMPS and UPI transfers are credited in real time within seconds, 24x7." },
            { q: "Can I transfer money on Sundays and bank holidays?", a: "Yes, IMPS and UPI transfers work 24x7x365, including weekends and holidays." },
            { q: "How do I avoid sending money to the wrong account?", a: "Use finUnique's account verification to confirm the recipient's bank-registered name before paying." },
            { q: "Where can I see my transfer receipt?", a: "Every completed transfer generates a UTR number and digital receipt in your transaction history." },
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
