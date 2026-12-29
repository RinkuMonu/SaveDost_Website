"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "../ScrollReveal";
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  BellRing,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Eye,
  FileCheck2,
  Globe2,
  Headphones,
  Layers,
  Mail,
  MessageSquareText,
  ReceiptText,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wallet,
  Zap,
} from "lucide-react";
import styles from "./NotificationsHubGuide.module.css";

const alertCategories = [
  { id: "all", label: "All Alerts" },
  { id: "payments", label: "Payments" },
  { id: "payouts", label: "Payouts" },
  { id: "security", label: "Security" },
  { id: "reminders", label: "Reminders" },
];

const sampleAlerts = [
  {
    category: "payments",
    title: "Bill Payment Confirmed",
    time: "Just now",
    priority: "Operational",
    badge: "bg-emerald-100 text-emerald-800",
    detail:
      "Utility bill payment completed and logged inside your activity history.",
    icon: CheckCircle2,
  },
  {
    category: "payouts",
    title: "Settlement Update Available",
    time: "12 mins ago",
    priority: "Operational",
    badge: "bg-cyan-100 text-[#026381]",
    detail:
      "Scheduled payout executed. Check your statement for the latest UTR reference.",
    icon: Wallet,
  },
  {
    category: "security",
    title: "New Device Sign-In Detected",
    time: "1 hour ago",
    priority: "High Priority",
    badge: "bg-rose-100 text-rose-800",
    detail:
      "A login occurred from a new browser. Verify immediately if this wasn't you.",
    icon: ShieldAlert,
  },
  {
    category: "reminders",
    title: "Pending Dispute Document",
    time: "Yesterday",
    priority: "Informational",
    badge: "bg-amber-100 text-amber-800",
    detail:
      "Upload the requested invoice copy in your Account Hub to continue review.",
    icon: Clock3,
  },
];

const priorityRows = [
  {
    event: "New login / password change",
    high: "Verify immediately",
    op: "—",
    info: "—",
  },
  {
    event: "Failed payout / pending bill",
    high: "—",
    op: "Check reference & status",
    info: "—",
  },
  {
    event: "Offer or service guide notice",
    high: "—",
    op: "—",
    info: "Read when convenient",
  },
  {
    event: "Recommended channels",
    high: "In-app + SMS / Email",
    op: "In-app + Email",
    info: "In-app",
  },
];

const deliveryChannels = [
  {
    icon: Smartphone,
    title: "In-App Notification Feed",
    text: "See live payment, settlement, and security updates the moment you open your dashboard.",
  },
  {
    icon: Mail,
    title: "Registered Email Summaries",
    text: "Receive structured confirmations and important policy updates directly in your inbox.",
  },
  {
    icon: MessageSquareText,
    title: "Transactional SMS Prompts",
    text: "Stay aware of urgent account events even when you are away from a laptop screen.",
  },
];

const digestHighlights = [
  {
    label: "Settlements",
    value: "Timestamped",
    detail: "Every batch payout update pairs with a clear reference trail.",
  },
  {
    label: "Failed Items",
    value: "Flagged Fast",
    detail: "Spot rejected transfers or bills before end-of-day close.",
  },
  {
    label: "Reconciliation",
    value: "Effortless",
    detail: "Match alert entries directly against your wallet statement.",
  },
];

const auditPillars = [
  [
    "Chronological Activity History",
    "Review past transaction alerts alongside exact dates and statuses whenever questions arise.",
  ],
  [
    "Clear Dispute Reference IDs",
    "Keep ticket numbers and UTR references handy when following up with support teams.",
  ],
  [
    "Separate Security & Operational Logs",
    "Critical sign-in or password notices stay distinct from everyday promotional updates.",
  ],
];

const benefits = [
  {
    title: "Instant Clarity",
    text: "Spot successful, pending, or failed payment attempts without refreshing dashboards repeatedly.",
    icon: Zap,
  },
  {
    title: "Full Transparency",
    text: "Every critical payout, settlement, and account event leaves a clear, timestamped trail.",
    icon: Eye,
  },
  {
    title: "Faster Resolution",
    text: "Catch rejected beneficiaries, pending bills, or document requests before delays build up.",
    icon: Clock3,
  },
  {
    title: "Stronger Awareness",
    text: "Immediate security prompts help you act fast if an unrecognised login ever occurs.",
    icon: ShieldCheck,
  },
];

const manageSteps = [
  {
    step: "01",
    title: "Check Unread Priority Alerts",
    text: "Review security warnings and failed-transaction notices first whenever you sign in.",
  },
  {
    step: "02",
    title: "Open Reference Details",
    text: "Click through to the linked transaction or statement page to verify live status before acting.",
  },
  {
    step: "03",
    title: "Keep Contact Channels Active",
    text: "Confirm your registered email and mobile number aren't blocking alerts in spam or DND folders.",
  },
  {
    step: "04",
    title: "Clear Processed Items",
    text: "Mark resolved items as read so new actionable notifications always stand out clearly.",
  },
];

const phishingTips = [
  "Always verify payment or refund notices directly inside finUnique—never trust SMS links blindly.",
  "Official finUnique alerts will NEVER ask for an OTP, UPI PIN, card CVV, or remote-access code.",
  "Inspect sender addresses on email alerts and beware of lookalike domains demanding urgent transfers.",
  "If you get an unfamiliar login alert, change your password immediately and contact support.",
];

const faqs = [
  [
    "Why am I not receiving email or SMS alerts?",
    "Check spam/junk folders, verify your registered mobile number and email inside Account settings, and confirm carrier DND isn't blocking transactional messages.",
  ],
  [
    "Can I rely on a notification alone to release goods?",
    "Use notifications as a prompt—always open the linked transaction or Collections dashboard to verify Success status before fulfilling orders.",
  ],
  [
    "How long do notifications stay in my feed?",
    "Recent account and transaction alerts remain visible inside your Notifications history, while permanent financial records stay in your Wallet Statement.",
  ],
  [
    "What if I get an alert for a transaction I didn't make?",
    "Secure your account password immediately and report the alert reference to finUnique support right away.",
  ],
  [
    "Do marketing notifications affect critical security alerts?",
    "No. Transactional and security notifications are treated separately from promotional updates to protect account safety.",
  ],
  [
    "How can I tell an official alert apart from a phishing message?",
    "Official messages never request OTPs, PINs, CVVs, or remote-access apps—always verify alert details directly after logging into the official finUnique portal.",
  ],
  [
    "Will I be notified when a scheduled payout executes or fails?",
    "Yes, eligible payout status changes generate activity updates so you can review UTRs or resolve rejected beneficiaries promptly.",
  ],
  [
    "Why should I review unread notifications regularly?",
    "Clearing unread items quickly ensures high-priority security alerts or pending KYC requests never get buried under routine updates.",
  ],
];

function RealPhotoCard({ src, alt, badge, caption }) {
  return (
    <figure className="group overflow-hidden rounded-3xl border border-[#dcebed] bg-white shadow-[0_18px_45px_rgba(12,61,76,0.10)] motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#eef8fa]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 92vw, 560px"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {badge ? (
          <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#0C3D4C] shadow-md backdrop-blur">
            <Sparkles size={13} className="text-[#65ae31]" />
            {badge}
          </div>
        ) : null}
      </div>
      {caption ? (
        <figcaption className="border-t border-[#dcebed] px-5 py-3 text-xs leading-5 text-slate-500">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export default function NotificationsHubGuide() {
  const [activeCat, setActiveCat] = useState("all");

  const visibleAlerts =
    activeCat === "all"
      ? sampleAlerts
      : sampleAlerts.filter((item) => item.category === activeCat);

  return (
    <div className="bg-[#f4f8fa] pb-16">
      {/* 1. Notifications Hero Section (Real Photo + Live Preview Stack) */}
      <section className={`${styles.heroBand} border-b border-[#d9eceb]`}>
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20">
          <ScrollReveal direction="left">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-emerald-700 shadow-sm">
              <span
                className={`${styles.liveDot} h-2 w-2 rounded-full bg-emerald-500`}
              />
              Alerts &amp; Updates
            </span>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#082f3b] sm:text-5xl">
              Stay Informed With Real-Time Payment &amp; Security Alerts
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              Notifications give you timely visibility into recharges, bill
              confirmations, payouts, settlements, KYC updates, and critical
              security events—so you spot issues fast and never miss an
              important status change.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#types-of-notifications"
                className="inline-flex items-center gap-2 rounded-xl bg-[#082f3b] px-6 py-3 text-sm font-extrabold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#026381]"
              >
                <BellRing size={16} aria-hidden="true" />
                Explore Alert Types
              </a>
              <Link
                href="/account"
                className="inline-flex items-center gap-2 rounded-xl border border-[#b9dce0] bg-white px-6 py-3 text-sm font-bold text-[#082f3b] transition hover:border-[#026381]"
              >
                Account Settings
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" className="relative">
            <div className="relative overflow-hidden rounded-3xl border border-[#d6e8ea] bg-white p-4 shadow-[0_22px_55px_rgba(8,47,59,0.1)]">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#eaf6f8]">
                <Image
                  src="/expense-cards/ec-security.jpg"
                  alt="Customer completing a secure digital payment at a modern counter"
                  fill
                  sizes="(max-width: 1024px) 90vw, 520px"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#082f3b]/85 via-[#082f3b]/25 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 space-y-2">
                  <div className="flex items-center justify-between rounded-xl bg-white/95 px-3.5 py-2.5 text-xs shadow-md backdrop-blur">
                    <span className="inline-flex items-center gap-2 font-bold text-[#082f3b]">
                      <CheckCircle2
                        size={15}
                        className="text-emerald-600"
                        aria-hidden="true"
                      />
                      Bill Payment Confirmed
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500">
                      Now
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-white/95 px-3.5 py-2.5 text-xs shadow-md backdrop-blur">
                    <span className="inline-flex items-center gap-2 font-bold text-[#082f3b]">
                      <ShieldAlert
                        size={15}
                        className="text-rose-600"
                        aria-hidden="true"
                      />
                      New Sign-In Alert
                    </span>
                    <span className="text-[11px] font-semibold text-rose-600">
                      Priority
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <main className="mx-auto max-w-7xl space-y-12 px-4 pt-14 sm:px-6 lg:px-8">
        {/* 2. Smart Notification System (Dark Editorial Band + Real Analytics Photo) */}
        <section className="grid items-center gap-8 rounded-3xl bg-[#082f3b] p-6 text-white shadow-sm sm:p-10 lg:grid-cols-[0.95fr_1.05fr]">
          <ScrollReveal direction="left">
            <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-lg">
              <Image
                src="/account-hub/hero-account-overview.jpg"
                alt="Live analytics and notification monitoring dashboard on laptop"
                fill
                sizes="(max-width: 1024px) 90vw, 480px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-300">
              Smart Notification System
            </p>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Every Important Activity, Logged Clearly in One Feed
            </h2>
            <p className="mt-4 text-sm leading-7 text-cyan-50/85">
              Instead of guessing whether a recharge succeeded, a payout
              cleared, or a KYC document needs attention, finUnique organises
              key events into a structured notification feed. Critical
              transactional and security alerts are kept separate from routine
              updates so nothing urgent gets missed.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                { icon: Smartphone, label: "In-app live feed" },
                { icon: Mail, label: "Registered email updates" },
                { icon: Bell, label: "Priority security flags" },
                { icon: ShieldCheck, label: "Linked to ledger records" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.07] px-4 py-3 text-sm font-semibold transition-colors hover:bg-white/[0.12]"
                >
                  <Icon
                    size={17}
                    className="shrink-0 text-emerald-300"
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* 3. Types of Notifications (Interactive Filterable Feed + Real POS Photo) */}
        <section
          id="types-of-notifications"
          className="scroll-mt-24 rounded-3xl border border-[#d7e8ec] bg-white p-6 shadow-sm sm:p-10"
        >
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Types of Notifications
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#082f3b] sm:text-3xl">
                Filter Alerts by Category
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {alertCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={activeCat === cat.id}
                  onClick={() => setActiveCat(cat.id)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                    activeCat === cat.id
                      ? "bg-[#082f3b] text-white"
                      : "bg-[#f1f7f9] text-[#082f3b] hover:bg-[#e1eff3]"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-3" aria-live="polite">
              {visibleAlerts.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className={`${styles.alertFade} flex items-start gap-4 rounded-2xl border border-[#dcebed] bg-[#f8fbfc] p-5 transition hover:border-[#0289ad] hover:bg-white`}
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-[#026381] shadow-sm">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-sm font-extrabold text-[#082f3b]">
                          {item.title}
                        </h3>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${item.badge}`}
                        >
                          {item.priority}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-6 text-slate-600">
                        {item.detail}
                      </p>
                      <p className="mt-2 text-[11px] font-semibold text-slate-400">
                        {item.time}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            <RealPhotoCard
              src="/account-hub/group-retailers-partners.jpg"
              alt="Merchant reviewing live payment updates on a touchscreen POS counter"
              badge="Live Feed"
              caption="Categorized operational alerts keep retail counters focused and responsive."
            />
          </div>
        </section>

        {/* NEW PAGE SECTION 1: Multi-Channel Alert Delivery */}
        <section className="grid items-center gap-8 rounded-3xl border border-[#dcebed] bg-[linear-gradient(135deg,#f4fbfc_0%,#ffffff_55%,#f4faee_100%)] p-6 shadow-sm sm:p-10 lg:grid-cols-2">
          <ScrollReveal direction="left" className="order-2 lg:order-1">
            <RealPhotoCard
              src="/bank-transfer/digital-banking.jpg"
              alt="Person reviewing digital payment alert on smartphone next to laptop"
              badge="Multi-Channel"
              caption="Reach updates reliably across web dashboard, email, and mobile prompts."
            />
          </ScrollReveal>

          <ScrollReveal direction="right" className="order-1 lg:order-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#e5f4db] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#46871b]">
              <Layers size={15} />
              Connected Channels
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#082f3b] sm:text-4xl">
              Updates Delivered Where You Work Best
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Whether you are managing daily counter operations from a laptop or
              checking evening settlements on the move, finUnique channels keep
              essential updates timely and readable.
            </p>

            <div className="mt-6 space-y-4">
              {deliveryChannels.map(({ icon: Icon, title, text }, idx) => (
                <ScrollReveal key={title} delay={idx * 0.08}>
                  <div className="flex items-start gap-4 rounded-2xl border border-[#dcebed] bg-white p-4 shadow-sm motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-0.5 hover:shadow-md">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#eef8fa] text-[#026381]">
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3 className="font-bold text-[#082f3b]">{title}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {text}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* 4. Real-Time Payment Alerts + Priority Matrix */}
        <section className="grid items-center gap-8 rounded-3xl border border-[#d7e8ec] bg-[#eef8fa] p-6 shadow-sm sm:p-10 lg:grid-cols-[0.85fr_1.15fr]">
          <ScrollReveal direction="left" className="flex flex-col items-start">
            <span className="rounded-full bg-white px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#026381] shadow-sm">
              Real-Time Payment Alerts
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-[#082f3b] sm:text-3xl">
              Know Which Alerts Need Action Right Away
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Payout executions, UTR updates, failed bills, and new login events
              all carry different urgency. Understanding priority helps
              retailers and finance teams respond calmly and quickly.
            </p>
            <div className="mt-6 w-full">
              <RealPhotoCard
                src="/account-hub/group-individual-users.jpg"
                alt="Finance and operations team collaborating around live monitors"
                badge="Action Priority"
                caption="Clear urgency tags guide teams on what to verify immediately."
              />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div className="overflow-hidden rounded-2xl border border-[#d7e8ec] bg-white shadow-sm">
              <div className="bg-[#082f3b] px-5 py-4 text-white">
                <h3 className="text-sm font-extrabold">
                  Alert Priority Levels Explained
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[500px] text-left text-xs sm:text-sm">
                  <thead className="bg-[#f3f9fb] text-[11px] uppercase tracking-wider text-[#082f3b]">
                    <tr>
                      <th className="px-4 py-3 font-bold">Topic</th>
                      <th className="px-4 py-3 font-bold text-rose-700">
                        High Priority
                      </th>
                      <th className="px-4 py-3 font-bold text-[#026381]">
                        Operational
                      </th>
                      <th className="px-4 py-3 font-bold text-slate-600">
                        Informational
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e6f0f2]">
                    {priorityRows.map((row) => (
                      <tr key={row.event} className="hover:bg-[#f9fcfd]">
                        <td className="px-4 py-3.5 font-bold text-[#082f3b]">
                          {row.event}
                        </td>
                        <td className="px-4 py-3.5 text-slate-600">
                          {row.high}
                        </td>
                        <td className="px-4 py-3.5 text-slate-600">{row.op}</td>
                        <td className="px-4 py-3.5 text-slate-600">
                          {row.info}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* NEW PAGE SECTION 2: Daily Settlement & Payout Digests */}
        <section className="grid items-center gap-8 rounded-3xl border border-[#dcebed] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2">
          <ScrollReveal direction="left">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#e3f4f7] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#026381]">
              <ReceiptText size={15} />
              Payout Digests
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#082f3b] sm:text-4xl">
              Clear Settlement Visibility at Every Day Close
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Keep accounting routines simple by reviewing batch payout updates,
              pending items, and settlement confirmations together with your
              wallet statement.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {digestHighlights.map(({ label, value, detail }, i) => (
                <ScrollReveal key={label} delay={i * 0.08}>
                  <div className="h-full rounded-2xl border border-[#dcebed] bg-[#f8fbfc] p-4 motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:shadow-md">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#026381]">
                      {label}
                    </p>
                    <p className="mt-1.5 text-lg font-extrabold text-[#082f3b]">
                      {value}
                    </p>
                    <p className="mt-1.5 text-xs leading-5 text-slate-600">
                      {detail}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <RealPhotoCard
              src="/payouts/payroll-planning.jpg"
              alt="Hands reconciling settlement records with calculator and ledger"
              badge="Daily Close"
              caption="Timely payout summaries speed up end-of-day cash and bank reconciliation."
            />
          </ScrollReveal>
        </section>

        {/* 5. Important Account Updates */}
        <section className="grid items-center gap-8 rounded-3xl border border-[#d7e8ec] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2">
          <ScrollReveal direction="left">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Important Account Updates
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#082f3b] sm:text-3xl">
              Security Notices, KYC Prompts &amp; Service Announcements
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Beyond payments, your Notifications feed highlights password
              changes, new device logins, pending KYC document reviews, and
              important service announcements. Reviewing these prompts quickly
              keeps your account verified and ready for uninterrupted access.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
              {[
                "Immediate warnings for unrecognised sign-in attempts.",
                "Reminders when KYC documents or dispute proofs are needed.",
                "Clear notices before important service or schedule changes.",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={17}
                    className="mt-0.5 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <RealPhotoCard
              src="/account-hub/account-compliance.jpg"
              alt="Official KYC and account compliance document signing"
              badge="Account Safety"
              caption="Stay proactive with timely KYC verification and policy update alerts."
            />
          </ScrollReveal>
        </section>

        {/* NEW PAGE SECTION 3: Audit Trails & Compliance Recordkeeping */}
        <section className="grid items-center gap-8 rounded-3xl bg-[linear-gradient(135deg,#082d38_0%,#0C3D4C_60%,#115165_100%)] p-6 text-white shadow-lg sm:p-10 lg:grid-cols-2">
          <ScrollReveal direction="left" className="order-2 lg:order-1">
            <RealPhotoCard
              src="/bank-transfer/business-finance.jpg"
              alt="Finance specialist organizing audit files and compliance statements"
              badge="Audit Ready"
              caption="Structured alert histories complement permanent statement and tax records."
            />
          </ScrollReveal>

          <ScrollReveal direction="right" className="order-1 lg:order-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
              <FileCheck2 size={15} />
              Traceable Records
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Built for Clean Audits &amp; Fast Dispute Follow-Ups
            </h2>
            <p className="mt-4 text-sm leading-7 text-cyan-50/85 sm:text-base">
              When resolving a failed transaction or answering a customer
              inquiry, clear alert timestamps and linked references cut out
              manual guesswork.
            </p>

            <div className="mt-6 space-y-4">
              {auditPillars.map(([title, desc], idx) => (
                <ScrollReveal key={title} delay={idx * 0.08}>
                  <div className="rounded-2xl border border-white/12 bg-white/[0.07] p-4 backdrop-blur-sm">
                    <h3 className="font-bold text-emerald-300">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-cyan-50/80">
                      {desc}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* 6. Benefits of Notifications */}
        <section className="rounded-3xl border border-[#d7e8ec] bg-white p-6 shadow-sm sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <ScrollReveal direction="left">
              <RealPhotoCard
                src="/account-hub/tab-invoices-tax.jpg"
                alt="Reviewing invoices, tax forms and financial summaries on desk"
                badge="Smart Clarity"
                caption="Timely alerts reduce manual checks and support accurate accounting."
              />
            </ScrollReveal>

            <ScrollReveal direction="right">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Why Alerts Matter
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#082f3b] sm:text-3xl">
                Benefits of Staying Notified
              </h2>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {benefits.map(({ title, text, icon: Icon }) => (
                  <article
                    key={title}
                    className={`${styles.liftCard} rounded-2xl border border-[#dcebed] bg-[#f8fbfc] p-5 hover:border-[#0289ad] hover:bg-white`}
                  >
                    <Icon
                      size={20}
                      className="text-[#026381]"
                      aria-hidden="true"
                    />
                    <h3 className="mt-3 text-base font-extrabold text-[#082f3b]">
                      {title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-slate-600">
                      {text}
                    </p>
                  </article>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* NEW PAGE SECTION 4: Stay Connected On The Go */}
        <section className="grid items-center gap-8 rounded-3xl border border-[#dcebed] bg-[linear-gradient(135deg,#eef8fa_0%,#ffffff_55%,#f2f9ed_100%)] p-6 shadow-sm sm:p-10 lg:grid-cols-2">
          <ScrollReveal direction="left">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#e3f4f7] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#026381]">
              <Globe2 size={15} />
              Anywhere Access
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#082f3b] sm:text-4xl">
              Reliable Visibility Even While Traveling
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Business owners and field managers stay informed across cities and
              shifts—receiving instant prompts for approvals, security sign-ins,
              and high-value payouts wherever work takes them.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#026381] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#082f3b]"
              >
                Need Help With Alerts?
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <RealPhotoCard
              src="/expense-cards/ec-travel.jpg"
              alt="Busy modern airport concourse representing real-time alerts anywhere"
              badge="Always On"
              caption="Never lose track of critical account events when away from your desk."
            />
          </ScrollReveal>
        </section>

        {/* 7. Notification Management & Security */}
        <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <ScrollReveal direction="left">
            <div className="h-full rounded-3xl border border-[#d7e8ec] bg-white p-6 shadow-sm sm:p-8">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Notification Management
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#082f3b]">
                How to Manage Alerts Effectively
              </h2>

              <ol className="mt-6 space-y-4">
                {manageSteps.map((item) => (
                  <li
                    key={item.step}
                    className="flex gap-4 rounded-2xl border border-[#e3eef1] bg-[#f8fbfc] p-4 motion-safe:transition-all motion-safe:hover:-translate-y-0.5 hover:shadow-sm"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#082f3b] text-xs font-black text-white">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold text-[#082f3b]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-slate-600">
                        {item.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div className="flex h-full flex-col justify-between rounded-3xl bg-[#082f3b] p-6 text-white shadow-sm sm:p-8">
              <div>
                <div className="flex items-center gap-2 text-amber-300">
                  <AlertTriangle size={18} aria-hidden="true" />
                  <span className="text-xs font-extrabold uppercase tracking-[0.18em]">
                    Phishing Protection
                  </span>
                </div>
                <h2 className="mt-2 text-2xl font-extrabold">
                  Spot Fake Alerts Before Acting
                </h2>

                <ul className="mt-5 space-y-3 text-sm leading-6 text-cyan-50/85">
                  {phishingTips.map((tip) => (
                    <li key={tip} className="flex items-start gap-2.5">
                      <ShieldCheck
                        size={16}
                        className="mt-1 shrink-0 text-emerald-300"
                        aria-hidden="true"
                      />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.07] p-3">
                <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-white/10">
                  <Image
                    src="/account-hub/tab-disputes-support.jpg"
                    alt="finUnique customer support specialists reviewing alert inquiries"
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-white">
                    Received a suspicious message?
                  </p>
                  <Link
                    href="/contact"
                    className="mt-1 inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-300 hover:underline"
                  >
                    <Headphones size={13} aria-hidden="true" />
                    Contact Support
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* 8. Frequently Asked Questions */}
        <section
          id="notifications-faq"
          className="rounded-3xl border border-[#d7e8ec] bg-[#EFF3ED] p-6 shadow-sm sm:p-10"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Helpful Answers ({faqs.length})
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#082f3b] sm:text-3xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-6 grid gap-3">
            {faqs.map(([question, answer]) => (
              <details
                key={question}
                className="group rounded-2xl border border-[#dcebed] bg-[#f8fbfc] px-5 py-4 transition open:border-[#0289ad] open:bg-white open:shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold text-[#082f3b] sm:text-base">
                  <span>{question}</span>
                  <ChevronDown
                    size={18}
                    className="shrink-0 text-[#0289ad] transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
