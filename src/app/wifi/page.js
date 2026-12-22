import Link from "next/link";
import { Wifi, Zap, Tv, Wrench, ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Wi-Fi Connection | finUnique",
  description: "Apply for Airtel/Jio broadband Wi-Fi connection online with expert partner support.",
};

const WIFI_BENEFITS = [
  {
    icon: Zap,
    title: "High-Speed Fiber Broadband",
    tag: "Up to 1 Gbps",
    desc: "Enjoy ultra-fast, low-latency fiber internet from Airtel Xstream Fiber and JioFiber for home, WFH, and business.",
  },
  {
    icon: Tv,
    title: "Unlimited Data & OTT Bundles",
    tag: "Entertainment + Work",
    desc: "Choose plans with unlimited data, free voice calling, and bundled OTT subscriptions.",
  },
  {
    icon: Wrench,
    title: "Quick Doorstep Installation",
    tag: "24–48 Hr Setup",
    desc: "Check feasibility at your pincode and get fast technician installation with Wi-Fi router setup.",
  },
  {
    icon: Wifi,
    title: "finUnique Partner Support",
    tag: "End-to-End Help",
    desc: "Compare plans, submit KYC digitally, and track your broadband connection status in one place.",
  },
];

export default function WifiPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0C3D4C]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0C3D4C] via-[#104d60] to-[#082f3e] py-16 px-4 text-white sm:px-6">
        <div className="mx-auto max-w-6xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white/90">
            <Wifi className="h-3.5 w-3.5" />
            finUnique Broadband Services
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
            Reliable Wi-Fi &amp; Fiber Connection for Home and Business.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            Apply online for Airtel Xstream Fiber or JioFiber broadband connections with transparent plans, minimal KYC, and fast 24–48 hour installation.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#0C3D4C] shadow-sm hover:bg-white/90 transition"
            >
              Check Pincode Feasibility
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/service-payment/broadband"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
            >
              Pay Broadband Bill
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WIFI_BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0C3D4C]/10 text-[#0C3D4C]">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="mt-3 inline-block rounded-full bg-[#0C3D4C]/10 px-2.5 py-0.5 text-xs font-semibold text-[#0C3D4C]">
                  {item.tag}
                </span>
                <h3 className="mt-3 text-base font-semibold text-[#0C3D4C]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#6B7280]">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Popular Speed Tiers */}
      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold sm:text-2xl">Popular Fiber Speed Tiers</h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            Choose a speed tier that matches your household or office usage.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { speed: "40 Mbps", name: "Essential Home", desc: "Ideal for browsing, online classes, and HD streaming on 2–3 devices." },
              { speed: "100 Mbps", name: "Family & OTT", desc: "Smooth 4K streaming, video calls, and bundled OTT apps." },
              { speed: "300 Mbps", name: "Work From Home Pro", desc: "Built for heavy downloads, cloud backups, and multi-user offices." },
              { speed: "1 Gbps", name: "Ultra Business", desc: "Maximum fiber speed for shops, studios, and high-traffic teams." },
            ].map((tier) => (
              <div key={tier.speed} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                <span className="text-lg font-extrabold text-[#0C3D4C]">{tier.speed}</span>
                <h3 className="mt-1 text-sm font-semibold text-[#0C3D4C]">{tier.name}</h3>
                <p className="mt-1.5 text-xs text-[#6B7280]">{tier.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Installation Process */}
      <section className="border-t border-[#E2E8F0] bg-white py-14 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold sm:text-3xl">How to Get Your Wi-Fi Connection</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: "01", title: "Check Pincode", desc: "Verify Airtel Xstream Fiber or JioFiber availability at your address." },
              { step: "02", title: "Select Your Plan", desc: "Pick your preferred speed, validity, and OTT bundle." },
              { step: "03", title: "Quick Digital KYC", desc: "Complete Aadhaar/PAN verification online in minutes." },
              { step: "04", title: "24–48 Hr Setup", desc: "Technician installs the fiber line and configures your Wi-Fi router." },
            ].map((s) => (
              <div key={s.step} className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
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
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8">
            <h2 className="text-xl font-bold sm:text-2xl">Supported Fiber Partners &amp; Bundled OTTs</h2>
            <p className="mt-1 text-sm text-[#6B7280]">
              Get high-speed fiber broadband with optional OTT entertainment packs on eligible plans.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "Airtel Xstream Fiber",
                "JioFiber Broadband",
                "Netflix & Amazon Prime",
                "Disney+ Hotstar & SonyLIV",
              ].map((partner) => (
                <div
                  key={partner}
                  className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm font-semibold text-[#0C3D4C]"
                >
                  {partner}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Wi-Fi Connection FAQs</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              { q: "Which broadband providers are available?", a: "You can apply for Airtel Xstream Fiber and JioFiber connections depending on pincode availability." },
              { q: "How long does installation take?", a: "Once your address feasibility is confirmed, installation is typically completed within 24–48 hours." },
              { q: "What documents are needed for a new Wi-Fi connection?", a: "Only basic digital KYC (Aadhaar/PAN) and installation address details are required." },
              { q: "Is the Wi-Fi router included?", a: "Yes, eligible plans include a dual-band Wi-Fi router with standard installation." },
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
        </div>
      </section>
    </div>
  );
}
