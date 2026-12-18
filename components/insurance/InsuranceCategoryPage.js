"use client";

import Link from "next/link";
import { ShieldCheck, CheckCircle2, ArrowRight, PhoneCall } from "lucide-react";

const DEFAULT_BENEFITS = [
  "Simple digital onboarding and transparent policy terms",
  "Fixed benefit structure with clear eligibility guidelines",
  "Dedicated finUnique assistance for claims and renewals",
  "Flexible coverage options tailored for individuals & families",
];

export default function InsuranceCategoryPage({
  slug = "insurance",
  subheading = "Insurance",
  heading = "Protect what matters most.",
  description = "Explore simple, transparent insurance plans with finUnique.",
  heroImage = "/insurance/about.jpg",
}) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0C3D4C]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0C3D4C] via-[#104d60] to-[#082f3e] text-white py-16 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white/90">
              <ShieldCheck className="h-3.5 w-3.5" />
              {subheading}
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
              {heading}
            </h1>
            <p className="mt-4 max-w-xl text-base text-white/80 sm:text-lg">
              {description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#0C3D4C] shadow-sm hover:bg-white/90 transition"
              >
                Enquire Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/insurance"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
              >
                <PhoneCall className="h-4 w-4" />
                All Insurance Plans
              </Link>
            </div>
          </div>
          {heroImage && (
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-lg">
              <img
                src={heroImage}
                alt={subheading}
                className="h-64 w-full object-cover sm:h-80"
              />
            </div>
          )}
        </div>
      </section>

      {/* Key Highlights */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
            {slug.replace(/-/g, " ")} highlights
          </p>
          <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
            Why choose {subheading} with finUnique
          </h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {DEFAULT_BENEFITS.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-sm font-medium"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-y border-[#E2E8F0] bg-white py-14 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
            Simple 4-Step Process
          </p>
          <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
            How {subheading} works on finUnique
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: "01", title: "Compare & Select Plan", desc: "Review coverage options, daily/sum benefits, and choose a plan that fits your budget." },
              { step: "02", title: "Complete Quick KYC", desc: "Share basic applicant details with PAN/Aadhaar verification—100% digital." },
              { step: "03", title: "Instant Policy Issuance", desc: "Receive your policy document digitally with clear terms and nominee details." },
              { step: "04", title: "Dedicated Claim Support", desc: "Submit discharge/claim documents online with finUnique's guided assistance." },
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

      {/* Eligibility & Documents */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold">Eligibility Criteria</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#374151]">
              <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />Indian residents aged 18 to 65 years</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />Available for individuals, families, and finUnique merchants</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />Simple health/proposal declaration as per insurer policy</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold">Documents Required</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#374151]">
              <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />PAN Card &amp; Aadhaar Card for digital KYC</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />Active mobile number &amp; email for policy delivery</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />Nominee details and bank details for claim settlement</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-[#E2E8F0] bg-white py-14 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold sm:text-3xl">Frequently Asked Questions</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              { q: `What does ${subheading} cover?`, a: "It provides structured financial protection as per your chosen plan terms, helping reduce out-of-pocket expenses during unexpected events." },
              { q: "How do I receive my policy document?", a: "Once your application and payment are completed, your digital policy copy is sent to your registered email and finUnique account." },
              { q: "Can I add family members?", a: "Yes, eligible plans allow you to include your spouse, children, or parents depending on the policy variant." },
              { q: "How does claim assistance work?", a: "You can reach out to finUnique support with your policy number and required documents for guided claim processing." },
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
