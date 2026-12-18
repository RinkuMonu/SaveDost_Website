import Link from "next/link";
import { ClipboardList, Search, Clock, CheckCircle2, ArrowRight } from "lucide-react";

export const metadata = {
  title: "My Applications | finUnique",
  description: "Track your Wi-Fi, Solar, Banking, Payment Solutions, and Loan applications on finUnique.",
};

const CATEGORIES = [
  { title: "Wi-Fi & Broadband", desc: "Track Airtel Xstream Fiber and JioFiber installation status.", href: "/wifi" },
  { title: "Solar Installation", desc: "Check site survey, subsidy, and net-metering progress.", href: "/solar-installation" },
  { title: "Payment Solutions", desc: "View QR, Soundbox, Smart POS, and Payment Gateway onboarding.", href: "/payment-solutions" },
  { title: "Business & Personal Loans", desc: "Monitor loan eligibility, KYC verification, and disbursal.", href: "/loan/business-loan" },
  { title: "Digi Kendra", desc: "Track your neighborhood banking & merchant activation.", href: "/digi-kendra" },
  { title: "Courier & Parcel", desc: "Check pickup schedules and live shipment milestones.", href: "/courier" },
];

const STATUSES = [
  { label: "Submitted", desc: "Your application has been received by finUnique." },
  { label: "Verified", desc: "KYC and basic details have been verified." },
  { label: "In Progress", desc: "Assigned to our partner team for processing or site visit." },
  { label: "Completed", desc: "Service activated, device delivered, or request fulfilled." },
];

export default function MyApplicationsPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0C3D4C]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0C3D4C] via-[#104d60] to-[#082f3e] py-16 px-4 text-white sm:px-6">
        <div className="mx-auto max-w-6xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white/90">
            <ClipboardList className="h-3.5 w-3.5" />
            finUnique Application Tracker
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
            Track all your finUnique service applications in one place.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            Stay updated on your Wi-Fi, Solar, Payment Solutions, Digi Kendra, and Loan requests—from submission to activation.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#0C3D4C] shadow-sm hover:bg-white/90 transition"
            >
              Need Help With an Application?
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Application Categories */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
            Supported Services
          </p>
          <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
            Explore &amp; track service applications
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="group rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-[#0C3D4C]">{cat.title}</h3>
                <ArrowRight className="h-4 w-4 text-[#0C3D4C]/60 transition group-hover:translate-x-0.5" />
              </div>
              <p className="mt-2 text-sm text-[#6B7280]">{cat.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Status Guide */}
      <section className="border-t border-[#E2E8F0] bg-white py-14 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold sm:text-3xl">Understanding Application Statuses</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STATUSES.map((s) => (
              <div key={s.label} className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[#0C3D4C]">
                  <Clock className="h-3.5 w-3.5" />
                  {s.label}
                </div>
                <p className="mt-2 text-sm text-[#6B7280]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documents & Reference Checklist */}
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold sm:text-2xl">Keep These Handy When Tracking</h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            Having your reference details ready helps our team give you instant status updates.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Application Reference ID",
              "Registered Mobile Number",
              "PAN / Aadhaar (for KYC)",
              "Service Pincode / City",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm font-medium"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold sm:text-3xl">Application Tracking FAQs</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            { q: "How do I check my application status?", a: "Keep your application reference ID handy and contact finUnique support or check your registered email/SMS updates." },
            { q: "How long does verification take?", a: "Most digital KYC and service verifications are completed within 24–48 hours." },
            { q: "Can I update my address or contact details?", a: "Yes, reach out to our support team with your reference ID to update installation or delivery details." },
            { q: "What if my application is delayed?", a: "Our partner support team tracks every request and provides priority resolution for pending applications." },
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
