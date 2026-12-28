"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  Car,
  CheckCircle2,
  ChevronDown,
  Clock3,
  CreditCard,
  FileText,
  Headphones,
  Laptop,
  Lock,
  Plane,
  ReceiptText,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Unlock,
  Wallet,
  XCircle,
} from "lucide-react";
import PaymentAppModal from "../../../components/payments/PaymentAppModal";

const categories = [
  {
    id: "travel",
    title: "Business travel",
    shortLabel: "Travel",
    icon: Plane,
    image: "/expense-cards/ec-travel.jpg",
    imageAlt: "Business travelers walking through a modern airport terminal with luggage",
    text: "Plan approved accommodation, flights, rail tickets and local commute expenses for business trips without messy cash advances.",
    highlights: [
      "Pre-approve trip budgets before employees depart.",
      "Keep hotel bills, boarding passes and cab receipts attached.",
      "Separate personal add-ons from reimbursable business items.",
    ],
    controlNote: "Typical policy: Per-trip cap · Receipt required above policy limit",
    color: "#086780",
  },
  {
    id: "fuel",
    title: "Fuel and transport",
    shortLabel: "Fuel & Fleet",
    icon: Car,
    image: "/expense-cards/ec-fuel.jpg",
    imageAlt: "Refueling a vehicle at a fuel station during field operations",
    text: "Organise vehicle fuel, highway tolls and permitted local travel expenses for sales and field delivery teams.",
    highlights: [
      "Track monthly fuel spend per vehicle or field route.",
      "Match fuel station slips with odometer or trip logs.",
      "Review unusual frequency or out-of-hours charges quickly.",
    ],
    controlNote: "Typical policy: Fuel & transit category cap · Weekly summary review",
    color: "#0799b9",
  },
  {
    id: "software",
    title: "Software and subscriptions",
    shortLabel: "Software & SaaS",
    icon: Laptop,
    image: "/expense-cards/ec-software.jpg",
    imageAlt: "Business team collaborating across laptops and smartphones at a modern desk",
    text: "Review recurring software licences, cloud tools and business subscription renewals in one organised expense view.",
    highlights: [
      "Keep track of monthly and annual renewal dates ahead of billing.",
      "Assign clear team owners to each active software subscription.",
      "Flag duplicate tools or unused seats during quarterly audits.",
    ],
    controlNote: "Typical policy: Fixed recurring limit · IT/admin approval before renewal",
    color: "#2b9c96",
  },
  {
    id: "office",
    title: "Office purchases",
    shortLabel: "Office Supplies",
    icon: ShoppingBag,
    image: "/expense-cards/ec-office.jpg",
    imageAlt: "Minimalist modern office workstation with laptop, notebook, pen and coffee",
    text: "Budget for approved stationery, hardware accessories, equipment and day-to-day operational purchases.",
    highlights: [
      "Save GST tax invoices with vendor details for clean accounting.",
      "Confirm internal approval before higher-value equipment orders.",
      "Log warranty notes and purchase dates for office assets.",
    ],
    controlNote: "Typical policy: Monthly department budget · Invoice required for GST credit",
    color: "#6ea548",
  },
];

const workflow = [
  {
    step: "01",
    title: "Set the spending purpose",
    text: "Define which purchases are permitted, the budget ceiling and who approves exceptions.",
    icon: FileText,
  },
  {
    step: "02",
    title: "Review available card controls",
    text: "Check eligible spending limits, category restrictions and freeze options offered by your provider.",
    icon: CreditCard,
  },
  {
    step: "03",
    title: "Maintain purchase records",
    text: "Retain GST invoices and receipts with the business reason for every transaction.",
    icon: ReceiptText,
  },
  {
    step: "04",
    title: "Reconcile expenses",
    text: "Match settled transactions with approved purchases and investigate any discrepancies promptly.",
    icon: CheckCircle2,
  },
];

const comparisonRows = [
  { feature: "Upfront employee out-of-pocket spend", card: "Lower (policy funded)", claim: "Employee pays first" },
  { feature: "Receipt & invoice documentation", card: "Required", claim: "Required" },
  { feature: "Ongoing subscriptions & travel", card: "Well suited", claim: "Manual monthly claims" },
  { feature: "Occasional one-off purchases", card: "Optional", claim: "Often simpler" },
];

const statusItems = [
  {
    title: "Completed",
    badge: "bg-emerald-100 text-emerald-800 border-emerald-200",
    icon: CheckCircle2,
    iconColor: "text-emerald-600",
    text: "Match the settled amount with the purchase receipt and approved expense record.",
  },
  {
    title: "Pending",
    badge: "bg-amber-100 text-amber-800 border-amber-200",
    icon: Clock3,
    iconColor: "text-amber-600",
    text: "Review the existing authorisation before making a repeat payment for the same order.",
  },
  {
    title: "Declined",
    badge: "bg-rose-100 text-rose-800 border-rose-200",
    icon: XCircle,
    iconColor: "text-rose-600",
    text: "Check the decline reason (limit, category or balance) and contact your provider if unsure.",
  },
  {
    title: "Refunded",
    badge: "bg-sky-100 text-sky-800 border-sky-200",
    icon: RefreshCw,
    iconColor: "text-sky-600",
    text: "Pair the refund reference with the original purchase entry and update your ledger.",
  },
];

const safetyRules = [
  "Never disclose your card PIN, CVV or OTP to another person or caller.",
  "Avoid entering card details on unfamiliar or unverified payment websites.",
  "Review card statements regularly for unrecognised or duplicate charges.",
  "Lock or freeze a misplaced card immediately using supported controls.",
  "Keep GST invoices and delivery proofs for any disputed transaction.",
];

const faqs = [
  [
    "What is a business expense card?",
    "An expense card is a payment instrument used for authorised business purchases. Its funding arrangements, eligibility and spending controls depend on the card programme.",
  ],
  [
    "Which expenses can employees pay using an expense card?",
    "Permitted expenses may include business travel, fuel, software and office supplies, subject to the organisation's expense policy and applicable card restrictions.",
  ],
  [
    "Can businesses set spending limits?",
    "Spending controls depend on the card programme and account permissions. Review available limit settings with the provider before assigning cards.",
  ],
  [
    "Why should employees keep purchase receipts?",
    "Receipts help finance teams identify the business purpose, GST invoice details, purchase amount and supporting documentation for each transaction.",
  ],
  [
    "What should I do if an expense card is lost?",
    "Contact the card issuer immediately and use available blocking or freezing controls where supported. Review recent transactions for unfamiliar activity.",
  ],
  [
    "Does this expense planner change card limits?",
    "No. The planner estimates business spending using the amounts entered on this page. It does not access an account or change card settings.",
  ],
  [
    "How can I learn about FinUnique expense card availability?",
    "Contact FinUnique support for information about eligible services, account requirements and applicable terms.",
  ],
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(value);

function parseAmount(value) {
  if (value === "") return 0;
  if (!/^\d+(\.\d{0,2})?$/.test(value)) return NaN;
  const number = Number(value);
  return Number.isFinite(number) && Number.isSafeInteger(Math.round(number * 100))
    ? Math.round(number * 100) / 100
    : NaN;
}

export default function ExpenseCardsExperience() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [amounts, setAmounts] = useState(["", "", "", ""]);
  const [budget, setBudget] = useState("");
  const [cardFrozen, setCardFrozen] = useState(false);
  const [safetyChecked, setSafetyChecked] = useState([]);
  const [downloadOpen, setDownloadOpen] = useState(false);

  const activeCat = categories[activeCategory];
  const values = amounts.map(parseAmount);
  const total = values.reduce((sum, value) => sum + value, 0);
  const target = parseAmount(budget);
  const valid =
    values.every(Number.isFinite) && Number.isSafeInteger(Math.round(total * 100));
  const validTarget = Number.isFinite(target) && target > 0;
  const hasAmounts = amounts.some((value) => value !== "");

  function updateAmount(index, value) {
    setAmounts((previous) => previous.map((item, i) => (i === index ? value : item)));
  }

  function resetPlanner() {
    setAmounts(["", "", "", ""]);
    setBudget("");
  }

  return (
    <MotionConfig reducedMotion="user">
      <main className="overflow-x-clip bg-white text-[#0C3D4C]">
        {/* 1. Full-Bleed Editorial Hero + Interactive Illustrative Expense Card */}
        <section className="relative isolate overflow-hidden bg-[#072933]">
          <Image
            src="/expense-cards/business-expenses-real.jpg"
            alt="Reviewing business purchase receipts and an expense card beside a laptop"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#072933]/95 via-[#0C3D4C]/88 to-[#072933]/75" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 text-white lg:grid-cols-[1.12fr_0.88fr] lg:px-12 lg:py-28">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-cyan-200">
                <CreditCard size={14} aria-hidden="true" />
                Corporate Spending Control
              </span>

              <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Business Expense Cards &amp; Spending Management
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-cyan-50/85">
                Organise everyday business purchases, establish clear spending guidelines and
                maintain cleaner expense records across travel, fuel, subscriptions and office
                operations.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#expense-planner"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-[#0C3D4C] shadow-lg transition hover:-translate-y-0.5 hover:bg-cyan-50"
                >
                  Plan Business Expenses
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setDownloadOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  <Smartphone size={18} aria-hidden="true" />
                  Download App
                </button>
              </div>

              <div className="mt-9 grid max-w-lg grid-cols-3 gap-4 border-t border-white/15 pt-6 text-xs">
                {[
                  ["Category Caps", "Policy-guided"],
                  ["Receipt Logs", "Audit-ready"],
                  ["Card Controls", "Freeze & review"],
                ].map(([title, sub]) => (
                  <div key={title}>
                    <p className="text-sm font-extrabold text-white">{title}</p>
                    <p className="mt-0.5 text-cyan-100/75">{sub}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Animated Interactive Card Preview */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto w-full max-w-sm"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className={`relative overflow-hidden rounded-3xl border p-6 shadow-2xl transition-colors duration-300 ${
                  cardFrozen
                    ? "border-sky-300/40 bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900"
                    : "border-cyan-200/35 bg-gradient-to-br from-[#0289ad] via-[#026381] to-[#072933]"
                }`}
              >
                <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-cyan-100">
                    FinUnique Business
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                      cardFrozen
                        ? "bg-sky-400/20 text-sky-200"
                        : "bg-emerald-400/20 text-emerald-200"
                    }`}
                  >
                    {cardFrozen ? <Lock size={11} /> : <Unlock size={11} />}
                    {cardFrozen ? "Frozen" : "Active"}
                  </span>
                </div>

                <div className="mt-8 h-9 w-12 rounded-lg border border-amber-200/40 bg-gradient-to-br from-amber-200/80 to-amber-400/60" />
                <p className="mt-5 font-mono text-lg tracking-[0.2em] text-white/90">
                  •••• •••• •••• 4829
                </p>

                <div className="mt-6 flex items-end justify-between text-xs text-cyan-100/80">
                  <div>
                    <p className="uppercase tracking-wider opacity-75">Purpose</p>
                    <p className="mt-0.5 text-sm font-bold text-white">Team Operations</p>
                  </div>
                  <div className="text-right">
                    <p className="uppercase tracking-wider opacity-75">Control</p>
                    <p className="mt-0.5 text-sm font-bold text-white">Policy Managed</p>
                  </div>
                </div>
              </motion.div>

              <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-xs backdrop-blur-md">
                <span className="font-medium text-cyan-50/90">
                  Interactive card control preview
                </span>
                <button
                  type="button"
                  onClick={() => setCardFrozen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 font-extrabold text-[#0C3D4C] transition hover:bg-cyan-50"
                >
                  {cardFrozen ? <Unlock size={12} /> : <Lock size={12} />}
                  {cardFrozen ? "Unfreeze" : "Freeze"}
                </button>
              </div>
              <p className="mt-2.5 text-center text-[11px] text-white/60">
                Illustrative preview &amp; background photograph — not a live issued card.
              </p>
            </motion.div>
          </div>
        </section>

        {/* 2. Interactive Category Spotlight Tabs + Unique Real Photo Stage */}
        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          >
            <div className="max-w-xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0289ad]">
                Spending Categories
              </p>
              <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
                Built Around Real Business Expenses
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-2 rounded-2xl border border-[#d7e8ec] bg-[#f3f9fb] p-1.5">
              {categories.map((cat, index) => {
                const Icon = cat.icon;
                const isActive = activeCategory === index;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(index)}
                    className={`relative inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                      isActive ? "text-white" : "text-[#0C3D4C] hover:bg-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeExpenseTab"
                        className="absolute inset-0 rounded-xl bg-[#026381] shadow-sm"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <Icon size={16} className="relative z-10" aria-hidden="true" />
                    <span className="relative z-10">{cat.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          <div className="mt-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCat.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="grid items-center gap-8 overflow-hidden rounded-3xl border border-[#d7e8ec] bg-[#f6fbfc] p-5 sm:p-8 lg:grid-cols-[1.1fr_0.9fr]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#e3f0f3] shadow-sm">
                  <Image
                    src={activeCat.image}
                    alt={activeCat.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 90vw, 580px"
                    className="object-cover"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#072933]/85 px-3.5 py-1.5 text-xs font-bold text-cyan-100 backdrop-blur-sm">
                    {activeCat.shortLabel}
                  </span>
                </div>

                <div className="flex flex-col justify-between py-2">
                  <div>
                    <h3 className="text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                      {activeCat.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                      {activeCat.text}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {activeCat.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <CheckCircle2
                            size={18}
                            className="mt-0.5 shrink-0 text-[#0289ad]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-6 border-t border-[#d7e8ec] pt-4 text-xs font-bold text-[#026381]">
                    {activeCat.controlNote}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* 3. Asymmetric Monthly Budget Planner */}
        <section id="expense-planner" className="scroll-mt-24 bg-[#eef7f9] py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-12">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="max-w-3xl"
            >
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0289ad]">
                Budget Planner
              </p>
              <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
                Build Your Monthly Business Expense Budget
              </h2>
              <p className="mt-3 leading-7 text-slate-600">
                Enter estimated monthly expenses by category to see how your planned spending is
                distributed.
              </p>
            </motion.div>

            <div className="mt-10 grid items-start gap-6 lg:grid-cols-[1.08fr_0.92fr]">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="rounded-3xl border border-[#d4e7ec] bg-white p-6 shadow-sm sm:p-8"
              >
                <h3 className="text-xl font-extrabold">Monthly expense estimates</h3>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {categories.map(({ title, icon: Icon }, index) => (
                    <div key={title}>
                      <label
                        htmlFor={`expense-${index}`}
                        className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700"
                      >
                        <Icon size={15} className="text-[#0289ad]" />
                        {title}
                      </label>
                      <div className="relative mt-2">
                        <span className="absolute left-3.5 top-3 text-slate-400">₹</span>
                        <input
                          id={`expense-${index}`}
                          type="number"
                          min="0"
                          step="0.01"
                          placeholder="0.00"
                          value={amounts[index]}
                          onChange={(event) => updateAmount(index, event.target.value)}
                          className="w-full rounded-xl border border-[#d2e5ea] bg-[#f9fcfd] py-2.5 pl-8 pr-3.5 text-sm font-semibold focus:border-[#0289ad] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0289ad]/20"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 border-t border-[#e1eef1] pt-5">
                  <label
                    htmlFor="expense-target"
                    className="text-xs font-bold uppercase tracking-wider text-slate-700"
                  >
                    Monthly budget target (optional)
                  </label>
                  <input
                    id="expense-target"
                    type="number"
                    min="0"
                    step="0.01"
                    value={budget}
                    onChange={(event) => setBudget(event.target.value)}
                    placeholder="Enter your target budget in INR"
                    className="mt-2 w-full rounded-xl border border-[#d2e5ea] bg-[#f9fcfd] px-4 py-2.5 text-sm font-semibold focus:border-[#0289ad] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0289ad]/20"
                  />
                  {budget !== "" && !validTarget && (
                    <p className="mt-2 text-xs font-semibold text-rose-700">
                      Enter a valid positive budget amount.
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={resetPlanner}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl border border-[#bfd9df] bg-[#f3f9fb] px-4 py-2.5 text-xs font-bold text-[#0C3D4C] transition hover:bg-[#e4f3f6]"
                >
                  <RefreshCw size={14} />
                  Reset Planner
                </button>
              </motion.div>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="rounded-3xl bg-[#0C3D4C] p-6 text-white shadow-xl sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-cyan-200">
                    <Wallet size={22} />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-200/80">
                    Live Breakdown
                  </span>
                </div>

                <p className="mt-6 text-sm text-cyan-100/80">Estimated monthly spending</p>
                <p aria-live="polite" className="mt-1 break-words text-4xl font-extrabold">
                  {valid && hasAmounts ? money(total) : "—"}
                </p>

                {!valid && (
                  <p className="mt-2 text-xs text-amber-200">
                    Enter valid non-negative amounts with up to two decimal places.
                  </p>
                )}

                <div className="mt-8 space-y-5">
                  {categories.map(({ title, color }, index) => {
                    const share = valid && total > 0 ? (values[index] / total) * 100 : 0;
                    return (
                      <div key={title}>
                        <div className="flex justify-between gap-2 text-xs">
                          <span className="text-cyan-50/90">{title}</span>
                          <span className="font-bold">
                            {valid ? money(values[index]) : "—"} ({Math.round(share)}%)
                          </span>
                        </div>
                        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/15">
                          <motion.div
                            animate={{ width: `${share}%` }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            style={{ backgroundColor: color }}
                            className="h-full rounded-full"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {valid && validTarget && (
                  <div
                    aria-live="polite"
                    className={`mt-7 rounded-2xl border p-4 ${
                      total <= target
                        ? "border-emerald-300/30 bg-emerald-400/15 text-emerald-100"
                        : "border-amber-300/30 bg-amber-400/15 text-amber-100"
                    }`}
                  >
                    <p className="text-xs font-bold uppercase tracking-wider">
                      {total <= target ? "Remaining planned budget" : "Over planned budget by"}
                    </p>
                    <p className="mt-1 text-xl font-extrabold">
                      {money(Math.abs(target - total))}
                    </p>
                  </div>
                )}

                <p className="mt-6 text-[11px] leading-5 text-cyan-100/65">
                  Planning estimate only. Does not connect to card balances, change limits or
                  initiate payments.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 4. Editorial Photo + Vertical Connected Timeline */}
        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
          <div className="grid items-start gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="lg:sticky lg:top-24"
            >
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0289ad]">
                Expense Lifecycle
              </p>
              <h2 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">
                From Purchase Approval to Clean Reconciliation
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                Connecting every card swipe to its purpose and tax invoice turns month-end closing
                from a scramble into a quick review.
              </p>

              <div className="relative mt-7 aspect-[16/10] overflow-hidden rounded-3xl border border-[#d7e8ec] shadow-md">
                <Image
                  src="/expense-cards/ec-card.jpg"
                  alt="Paying at a retail terminal using a business expense card"
                  fill
                  sizes="(max-width: 1024px) 90vw, 480px"
                  className="object-cover"
                />
              </div>
            </motion.div>

            <div className="relative ml-4 border-l-2 border-[#a8d0d9] pl-8 sm:pl-10">
              {workflow.map(({ step, title, text, icon: Icon }, idx) => (
                <motion.article
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="relative pb-10 last:pb-0"
                >
                  <span className="absolute -left-[49px] top-0 flex h-11 w-11 items-center justify-center rounded-2xl border-4 border-white bg-[#026381] text-white shadow-sm sm:-left-[57px]">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div className="rounded-2xl border border-[#dcebed] bg-[#f8fbfc] p-6 transition hover:border-[#0289ad] hover:bg-white hover:shadow-md">
                    <span className="text-[11px] font-black uppercase tracking-[0.16em] text-[#0289ad]">
                      Step {step}
                    </span>
                    <h3 className="mt-1.5 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{text}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Dual Contrast Cards + Quick Comparison Matrix */}
        <section className="bg-[#f4fafb] py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-12">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="max-w-2xl"
            >
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0289ad]">
                Compare Models
              </p>
              <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
                Expense Cards vs Employee Reimbursements
              </h2>
            </motion.div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <motion.article
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="rounded-3xl bg-gradient-to-br from-[#0C3D4C] to-[#026381] p-8 text-white shadow-md"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-cyan-100">
                  <CreditCard size={24} />
                </span>
                <h3 className="mt-5 text-2xl font-extrabold">Business Expense Cards</h3>
                <p className="mt-3 text-sm leading-7 text-cyan-50/85">
                  Ideal for recurring operational spend where teams benefit from policy-guided
                  cards instead of personal out-of-pocket advances.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-cyan-50/90">
                  <li>• Separate approved company spend from personal accounts.</li>
                  <li>• Organise travel, fuel and SaaS budgets by department.</li>
                  <li>• Use supported spending caps and freeze controls.</li>
                </ul>
              </motion.article>

              <motion.article
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="rounded-3xl border border-[#d4e7ec] bg-white p-8 shadow-sm"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eaf6f8] text-[#026381]">
                  <ReceiptText size={24} />
                </span>
                <h3 className="mt-5 text-2xl font-extrabold">Employee Reimbursements</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Employees pay approved expenses using personal funds and submit supporting
                  receipts for review and payout.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                  <li>• Practical for occasional one-off business purchases.</li>
                  <li>• Requires manual claim submission and approval cycles.</li>
                  <li>• Payouts follow the company&apos;s reimbursement schedule.</li>
                </ul>
              </motion.article>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-[#d4e7ec] bg-white">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#eaf5f7] text-xs uppercase tracking-wider text-[#0C3D4C]">
                    <tr>
                      <th className="px-5 py-3.5 font-extrabold">Aspect</th>
                      <th className="px-5 py-3.5 font-extrabold">Expense Cards</th>
                      <th className="px-5 py-3.5 font-extrabold">Reimbursements</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e6f0f2]">
                    {comparisonRows.map((row) => (
                      <tr key={row.feature} className="hover:bg-[#f9fcfd]">
                        <td className="px-5 py-3.5 font-semibold text-[#0C3D4C]">{row.feature}</td>
                        <td className="px-5 py-3.5 font-medium text-[#026381]">{row.card}</td>
                        <td className="px-5 py-3.5 text-slate-600">{row.claim}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* 6. 4-Column Transaction Status Strip */}
        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0289ad]">
                Status Reference
              </p>
              <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
                Understand Card Transaction Statuses
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#c6e1e7] px-4 py-2.5 text-xs font-bold text-[#0C3D4C] transition hover:border-[#0289ad] hover:bg-[#f3f9fb]"
            >
              <Headphones size={15} />
              Need Help?
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {statusItems.map(({ title, badge, icon: Icon, iconColor, text }, idx) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="rounded-2xl border border-[#d7e8ec] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#0289ad] hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-full border px-3 py-1 text-[11px] font-extrabold ${badge}`}
                  >
                    {title}
                  </span>
                  <Icon size={18} className={iconColor} aria-hidden="true" />
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-600">{text}</p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* 7. Dark Editorial Security Playbook + Interactive Safety Checklist */}
        <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-12">
          <div className="overflow-hidden rounded-3xl bg-[#072933] text-white shadow-lg">
            <div className="grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-[0.92fr_1.08fr]">
              <div className="relative">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/15">
                  <Image
                    src="/expense-cards/ec-security.jpg"
                    alt="Safe contactless card payment at a merchant counter"
                    fill
                    sizes="(max-width: 1024px) 90vw, 460px"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#072933]/95 via-[#072933]/65 to-transparent p-5">
                    <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                      <ShieldCheck size={14} />
                      Zero-Trust Card Habits
                    </p>
                    <p className="mt-1 text-xs leading-5 text-white/85">
                      Protecting PINs, OTPs and GST receipts keeps company funds secure during
                      everyday team transactions.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-cyan-300">
                      Responsible Card Usage
                    </p>
                    <h2 className="mt-1.5 text-2xl font-extrabold sm:text-3xl">
                      Team Safety Checklist
                    </h2>
                  </div>
                  <span className="rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold text-cyan-100">
                    {safetyChecked.length} / {safetyRules.length} reviewed
                  </span>
                </div>

                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/15">
                  <motion.div
                    animate={{ width: `${(safetyChecked.length / safetyRules.length) * 100}%` }}
                    transition={{ duration: 0.35 }}
                    className="h-full rounded-full bg-cyan-300"
                  />
                </div>

                <div className="mt-5 space-y-2.5">
                  {safetyRules.map((rule, index) => {
                    const checked = safetyChecked.includes(index);
                    return (
                      <label
                        key={rule}
                        className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-sm transition ${
                          checked
                            ? "border-cyan-300/40 bg-cyan-400/15 text-white"
                            : "border-white/10 bg-white/[0.06] text-cyan-50/90 hover:bg-white/10"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(event) => {
                            const isChecked = event.target.checked;
                            setSafetyChecked((prev) =>
                              isChecked ? [...prev, index] : prev.filter((item) => item !== index)
                            );
                          }}
                          className="mt-0.5 h-4 w-4 shrink-0 rounded accent-cyan-300"
                        />
                        <span>{rule}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Two-Column FAQ Accordion + Compact Gradient CTA */}
        <section className="border-t border-[#dcebed] bg-[#f4fafb] py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-12">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0289ad]">
                  Helpful Answers
                </p>
                <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
                  Frequently Asked Questions
                </h2>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  Clear answers about corporate expense cards, receipts, controls and how to get
                  started.
                </p>
                <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-900">
                  <AlertTriangle size={16} className="mt-0.5 shrink-0" />
                  <span>
                    Exact card limits, funding models and eligibility depend on your active card
                    programme and service agreement.
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                {faqs.map(([question, answer]) => (
                  <details
                    key={question}
                    className="group rounded-2xl border border-[#d7e8ec] bg-white px-5 py-4 transition open:border-[#0289ad] open:shadow-sm"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold text-[#0C3D4C] sm:text-base">
                      <span>{question}</span>
                      <ChevronDown
                        size={18}
                        className="shrink-0 text-[#0289ad] transition-transform duration-200 group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{answer}</p>
                  </details>
                ))}
              </div>
            </div>

            <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#0C3D4C] to-[#026381] px-8 py-9 text-white sm:flex-row">
              <div>
                <h2 className="text-xl font-extrabold sm:text-2xl">
                  Explore FinUnique Business Expense Services
                </h2>
                <p className="mt-1 text-sm text-cyan-50/85">
                  Speak with our team about eligible expense card tools or continue in the app.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setDownloadOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-extrabold text-[#0C3D4C] transition hover:bg-cyan-50"
                >
                  Download App
                  <ArrowRight size={16} />
                </button>
                <Link
                  href="/contact"
                  className="rounded-xl border border-white/40 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Contact Support
                </Link>
              </div>
            </div>
          </div>
        </section>

        <PaymentAppModal
          open={downloadOpen}
          onClose={() => setDownloadOpen(false)}
          service="Expense Cards"
        />
      </main>
    </MotionConfig>
  );
}
