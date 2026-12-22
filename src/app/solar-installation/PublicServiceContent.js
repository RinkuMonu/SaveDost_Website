import Link from "next/link";
import { Sun, Zap, ShieldCheck, IndianRupee, ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Solar Installation | finUnique",
  description: "Apply for home rooftop, society, or commercial solar installation online with finUnique.",
};

const BENEFITS = [
  {
    icon: IndianRupee,
    title: "Save Up to 80% on Bills",
    desc: "Generate your own clean electricity and drastically reduce monthly power bills.",
  },
  {
    icon: Sun,
    title: "PM Surya Ghar Subsidy Help",
    desc: "Get guided assistance for eligible government rooftop solar subsidies and net metering.",
  },
  {
    icon: ShieldCheck,
    title: "25-Year Performance Warranty",
    desc: "High-efficiency mono-PERC & bifacial panels backed by long-term manufacturer warranties.",
  },
  {
    icon: Zap,
    title: "Home, Society & Commercial",
    desc: "Custom-sized solar systems from 1 kW home rooftops to large commercial installations.",
  },
];

const STEPS = [
  { step: "01", title: "Book Free Site Survey", desc: "Share your monthly electricity bill and rooftop details." },
  { step: "02", title: "Custom System Design", desc: "Get a 3D shadow analysis, kW sizing, and subsidy estimate." },
  { step: "03", title: "Fast Installation", desc: "Certified engineers install panels, inverter, and earthing safely." },
  { step: "04", title: "Net Metering & Savings", desc: "DISCOM inspection, net meter activation, and instant bill savings." },
];

export default function SolarInstallationPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0C3D4C]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0C3D4C] via-[#104d60] to-[#082f3e] py-16 px-4 text-white sm:px-6">
        <div className="mx-auto max-w-6xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white/90">
            <Sun className="h-3.5 w-3.5" />
            finUnique Solar Solutions
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
            Switch to rooftop solar and cut your electricity bills by up to 80%.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            End-to-end solar installation for homes, housing societies, and commercial buildings—with subsidy guidance, net metering, and easy financing.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#0C3D4C] shadow-sm hover:bg-white/90 transition"
            >
              Request Free Site Survey
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/loan/business-loan"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
            >
              Explore Solar Financing
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
            Why finUnique Solar
          </p>
          <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
            Clean energy built for long-term savings
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b) => {
            const Icon = b.icon;
            return (
              <div key={b.title} className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0C3D4C]/10 text-[#0C3D4C]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold">{b.title}</h3>
                <p className="mt-2 text-sm text-[#6B7280]">{b.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4-Step Process */}
      <section className="border-y border-[#E2E8F0] bg-white py-14 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold sm:text-3xl">How Solar Installation Works</h2>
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

      {/* Solar System Options */}
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold sm:text-2xl">Solar Systems for Every Need</h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            Choose the right solar setup based on your roof size, power backup needs, and monthly electricity bill.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              { title: "On-Grid Rooftop Solar (1 kW – 10 kW)", desc: "Best for homes with reliable grid supply; export excess power via net metering and maximize savings." },
              { title: "Hybrid Solar with Battery", desc: "Combines solar + battery backup so essential appliances keep running even during power cuts." },
              { title: "Commercial & Society Solar (10 kW+)", desc: "High-capacity systems for shops, warehouses, schools, and housing societies with fast ROI." },
            ].map((opt) => (
              <div key={opt.title} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                <h3 className="text-sm font-semibold text-[#0C3D4C]">{opt.title}</h3>
                <p className="mt-1.5 text-xs text-[#6B7280]">{opt.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold sm:text-3xl">Solar Installation FAQs</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            { q: "How much roof space is needed for a 3 kW solar system?", a: "Approximately 250–300 sq. ft. of shadow-free rooftop area is sufficient for a 3 kW system." },
            { q: "Is government subsidy available for home solar?", a: "Yes, eligible residential consumers can avail central/state rooftop solar subsidies under PM Surya Ghar." },
            { q: "What happens during power cuts?", a: "On-grid systems sync with the grid, while hybrid systems with battery backup keep essential loads running." },
            { q: "How long does installation take?", a: "Physical installation typically takes 2–3 days after site survey and approvals." },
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
