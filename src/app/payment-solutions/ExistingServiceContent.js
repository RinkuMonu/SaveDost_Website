import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";
import Link from "next/link";
import { CreditCard, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Payment Solutions | finUnique",
  description: "Accept payments everywhere with finUnique UPI QR, Soundbox, Smart POS, Payment Links, and Payment Gateway.",
};

const SOLUTIONS = [
  {
    title: "UPI QR & Voice Soundbox",
    tag: "0% MDR on UPI",
    desc: "Accept instant UPI payments from any app with a dynamic or static QR code and real-time voice confirmation alerts.",
  },
  {
    title: "Smart POS Machines",
    tag: "Cards, Tap & UPI",
    desc: "All-in-one Android POS terminals supporting RuPay, Visa, Mastercard, Tap & Pay, and digital receipts for retail counters.",
  },
  {
    title: "Instant Payment Links",
    tag: "Share via SMS / WhatsApp",
    desc: "Create and share secure payment links with customers in seconds—no website or coding required.",
  },
  {
    title: "Payment Gateway",
    tag: "100+ Payment Modes",
    desc: "Integrate finUnique's fast, PCI-DSS compliant checkout into your website or app with UPI, cards, netbanking, and wallets.",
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
            finUnique Merchant Suite
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
            Complete payment solutions for every business.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            Whether you run a kirana store, retail outlet, or online brand, collect payments seamlessly via UPI QR, Soundbox, Smart POS, Payment Links, and Payment Gateway.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#0C3D4C] shadow-sm hover:bg-white/90 transition"
            >
              Apply for Merchant Setup
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
              finUnique Merchant Suite
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#0C3D4C] sm:text-3xl">
              Accept payments online &amp; in-store
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#6B7280]">
              Collect payments seamlessly with instant settlement and unified reconciliation.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SOLUTIONS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm"
              >
                <span className="inline-block rounded-full bg-[#0C3D4C]/10 px-2.5 py-0.5 text-xs font-semibold text-[#0C3D4C]">
                  {item.tag}
                </span>
                <h3 className="mt-3 text-base font-semibold text-[#0C3D4C]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#6B7280]">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* finUnique QR Soundbox */}
          <div className="mt-10 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
              finUnique Payment Devices
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#0C3D4C] sm:text-3xl">
              finUnique QR Soundbox — Loud, Instant Payment Alerts
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#6B7280]">
              Never miss a UPI payment at a busy counter. Get crystal-clear voice confirmations in your preferred language with 4G connectivity and long-lasting battery life.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { title: "110 dB Loud Voice Alerts", desc: "Real-time audio confirmation for every successful UPI transaction, clearly audible in noisy shops." },
                { title: "Static & Dynamic QR", desc: "Accepts payments from all UPI apps with both static and dynamic QR support." },
                { title: "4G SIM & OTA Upgrades", desc: "Built-in 4G connectivity across networks with Over-The-Air (OTA) firmware updates." },
                { title: "English, Hindi + 11 Languages", desc: "Preloaded with English and Hindi, plus support for 11 additional regional languages." },
                { title: "48-Hour Battery + Type-C", desc: "2000mAh Li-ion battery delivers up to 48 hours of backup with fast Type-C charging." },
                { title: "Compact & Made in India", desc: "Durable, counter-ready design engineered for kirana stores, restaurants, and retail outlets." },
              ].map((spec) => (
                <div key={spec.title} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                  <h3 className="text-sm font-semibold text-[#0C3D4C]">{spec.title}</h3>
                  <p className="mt-1.5 text-xs text-[#6B7280]">{spec.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* finUnique Smart Android POS */}
          <div className="mt-10 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
              finUnique Android POS Terminals
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#0C3D4C] sm:text-3xl">
              Smart POS Machines — Tap &amp; Pay, Cards &amp; Dynamic QR
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#6B7280]">
              PCI 6 SRED certified Android POS terminals with NFC contactless Tap &amp; Pay, thermal receipt printing, self-healing software, and 4G + dual-band Wi-Fi connectivity.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { title: "finUnique POS Lite", desc: "Android 11, 6.5\" HD touchscreen, high-speed thermal printer, and rear camera for barcode scanning." },
                { title: "finUnique POS Mini", desc: "Android 14, 5\" touch display, 5000mAh long-lasting battery, and compact handheld/countertop form." },
                { title: "finUnique Keypad POS", desc: "Android 11 hybrid (2.8\" touchscreen + physical keypad) with 5000mAh battery for fast cashier billing." },
                { title: "PCI 6 SRED Certified", desc: "Globally certified hardware security protecting every chip, swipe, and contactless NFC transaction." },
                { title: "Tap & Pay + Dynamic QR", desc: "Accepts RuPay, Visa, Mastercard, mobile wallets, and dynamic UPI QR on a single screen." },
                { title: "4G, Wi-Fi & Self-Healing", desc: "4G, 2.4/5GHz Wi-Fi, and Bluetooth with intelligent auto-recovery software to prevent downtime." },
              ].map((pos) => (
                <div key={pos.title} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                  <h3 className="text-sm font-semibold text-[#0C3D4C]">{pos.title}</h3>
                  <p className="mt-1.5 text-xs text-[#6B7280]">{pos.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Merchant Onboarding */}
      <section className="border-t border-[#E2E8F0] bg-white py-14 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold text-[#0C3D4C] sm:text-3xl">
            How to Get Started with finUnique Payments
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: "01", title: "Apply Online", desc: "Choose QR, Soundbox, Smart POS, or Payment Gateway for your business." },
              { step: "02", title: "Quick Digital KYC", desc: "Submit PAN, Aadhaar, and bank account details for instant verification." },
              { step: "03", title: "Device / API Setup", desc: "Get your Soundbox/POS delivered or integrate our Payment Gateway APIs." },
              { step: "04", title: "Accept & Settle", desc: "Start collecting UPI, card, and wallet payments with instant settlement." },
            ].map((s) => (
              <div key={s.step} className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                <span className="text-xs font-bold text-[#0C3D4C]/60">STEP {s.step}</span>
                <h3 className="mt-2 text-base font-semibold text-[#0C3D4C]">{s.title}</h3>
                <p className="mt-1.5 text-sm text-[#6B7280]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-[#0C3D4C] sm:text-3xl">Payment Solutions FAQs</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            { q: "Is there any MDR on UPI QR payments?", a: "No, UPI QR payments on finUnique come with 0% MDR, so you keep 100% of your UPI collections." },
            { q: "How fast are merchant settlements?", a: "Eligible merchants receive instant or next-day settlements directly into their linked bank account." },
            { q: "Which languages does the finUnique Soundbox support?", a: "It comes preloaded with English and Hindi, and supports 11 additional regional languages." },
            { q: "Can I use Payment Links without a website?", a: "Yes, you can generate and share instant Payment Links via WhatsApp or SMS with zero coding." },
          ].map((faq) => (
            <div key={faq.q} className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold text-[#0C3D4C]">{faq.q}</h3>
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
      <PaymentServiceGuide slug="payment-solutions" />
    </>
  );
}
