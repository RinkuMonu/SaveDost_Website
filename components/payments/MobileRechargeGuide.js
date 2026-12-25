"use client";

import Image from "next/image";
import Link from "next/link";
// import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  Clock3,
  CreditCard,
  Database,
  Globe,
  Headphones,
  History,
  Info,
  Layers,
  ListChecks,
  LockKeyhole,
  MessageSquare,
  PhoneCall,
  ReceiptText,
  RefreshCcw,
  ShieldCheck,
  Signal,
  Smartphone,
  Sparkles,
  Timer,
  Wallet,
  XCircle,
  Zap,
} from "lucide-react";
import { MobilePlanComparator } from "./RechargeInteractiveTools";

const rechargeTypes = [
  {
    icon: Smartphone,
    tag: "Prepaid",
    title: "Prepaid Mobile Recharge",
    text: "Top up eligible prepaid numbers upfront with calling, SMS, data, or validity packs so you stay in full control of monthly mobile spending.",
  },
  {
    icon: ReceiptText,
    tag: "Postpaid",
    title: "Postpaid Bill Payment",
    text: "Clear monthly postpaid mobile invoices issued after your billing cycle using your 10-digit registered number and telecom operator.",
  },
  {
    icon: Database,
    tag: "Add-On",
    title: "Data Add-On Recharge",
    text: "Purchase extra high-speed 4G/5G data when your daily or monthly quota runs low—check whether the pack follows your active base plan validity.",
  },
  {
    icon: Globe,
    tag: "Travel",
    title: "International Roaming Recharge",
    text: "Activate operator-specific roaming packs before flying abroad for eligible voice, SMS, and data usage across destination countries.",
  },
  {
    icon: Sparkles,
    tag: "Tariff",
    title: "Special Tariff & Validity Plans",
    text: "Choose focused voice-only, SMS, rate-cutter, or service-validity packs tailored for secondary SIMs or light mobile users.",
  },
];

const supportedOperators = [
  {
    name: "Jio",
    image: "/recharge/r4.png",
    summary:
      "Supports prepaid recharge packs and monthly postpaid bill payments across India, covering daily data, unlimited voice, 5G-eligible plans, data add-ons, and roaming options.",
    highlights: ["Prepaid & postpaid support", "Daily & bulk data packs", "Roaming & data boosters"],
  },
  {
    name: "Airtel",
    image: "/recharge/r3.png",
    summary:
      "Covers prepaid and postpaid connections with combo calling/data packs, long-validity plans, data boosters, and international roaming packs across supported circles.",
    highlights: ["Prepaid & postpaid support", "Annual & quarterly packs", "Voice & roaming add-ons"],
  },
  {
    name: "Vi",
    image: "/recharge/r2.png",
    summary:
      "Provides prepaid recharges and postpaid bill payments featuring unlimited calling bundles, data top-ups, weekend/night options on eligible plans, and SMS/validity packs.",
    highlights: ["Prepaid & postpaid support", "Flexible validity bundles", "Data & SMS add-ons"],
  },
  {
    name: "BSNL",
    image: "/recharge/r6.png",
    summary:
      "Offers wide rural and urban coverage with prepaid validity extensions, special tariff vouchers, calling packs, data plans, and postpaid bill clearing across eligible telecom circles.",
    highlights: ["Prepaid & postpaid support", "Validity extension vouchers", "Wide circle coverage"],
  },
];

const planFeatures = [
  {
    icon: PhoneCall,
    title: "Unlimited Calling Plans",
    text: "Designed for users who talk frequently across local, STD, and national roaming networks without worrying about per-minute call charges, paired with fair-usage terms set by the operator.",
  },
  {
    icon: Zap,
    title: "Daily Data Plans",
    text: "Delivers a fixed high-speed allowance (for example, refreshed every midnight) suited for daily browsing, video calls, messaging, and streaming; speeds typically reduce once the daily cap ends.",
  },
  {
    icon: CalendarClock,
    title: "Monthly & Long-Validity Plans",
    text: "Available in short monthly cycles (such as 28-day or calendar-month) as well as 56-, 84-, and 365-day packs that reduce frequent renewal reminders and often lower effective monthly cost.",
  },
  {
    icon: Layers,
    title: "Data Booster Packs",
    text: "Ideal for days when you cross your high-speed data limit during work calls, downloads, or travel. Most boosters attach to an active base plan rather than extending SIM validity.",
  },
  {
    icon: MessageSquare,
    title: "SMS Packs",
    text: "Useful for banking OTPs, UPI SIM binding, verification messages, and alerts. Confirm whether your selected base plan includes daily SMS allowance before recharging a secondary SIM.",
  },
  {
    icon: Globe,
    title: "International Roaming Packs",
    text: "Verify covered countries, incoming/outgoing call rules, SMS charges, and activation timing before travel—roaming benefits differ sharply by destination zone and operator.",
  },
];

const rechargeSteps = [
  {
    number: "01",
    title: "Enter your mobile number",
    text: "Type the 10-digit prepaid or postpaid mobile number carefully without country codes or extra spaces.",
  },
  {
    number: "02",
    title: "Select the telecom operator",
    text: "Choose Jio, Airtel, Vi, or BSNL matching the active network—always double-check ported (MNP) numbers.",
  },
  {
    number: "03",
    title: "Select the recharge amount or available plan",
    text: "Pick an eligible prepaid pack amount or enter the payable postpaid bill total after checking validity and benefits.",
  },
  {
    number: "04",
    title: "Review recharge details",
    text: "Verify every digit of the mobile number, selected mode (Prepaid/Postpaid), operator name, and entered amount.",
  },
  {
    number: "05",
    title: "Choose an available payment method",
    text: "Continue through the supported digital payment flow using the payment option available in your account.",
  },
  {
    number: "06",
    title: "Complete the payment",
    text: "Authorise the transaction securely and keep the screen open until payment confirmation is returned.",
  },
  {
    number: "07",
    title: "Receive recharge confirmation",
    text: "Check the displayed status, save the transaction ID, and look for your operator's activation SMS confirmation.",
  },
];

const benefits = [
  {
    icon: Timer,
    title: "Recharge anytime and anywhere",
    text: "Keep phones active early morning, late night, or while travelling without hunting for a physical recharge shop.",
  },
  {
    icon: CreditCard,
    title: "Convenient digital payments",
    text: "Complete prepaid recharges and postpaid bills through guided, paperless online payment steps.",
  },
  {
    icon: Zap,
    title: "Quick transaction updates",
    text: "See clear Success, Pending, or Failed status feedback so you immediately know where your request stands.",
  },
  {
    icon: History,
    title: "Easy recharge history access",
    text: "Review past numbers, operators, amounts, timestamps, and transaction references anytime in recharge history.",
  },
  {
    icon: CheckCircle2,
    title: "Reduced manual effort",
    text: "Manage family, personal, and work SIMs from a single clean form instead of juggling multiple apps or paper slips.",
  },
  {
    icon: Wallet,
    title: "Prepaid & postpaid in one place",
    text: "Switch effortlessly between Prepaid and Postpaid modes on the exact same recharge screen.",
  },
];

const statusBreakdown = [
  {
    icon: CheckCircle2,
    badge: "Completed",
    tone: "border-emerald-200 bg-emerald-50/70 text-emerald-800",
    title: "Successful Recharge",
    text: "The payment succeeded and the operator accepted the recharge or bill payment. Benefits normally activate within moments along with an operator SMS.",
  },
  {
    icon: Clock3,
    badge: "In Progress",
    tone: "border-amber-200 bg-amber-50/70 text-amber-800",
    title: "Pending Recharge",
    text: "Your request is awaiting final confirmation from the bank or telecom operator. Avoid recharging the same number again until the final status updates.",
  },
  {
    icon: XCircle,
    badge: "Not Completed",
    tone: "border-rose-200 bg-rose-50/70 text-rose-800",
    title: "Failed Recharge",
    text: "The operator declined the request (for example, invalid plan, wrong operator, or temporary outage). Any debited funds follow the refund/reversal flow.",
  },
];

const failedReasons = [
  "Temporary telecom operator server maintenance or high network traffic",
  "Incorrect operator selection on a Mobile Number Portability (MNP) ported SIM",
  "Entering an amount or pack unavailable in that circle or for that SIM type (prepaid vs postpaid)",
  "Connectivity timeout between the payment gateway, bank, and operator",
  "Daily transaction limit, insufficient balance, or bank-side payment decline",
  "Inactive, barred, or newly issued SIM not yet eligible for the chosen pack",
];

const rechargeTips = [
  {
    title: "Check the mobile number before payment",
    text: "Read the 10 digits twice before proceeding—completed recharges credited to a wrong number generally cannot be reversed.",
  },
  {
    title: "Verify the telecom operator",
    text: "Especially after porting a number (MNP), pick the active network operator manually rather than assuming by old prefix.",
  },
  {
    title: "Select the correct recharge plan",
    text: "Match the plan to your actual need: unlimited combo for daily calling, data add-on for extra GBs, or postpaid tab for monthly bills.",
  },
  {
    title: "Check plan validity and benefits",
    text: "Compare 28-day vs calendar-month cycles, daily data limits, SMS allowance (needed for UPI/OTPs), and base-plan requirements for boosters.",
  },
  {
    title: "Save transaction details",
    text: "Note your Transaction ID and operator SMS until the updated balance or validity appears inside your operator app.",
  },
  {
    title: "Avoid duplicate clicks on pending orders",
    text: "If a payment takes longer to confirm, check Recharge History first instead of submitting a second payment immediately.",
  },
];

/*
const mobileFaqs = [
  {
    question: "What is the difference between prepaid mobile recharge and postpaid bill payment?",
    answer:
      "Prepaid users pay upfront for a fixed validity pack (calling, data, and SMS) before using services, while postpaid users pay a monthly bill generated at the end of their billing cycle for plan rental and any add-on usage.",
  },
  {
    question: "Which telecom operators are supported on the Mobile Recharge page?",
    answer:
      "The Mobile Recharge form supports major Indian telecom operators: Jio, Airtel, Vi, and BSNL for eligible prepaid recharges and postpaid bill payments.",
  },
  {
    question: "How should I select the operator if I ported my number (MNP)?",
    answer:
      "Ported numbers retain their old prefix even after changing networks. Check your phone's active SIM label or operator app and manually choose your current network operator before recharging.",
  },
  {
    question: "What is the difference between 28-day validity and 1-month validity?",
    answer:
      "A 28-day plan expires strictly 28 days after activation (roughly 13 recharges per year). A calendar-month plan renews on the same date the following month.",
  },
  {
    question: "Does a data booster add-on extend my SIM's outgoing validity?",
    answer:
      "On most telecom operators, data-only booster packs add extra data to an active base plan and do not extend SIM service validity on their own. Always check validity terms before recharging.",
  },
  {
    question: "Why should I check SMS benefits on a recharge plan?",
    answer:
      "Outgoing SMS capability is often required for SIM binding on UPI apps, banking verification, and certain account alerts—confirm whether your selected pack includes SMS.",
  },
  {
    question: "My payment was deducted, but the recharge shows Pending. What should I do?",
    answer:
      "Avoid paying again immediately. Pending transactions are awaiting final confirmation from the bank or operator—check Recharge History after a short wait to see whether it settles as Success or reverses as Failed.",
  },
  {
    question: "What happens if a mobile recharge fails after money is debited?",
    answer:
      "Failed recharge debits are verified against operator records and reversed back to the original payment method according to applicable bank and payment-provider settlement timelines.",
  },
  {
    question: "Can a successful recharge made to the wrong number be refunded?",
    answer:
      "Generally no. Once an operator successfully applies a recharge to a valid mobile number, it cannot be reversed online. Always double-check both the 10-digit number and operator before confirming.",
  },
  {
    question: "Where can I check my past mobile recharges and Transaction IDs?",
    answer:
      "Open the Recharge History section from your account to view previous numbers, operators, amounts, statuses, dates, and unique Transaction IDs for reference or support inquiries.",
  },
];
*/

export default function MobileRechargeGuide() {
  // const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="mt-16 overflow-hidden rounded-[28px] border border-[#d9e9ec] bg-white shadow-[0_18px_45px_rgba(12,61,76,.07)]">
      {/* A. Mobile Recharge Overview */}
      <section className="grid items-center gap-10 bg-[linear-gradient(135deg,#eaf8fb_0%,#f7fcfd_65%,#eff8ec_100%)] px-6 py-12 sm:px-10 lg:grid-cols-[1.08fr_.92fr] lg:px-14 lg:py-16">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#bfe2e8] bg-white/85 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[.16em] text-[#027f9f]">
            <Signal size={14} aria-hidden="true" />
            Mobile Recharge Overview
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
            Fast, Clear Online Mobile Recharge &amp; Bill Payments
          </h2>
          <p className="mt-4 text-base leading-8 text-slate-600">
            Online mobile recharge replaces physical top-up vouchers and shop queues with a simple
            digital flow that works round the clock. Whether you manage a prepaid number needing
            fresh talktime and data or a monthly postpaid bill, finUnique brings both options
            together in one straightforward screen.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Enter your 10-digit number, choose your supported operator, review the amount carefully,
            and keep every transaction ID neatly stored in your recharge history for quick checks
            and peace of mind.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {["Prepaid & Postpaid", "Jio · Airtel · Vi · BSNL", "Trackable Transaction ID"].map(
              (pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#cde4ea] bg-white px-3.5 py-1.5 text-xs font-bold text-[#0C3D4C]"
                >
                  <CheckCircle2 size={14} className="text-[#65ae31]" aria-hidden="true" />
                  {pill}
                </span>
              )
            )}
          </div>
        </div>
        <div className="relative mx-auto h-64 w-full max-w-md overflow-hidden rounded-3xl border border-white bg-white/80 p-3 shadow-[0_18px_40px_rgba(12,61,76,.1)] sm:h-80">
          <Image
            src="/image/mobile-vec.jpg"
            alt="Online mobile prepaid recharge and postpaid bill payment illustration"
            fill
            sizes="(max-width: 1024px) 90vw, 440px"
            className="object-contain p-3 mix-blend-multiply"
          />
        </div>
      </section>

      {/* B. Types of Mobile Recharge */}
      <section className="border-t border-[#dcebed] bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
            Recharge Categories
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#0C3D4C] sm:text-4xl">
            Types of Mobile Recharge Available
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Choose the right recharge type for how you use your primary phone, work number, or
            travel SIM. Actual pack availability depends on your telecom operator and circle.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rechargeTypes.map(({ icon: Icon, tag, title, text }) => (
            <article
              key={title}
              className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6 transition duration-300 hover:-translate-y-0.5 hover:border-[#8bcbd6] hover:bg-white hover:shadow-[0_14px_28px_rgba(12,61,76,.08)]"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                  <Icon size={21} aria-hidden="true" />
                </span>
                <span className="rounded-full bg-white px-3 py-1 text-[10px] font-extrabold uppercase tracking-[.12em] text-[#0289ad] ring-1 ring-[#d7e9ed]">
                  {tag}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* C. Supported Mobile Network Operators */}
      <section className="border-t border-[#dcebed] bg-[#f3f9fb] px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
            Supported Networks
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#0C3D4C] sm:text-4xl">
            Supported Indian Telecom Operators
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Select from the four supported operators available in the Mobile Recharge form above.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {supportedOperators.map((op) => (
            <article
              key={op.name}
              className="flex flex-col rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-[0_8px_22px_rgba(12,61,76,.05)]"
            >
              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#e3f0f3] bg-[#f9fcfd] p-1.5">
                  <Image
                    src={op.image}
                    alt={`${op.name} mobile recharge`}
                    fill
                    sizes="48px"
                    className="object-contain p-1"
                  />
                </div>
                <h3 className="text-xl font-extrabold text-[#0C3D4C]">{op.name}</h3>
              </div>
              <p className="mt-4 flex-1 text-sm leading-6 text-slate-600">{op.summary}</p>
              <ul className="mt-4 space-y-1.5 border-t border-[#e5f1f4] pt-4 text-xs font-semibold text-[#315a67]">
                {op.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2
                      size={14}
                      className="shrink-0 text-[#65ae31]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-5 flex items-start gap-2 rounded-xl border border-[#d7e9ed] bg-white px-4 py-3 text-xs leading-5 text-slate-600">
          <Info size={16} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
          <span>
            Exact plan availability, benefits, validity, and tariffs are determined by each telecom
            operator and circle and may change without prior notice.
          </span>
        </p>
      </section>

      {/* D. Recharge Plans & Features + Interactive Comparator */}
      <section className="border-t border-[#dcebed] bg-[#eaf7f9] px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
            Plans &amp; Features
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#0C3D4C] sm:text-4xl">
            Understanding Mobile Recharge Plan Categories
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Before entering an amount, compare what each plan category covers so you pick benefits
            you will actually use—without overpaying for unnecessary extras.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {planFeatures.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-[#d7e9ed] shadow-[0_8px_22px_rgba(12,61,76,0.05)]">
          <div className="border-b border-[#d7e9ed] bg-[#f3f9fb] px-6 py-4">
            <h3 className="text-lg font-extrabold text-[#0C3D4C]">
              Prepaid Recharge vs Postpaid Bill Payment
            </h3>
            <p className="mt-0.5 text-sm text-slate-600">
              A quick comparison to help you verify the right mode before paying.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
              <thead className="bg-[#0c3d4c] text-white">
                <tr>
                  <th scope="col" className="px-6 py-3.5 font-semibold">Feature</th>
                  <th scope="col" className="px-6 py-3.5 font-semibold">Prepaid</th>
                  <th scope="col" className="px-6 py-3.5 font-semibold">Postpaid</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e3f0f3]">
                {[
                  ["Payment timing", "Paid upfront before usage", "Paid monthly after bill generation"],
                  ["Typical cycle", "28, 30, 56, 84, or 365 days", "Monthly billing cycle & due date"],
                  ["Spend predictability", "High — capped by active pack", "Can rise with roaming/add-ons"],
                  ["Late-fee risk", "None (pack simply expires)", "Possible if paid after due date"],
                  ["Family / data rollover", "Rarely offered", "Common on select operator plans"],
                ].map(([f, pre, post]) => (
                  <tr key={f} className="hover:bg-[#f7fbfc]">
                    <th scope="row" className="px-6 py-4 font-bold text-[#0C3D4C]">{f}</th>
                    <td className="px-6 py-4 text-slate-600">{pre}</td>
                    <td className="px-6 py-4 text-slate-600">{post}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-10">
          <MobilePlanComparator />
        </div>
      </section>

      {/* E. How to Recharge Online (7 Steps) */}
      <section className="border-t border-[#dcebed] bg-[#07566c] px-6 py-12 text-white sm:px-10 lg:px-14 lg:py-16">
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#9de4ef]">
            Step-by-Step Guide
          </p>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            How to Recharge Your Mobile Online
          </h2>
          <p className="mt-3 text-sm leading-7 text-white/75">
            Follow these seven quick steps to complete a prepaid recharge or postpaid mobile bill
            payment safely.
          </p>
        </div>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {rechargeSteps.map((step) => (
            <article
              key={step.number}
              className="rounded-2xl border border-white/12 bg-white/7 p-5"
            >
              <span className="text-xs font-black tracking-[.16em] text-[#91d05a]">
                STEP {step.number}
              </span>
              <h3 className="mt-2.5 text-base font-extrabold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/75">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* F. Benefits of Online Recharge */}
      <section className="border-t border-[#dcebed] bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
            Why Recharge Digitally
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#0C3D4C] sm:text-4xl">
            Benefits of Online Mobile Recharge
          </h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="flex gap-4 rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-5"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#026381] text-white">
                <Icon size={20} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* G. Recharge Status and Transaction History */}
      <section className="border-t border-[#dcebed] bg-[#f3f9fb] px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
              Status &amp; Records
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#0C3D4C] sm:text-4xl">
              Recharge Status &amp; Transaction History
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Every mobile recharge attempt is tracked with a clear status and unique reference so
              you always know what happened.
            </p>
          </div>
          <Link
            href="/service-payment/recharge-history"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0C3D4C]"
          >
            View Recharge History
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {statusBreakdown.map(({ icon: Icon, badge, tone, title, text }) => (
            <article key={title} className={`rounded-2xl border p-6 ${tone}`}>
              <div className="flex items-center justify-between">
                <Icon size={22} aria-hidden="true" />
                <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                  {badge}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-extrabold">{title}</h3>
              <p className="mt-2 text-sm leading-6 opacity-90">{text}</p>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Transaction ID",
              text: "A unique reference assigned to every recharge request—quote it whenever checking status or contacting customer support.",
            },
            {
              title: "Recharge Confirmation",
              text: "Confirmation includes your transaction reference inside history plus the operator's activation SMS showing updated validity or bill credit.",
            },
            {
              title: "Checking Previous Records",
              text: "Open Recharge History to filter past entries by date, status (success, pending, failed, refunded), operator, or mobile number.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#d7e9ed] bg-white p-5 shadow-sm"
            >
              <h4 className="text-base font-extrabold text-[#0C3D4C]">{item.title}</h4>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* H. Failed Recharge and Refunds */}
      <section className="border-t border-[#dcebed] bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-rose-50 text-rose-700">
                <AlertTriangle size={22} aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-xl font-extrabold text-[#0C3D4C]">
                  Common Reasons for Failed Recharge
                </h2>
                <p className="text-xs text-slate-500">Why an operator or bank may decline a request</p>
              </div>
            </div>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-600">
              {failedReasons.map((reason) => (
                <li key={reason} className="flex items-start gap-2.5">
                  <XCircle
                    size={16}
                    className="mt-1 shrink-0 text-rose-500"
                    aria-hidden="true"
                  />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                <RefreshCcw size={21} aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-xl font-extrabold text-[#0C3D4C]">
                  Pending Handling, Refunds &amp; Support
                </h2>
                <p className="text-xs text-slate-500">Clear resolution steps if a debit fails</p>
              </div>
            </div>
            <ol className="mt-5 space-y-3 text-sm leading-6 text-slate-600">
              {[
                ["Pending transaction handling:", "Wait for final confirmation before trying again so you don't accidentally pay twice for the same cycle."],
                ["Payment verification:", "Transactions are cross-checked against bank/payment-gateway and operator settlement logs using your Transaction ID."],
                ["Refund process:", "Eligible failed recharges after debit are reversed to the original payment method or wallet per applicable provider/bank timelines."],
                ["Complaint resolution:", "If a transaction stays unresolved, contact support with your registered mobile number, Transaction ID, date, and amount."],
              ].map(([lead, body]) => (
                <li key={lead} className="rounded-xl border border-[#d9edf2] bg-white p-3.5">
                  <strong className="text-[#0C3D4C]">{lead}</strong> {body}
                </li>
              ))}
            </ol>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#026381] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#0C3D4C]"
              >
                <Headphones size={15} aria-hidden="true" />
                Contact Support
              </Link>
              <Link
                href="/refund-policy"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#cfe5eb] bg-white px-4 py-2.5 text-xs font-bold text-[#0C3D4C] hover:border-[#0289ad]"
              >
                Read Refund Policy
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* I. Mobile Recharge Tips */}
      <section className="border-t border-[#dcebed] bg-[#f3f9fb] px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
            <ListChecks size={21} aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
              Quick Checklist
            </p>
            <h2 className="text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              Smart Mobile Recharge Tips
            </h2>
          </div>
        </div>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rechargeTips.map((tip) => (
            <article
              key={tip.title}
              className="rounded-2xl border border-[#d7e9ed] bg-white p-5 shadow-sm"
            >
              <h3 className="flex items-center gap-2 text-base font-extrabold text-[#0C3D4C]">
                <CheckCircle2 size={17} className="shrink-0 text-[#65ae31]" aria-hidden="true" />
                <span>{tip.title}</span>
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{tip.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* J. Frequently Asked Questions */}
      <section className="border-t border-[#e1edef] bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        {/*
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
            Help Centre
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#0C3D4C]">
            Frequently Asked Questions About Mobile Recharge
          </h2>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            Clear answers about prepaid packs, postpaid bills, supported operators, validity, failed
            payments, refunds, and recharge history.
          </p>
        </div>

        <div className="mt-8 divide-y divide-[#dcebed] border-y border-[#dcebed]">
          {mobileFaqs.map(({ question, answer }, index) => {
            const open = openFaq === index;
            return (
              <div key={question}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-extrabold text-[#0C3D4C] transition hover:text-[#0289ad] sm:py-5 sm:text-base"
                  >
                    <span>{question}</span>
                    <ChevronDown
                      size={19}
                      className={`shrink-0 transition-transform duration-300 ${
                        open ? "rotate-180 text-[#0289ad]" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 pr-8 text-sm leading-7 text-slate-600">{answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        */}

        <div className="mt-8 flex flex-col gap-4 rounded-2xl bg-[#eaf7f9] p-6 sm:flex-row sm:items-center">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-[#026381]">
            <ShieldCheck size={24} aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-base font-extrabold text-[#0C3D4C]">
              Keep your recharge details safe
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Never share an OTP, UPI PIN, card CVV, or account password with anyone offering fake
              cashback, free data, or recharge reversals.
            </p>
          </div>
          <p className="flex shrink-0 items-center gap-2 text-xs font-bold text-[#026381] sm:ml-auto">
            <LockKeyhole size={15} aria-hidden="true" /> Stay secure
          </p>
        </div>
      </section>
    </div>
  );
}
