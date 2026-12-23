import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";
import Link from "next/link";
import { ArrowDownLeft, Zap, ShieldCheck, QrCode, Landmark, Code2, ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "PayIn & Collections | finUnique",
  description:
    "Accept instant PayIn collections via UPI, Cards, NetBanking, Wallets, Dynamic QR, and Virtual Accounts with T+0 settlement on finUnique.",
};

const FEATURES = [
  {
    icon: ArrowDownLeft,
    title: "100+ Payment Modes",
    desc: "Accept UPI, Credit/Debit Cards, NetBanking, and popular Wallets through a single customizable checkout.",
  },
  {
    icon: Zap,
    title: "Intelligent Routing & 99.99% Uptime",
    desc: "Dynamic multi-bank routing bypasses bank downtime to deliver 95%+ success rates and ultra-low latency.",
  },
  {
    icon: QrCode,
    title: "Dynamic & Static QR + VPAs",
    desc: "Deploy branded QR codes and dedicated Virtual Payment Addresses (VPAs) with real-time T+0 settlement.",
  },
  {
    icon: Landmark,
    title: "Virtual Account Numbers (VAN)",
    desc: "Assign unique virtual accounts per customer or order for instant, automated payment reconciliation.",
  },
  {
    icon: Code2,
    title: "Developer-First REST APIs & SDKs",
    desc: "Lightweight checkout SDKs, plug-and-play plugins, and clean REST APIs for rapid app & web integration.",
  },
  {
    icon: ShieldCheck,
    title: "PCI-DSS & ISO-Grade Security",
    desc: "End-to-end encrypted PayIn infrastructure with real-time fraud monitoring and analytics.",
  },
];

function OriginalPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0C3D4C]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0C3D4C] via-[#104d60] to-[#082f3e] py-16 px-4 text-white sm:px-6">
        <div className="mx-auto max-w-6xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white/90">
            <ArrowDownLeft className="h-3.5 w-3.5" />
            finUnique PayIn &amp; Collections
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
            Seamless PayIn &amp; UPI collections built for scale.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            Collect payments across UPI, Cards, NetBanking, Wallets, and Virtual Accounts with intelligent routing, automated reconciliation, and T+0 settlement.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#0C3D4C] shadow-sm hover:bg-white/90 transition"
            >
              Get PayIn APIs
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/payment-solutions"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
            >
              Explore QR &amp; Soundbox
            </Link>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
            Enterprise PayIn Stack
          </p>
          <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
            Everything you need to collect &amp; reconcile payments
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

        {/* Performance Metrics */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { value: "99.99%", label: "Switch Uptime" },
            { value: "< 100 ms", label: "Transaction Latency" },
            { value: "10,000+", label: "TPS Scalability" },
            { value: "T+0", label: "Real-Time Settlement" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-[#E2E8F0] bg-white p-5 text-center shadow-sm">
              <p className="text-2xl font-extrabold text-[#0C3D4C]">{stat.value}</p>
              <p className="mt-1 text-xs font-medium text-[#6B7280]">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Industry Use Cases */}
        <div className="mt-10 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold sm:text-2xl">Built for Every Industry</h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            Powering digital collections across fast-growing Indian businesses.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "E-Commerce & D2C Checkouts",
              "NBFC & Loan EMI Collections",
              "Logistics & COD Reconciliation",
              "EdTech & School Fee Portals",
              "SaaS & Recurring Subscriptions",
              "Retail & Kirana QR Counters",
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
      <section className="border-t border-[#E2E8F0] bg-white py-14 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold sm:text-3xl">PayIn &amp; Collections FAQs</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              { q: "What payment modes are supported in finUnique PayIn?", a: "You can accept UPI, Credit/Debit Cards, NetBanking, Wallets, Dynamic QR, and Virtual Account transfers." },
              { q: "How does Virtual Account Number (VAN) reconciliation work?", a: "Each customer or order gets a unique virtual account, so incoming NEFT/RTGS/IMPS/UPI funds are mapped automatically." },
              { q: "What is T+0 settlement?", a: "Eligible merchants receive collected funds in real time or same-day directly into their linked bank account." },
              { q: "Is the PayIn stack secure and compliant?", a: "Yes, it is built with PCI-DSS and ISO-grade security, encrypted APIs, and real-time fraud monitoring." },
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
      <PaymentServiceGuide slug="collections" />
    </>
  );
}
