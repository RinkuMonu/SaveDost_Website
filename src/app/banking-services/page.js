import BankingServicesGuide from "../../../components/leads/BankingServicesGuide";
import Link from "next/link";
import { Landmark, Layers, Zap, FileCheck2, BarChart3, Code2, ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Connected Banking & Banking Services | finUnique",
  description:
    "Unify multi-bank corporate accounts, automate IMPS/NEFT/RTGS payouts, and streamline reconciliation with finUnique Connected Banking.",
};

const FEATURES = [
  {
    icon: Layers,
    title: "Multi-Bank Unified Dashboard",
    desc: "Connect and manage your existing current accounts across partner banks from a single finUnique interface.",
  },
  {
    icon: Zap,
    title: "Direct IMPS, NEFT & RTGS Payouts",
    desc: "Execute high-speed vendor payments, salary disbursements, and transfers directly from connected accounts.",
  },
  {
    icon: Landmark,
    title: "Smart Current & Virtual Accounts",
    desc: "Open digital business current accounts and allocate unique Virtual Bank Accounts (VBAs) for seamless collections.",
  },
  {
    icon: FileCheck2,
    title: "Automated Reconciliation",
    desc: "Match incoming IMPS, NEFT, RTGS, and UPI payments against invoices or orders automatically—no manual effort.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Statements & Insights",
    desc: "Access live cash-flow visibility, categorized spend reports, and downloadable account statements anytime.",
  },
  {
    icon: Code2,
    title: "ERP & Accounting Integration",
    desc: "Connect banking and transaction logs directly with your ERP or accounting software via secure REST APIs.",
  },
];

function OriginalPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0C3D4C]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0C3D4C] via-[#104d60] to-[#082f3e] py-16 px-4 text-white sm:px-6">
        <div className="mx-auto max-w-6xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white/90">
            <Landmark className="h-3.5 w-3.5" />
            finUnique Connected Banking
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
            Unify your business bank accounts, payouts &amp; reconciliation.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            Manage multiple current accounts, automate vendor and salary payouts, and reconcile every collection in real time—built for startups, SMEs, and enterprises.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#0C3D4C] shadow-sm hover:bg-white/90 transition"
            >
              Get Connected Banking
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/payouts"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
            >
              Explore Payouts
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
            Connected Banking Stack
          </p>
          <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
            Complete control over corporate cash flow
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

        {/* 4-Step Connected Banking Workflow */}
        <div className="mt-10 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold sm:text-2xl">How Connected Banking Works</h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            Go live in minutes with your existing business bank accounts.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: "01", title: "Link Bank Accounts", desc: "Connect your existing current accounts across partner banks securely." },
              { step: "02", title: "Assign Virtual Accounts", desc: "Create unique VBAs for customers, orders, or branches." },
              { step: "03", title: "Automate Payouts", desc: "Trigger single or bulk IMPS, NEFT, and RTGS transfers." },
              { step: "04", title: "Reconcile in Real Time", desc: "Sync statements and UTRs with your ERP or accounting software." },
            ].map((s) => (
              <div key={s.step} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <span className="text-xs font-bold text-[#0C3D4C]/60">STEP {s.step}</span>
                <h3 className="mt-1.5 text-sm font-semibold text-[#0C3D4C]">{s.title}</h3>
                <p className="mt-1 text-xs text-[#6B7280]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-[#E2E8F0] bg-white py-14 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold sm:text-3xl">Connected Banking FAQs</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              { q: "Can I link multiple bank accounts to finUnique?", a: "Yes, you can connect and manage multiple existing business current accounts from a single dashboard." },
              { q: "How do Virtual Bank Accounts (VBAs) help?", a: "Each customer or vendor gets a unique virtual account number, enabling instant automated reconciliation of incoming funds." },
              { q: "Can I automate vendor and salary payouts?", a: "Yes, you can schedule recurring payouts or trigger instant IMPS/NEFT/RTGS transfers via dashboard or API." },
              { q: "Does it integrate with accounting software?", a: "Yes, finUnique provides downloadable statements and REST APIs to sync transaction logs with your ERP or accounting tools." },
            ].map((faq) => (
              <div key={faq.q} className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                <h3 className="flex items-start gap-2 text-base font-semibold">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                  <span>{faq.q}</span>
                </h3>
                <p className="mt-2 text-sm text-[#6B7280]">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <OriginalPage />
      <BankingServicesGuide />
    </>
  );
}
