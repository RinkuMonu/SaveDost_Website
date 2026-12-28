"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, BellRing, CheckCircle2, ChevronDown,
  Clock3, Headphones, ReceiptText, ShieldAlert,
  ShieldCheck, Smartphone, Wallet, AlertTriangle,
} from "lucide-react";

const base = "/notifications/updates-real/";

const loginUrl =
  process.env.NEXT_PUBLIC_UTILITY_LOGIN_URL ||
  "https://utility.finuniques.in/login";

const alerts = [
  {
    label: "Payments",
    icon: ReceiptText,
    example: "Utility payment confirmation",
    meaning: "A recharge or bill payment has received a status update.",
    action: "Check the transaction reference, amount, provider and final status inside your account.",
  },
  {
    label: "Payouts & settlements",
    icon: Wallet,
    example: "Settlement status updated",
    meaning: "An eligible payout or settlement record has changed.",
    action: "Review the settlement amount and bank reference when available.",
  },
  {
    label: "Account security",
    icon: ShieldAlert,
    example: "New device sign-in",
    meaning: "An account-access event may require your attention.",
    action: "If the activity is unfamiliar, access the official account portal directly and secure your account.",
  },
  {
    label: "Reminders",
    icon: Clock3,
    example: "Document review requested",
    meaning: "A verification or support request may need additional information.",
    action: "Review the request through the official account or support channel before sharing documents.",
  },
];

const priorities = [
  {
    title: "High priority",
    detail: "Unrecognised account activity or a suspicious transaction.",
    action: "Review immediately using official account channels.",
    color: "border-red-200 bg-red-50 text-red-800",
    icon: ShieldAlert,
  },
  {
    title: "Operational",
    detail: "Pending payments, payout updates or settlement exceptions.",
    action: "Check the payment reference and current transaction status.",
    color: "border-[#C9E3E9] bg-[#EAF7F9] text-[#0C3D4C]",
    icon: ReceiptText,
  },
  {
    title: "Informational",
    detail: "General service notices or account information.",
    action: "Review when convenient and note any relevant instructions.",
    color: "border-slate-200 bg-slate-50 text-slate-700",
    icon: BellRing,
  },
];

const audiences = [
  {
    image: "personal.jpg",
    alt: "Person checking messages on a smartphone at home",
    title: "Personal account holders",
    text: "Review bill confirmations, recharge updates and account activity while keeping track of everyday expenses.",
  },
  {
    image: "retailer.jpg",
    alt: "Retail business owner using a mobile device",
    title: "Retailers and merchants",
    text: "Check payments directly in your merchant records before releasing goods or confirming customer orders.",
  },
  {
    image: "business.jpg",
    alt: "Business professional reviewing financial documents",
    title: "Business and finance teams",
    text: "Use available settlement updates and transaction references to support reconciliation and follow up on exceptions.",
  },
];

const safetyTips = [
  "Do not share OTPs, UPI PINs, passwords or card security codes.",
  "Avoid opening unexpected payment, refund or verification links.",
  "Access your account through the official website or app instead of relying on links in messages.",
  "Do not approve a payment request simply because someone claims you will receive a refund.",
  "Report unfamiliar transactions promptly through official payment provider and bank support channels.",
];

const faqs = [
  ["What types of notifications may I receive?", "Available alerts may include bill payment updates, recharges, account changes, settlements and service reminders, depending on your account and enabled services."],
  ["Why have I not received a payment notification?", "Check your registered contact information, device notification permissions and message filters. Notification availability and delivery depend on the service and communication channel."],
  ["Does a notification confirm that a payment is complete?", "Not on its own. Verify the final status and transaction reference directly in your account or provider records."],
  ["How can I check a pending payment?", "Review your transaction history for the latest status. Avoid making duplicate payments while the original transaction remains unresolved."],
  ["What should I do about an unfamiliar sign-in alert?", "Open the official account portal directly. Secure your account and report the activity through official support channels."],
  ["Can I download my transaction receipt?", "Open Bill History after signing in. Receipt availability depends on the transaction and payment service."],
  ["How do I identify a phishing message?", "Be cautious of unexpected links, requests for confidential credentials and messages pressuring you to make urgent payments."],
  ["Can merchants rely on customer payment screenshots?", "Always check the merchant payment record or settlement information instead of relying only on a screenshot or forwarded message."],
  ["Are payout and settlement alerts always available?", "Availability depends on your enabled service, account configuration and notification channel. Check the actual payout records for confirmation."],
  ["Where can I get help with notification issues?", "Use FinUnique Contact Support and provide the relevant transaction reference or alert details. Never provide confidential login or payment credentials."],
];

function Photo({ name, alt, className = "", priority = false }) {
  return (
    <div className={"relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#D7E9ED] " + className}>
      <Image
        src={base + name}
        alt={alt}
        fill
        sizes="(max-width: 768px) 90vw, 600px"
        className="object-cover"
        priority={priority}
      />
    </div>
  );
}

export default function NotificationsHubGuide() {
  const [active, setActive] = useState(0);
  const current = alerts[active];
  const AlertIcon = current.icon;

  return (
    <div className="bg-[#F3F9FB] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:space-y-12 sm:px-6 lg:px-8">

        <section className="overflow-hidden rounded-[30px] border border-[#D7E9ED] bg-white shadow-sm">
          <div className="grid items-stretch lg:grid-cols-[1fr_1fr]">
            <div className="bg-gradient-to-br from-[#0C3D4C] to-[#026381] p-7 text-white sm:p-12">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#B7EDF6]">
                <BellRing size={20} />
                Alerts &amp; updates
              </div>

              <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-5xl">
                Stay informed. Act with confidence.
              </h1>

              <p className="mt-5 text-sm leading-8 text-[#D9F2F8] sm:text-base">
                Understand payment confirmations, settlement updates, account notices and security alerts. Learn what each notification means and how to verify important activity before taking action.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#notification-types"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0C3D4C] hover:bg-[#EAF7F9]"
                >
                  Explore Alert Types <ArrowRight size={16} />
                </a>
                <a
                  href={loginUrl}
                  className="inline-flex rounded-xl border border-white/40 px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
                >
                  Sign In
                </a>
              </div>
            </div>

            <div className="relative min-h-[300px] overflow-hidden lg:min-h-full">
              <Image
                src={base + "hero.jpg"}
                alt="Professional checking a smartphone while working at a laptop"
                fill
                sizes="(max-width: 1024px) 95vw, 630px"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </section>

        <section id="notification-types" className="scroll-mt-28 rounded-[28px] border border-[#D7E9ED] bg-white p-6 sm:p-10">
          <h2 className="text-2xl font-bold text-[#0C3D4C] sm:text-3xl">
            Explore different types of alerts
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Select a category to understand its purpose and the next step you may need to take.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {alerts.map(({ label, icon: Icon }, index) => (
              <button
                key={label}
                type="button"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
                className={"inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition " + (
                  active === index
                    ? "bg-[#026381] text-white"
                    : "bg-[#EAF7F9] text-[#0C3D4C] hover:bg-[#D7E9ED]"
                )}
              >
                <Icon size={17} /> {label}
              </button>
            ))}
          </div>

          <div className="mt-6 grid items-stretch gap-5 lg:grid-cols-2">
            <div aria-live="polite" className="rounded-2xl bg-[#F3F9FB] p-6 sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#026381]">
                <AlertIcon size={24} />
              </div>

              <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#026381]">
                Illustrative example
              </p>
              <h3 className="mt-2 text-xl font-bold text-[#0C3D4C]">{current.example}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{current.meaning}</p>

              <div className="mt-5 rounded-xl border border-[#C9E3E9] bg-white p-5">
                <p className="text-sm font-bold text-[#0C3D4C]">What to check</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">{current.action}</p>
              </div>

              <p className="mt-4 text-xs text-slate-500">
                Educational example only. Not live account activity.
              </p>
            </div>

            <Photo name="alert-types.jpg" alt="Person checking a smartphone beside a laptop" className="h-full min-h-[250px]" />
          </div>
        </section>

        <section className="rounded-[28px] border border-[#D7E9ED] bg-white p-6 sm:p-10">
          <h2 className="text-2xl font-bold text-[#0C3D4C] sm:text-3xl">
            Know which alerts need attention first
          </h2>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {priorities.map(({ title, detail, action, color, icon: Icon }) => (
              <article key={title} className={"rounded-2xl border p-6 " + color}>
                <Icon size={24} />
                <h3 className="mt-4 text-lg font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-7">{detail}</p>
                <div className="mt-4 border-t border-current/10 pt-4 text-sm font-semibold">{action}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid items-center gap-8 rounded-[28px] bg-[#EAF7F9] p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Photo name="payment-records.jpg" alt="People reviewing financial documents and payment information" />

          <div>
            <h2 className="text-2xl font-bold text-[#0C3D4C] sm:text-3xl">
              Check the payment status before acting
            </h2>

            <div className="mt-5 space-y-3">
              {[
                ["Successful", "Verify the amount and reference in the transaction record.", "border-emerald-200 bg-emerald-50 text-emerald-800"],
                ["Pending", "Check for the final update before attempting another payment.", "border-amber-200 bg-amber-50 text-amber-800"],
                ["Failed or reversed", "Review the payment record and applicable provider instructions.", "border-red-200 bg-red-50 text-red-800"],
              ].map(([title, text, color]) => (
                <div key={title} className={"rounded-xl border p-4 " + color}>
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-1 text-sm leading-6">{text}</p>
                </div>
              ))}
            </div>

            <Link
              href="/service-payment/bill-history"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white hover:bg-[#0C3D4C]"
            >
              <ReceiptText size={17} /> View Bill History
            </Link>
          </div>
        </section>

        <section className="rounded-[28px] border border-[#D7E9ED] bg-white p-6 sm:p-10">
          <h2 className="text-2xl font-bold text-[#0C3D4C] sm:text-3xl">
            Build a simple notification routine
          </h2>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Review", "Check new security and transaction alerts when you access your account."],
              ["Verify", "Compare each important alert with its actual transaction or account record."],
              ["Resolve", "Follow up through official channels when a transaction or document request needs attention."],
              ["Organise", "Keep accessible records of relevant references, receipts and resolved issues."],
            ].map(([title, text], index) => (
              <article key={title} className="border-t-4 border-[#00A8E8] bg-[#F3F9FB] p-5">
                <span className="text-sm font-bold text-[#026381]">0{index + 1}</span>
                <h3 className="mt-3 text-lg font-bold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid items-center gap-8 overflow-hidden rounded-[28px] bg-[#0C3D4C] p-6 text-white sm:p-10 lg:grid-cols-2">
          <div>
            <div className="flex items-center gap-2 text-amber-300">
              <ShieldAlert size={22} />
              <span className="font-semibold">Security awareness</span>
            </div>

            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
              Spot suspicious messages before you respond
            </h2>

            <ul className="mt-6 space-y-4">
              {safetyTips.map((tip) => (
                <li key={tip} className="flex items-start gap-3 text-sm leading-7 text-[#D9F2F8]">
                  <ShieldCheck size={19} className="mt-1 shrink-0 text-[#91D46F]" />
                  {tip}
                </li>
              ))}
            </ul>

            <a
              href="https://www.rbi.org.in/commonman/Upload/english/Content/PDFs/English%20BEAWARE.pdf"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#B7EDF6] hover:underline"
            >
              RBI fraud-awareness guide <ArrowRight size={16} />
            </a>
          </div>

          <Photo name="security.jpg" alt="Person reading a message on a smartphone" />
        </section>

        <section className="rounded-[28px] border border-[#D7E9ED] bg-white p-6 sm:p-10">
          <h2 className="text-2xl font-bold text-[#0C3D4C] sm:text-3xl">
            Helpful alerts for every type of user
          </h2>

          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {audiences.map((item) => (
              <article key={item.title} className="overflow-hidden rounded-2xl border border-[#D7E9ED] bg-[#F3F9FB]">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={base + item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 90vw, 400px"
                    className="object-cover"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#0C3D4C]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid items-center gap-8 rounded-[28px] border border-[#D7E9ED] bg-white p-6 sm:p-10 lg:grid-cols-[0.85fr_1.15fr]">
          <Photo name="support.jpg" alt="Illustrative customer service professional using a headset" />

          <div>
            <h2 className="text-2xl font-bold text-[#0C3D4C] sm:text-3xl">
              Not receiving an important alert?
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              A missing or delayed notification does not by itself mean that a transaction has failed. Start by checking the actual payment or account record.
            </p>

            <ul className="mt-5 space-y-3">
              {[
                "Verify your registered email address and mobile number.",
                "Check device notification permissions and message filters.",
                "Review the transaction status directly in your account.",
                "Contact support with the relevant reference if the issue remains unresolved.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-xl bg-[#F3F9FB] p-4 text-sm leading-6 text-[#0C3D4C]">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#026381]" />
                  {item}
                </li>
              ))}
            </ul>

            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white hover:bg-[#0C3D4C]"
            >
              <Headphones size={17} /> Contact Support
            </Link>
          </div>
        </section>

        <section id="notifications-faq" className="rounded-[28px] border border-[#D7E9ED] bg-white p-6 sm:p-10">
          <h2 className="text-2xl font-bold text-[#0C3D4C] sm:text-3xl">
            Notifications Frequently Asked Questions
          </h2>

          <div className="mt-6 grid items-start gap-3 md:grid-cols-2">
            {faqs.map(([question, answer]) => (
              <details
                key={question}
                className="group rounded-xl border border-[#D7E9ED] bg-[#F3F9FB] p-5 transition open:border-[#91CEDB] open:bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-[#0C3D4C]">
                  {question}
                  <ChevronDown size={17} className="shrink-0 text-[#026381] group-open:rotate-180" />
                </summary>

                <p className="mt-4 text-sm leading-7 text-slate-600">{answer}</p>
              </details>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
