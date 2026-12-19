"use client";

import Link from "next/link";
import { Package, Truck, MapPin, ShieldCheck, Clock, IndianRupee, ArrowRight, CheckCircle2 } from "lucide-react";

const FEATURES = [
  {
    icon: Truck,
    title: "Pan-India Doorstep Pickup & Delivery",
    desc: "Send parcels, documents, and business shipments across 19,000+ pincodes in India with reliable pickup from your shop or home.",
  },
  {
    icon: IndianRupee,
    title: "Compare Rates & Save",
    desc: "Compare courier partners side-by-side for speed and pricing so you always get the best rate for every shipment.",
  },
  {
    icon: MapPin,
    title: "Real-Time Live Tracking",
    desc: "Track your parcel at every milestone—from pickup scan to out-for-delivery—with instant status updates.",
  },
  {
    icon: ShieldCheck,
    title: "Safe Handling & COD Support",
    desc: "Secure packaging guidelines, tamper-evident handling, and Cash-on-Delivery (COD) options for finUnique merchants.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Enter Pickup & Delivery Pincodes",
    desc: "Provide origin, destination, and parcel weight/dimensions to check serviceability.",
  },
  {
    step: "02",
    title: "Compare & Choose Courier",
    desc: "Pick the best courier partner based on delivery speed, rating, and shipping cost.",
  },
  {
    step: "03",
    title: "Schedule Doorstep Pickup",
    desc: "Confirm your booking online and hand over the packed parcel to the pickup executive.",
  },
  {
    step: "04",
    title: "Track Until Delivered",
    desc: "Share the live tracking link with your customer or recipient until safe delivery.",
  },
];

const SHIPMENTS = [
  "Documents & KYC files",
  "E-commerce & retail orders",
  "Electronics & accessories",
  "Apparel, gifts & personal parcels",
  "B2B & wholesale cartons",
  "Urgent express deliveries",
];

export default function CourierPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0C3D4C]">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0C3D4C] via-[#104d60] to-[#082f3e] text-white py-16 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white/90">
            <Package className="h-3.5 w-3.5" />
            finUnique Courier &amp; Parcel Services
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
            Send parcels anywhere in India with confidence.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            Compare top courier partners, book doorstep pickups in minutes, and track every shipment live—built for individuals, kirana stores, and finUnique merchants.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#0C3D4C] shadow-sm hover:bg-white/90 transition"
            >
              Book a Pickup / Enquire
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/my-applications"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
            >
              <Clock className="h-4 w-4" />
              Track Applications
            </Link>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
            Why finUnique Courier
          </p>
          <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
            Fast, reliable shipping for personal &amp; business needs
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0C3D4C]/10 text-[#0C3D4C]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-[#6B7280]">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="border-y border-[#E2E8F0] bg-white py-14 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
              Simple 4-Step Process
            </p>
            <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
              From doorstep pickup to safe delivery
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5"
              >
                <span className="text-xs font-bold text-[#0C3D4C]/60">STEP {s.step}</span>
                <h3 className="mt-2 text-base font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-sm text-[#6B7280]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Shipments */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl font-bold sm:text-2xl">What you can ship with finUnique</h2>
          <p className="mt-2 text-sm text-[#6B7280]">
            Whether you are sending an urgent document or fulfilling daily e-commerce orders, we support a wide range of parcel categories.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SHIPMENTS.map((label) => (
              <div
                key={label}
                className="flex items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm font-medium"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-[#E2E8F0] bg-white py-14 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold sm:text-3xl">Courier &amp; Parcel FAQs</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              { q: "How many pincodes does finUnique Courier cover?", a: "We support doorstep pickup and delivery across 19,000+ serviceable pincodes across India." },
              { q: "Is Cash on Delivery (COD) available for merchants?", a: "Yes, finUnique merchants and e-commerce sellers can enable COD with fast remittance to their wallet or bank." },
              { q: "How do I track my parcel?", a: "Once picked up, you receive a tracking ID to monitor live shipment milestones until delivery." },
              { q: "Can I compare courier rates before booking?", a: "Yes, you can compare pricing and estimated delivery times across top courier partners before confirming." },
            ].map((faq) => (
              <div key={faq.q} className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                <h3 className="text-base font-semibold">{faq.q}</h3>
                <p className="mt-2 text-sm text-[#6B7280]">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
