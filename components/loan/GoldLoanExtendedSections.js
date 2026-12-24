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
    title: "Book Valuation Slot",
    desc: "Submit your basic details online and choose a convenient branch or assisted valuation slot.",
  },
  {
    step: "02",
    title: "Non-Destructive Purity Check",
    desc: "Jewellery is tested for karatage and net gold weight without any damage to your ornaments.",
  },
  {
    step: "03",
    title: "Live Gold Rate Offer",
    desc: "Receive an instant loan quote based on the day's gold rate and applicable LTV norms.",
  },
  {
    step: "04",
    title: "e-Sign & Instant Credit",
    desc: "Complete quick digital documentation and receive funds directly in your bank account.",
  },
];

const goldHighlights = [
  {
    icon: Coins,
    badge: "Personal Needs",
    title: "For Families & Individuals",
    points: [
      "Cover medical emergencies, education fees, or wedding expenses",
      "Minimal paperwork with no need for salary slips or guarantor",
      "Retain ownership of your family gold while using its value",
    ],
  },
  {
    icon: FileCheck2,
    badge: "Business Needs",
    title: "For Traders & Shop Owners",
    points: [
      "Bridge short-term working capital or festive inventory gaps",
      "Fast turnaround so you never miss a business opportunity",
      "Flexible part-payment when cash flow improves",
    ],
  },
  {
    icon: Wallet,
    badge: "Repayment",
    title: "Flexible Servicing Modes",
    points: [
      "Pay monthly interest only and settle principal at tenure end",
      "Choose standard monthly EMIs for steady reduction",
      "Zero hidden charges on transparent, upfront terms",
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
