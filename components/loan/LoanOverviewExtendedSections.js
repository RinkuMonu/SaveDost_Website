"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Building2,
  Calculator,
  CheckCircle2,
  FileCheck2,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";

const journeySteps = [
  {
    step: "01",
    title: "Compare Loan Categories",
    desc: "Review personal, instant, business, home, car, and equipment loan options based on your goal and repayment comfort.",
  },
  {
    step: "02",
    title: "Estimate Your EMI",
    desc: "Use the EMI calculator to check monthly outflows across different tenures before submitting an enquiry.",
  },
  {
    step: "03",
    title: "Share Basic Details & KYC",
    desc: "Submit your contact, income, and identity details through a guided, transparent enquiry flow.",
  },
  {
    step: "04",
    title: "Lender Review & Disbursal",
    desc: "Eligible applications are evaluated by partner lenders as per their credit policy, documentation, and verification.",
  },
];

const eligibilityGroups = [
  {
    icon: UserCheck,
    badge: "Salaried",
    title: "Salaried Individuals",
    points: [
      "Valid PAN, Aadhaar, and current address proof",
      "Recent salary slips and bank statements (3–6 months)",
      "Stable employment history with verifiable income",
    ],
  },
  {
    icon: Briefcase,
    badge: "Self-Employed",
    title: "Professionals & Proprietors",
    points: [
      "PAN, identity proof, and business/office address proof",
      "Income Tax Returns (ITR) and bank statements",
      "Business continuity and vintage proof",
    ],
  },
  {
    icon: Building2,
    badge: "MSME & Firms",
    title: "Businesses & Enterprises",
    points: [
      "Business registration, GSTIN, and partnership/company docs",
      "Audited financials, ITR, and current account statements",
      "Equipment/property quotations (for secured or asset loans)",
    ],
  },
];

const comparisonRows = [
  ["Personal Loan", "Medical, wedding, travel, or urgent personal needs", "12 – 60 months", "Income & credit profile"],
  ["Instant Loan", "Short-term cash gaps & quick digital needs", "3 – 24 months", "Digital KYC & bank statement"],
  ["Business Loan", "Working capital, inventory, or expansion", "12 – 48 months", "Business vintage & turnover"],
  ["Home Loan", "Buying, constructing, or renovating a home", "Up to 30 years", "Property docs & income"],
  ["Car Loan", "New or pre-owned passenger vehicles", "12 – 84 months", "Vehicle quote & income"],
  ["Equipment Loan", "Construction & commercial machinery", "12 – 60 months", "Asset invoice & business docs"],
];

const borrowingTips = [
  {
    title: "Check Your Credit Score First",
    desc: "A healthy credit score (typically 750+) improves approval chances and helps you access more competitive interest rates.",
  },
  {
    title: "Compare Total Repayment Cost",
    desc: "Look beyond the monthly EMI—review processing fees, tenure, and total interest payable over the full loan term.",
  },
  {
    title: "Keep EMI Within Budget",
    desc: "Aim to keep total monthly EMIs comfortable relative to your net monthly income so everyday expenses stay stress-free.",
  },
  {
    title: "Review Prepayment Terms",
    desc: "Check whether part-payment or foreclosure charges apply before finalizing your loan offer with the lender.",
  },
];

export default function LoanOverviewExtendedSections() {
  return (
    <>
      {/* Section 1: Loan Journey */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Step-by-Step Process
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              How the finUnique loan journey works
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              A clear, structured process from comparing loan categories to lender evaluation.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {journeySteps.map(({ step, title, desc }, idx) => (
              <motion.article
                key={step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6 shadow-[0_8px_24px_rgba(12,61,76,0.05)] transition duration-300 hover:-translate-y-1.5 hover:border-[#8dcbd8] hover:bg-white hover:shadow-[0_18px_36px_rgba(12,61,76,0.12)]"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0C3D4C] text-sm font-extrabold text-white transition duration-300 group-hover:scale-110 group-hover:bg-[#0289ad]">
                  {step}
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Eligibility & Document Checklist */}
      <section className="bg-[#f4fafb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Documentation Guide
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
                Common eligibility &amp; document checklist
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#cde4ea] bg-white px-4 py-2 text-xs font-bold text-[#0C3D4C]">
              <FileCheck2 size={15} className="text-[#0289ad]" />
              Exact requirements vary by lender &amp; product
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {eligibilityGroups.map(({ icon: Icon, badge, title, points }, idx) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group rounded-[24px] border border-[#d7e9ed] bg-white p-7 shadow-[0_10px_28px_rgba(12,61,76,0.05)] transition duration-300 hover:-translate-y-1.5 hover:border-[#8dcbd8] hover:shadow-[0_18px_36px_rgba(12,61,76,0.12)]"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#026381] text-white transition duration-300 group-hover:scale-110 group-hover:bg-[#0C3D4C]">
                    <Icon size={21} />
                  </span>
                  <span className="rounded-full bg-[#dff3f7] px-3 py-1 text-xs font-bold text-[#026381]">
                    {badge}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-extrabold text-[#0C3D4C]">{title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-[#0289ad]"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Loan Comparison Matrix */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="overflow-hidden rounded-2xl border border-[#d7e9ed] shadow-[0_10px_28px_rgba(12,61,76,0.06)]">
            <div className="border-b border-[#d7e9ed] bg-[#f7fbfc] px-6 py-5 sm:px-8">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Quick Comparison
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                Loan categories at a glance
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead className="bg-[#0C3D4C] text-white">
                  <tr>
                    <th className="px-6 py-3.5 font-semibold">Loan Type</th>
                    <th className="px-6 py-3.5 font-semibold">Common Purpose</th>
                    <th className="px-6 py-3.5 font-semibold">Typical Tenure</th>
                    <th className="px-6 py-3.5 font-semibold">Key Assessment Factor</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3f0f3]">
                  {comparisonRows.map(([type, purpose, tenure, factor]) => (
                    <tr key={type} className="hover:bg-[#f7fbfc]">
                      <td className="px-6 py-4 font-extrabold text-[#0C3D4C]">{type}</td>
                      <td className="px-6 py-4 text-slate-600">{purpose}</td>
                      <td className="px-6 py-4 font-semibold text-[#026381]">{tenure}</td>
                      <td className="px-6 py-4 text-slate-600">{factor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Smart Borrowing Tips */}
      <section className="bg-[#eef7f9] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Smart Borrowing
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
                Tips before you apply for a loan
              </h2>
            </div>
            <Link
              href="/loan-emi-calculator"
              className="inline-flex items-center gap-2 rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0C3D4C]"
            >
              <Calculator size={16} />
              Open EMI Calculator
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {borrowingTips.map(({ title, desc }, idx) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group rounded-2xl border border-[#d4e8ed] bg-white p-6 shadow-[0_8px_24px_rgba(12,61,76,0.05)] transition duration-300 hover:-translate-y-1.5 hover:border-[#8dcbd8] hover:shadow-[0_18px_36px_rgba(12,61,76,0.12)]"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#e2f3f6] text-[#026381] transition duration-300 group-hover:scale-110 group-hover:bg-[#026381] group-hover:text-white">
                  <ShieldCheck size={20} />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
