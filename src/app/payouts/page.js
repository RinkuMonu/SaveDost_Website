import Link from "next/link";
import { Send, Zap, FileSpreadsheet, ShieldCheck, Clock, Code2, ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Payouts | finUnique",
  description:
    "Send instant single or bulk payouts via IMPS, NEFT, RTGS, and UPI to vendors, employees, and partners on finUnique.",
};

const FEATURES = [
  {
    icon: Zap,
    title: "24x7 Instant Payouts (IMPS & UPI)",
    desc: "Disburse funds round-the-clock via IMPS, UPI, NEFT, and RTGS—even on bank holidays and weekends.",
  },
  {
    icon: FileSpreadsheet,
    title: "Bulk CSV & Batch Payouts",
    desc: "Upload a single CSV file to pay hundreds of vendors, salaries, or commissions in one click.",
  },
  {
    icon: Code2,
    title: "Developer-Ready Payout APIs",
    desc: "Automate disbursements directly from your ERP, CRM, or app with REST APIs and real-time webhooks.",
  },
  {
    icon: ShieldCheck,
    title: "Beneficiary Verification",
    desc: "Verify bank accounts (penny-drop) and UPI IDs before sending money to eliminate failed transfers.",
  },
  {
    icon: Clock,
    title: "Scheduled & Recurring Payouts",
    desc: "Automate monthly payroll, vendor settlements, and partner payouts on your chosen schedule.",
  },
  {
    icon: Send,
    title: "Payout Links (No Bank Details Needed)",
    desc: "Send a secure payout link via SMS or WhatsApp and let recipients enter their preferred bank or UPI.",
  },
];

const STEPS = [
  { step: "01", title: "Add Beneficiaries", desc: "Add recipients individually, import via CSV, or sync from Contact Book." },
  { step: "02", title: "Verify Account / UPI", desc: "Confirm beneficiary name and account status before initiating transfer." },
  { step: "03", title: "Choose Mode & Amount", desc: "Select IMPS, NEFT, RTGS, or UPI and approve single or bulk payouts." },
  { step: "04", title: "Track & Reconcile", desc: "Get instant UTR numbers, status webhooks, and downloadable GST/ledger reports." },
];

export default function PayoutsPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0C3D4C]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0C3D4C] via-[#104d60] to-[#082f3e] py-16 px-4 text-white sm:px-6">
        <div className="mx-auto max-w-6xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white/90">
            <Send className="h-3.5 w-3.5" />
            finUnique Automated Payouts
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
            Instant single &amp; bulk payouts for modern businesses.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            Disburse vendor payments, employee salaries, customer refunds, and partner commissions 24x7 via IMPS, NEFT, RTGS, and UPI.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#0C3D4C] shadow-sm hover:bg-white/90 transition"
            >
              Start Using Payouts
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact-book"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
            >
              Open Contact Book
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
            Payout Capabilities
          </p>
          <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
            Fast, reliable disbursements at any scale
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0C3D4C]/10 text-[#0C3D4C]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-[#6B7280]">{f.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Use Cases */}
        <div className="mt-10 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold sm:text-2xl">Popular Payout Use Cases</h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            Built for startups, SMEs, marketplaces, and enterprises across India.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Vendor & Supplier Settlements",
              "Employee Salary & Payroll",
              "E-Commerce & COD Refunds",
              "Marketplace Seller Payouts",
              "NBFC & Loan Disbursals",
              "Affiliate & Agent Commissions",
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

      {/* 4-Step Process */}
      <section className="border-y border-[#E2E8F0] bg-white py-14 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold sm:text-3xl">How finUnique Payouts Work</h2>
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

      {/* Supported Payout Modes */}
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold sm:text-2xl">Supported Payout Modes</h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            Choose the right transfer rail for every disbursement speed and ticket size.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { mode: "IMPS", desc: "Instant 24x7 bank transfers up to ₹5 Lakh per transaction." },
              { mode: "UPI", desc: "Instant transfers to any VPA/UPI ID with zero bank-detail friction." },
              { mode: "NEFT", desc: "Reliable batch settlements for vendor invoices and payroll." },
              { mode: "RTGS", desc: "High-value real-time settlements for ₹2 Lakh+ corporate transfers." },
            ].map((item) => (
              <div key={item.mode} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <h3 className="text-base font-bold text-[#0C3D4C]">{item.mode}</h3>
                <p className="mt-1.5 text-xs text-[#6B7280]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold sm:text-3xl">Payouts FAQs</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            { q: "Which transfer modes are supported?", a: "finUnique supports IMPS, NEFT, RTGS, and UPI payouts to any valid Indian bank account or VPA." },
            { q: "Can I send bulk payouts using Excel or CSV?", a: "Yes, upload a CSV with beneficiary details and amounts to process hundreds of payouts simultaneously." },
            { q: "Do payouts work on weekends and bank holidays?", a: "Yes, IMPS and UPI payouts operate 24x7x365, including weekends and public holidays." },
            { q: "How do I track payout status?", a: "Every transaction provides an instant UTR reference, real-time status updates, and downloadable ledger reports." },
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
