"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock,
  CreditCard,
  Layers,
  LockKeyhole,
  Search,
  ShieldCheck,
  TrendingUp,
  Zap,
} from "lucide-react";

import CreditScoreReport from "../../../components/CreditScoreReport";

export default function FreeCreditScorePage() {
  const data = [
    {
      title: "Instant Credit Score Check",
      description:
        "Check your credit score instantly from trusted credit bureau data with a secure and simple process.",
      image: "/images/money-transfer.jpg",
    },
    {
      title: "Detailed Credit Insights",
      description:
        "Understand your credit health, score factors, and improvement suggestions easily.",
      image: "/images/recharge-bills.jpg",
    },
    {
      title: "Safe & Secure Access",
      description:
        "Your data stays fully protected with encrypted and secure verification systems.",
      image: "/images/verification.jpg",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f5f9fb]">
      {/* UI REDESIGN: Trust-focused hero; no credit-score logic is handled here. */}
      <section className="overflow-hidden bg-[#eaf6f9] px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.08fr_.92fr]">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#b9e1e9] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#026381] shadow-sm">
              <ShieldCheck size={16} /> Free and secure credit check
            </span>
            <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-[#0C3D4C] sm:text-4xl lg:text-[52px] lg:leading-[1.1]">
              Know your credit health. <span className="text-[#0289ad]">Plan your next move.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 lg:mx-0 lg:text-lg">
              Check your credit score for free, understand the factors behind it, and make more
              informed financial decisions with finUnique.
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-3 lg:justify-start">
              {["No hidden charges", "Quick verification", "Secure details"].map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700"
                >
                  <CheckCircle2 size={17} className="text-[#00a8e8]" /> {item}
                </span>
              ))}
            </div>

            <a href="#check-credit-score" className="pan-hero-button mt-8 gap-2">
              Check My Score <ArrowRight size={18} />
            </a>
          </div>

          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="absolute -left-5 top-12 h-24 w-24 rounded-full bg-[#8bd7e7]/35" />
            <div className="absolute -right-8 bottom-5 h-36 w-36 rounded-full border-[24px] border-white/60" />
            <div className="relative rounded-[30px] border border-white bg-white/75 p-5 shadow-[0_22px_55px_rgba(12,61,76,0.12)] backdrop-blur-sm sm:p-7">
              <div className="relative h-[260px] sm:h-[330px]">
                <Image
                  src="/image/credit-score-img.png"
                  alt="finUnique credit score overview"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-2xl border border-[#d9edf2] bg-white px-4 py-3 shadow-lg sm:bottom-7 sm:left-7">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#e8f6f9] text-[#026381]">
                  <LockKeyhole size={20} />
                </span>
                <span>
                  <span className="block text-xs font-extrabold text-[#0C3D4C]">
                    Privacy protected
                  </span>
                  <span className="text-[11px] text-slate-500">Your details stay secure</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UI REDESIGN: Existing interactive component is preserved below. */}
      <section id="check-credit-score" className="scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <CreditScoreReport />
      </section>

      {/* UI REDESIGN: Page-specific benefit cards replace the generic shared card layout. */}
      <section className="bg-white px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0289ad]">
              Why check with finUnique
            </p>
            <h2 className="mt-3 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              A clearer view of your credit profile
            </h2>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {data.map((card, index) => {
              const Icon = [Zap, BarChart3, LockKeyhole][index];
              return (
                <article
                  key={card.title}
                  className="rounded-2xl border border-[#dceef2] bg-[#f8fbfc] p-6 transition hover:-translate-y-1 hover:border-[#afdce5] hover:shadow-[0_14px_32px_rgba(12,61,76,0.08)]"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#e4f5f8] text-[#026381]">
                    <Icon size={23} />
                  </span>
                  <h3 className="mt-5 text-lg font-extrabold text-[#0C3D4C]">{card.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{card.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Credit Score Ranges Explained */}
      <section className="bg-[#f4fafb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Score Guide
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Understand your credit score range
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Most Indian credit bureaus score profiles between 300 and 900. Here is how lenders
              generally read each band.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { range: "300 – 579", label: "Needs Work", color: "bg-rose-50 text-rose-700 border-rose-200", desc: "Approval can be challenging; focus on clearing dues and timely repayments." },
              { range: "580 – 669", label: "Fair", color: "bg-amber-50 text-amber-700 border-amber-200", desc: "Some lenders may approve with stricter terms or smaller limits." },
              { range: "670 – 749", label: "Good", color: "bg-sky-50 text-sky-700 border-sky-200", desc: "Strong eligibility for most personal, auto, and retail credit options." },
              { range: "750 – 900", label: "Excellent", color: "bg-emerald-50 text-emerald-700 border-emerald-200", desc: "Highest approval confidence and competitive interest-rate offers." },
            ].map((band, idx) => (
              <motion.article
                key={band.range}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-[0_8px_24px_rgba(12,61,76,0.05)] transition duration-300 hover:-translate-y-1.5 hover:border-[#8dcbd8] hover:shadow-[0_18px_36px_rgba(12,61,76,0.12)]"
              >
                <span className={`inline-block rounded-full border px-3 py-1 text-xs font-extrabold ${band.color}`}>
                  {band.label}
                </span>
                <p className="mt-4 text-2xl font-extrabold text-[#0C3D4C]">{band.range}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{band.desc}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Key Factors That Impact Your Score */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Score Breakdown
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              5 factors that shape your credit score
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { icon: Clock, title: "Payment History", weight: "High Impact", desc: "Paying EMIs and credit card bills on time is the single biggest driver." },
              { icon: CreditCard, title: "Credit Utilization", weight: "High Impact", desc: "Keeping card usage under 30% of your total limit signals healthy control." },
              { icon: TrendingUp, title: "Credit Age", weight: "Medium Impact", desc: "Longer-running accounts with clean records strengthen your profile." },
              { icon: Layers, title: "Credit Mix", weight: "Low–Med Impact", desc: "A balanced mix of secured and unsecured credit supports stability." },
              { icon: Search, title: "Hard Enquiries", weight: "Low Impact", desc: "Applying for too many loans in a short span can temporarily dip scores." },
            ].map(({ icon: Icon, title, weight, desc }, idx) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.38, delay: idx * 0.06 }}
                className="group rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-5 transition duration-300 hover:-translate-y-1.5 hover:border-[#8dcbd8] hover:bg-white hover:shadow-[0_14px_30px_rgba(12,61,76,0.1)]"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#e4f5f8] text-[#026381] transition group-hover:bg-[#026381] group-hover:text-white">
                  <Icon size={20} />
                </span>
                <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-[#0289ad]">
                  {weight}
                </p>
                <h3 className="mt-1 text-base font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-xs leading-5 text-slate-600">{desc}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Practical Tips & CTA */}
      <section className="bg-[#0C3D4C] px-4 py-14 text-white sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9de4ef]">
                Smart Habits
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                How to improve your credit score steadily
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  "Set auto-pay reminders for every EMI & card due date",
                  "Keep credit card balances below 30% of available limit",
                  "Avoid submitting multiple loan applications together",
                  "Review your report regularly for errors or unknown accounts",
                ].map((tip) => (
                  <li
                    key={tip}
                    className="flex items-start gap-2.5 rounded-xl border border-white/15 bg-white/[0.07] p-4 text-sm text-white/90"
                  >
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#91d05a]" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[24px] border border-white/15 bg-white/10 p-7 backdrop-blur-sm">
              <h3 className="text-xl font-extrabold">Ready to plan your next loan?</h3>
              <p className="mt-2 text-sm leading-6 text-white/80">
                Compare loan options and estimate your monthly EMI before you apply.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/loan"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0C3D4C] transition hover:bg-[#e9f7f9]"
                >
                  Explore Loans <ArrowRight size={16} />
                </Link>
                <Link
                  href="/loan-emi-calculator"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  EMI Calculator
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-y border-[#dededb] bg-[#EEF4F8] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Help &amp; Clarity
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Free Credit Score FAQs
            </h2>
          </div>
          <div className="mt-9 divide-y divide-[#dededb] border-y border-[#dededb]">
            {[
              {
                q: "Does checking my own credit score lower it?",
                a: "No. Checking your own score is a soft enquiry and does not impact your credit score.",
              },
              {
                q: "Is the finUnique credit score check free?",
                a: "Yes, checking your credit score through finUnique is free with no hidden charges.",
              },
              {
                q: "How often is my credit score updated?",
                a: "Credit bureaus typically update scores every 30 to 45 days as lenders report repayment data.",
              },
              {
                q: "Is my personal data safe?",
                a: "Yes. Your details are processed through encrypted verification channels and never sold to third parties.",
              },
              {
                q: "How do I understand the factors affecting my credit score?",
                a: "Review repayment history, credit utilization, credit type, credit age, and recent credit enquiries shown in your credit report.",
              },
              {
                q: "How can I improve my credit score?",
                a: "Pay dues on time, keep credit utilization low, avoid unnecessary enquiries, and review your credit report for errors.",
              },
            ].map((faq) => (
              <details
                key={faq.q}
                className="group px-1 open:bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-left text-base font-bold text-[#102b3f]">
                  {faq.q}
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#c9b88d] text-lg text-[#75612f] group-open:bg-[#75612f] group-open:text-white">+</span>
                </summary>
                <p className="pb-6 pr-10 text-sm leading-7 text-[#53616b]">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
