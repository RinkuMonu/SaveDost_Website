import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";
import Link from "next/link";
import { CreditCard, Sliders, ShieldCheck, BarChart3, RefreshCw, Lock, ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Expense Cards | finUnique",
  description:
    "Streamline employee spending, travel costs, and corporate expenses with finUnique Corporate Expense Cards.",
};

const FEATURES = [
  {
    icon: Sliders,
    title: "Customizable Spending Limits",
    desc: "Set pre-determined budgets and daily/monthly spending caps on individual cards for employees, teams, or departments.",
  },
  {
    icon: ShieldCheck,
    title: "Merchant Category Restrictions",
    desc: "Control where funds are spent by enabling or restricting card usage to specific categories like travel, fuel, food, or office supplies.",
  },
  {
    icon: Lock,
    title: "Real-Time Card Controls",
    desc: "Instantly lock, unlock, enable, or disable cards from your finUnique dashboard or mobile app to prevent unauthorized usage.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Tracking & Auditing",
    desc: "Get instant visibility over company expenditures with automated categorization—eliminating manual receipt chasing.",
  },
  {
    icon: RefreshCw,
    title: "Reloadable Infrastructure",
    desc: "Seamlessly reload cards with exact funds for predictable budgeting on daily operations, business trips, and client events.",
  },
  {
    icon: CreditCard,
    title: "Contactless & Widely Accepted",
    desc: "Secure contactless RuPay/partner-bank cards accepted across online checkouts and in-store POS terminals nationwide.",
  },
];

function OriginalPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0C3D4C]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0C3D4C] via-[#104d60] to-[#082f3e] py-16 px-4 text-white sm:px-6">
        <div className="mx-auto max-w-6xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white/90">
            <CreditCard className="h-3.5 w-3.5" />
            finUnique Corporate Expense Cards
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
            Smart expense cards with total spend control.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            Eliminate petty cash and reimbursement delays. Issue reloadable corporate expense cards to employees with custom limits, category controls, and real-time tracking.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#0C3D4C] shadow-sm hover:bg-white/90 transition"
            >
              Request Expense Cards
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/wallet"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
            >
              Explore finUnique Wallet
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
            Spend Control &amp; Automation
          </p>
          <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
            Built for modern businesses &amp; finance teams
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
          <h2 className="text-xl font-bold sm:text-2xl">Where Businesses Use finUnique Expense Cards</h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            Replace cash advances and manual reimbursements across every department.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Employee Travel & Daily Allowances",
              "Fuel & Fleet Management",
              "Petty Cash & Office Supplies",
              "Client Meals & Corporate Events",
              "Vendor & SaaS Subscriptions",
              "Field Sales & Marketing Teams",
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
      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-14 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold sm:text-3xl">How Corporate Expense Cards Work</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: "01", title: "Issue Cards", desc: "Create virtual or physical cards for employees in minutes." },
              { step: "02", title: "Set Limits & Rules", desc: "Configure daily/monthly caps and allowed merchant categories." },
              { step: "03", title: "Load & Spend", desc: "Reload funds from your finUnique account for contactless or online use." },
              { step: "04", title: "Track & Reconcile", desc: "Monitor real-time expenses and export reports for accounting." },
            ].map((s) => (
              <div key={s.step} className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
                <span className="text-xs font-bold text-[#0C3D4C]/60">STEP {s.step}</span>
                <h3 className="mt-2 text-base font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-sm text-[#6B7280]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-[#E2E8F0] bg-white py-14 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold sm:text-3xl">Expense Cards FAQs</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              { q: "Can I set different limits for each employee?", a: "Yes, admins can configure individual daily, monthly, or per-transaction limits for every card." },
              { q: "Can I restrict where the card is used?", a: "Yes, you can enable or block specific merchant categories such as travel, fuel, food, or office supplies." },
              { q: "What happens if an employee loses a card?", a: "You can instantly lock or disable the card from your finUnique dashboard to prevent any unauthorized spend." },
              { q: "How are transactions tracked?", a: "Every spend appears in real time with automated categorization, simplifying auditing and GST/tax reconciliation." },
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
      <PaymentServiceGuide slug="expense-cards" />
    </>
  );
}
