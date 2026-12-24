"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Calculator,
  CheckCircle2,
  Coins,
  FileCheck2,
  Lock,
  Scale,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";

const valuationSteps = [
  {
    step: "01",
    title: "Submit Gold Loan Enquiry",
    desc: "Share your basic contact details and desired loan amount through the finUnique enquiry flow.",
  },
  {
    step: "02",
    title: "Purity & Weight Valuation",
    desc: "Pledged gold ornaments are assessed transparently for karatage and net gold weight as per lender norms.",
  },
  {
    step: "03",
    title: "Choose Repayment Plan",
    desc: "Select a suitable tenure and repayment structure—monthly EMI, interest-only, or bullet repayment.",
  },
  {
    step: "04",
    title: "Vault Custody & Disbursal",
    desc: "Your jewellery is sealed in insured custody and the approved loan amount is disbursed to your account.",
  },
];

const goldHighlights = [
  {
    icon: Coins,
    badge: "Purity",
    title: "18K to 24K Gold Jewellery",
    points: [
      "Hallmarked and non-hallmarked gold ornaments assessed on net gold content",
      "Bank-minted gold coins (up to applicable regulatory limits)",
      "Stones or non-gold components excluded from valuation weight",
    ],
  },
  {
    icon: FileCheck2,
    badge: "Minimal Docs",
    title: "Simple KYC Documentation",
    points: [
      "Valid PAN, Aadhaar, or other accepted identity proof",
      "Current address proof and recent passport-size photograph",
      "Bank account details for direct disbursal",
    ],
  },
  {
    icon: Wallet,
    badge: "Flexible",
    title: "Repayment Options",
    points: [
      "Regular Monthly EMI (principal + interest)",
      "Monthly interest servicing with principal at closure",
      "Part-payment or early closure options as per lender terms",
    ],
  },
];

const comparisonRows = [
  ["Approval Speed", "Quick valuation & same-day/fast processing", "Depends on income & credit underwriting"],
  ["Income Proof", "Minimal—backed by pledged gold value", "Salary slips, ITR, or bank statements required"],
  ["Credit Score Impact", "More accessible even with limited credit history", "Heavily dependent on 750+ credit score"],
  ["Interest Rate", "Typically lower due to gold collateral", "Generally higher on unsecured credit"],
  ["Asset Ownership", "You retain ownership; gold returned on closure", "No collateral, but stricter eligibility"],
];

const safetyChecklist = [
  {
    title: "Tamper-Proof Sealing",
    desc: "Jewellery is weighed, photographed, and sealed in your presence with a detailed pledge receipt.",
  },
  {
    title: "Insured Vault Storage",
    desc: "Pledged gold is stored in high-security, insured vaults by the lending partner until full repayment.",
  },
  {
    title: "Transparent Valuation",
    desc: "LTV (Loan-to-Value) ratio and applicable charges are shared upfront before you accept the offer.",
  },
  {
    title: "Easy Release on Closure",
    desc: "Once the loan and applicable interest are settled, your sealed ornaments are released promptly.",
  },
];

export default function GoldLoanExtendedSections() {
  return (
    <>
      {/* Section 1: Valuation & Disbursal Steps */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Simple 4-Step Process
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              How Gold Loan valuation &amp; disbursal works
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              A transparent, guided journey from gold assessment to secure custody and disbursal.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {valuationSteps.map(({ step, title, desc }, idx) => (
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

      {/* Section 2: Purity, KYC & Repayment */}
      <section className="bg-[#f4fafb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Eligibility &amp; Terms
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
                What you need for a Gold Loan
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#cde4ea] bg-white px-4 py-2 text-xs font-bold text-[#0C3D4C]">
              <Scale size={15} className="text-[#0289ad]" />
              LTV &amp; terms as per RBI &amp; lender norms
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {goldHighlights.map(({ icon: Icon, badge, title, points }, idx) => (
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

      {/* Section 3: Gold Loan vs Unsecured Loan */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="overflow-hidden rounded-2xl border border-[#d7e9ed] shadow-[0_10px_28px_rgba(12,61,76,0.06)]">
            <div className="border-b border-[#d7e9ed] bg-[#f7fbfc] px-6 py-5 sm:px-8">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Quick Comparison
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                Gold Loan vs. Unsecured Personal Loan
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-[#0C3D4C] text-white">
                  <tr>
                    <th className="px-6 py-3.5 font-semibold">Feature</th>
                    <th className="px-6 py-3.5 font-semibold">Gold Loan</th>
                    <th className="px-6 py-3.5 font-semibold">Unsecured Loan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3f0f3]">
                  {comparisonRows.map(([feature, gold, unsecured]) => (
                    <tr key={feature} className="hover:bg-[#f7fbfc]">
                      <td className="px-6 py-4 font-extrabold text-[#0C3D4C]">{feature}</td>
                      <td className="px-6 py-4 font-semibold text-[#026381]">{gold}</td>
                      <td className="px-6 py-4 text-slate-500">{unsecured}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Gold Security & Custody */}
      <section className="bg-[#eef7f9] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Safety &amp; Custody
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
                How your pledged gold stays protected
              </h2>
            </div>
            <Link
              href="/loan-emi-calculator"
              className="inline-flex items-center gap-2 rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0C3D4C]"
            >
              <Calculator size={16} />
              Calculate Gold Loan EMI
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {safetyChecklist.map(({ title, desc }, idx) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group rounded-2xl border border-[#d4e8ed] bg-white p-6 shadow-[0_8px_24px_rgba(12,61,76,0.05)] transition duration-300 hover:-translate-y-1.5 hover:border-[#8dcbd8] hover:shadow-[0_18px_36px_rgba(12,61,76,0.12)]"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#e2f3f6] text-[#026381] transition duration-300 group-hover:scale-110 group-hover:bg-[#026381] group-hover:text-white">
                  <Lock size={20} />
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
