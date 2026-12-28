"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock3,
  FileSpreadsheet,
  Headphones,
  Minus,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  Wallet,
  XCircle,
} from "lucide-react";
import styles from "./AccountHubGuide.module.css";

const serviceTabs = [
  {
    id: "profile",
    label: "Profile & Security",
    eyebrow: "Identity & Access",
    title: "Keep Your Identity, Email & Mobile Verified",
    text: "Your Account Hub stores your legal name, registered mobile number, email address, and business location. Security-sensitive edits require OTP or verification confirmation so your account stays protected against unauthorised changes.",
    bullets: [
      "Update registered email and mobile number securely.",
      "Review business billing and GST address details.",
      "Keep contact info accurate so OTPs and alerts reach you.",
    ],
    image: "/account-hub/tab-profile-security.jpg",
    imageAlt: "Business users verifying account profile and security details on a laptop",
    icon: UserCheck,
  },
  {
    id: "balance",
    label: "Balance & Settlements",
    eyebrow: "Activity Snapshot",
    title: "Monitor Balances, Activity & Settlement Summaries",
    text: "View a clear snapshot of your current balances, recent payment activity, and partner settlement summaries in one place. Cross-check settled amounts and payout timestamps quickly during daily or monthly closing.",
    bullets: [
      "Track incoming and outgoing activity at a glance.",
      "Inspect settlement status and clearing timelines.",
      "Verify records directly instead of relying on screenshots.",
    ],
    image: "/account-hub/tab-balance-settlements.jpg",
    imageAlt: "Team reviewing balance activity and settlement statements across laptops",
    icon: Wallet,
  },
  {
    id: "invoices",
    label: "Invoices & Tax Docs",
    eyebrow: "Accounting Ready",
    title: "Download Invoices & GST Billing Summaries",
    text: "Access organised historical invoices and billing summaries whenever you need them for accounting, audits, or GST filing. Accurate business details ensure every newly issued invoice carries the right tax information.",
    bullets: [
      "Download past payment receipts and billing summaries.",
      "Maintain GST-ready records for monthly bookkeeping.",
      "Keep historical tax documents organised in one hub.",
    ],
    image: "/account-hub/tab-invoices-tax.jpg",
    imageAlt: "Tax documents and calculator used for GST billing and invoice review",
    icon: FileSpreadsheet,
  },
  {
    id: "disputes",
    label: "Disputes & Support",
    eyebrow: "Transparent Resolution",
    title: "Track Transaction Disputes & Resolution Updates",
    text: "Monitor any raised transaction disputes, chargebacks, or support tickets transparently. Share requested invoices or proof through authorised channels and follow progress until each case is resolved.",
    bullets: [
      "Check live status of open disputes and tickets.",
      "Upload supporting documents when requested.",
      "Resolve mismatches before closing monthly books.",
    ],
    image: "/account-hub/tab-disputes-support.jpg",
    imageAlt: "Support specialists investigating and resolving transaction queries together",
    icon: ShieldAlert,
  },
];

const comparisonRows = [
  { feature: "Browse services & guides", basic: true, verified: true },
  { feature: "Higher transaction & payout limits", basic: false, verified: true },
  { feature: "Settlement & partner eligibility", basic: "Limited", verified: "Eligible partners" },
  { feature: "Dispute & compliance readiness", basic: "May need KYC first", verified: "Streamlined" },
  { feature: "Invoice & tax document access", basic: "Basic receipts", verified: "Full GST-ready records" },
];

const userGroups = [
  {
    badge: "Individual Users",
    title: "Simple Control Over Everyday Account Details",
    text: "Keep your mobile number and email updated, check verification status at a glance, and download past payment receipts whenever you need proof of payment.",
    image: "/account-hub/group-individual-users.jpg",
    imageAlt: "Professionals discussing account settings and everyday financial updates",
  },
  {
    badge: "Retailers & Partners",
    title: "Stay Ready for Settlements & Payouts",
    text: "Monitor settlement summaries, KYC status, and dispute updates from a single organised workspace—helping you spot pending items before they delay payouts.",
    image: "/account-hub/group-retailers-partners.jpg",
    imageAlt: "Retailer managing orders and settlements on a modern tablet terminal",
  },
  {
    badge: "Business Finance Teams",
    title: "Clean Monthly Closing & GST Records",
    text: "Download GST-ready invoices, verify business billing addresses, and track reconciliation mismatches cleanly without chasing scattered email threads.",
    image: "/account-hub/group-finance-teams.jpg",
    imageAlt: "Finance team collaborating around laptops on monthly closing and GST records",
  },
];

const checkupSteps = [
  {
    step: "01",
    title: "Review Profile & Contact Info",
    text: "Confirm your registered email and mobile number are current so OTPs and security alerts reach you immediately.",
  },
  {
    step: "02",
    title: "Check KYC & Business Status",
    text: "Verify there are no pending document requests, mismatches, or expiring compliance items on your account.",
  },
  {
    step: "03",
    title: "Download Monthly Invoices",
    text: "Save statements, receipts, and GST-ready invoices promptly for accounting and tax filings.",
  },
  {
    step: "04",
    title: "Inspect Open Disputes",
    text: "Follow up on any pending tickets or reconciliation mismatches before closing your monthly books.",
  },
];

const securityHabits = [
  "Use a strong, unique password for finUnique—avoid reusing passwords from email or social media.",
  "Always log out fully after using a shared laptop, shop PC, or borrowed mobile phone.",
  "Review login and transaction alerts promptly; contact support if you spot unfamiliar activity.",
  "Never share OTPs, MPINs, or session links with anyone claiming to help with KYC upgrades.",
  "Keep GST and business billing details updated so new invoices carry accurate tax information.",
];

const faqs = [
  [
    "How do I update my registered mobile number or email?",
    "Open Profile settings to request updates. Security-sensitive changes typically require OTP or verification confirmation to protect your account.",
  ],
  [
    "Where can I find past invoices and settlement summaries?",
    "Check the Invoices and Settlements sections inside your Account hub to view or download available historical records.",
  ],
  [
    "What if I notice an unauthorised transaction?",
    "Change your password immediately, contact finUnique support with the transaction reference, and alert your bank or payment provider.",
  ],
  [
    "Why are some features restricted on my account?",
    "Certain financial, payout, or partner services require completed KYC verification, partner activation, or specific account roles.",
  ],
  [
    "How do I track a dispute I raised?",
    "Open the Disputes section in your Account hub to inspect status updates and share any requested supporting documents.",
  ],
  [
    "Should I keep my GST or business billing address updated?",
    "Yes. Keeping billing info current ensures newly issued invoices carry accurate tax details for accounting and reconciliation.",
  ],
  [
    "Can I use one account across desktop and mobile?",
    "Yes. Sign in with your registered credentials to access consistent profile, activity history, and invoice records on either device.",
  ],
  [
    "What should I do before handing over a shared shop computer?",
    "Always sign out completely from your finUnique session and avoid saving account passwords in public browser autofill.",
  ],
];

export default function AccountHubGuide() {
  const [activeTab, setActiveTab] = useState(0);
  const current = serviceTabs[activeTab];
  const ActiveIcon = current.icon;

  return (
    <div className="bg-[#f4f8fa] pb-16">
      {/* 1. Light Asymmetric Account Hub Hero */}
      <section className={`${styles.heroSurface} border-b border-[#dcebed]`}>
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#cce4ea] bg-white px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[#026381] shadow-sm">
              <UserCheck size={14} aria-hidden="true" />
              Account &amp; Settings Hub
            </span>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#0f172a] sm:text-5xl">
              Manage Your Profile, Balance, Disputes &amp; Preferences
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              Your Account workspace brings together profile settings, KYC verification status,
              balance summaries, settlement records, GST-ready invoices, and dispute tracking—built
              to keep personal and business accounts accurate and secure.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#explore-account-services"
                className="inline-flex items-center gap-2 rounded-xl bg-[#026381] px-6 py-3 text-sm font-extrabold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#0C3D4C]"
              >
                Explore Account Hub
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <Link
                href="/profile"
                className="inline-flex items-center gap-2 rounded-xl border border-[#b9d9e2] bg-white px-6 py-3 text-sm font-bold text-[#0C3D4C] transition hover:border-[#026381] hover:bg-[#f0f9fb]"
              >
                Open Profile Settings
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {["KYC Verification", "Invoices & GST", "Settlement Records", "Dispute Tracking"].map(
                (item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#e4f3f7] px-3.5 py-1.5 text-xs font-bold text-[#0C3D4C]"
                  >
                    <CheckCircle2 size={13} className="text-[#0289ad]" aria-hidden="true" />
                    {item}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="relative rounded-3xl border border-[#d7e8ec] bg-white p-5 shadow-[0_24px_60px_rgba(12,61,76,0.12)]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#072933]">
                <Image
                  src="/account-hub/hero-account-overview.jpg"
                  alt="Account activity dashboard and analytics overview on a laptop screen"
                  fill
                  sizes="(max-width: 1024px) 85vw, 420px"
                  className="object-cover"
                  priority
                />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                  <p className="font-bold text-emerald-800">Profile Status</p>
                  <p className="mt-0.5 text-emerald-700">OTP-Protected Edits</p>
                </div>
                <div className="rounded-xl border border-[#d7e8ec] bg-[#f7fbfc] p-3">
                  <p className="font-bold text-[#0C3D4C]">Monthly Records</p>
                  <p className="mt-0.5 text-slate-600">Downloadable Invoices</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl space-y-14 px-4 pt-14 sm:px-6 lg:px-8">
        {/* 2. Explore Account Services (Interactive Tabbed Workspace) */}
        <section
          id="explore-account-services"
          className="scroll-mt-24 rounded-3xl border border-[#d7e8ec] bg-white p-6 shadow-sm sm:p-10"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Explore Account Services
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0f172a] sm:text-3xl">
              Everything Inside Your Account Workspace
            </h2>
          </div>

          <div className="mt-6 flex flex-wrap gap-2 border-b border-[#e3eef1] pb-4">
            {serviceTabs.map((tab, index) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={activeTab === index}
                  onClick={() => setActiveTab(index)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition ${
                    activeTab === index
                      ? "bg-[#0f172a] text-white shadow-sm"
                      : "bg-[#f1f7f9] text-[#0C3D4C] hover:bg-[#e1eff3]"
                  }`}
                >
                  <Icon size={15} aria-hidden="true" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            key={current.id}
            aria-live="polite"
            className={`${styles.fadeRise} mt-8 grid items-center gap-8 lg:grid-cols-2`}
          >
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[#026381]">
                <ActiveIcon size={14} aria-hidden="true" />
                {current.eyebrow}
              </span>
              <h3 className="mt-2 text-2xl font-extrabold text-[#0f172a]">{current.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{current.text}</p>

              <ul className="mt-5 space-y-3">
                {current.bullets.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-[#65ae31]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#dcebed] bg-[#f4f9fb]">
              <Image
                src={current.image}
                alt={current.imageAlt}
                fill
                sizes="(max-width: 1024px) 90vw, 540px"
                className={
                  current.image.endsWith(".png") ? "object-contain p-5" : "object-cover"
                }
              />
            </div>
          </div>
        </section>

        {/* 3. Basic vs Verified (KYC) Account Matrix */}
        <section className="overflow-hidden rounded-3xl border border-[#d7e8ec] bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-3 bg-[#0f172a] px-6 py-7 text-white sm:flex-row sm:items-end sm:px-10">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-teal-300">
                Account Verification Tiers
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold">
                Basic Account vs Verified (KYC) Account
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-5 text-slate-300">
              Completing KYC verification unlocks higher eligible limits, smoother settlements, and
              full invoice records.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-[#f3f9fb] text-xs uppercase tracking-wider text-[#0C3D4C]">
                <tr>
                  <th className="px-6 py-4 font-bold sm:px-10">Capability</th>
                  <th className="px-6 py-4 font-bold">Basic / Unverified</th>
                  <th className="px-6 py-4 font-bold text-[#026381]">Verified (KYC Complete)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6f0f2]">
                {comparisonRows.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#f9fcfd]">
                    <td className="px-6 py-4 font-bold text-[#0f172a] sm:px-10">{row.feature}</td>
                    <td className="px-6 py-4 text-slate-600">
                      {row.basic === true ? (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                          <CheckCircle2 size={15} aria-hidden="true" /> Yes
                        </span>
                      ) : row.basic === false ? (
                        <span className="inline-flex items-center gap-1.5 text-slate-400">
                          <Minus size={15} aria-hidden="true" /> No
                        </span>
                      ) : (
                        row.basic
                      )}
                    </td>
                    <td className="px-6 py-4 font-semibold text-[#026381]">
                      {row.verified === true ? (
                        <span className="inline-flex items-center gap-1.5 text-emerald-700">
                          <CheckCircle2 size={15} aria-hidden="true" /> Yes
                        </span>
                      ) : (
                        row.verified
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. Alternating Magazine Rows (Who Benefits) */}
        <section className="space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Built For Every User
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0f172a] sm:text-3xl">
              How Account Tools Serve You
            </h2>
          </div>

          <div className="space-y-6">
            {userGroups.map((group, index) => (
              <div
                key={group.badge}
                className="grid items-center gap-6 overflow-hidden rounded-3xl border border-[#d7e8ec] bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-2"
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <span className="inline-block rounded-full bg-[#e4f3f7] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#026381]">
                    {group.badge}
                  </span>
                  <h3 className="mt-3 text-xl font-extrabold text-[#0f172a] sm:text-2xl">
                    {group.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{group.text}</p>
                </div>

                <div
                  className={`relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#f1f8fa] ${
                    index % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <Image
                    src={group.image}
                    alt={group.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 90vw, 520px"
                    className={
                      group.image.endsWith(".png") ? "object-contain p-4" : "object-cover"
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Vertical Monthly Account Checkup Timeline */}
        <section className="grid items-center gap-10 rounded-3xl border border-[#d7e8ec] bg-[#eef8fa] p-6 shadow-sm sm:p-10 lg:grid-cols-[0.92fr_1.08fr]">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Monthly Routine
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0f172a] sm:text-3xl">
              Recommended Monthly Account Checkup
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              A quick four-step check keeps contact details current, documents ready, and books
              balanced every month.
            </p>

            <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-2xl border border-white bg-white shadow-md">
              <Image
                src="/account-hub/monthly-checkup.jpg"
                alt="Business owner reviewing monthly account records and notes at the counter"
                fill
                sizes="(max-width: 1024px) 90vw, 440px"
                className="object-cover"
              />
            </div>
          </div>

          <ol className="relative space-y-5 border-l-2 border-[#b9dce5] pl-7">
            {checkupSteps.map((item) => (
              <li key={item.step} className="relative">
                <span className="absolute -left-[39px] flex h-7 w-7 items-center justify-center rounded-full bg-[#026381] text-[11px] font-black text-white shadow">
                  {item.step}
                </span>
                <div className="rounded-2xl border border-white bg-white p-5 shadow-sm">
                  <h3 className="text-base font-extrabold text-[#0f172a]">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 6. Verification Statuses & Security Habits Split */}
        <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-3xl bg-[#0f172a] p-6 text-white shadow-sm sm:p-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-teal-300">
              Documents &amp; Verification
            </p>
            <h2 className="mt-2 text-2xl font-extrabold">Account Verification Statuses</h2>

            <div className="mt-6 space-y-3">
              {[
                {
                  title: "Verified",
                  text: "Profile and KYC records are verified, enabling full eligible service and settlement access.",
                  icon: CheckCircle2,
                  color: "text-emerald-300",
                },
                {
                  title: "Pending Review",
                  text: "A verification update or contact change is awaiting OTP or document review.",
                  icon: Clock3,
                  color: "text-amber-300",
                },
                {
                  title: "Action Needed",
                  text: "Document mismatch or incomplete field found—update details carefully and resubmit.",
                  icon: XCircle,
                  color: "text-rose-300",
                },
              ].map(({ title, text, icon: Icon, color }) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <div className="flex items-center gap-2">
                    <Icon size={17} className={color} aria-hidden="true" />
                    <h3 className="text-sm font-extrabold">{title}</h3>
                  </div>
                  <p className="mt-1.5 text-xs leading-5 text-slate-300">{text}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/kyc-policy"
                className="rounded-xl bg-white px-4 py-2.5 text-xs font-extrabold text-[#0f172a] hover:bg-teal-50"
              >
                KYC Policy
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/10"
              >
                <Headphones size={13} aria-hidden="true" />
                Contact Support
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-[#d7e8ec] bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-2 text-[#026381]">
              <ShieldCheck size={18} aria-hidden="true" />
              <span className="text-xs font-extrabold uppercase tracking-[0.18em]">
                Stay Protected
              </span>
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0f172a]">
              Essential Account Security Habits
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Protect your credentials, OTPs, and business records with these simple everyday
              practices.
            </p>

            <ul className="mt-6 space-y-3">
              {securityHabits.map((habit) => (
                <li
                  key={habit}
                  className="flex items-start gap-3 rounded-xl border border-[#e3eef1] bg-[#f8fbfc] p-4 text-sm leading-6 text-slate-700"
                >
                  <CheckCircle2
                    size={17}
                    className="mt-0.5 shrink-0 text-[#65ae31]"
                    aria-hidden="true"
                  />
                  <span>{habit}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 7. Connected Account Modules (Animated Quick-Jump Strip) */}
        <section className="rounded-3xl border border-[#d7e8ec] bg-white p-6 shadow-sm sm:p-10">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Connected Services
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0f172a] sm:text-3xl">
                Jump Directly to Related Account Tools
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-5 text-slate-500">
              Navigate seamlessly between your account records, collections, alerts, and support.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Collections",
                desc: "Manage QR codes, collect orders, and bank settlement preferences.",
                href: "/collections",
                tag: "Inbound",
              },
              {
                title: "Wallet & Statements",
                desc: "Review wallet balance, recent credits, debits, and transaction logs.",
                href: "/wallet",
                tag: "Balance",
              },
              {
                title: "Notifications",
                desc: "Track real-time payment, payout, KYC, and security alerts.",
                href: "/notifications",
                tag: "Alerts",
              },
              {
                title: "Support & Disputes",
                desc: "Reach authorised support for mismatches, refunds, or account queries.",
                href: "/contact",
                tag: "Help",
              },
            ].map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className={`${styles.cardLift} group flex flex-col justify-between rounded-2xl border border-[#dcebed] bg-[#f8fbfc] p-5 hover:border-[#0289ad] hover:bg-white`}
              >
                <div>
                  <span className="inline-block rounded-full bg-[#dff3f7] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#026381]">
                    {item.tag}
                  </span>
                  <h3 className="mt-3 text-base font-extrabold text-[#0f172a] group-hover:text-[#026381]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-slate-600">{item.desc}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0289ad] group-hover:text-[#026381]">
                  Open section
                  <ArrowRight
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 8. Audit-Ready Documents & Privacy Promise */}
        <section className="grid items-center gap-8 rounded-3xl border border-[#d7e8ec] bg-[#0f172a] p-6 text-white shadow-sm sm:p-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-teal-300">
              Records &amp; Compliance
            </p>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Audit-Ready Invoices &amp; Clear Data Control
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              Keep your business accounting clean with structured downloads for monthly statements,
              GST invoices, and settlement summaries—all protected behind verified account access.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                ["Monthly Statements", "Structured records ready for reconciliation"],
                ["GST-Ready Invoices", "Accurate tax details tied to billing profile"],
                ["Dispute Logs", "Clear reference trail for open queries"],
                ["OTP Protection", "Extra check on sensitive profile changes"],
              ].map(([title, desc]) => (
                <div
                  key={title}
                  className={`${styles.cardLift} rounded-xl border border-white/10 bg-white/[0.06] p-4`}
                >
                  <p className="text-sm font-extrabold text-white">{title}</p>
                  <p className="mt-1 text-xs text-slate-300">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={`${styles.floatGentle} relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-2xl`}>
            <Image
              src="/account-hub/account-compliance.jpg"
              alt="Reviewing and signing account verification and compliance documents"
              fill
              sizes="(max-width: 1024px) 90vw, 480px"
              className="object-cover"
            />
          </div>
        </section>

        {/* 9. Frequently Asked Questions — ONLY ONCE, at the very bottom */}
        <section
          id="account-faq"
          className="rounded-3xl border border-[#d7e8ec] bg-white p-6 shadow-sm sm:p-10"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Helpful Answers ({faqs.length})
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0f172a] sm:text-3xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-6 grid gap-3">
            {faqs.map(([question, answer]) => (
              <details
                key={question}
                className="group rounded-2xl border border-[#dcebed] bg-[#f8fbfc] px-5 py-4 transition open:border-[#0289ad] open:bg-white open:shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold text-[#0f172a] sm:text-base">
                  <span>{question}</span>
                  <ChevronDown
                    size={18}
                    className="shrink-0 text-[#0289ad] transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-sm leading-6 text-slate-600">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
