"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Building2,
  CheckCircle2,
  Clock3,
  FileText,
  Fingerprint,
  Home,
  Lock,
  Receipt,
  ShieldCheck,
  Store,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";
import AepsScrollProgress from "./AepsScrollProgress";
import AepsFaqs from "./AepsFaq";
import styles from "./AepsExperience.module.css";

const aepsSteps = [
  {
    step: "01",
    title: "Agent Selects Service",
    text: "Visit an authorised Finunique AEPS point and choose cash withdrawal, balance enquiry, or mini statement.",
  },
  {
    step: "02",
    title: "Customer Shares Aadhaar",
    text: "Provide your Aadhaar number and select your Aadhaar-linked bank name for the request.",
  },
  {
    step: "03",
    title: "Biometric Is Verified",
    text: "Place your finger on the registered biometric scanner to authenticate securely.",
  },
  {
    step: "04",
    title: "Bank Processes Request",
    text: "The encrypted request is routed through the banking network with live status visibility.",
  },
  {
    step: "05",
    title: "Receipt Is Generated",
    text: "Receive instant confirmation and a transaction receipt with a clear reference ID.",
  },
];

const coreServices = [
  {
    tag: "Withdrawal",
    title: "Cash Withdrawal",
    text: "Withdraw cash from an Aadhaar-linked bank account at an authorised agent point without carrying a debit card.",
    icon: Banknote,
  },
  {
    tag: "Instant Check",
    title: "Balance Enquiry",
    text: "Check the available balance in your Aadhaar-linked bank account instantly before spending or withdrawing.",
    icon: FileText,
  },
  {
    tag: "Recent Activity",
    title: "Mini Statement",
    text: "View recent bank transactions with dates and amounts to confirm credits and everyday activity.",
    icon: Receipt,
  },
  {
    tag: "Reporting",
    title: "Real-Time Agent Reports",
    text: "Operators track every request and status update live with downloadable transaction reports.",
    icon: TrendingUp,
  },
];

const benefits = [
  {
    title: "No Debit Card Required",
    text: "Customers only need their Aadhaar-linked bank account and biometric verification at the agent point.",
    icon: Fingerprint,
  },
  {
    title: "Banking Close to Home",
    text: "Brings everyday cash and enquiry services into neighbourhoods, villages, and semi-urban outlets.",
    icon: Home,
  },
  {
    title: "Simple Guided Journeys",
    text: "Clear step-by-step workflows help both first-time users and busy retail operators complete requests smoothly.",
    icon: Clock3,
  },
  {
    title: "Financial Inclusion",
    text: "Expands dependable access to essential banking services where full bank branches are far away.",
    icon: Users,
  },
];

const securityPractices = [
  "Transact only at authorised Finunique AEPS agent points.",
  "Always verify the amount and bank name before placing your finger on the scanner.",
  "Biometric data is captured for authentication only—never stored by the agent.",
  "Keep your transaction receipt and check your bank SMS for confirmation.",
  "Never share OTPs or personal credentials with anyone claiming to assist with a request.",
];

const whyFinunique = [
  {
    num: "01",
    title: "API-Ready Integration",
    text: "Built to fit smoothly into existing workflows so teams can add Aadhaar-enabled banking reliably.",
  },
  {
    num: "02",
    title: "Live Transaction Visibility",
    text: "Monitor every request's real-time status from initiation through bank confirmation.",
  },
  {
    num: "03",
    title: "Responsive Dashboard",
    text: "Manage daily operations cleanly across desktop, tablet, and mobile screens.",
  },
  {
    num: "04",
    title: "Downloadable Reports",
    text: "Export organised transaction logs to simplify reconciliation and record-keeping.",
  },
];

const aepsFaqs = [
  {
    question: "What is the AEPS solution used for?",
    answer:
      "AEPS (Aadhaar Enabled Payment System) lets customers withdraw cash, check balances, and get mini statements using Aadhaar authentication at an authorised agent point.",
  },
  {
    question: "Can AEPS integrate with our existing platform?",
    answer:
      "Yes. The Finunique AEPS platform is built for ready integration so teams can add Aadhaar-enabled banking into their current workflows.",
  },
  {
    question: "How do we monitor AEPS transactions?",
    answer:
      "Operators get real-time visibility into every request with clear status tracking and downloadable transaction reports.",
  },
  {
    question: "How do we get started with AEPS?",
    answer:
      "Onboarding is done through Finunique support. Complete the required verification and setup, then begin offering AEPS services.",
  },
  {
    question: "Do customers need a debit card or PIN for AEPS?",
    answer:
      "No. Customers use their Aadhaar number, select their Aadhaar-linked bank, and authenticate with biometric fingerprint verification.",
  },
  {
    question: "Is AEPS safe to use at an agent point?",
    answer:
      "Yes. Transactions use encrypted Aadhaar biometric authentication, authorised agents, and provide an instant confirmation receipt.",
  },
];

export default function AepsExperience() {
  return (
    <div className="bg-[#f4f7f5] pb-16">
      <AepsScrollProgress />

      {/* 1. AEPS Hero Section — Warm Ivory & Forest Emerald */}
      <section className={`${styles.heroSurface} border-b border-[#dce7e2]`}>
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pb-20 lg:pt-10">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#064e3b] transition hover:text-[#0f766e]"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Back to Home
          </Link>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
            <div className={styles.fadeInUp}>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[#064e3b] shadow-sm">
                <Fingerprint size={14} className="text-[#0f766e]" aria-hidden="true" />
                Aadhaar-Enabled Banking Access
              </span>

              <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#062c22] sm:text-5xl">
                Bring Essential Banking Closer with AEPS
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                Offer Aadhaar-based cash withdrawal, balance enquiry, and mini statement services
                through a secure, real-time agent platform designed for everyday banking access.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#how-aeps-works"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#064e3b] px-6 py-3 text-sm font-extrabold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#0f766e]"
                >
                  Explore How AEPS Works
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#b7d4c9] bg-white px-6 py-3 text-sm font-bold text-[#064e3b] transition hover:border-[#064e3b]"
                >
                  Get Onboarded
                </Link>
              </div>

              <div className="mt-8 grid max-w-xl grid-cols-2 gap-3 border-t border-[#d8e6df] pt-6 sm:grid-cols-4">
                {[
                  ["API", "Ready integration"],
                  ["24/7", "Service access"],
                  ["Live", "Status tracking"],
                  ["Secure", "Biometric flow"],
                ].map(([val, label]) => (
                  <div key={val}>
                    <p className="text-lg font-black text-[#064e3b]">{val}</p>
                    <p className="text-[11px] font-semibold text-slate-500">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-lg">
              <div
                className={`${styles.floatSlow} overflow-hidden rounded-3xl border border-[#d6e5de] bg-white p-3 shadow-[0_24px_55px_rgba(6,78,59,0.12)]`}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#f7faf8]">
                  <Image
                    src="/aeps/custom/aeps-hero.jpg"
                    alt="Biometric fingerprint scanner connected to tablet showing AEPS banking confirmation"
                    fill
                    sizes="(max-width: 1024px) 90vw, 520px"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl space-y-14 px-4 pt-14 sm:px-6 lg:px-8">
        {/* 2. What is AEPS? — Editorial Photo Split */}
        <section className="grid items-center gap-10 rounded-3xl border border-[#d8e5df] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#d8e5df] shadow-md">
            <Image
              src="/aeps/custom/aeps-inclusion.jpg"
              alt="Customer completing an Aadhaar-enabled fingerprint banking transaction at a neighbourhood center"
              fill
              sizes="(max-width: 1024px) 90vw, 540px"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>

          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0f766e]">
              Simple Explanation
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#062c22] sm:text-3xl">
              What is AEPS?
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              The Aadhaar Enabled Payment System (AEPS) lets customers access essential banking
              services—cash withdrawal, balance enquiry, and mini statements—using Aadhaar
              authentication and biometric verification at an authorised agent point.
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              It expands financial inclusion in neighbourhoods, semi-urban towns, and rural areas
              while giving operators real-time visibility into every transaction request.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#064e3b]">
                  For End Users
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Simple guided journeys, cardless access, and transparent transaction status.
                </p>
              </div>
              <div className="rounded-xl border border-[#d8e5df] bg-[#f5faf7] p-4">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#0f766e]">
                  For Businesses
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Clear operations, live agent reports, and scalable service delivery.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. How AEPS Works — Horizontal Numbered Flow */}
        <section
          id="how-aeps-works"
          className="scroll-mt-24 rounded-3xl bg-[#064e3b] p-6 text-white shadow-sm sm:p-10"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-amber-300">
              Step-by-Step Journey
            </p>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">How AEPS Works</h2>
            <p className="mt-2 text-sm text-emerald-50/80">
              Five clear steps from selecting a service at an authorised outlet to receiving an
              instant transaction receipt.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {aepsSteps.map((item) => (
              <article
                key={item.step}
                className={`${styles.lift} rounded-2xl border border-white/12 bg-white/[0.08] p-5`}
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400 text-xs font-black text-[#062c22]">
                  {item.step}
                </span>
                <h3 className="mt-4 text-sm font-extrabold leading-snug">{item.title}</h3>
                <p className="mt-2 text-xs leading-5 text-emerald-50/80">{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 4. AEPS Services & Features */}
        <section className="rounded-3xl border border-[#d8e5df] bg-white p-6 shadow-sm sm:p-10">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0f766e]">
              Core Capabilities
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#062c22] sm:text-3xl">
              AEPS Services &amp; Features
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {coreServices.map(({ tag, title, text, icon: Icon }) => (
              <article
                key={title}
                className={`${styles.lift} flex flex-col justify-between rounded-2xl border border-[#dce7e2] bg-[#f7faf8] p-5 hover:border-[#0f766e] hover:bg-white`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#dff2ec] text-[#064e3b]">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0f766e]">
                      {tag}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-extrabold text-[#062c22]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 5. Aadhaar-Based Biometric Authentication — Split Visual */}
        <section className="grid items-center gap-10 rounded-3xl border border-[#d8e5df] bg-[#edf6f2] p-6 shadow-sm sm:p-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0f766e]">
              Authentication Process
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#062c22] sm:text-3xl">
              Aadhaar-Based Biometric Verification
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Instead of relying on a physical card or remembering a PIN, AEPS verifies the
              customer directly through their Aadhaar number and live fingerprint scan on a
              compatible biometric device.
            </p>
            <ul className="mt-5 space-y-3 text-sm text-slate-700">
              {[
                "Customer chooses their Aadhaar-linked bank name before verification.",
                "Biometric fingerprint scan confirms identity directly through secure banking rails.",
                "Live status updates confirm completion immediately with a receipt reference.",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={17}
                    className="mt-0.5 shrink-0 text-[#0f766e]"
                    aria-hidden="true"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white bg-white p-6 shadow-md">
            <Image
              src="/aeps/aeps.png"
              alt="AePS - Aadhaar Enabled Payment System emblem"
              fill
              sizes="(max-width: 1024px) 90vw, 500px"
              className="object-contain p-6"
            />
          </div>
        </section>

        {/* 6. Benefits of AEPS */}
        <section className="rounded-3xl border border-[#d8e5df] bg-white p-6 shadow-sm sm:p-10">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0f766e]">
              Key Advantages
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#062c22] sm:text-3xl">
              Benefits of AEPS Banking
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ title, text, icon: Icon }) => (
              <div
                key={title}
                className={`${styles.lift} rounded-2xl border border-[#dce7e2] bg-[#f7faf8] p-5`}
              >
                <Icon size={22} className="text-[#064e3b]" aria-hidden="true" />
                <h3 className="mt-3 text-base font-extrabold text-[#062c22]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. AEPS for Retailers & Business Partners */}
        <section className="grid items-center gap-10 rounded-3xl border border-[#d8e5df] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#d8e5df] shadow-md">
            <Image
              src="/aeps/aeps-retail.jpg"
              alt="Indian retail partner operating a tablet and biometric scanner for AEPS services"
              fill
              sizes="(max-width: 1024px) 90vw, 520px"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>

          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0f766e]">
              For Retailers &amp; Partners
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#062c22] sm:text-3xl">
              Expand Essential Banking From Your Outlet
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Banking correspondents, local shopkeepers, and financial inclusion networks can
              deliver dependable AEPS cash withdrawal and enquiry services right from their
              existing counter using Finunique&apos;s responsive agent platform.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                { icon: Store, label: "Neighbourhood service points" },
                { icon: Building2, label: "Banking correspondents" },
                { icon: UserCheck, label: "Guided operator workflow" },
                { icon: Lock, label: "Real-time reporting" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2.5 rounded-xl border border-[#dce7e2] bg-[#f7faf8] px-3.5 py-3 text-sm font-semibold text-[#062c22]"
                >
                  <Icon size={16} className="shrink-0 text-[#0f766e]" aria-hidden="true" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. AEPS Transaction Security */}
        <section className="grid items-center gap-10 rounded-3xl border border-[#d8e5df] bg-[#062c22] p-6 text-white shadow-sm sm:p-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-amber-300">
              Safety &amp; Verification
            </p>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              AEPS Transaction Security
            </h2>
            <p className="mt-3 text-sm leading-7 text-emerald-50/80">
              Responsible usage and biometric authentication help keep every customer transaction
              safe, traceable, and transparent.
            </p>

            <ul className="mt-6 space-y-3">
              {securityPractices.map((tip) => (
                <li
                  key={tip}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-3.5 text-sm leading-6 text-emerald-50/90"
                >
                  <ShieldCheck
                    size={17}
                    className="mt-0.5 shrink-0 text-emerald-300"
                    aria-hidden="true"
                  />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 bg-black shadow-xl">
            <Image
              src="/aeps/aeps-correspondent.jpg"
              alt="Biometric fingerprint scanner verification for AEPS transaction security"
              fill
              sizes="(max-width: 1024px) 90vw, 500px"
              className="object-cover"
            />
          </div>
        </section>

        {/* 9. Who Can Use AEPS? */}
        <section className="rounded-3xl border border-[#d8e5df] bg-white p-6 shadow-sm sm:p-10">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0f766e]">
                Eligibility
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#062c22] sm:text-3xl">
                Who Can Use AEPS Services?
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Any customer holding a bank account linked with Aadhaar can access basic AEPS
                services at an authorised agent point—no debit card is required.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                [
                  "For Customers",
                  "Active bank account linked with Aadhaar and live biometric verification.",
                ],
                [
                  "For Agents & Retailers",
                  "Authorised onboarding through Finunique support with required verification.",
                ],
              ].map(([title, text]) => (
                <div
                  key={title}
                  className="rounded-2xl border border-[#dce7e2] bg-[#f7faf8] p-5"
                >
                  <h3 className="text-base font-extrabold text-[#062c22]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 10. Why Choose Finunique for AEPS? */}
        <section className="rounded-3xl border border-[#d8e5df] bg-[#edf6f2] p-6 shadow-sm sm:p-10">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0f766e]">
              Platform Strengths
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#062c22] sm:text-3xl">
              Why Choose Finunique for AEPS?
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyFinunique.map((item) => (
              <div
                key={item.num}
                className={`${styles.lift} rounded-2xl border border-white bg-white p-5 shadow-sm`}
              >
                <span className="text-xs font-black tracking-[0.16em] text-[#d97706]">
                  {item.num}
                </span>
                <h3 className="mt-2.5 text-base font-extrabold text-[#062c22]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 11. Supported AEPS Use Cases (3-Column Visual Strip) */}
        <section className="rounded-3xl border border-[#d8e5df] bg-white p-6 shadow-sm sm:p-10">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0f766e]">
              Real-World Scenarios
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#062c22] sm:text-3xl">
              Everyday AEPS Use Cases
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                tag: "Rural Access",
                title: "Cash Without Long Branch Travel",
                text: "Customers in semi-urban and rural areas withdraw cash at nearby authorised outlets instead of travelling to distant bank branches.",
                image: "/aeps/aeps-inclusion.jpg",
                imageAlt: "Financial inclusion and rural AEPS banking access",
              },
              {
                tag: "Balance Check",
                title: "Instant Account Verification",
                text: "Check available balances and confirm incoming credits like salaries or transfers right before making everyday purchases.",
                image: "/aeps/aeps1.png",
                imageAlt: "Customer checking bank balance with AEPS",
              },
              {
                tag: "Mini Statement",
                title: "Track Recent Transactions",
                text: "Review the latest account entries with dates and amounts at the counter whenever you need a quick transaction summary.",
                image: "/aeps/aeps2.png",
                imageAlt: "Viewing recent mini statement entries via AEPS",
              },
            ].map((item) => (
              <article
                key={item.title}
                className={`${styles.lift} overflow-hidden rounded-2xl border border-[#dce7e2] bg-[#f7faf8]`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#edf6f2]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 90vw, 380px"
                    className={
                      item.image.endsWith(".png") ? "object-contain p-4" : "object-cover"
                    }
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#064e3b] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-100">
                    {item.tag}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-extrabold text-[#062c22]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 12. Agent Onboarding Readiness Split */}
        <section className="grid items-center gap-10 rounded-3xl border border-[#d8e5df] bg-[#edf6f2] p-6 shadow-sm sm:p-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0f766e]">
              Getting Started
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#062c22] sm:text-3xl">
              Simple Onboarding Checklist for Agents
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Prepare these basics before starting AEPS onboarding with Finunique support so setup
              stays smooth and quick.
            </p>
            <ul className="mt-5 space-y-3 text-sm text-slate-700">
              {[
                "Complete required KYC and outlet verification through Finunique support.",
                "Use a compatible biometric fingerprint scanner with your device.",
                "Ensure stable internet connectivity for real-time bank responses.",
                "Review operator guidelines on customer privacy and receipt issuance.",
              ].map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-2.5 rounded-xl border border-white bg-white p-3.5 shadow-sm"
                >
                  <CheckCircle2
                    size={17}
                    className="mt-0.5 shrink-0 text-[#0f766e]"
                    aria-hidden="true"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#064e3b] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0f766e]"
            >
              Start Onboarding
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white bg-white p-4 shadow-md">
            <Image
              src="/aeps/aeps-banner-vec.png"
              alt="AEPS agent onboarding and digital banking setup"
              fill
              sizes="(max-width: 1024px) 90vw, 500px"
              className="object-contain p-3"
            />
          </div>
        </section>

        {/* 13. AEPS vs ATM vs Bank Branch Matrix */}
        <section className="overflow-hidden rounded-3xl border border-[#d8e5df] bg-white shadow-sm">
          <div className="bg-[#064e3b] px-6 py-7 text-white sm:px-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-amber-300">
              Quick Comparison
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold sm:text-3xl">
              AEPS vs Regular ATM vs Bank Branch
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="bg-[#edf6f2] text-xs uppercase tracking-wider text-[#062c22]">
                <tr>
                  <th className="px-6 py-4 font-bold">Feature</th>
                  <th className="px-6 py-4 font-bold text-[#064e3b]">Finunique AEPS</th>
                  <th className="px-6 py-4 font-bold">Regular ATM</th>
                  <th className="px-6 py-4 font-bold">Bank Branch</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e3ece8]">
                {[
                  ["Authentication", "Aadhaar + Biometric", "Debit Card + PIN", "Passbook / ID / Form"],
                  ["Debit Card Needed?", "No", "Yes", "No"],
                  ["Cash Withdrawal", "Yes", "Yes", "Yes"],
                  ["Balance Enquiry", "Yes", "Yes", "Yes"],
                  ["Where Available", "Neighbourhood agent points", "ATM kiosks", "Branch locations"],
                ].map(([feature, aepsVal, atmVal, branchVal]) => (
                  <tr key={feature} className="hover:bg-[#f7faf8]">
                    <th scope="row" className="px-6 py-4 font-bold text-[#062c22]">
                      {feature}
                    </th>
                    <td className="px-6 py-4 font-semibold text-[#064e3b]">{aepsVal}</td>
                    <td className="px-6 py-4 text-slate-600">{atmVal}</td>
                    <td className="px-6 py-4 text-slate-600">{branchVal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 14. Frequently Asked Questions — ONLY ONCE at the very bottom */}
        <section
          id="aeps-faq"
          className="rounded-3xl border border-[#d8e5df] bg-[#F3F0F8] p-6 shadow-sm sm:p-10"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0f766e]">
              Helpful Answers ({aepsFaqs.length})
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#062c22] sm:text-3xl">
              Frequently Asked Questions About AEPS
            </h2>
          </div>
          <div className="mt-6">
            <AepsFaqs faqs={aepsFaqs} />
          </div>
        </section>
      </main>
    </div>
  );
}
