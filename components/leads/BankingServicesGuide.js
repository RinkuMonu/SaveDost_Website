"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  Building2,
  Calculator,
  CheckCircle2,
  ChevronDown,
  FileCheck2,
  Headphones,
  Info,
  Landmark,
  LockKeyhole,
  PiggyBank,
  RefreshCcw,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from "lucide-react";

const tabs = [
  { id: "savings-account", label: "Savings Account", icon: Wallet },
  { id: "demat-account", label: "Demat Account", icon: TrendingUp },
  { id: "fixed-deposit", label: "Fixed Deposit", icon: PiggyBank },
];

const bankingData = {
  "savings-account": {
    eyebrow: "Everyday Banking Guide",
    title: "Savings Account Features, KYC & Safe Usage",
    intro:
      "A savings account keeps your day-to-day money secure while earning bank-declared interest on your balance. It serves as the foundation for receiving salaries or transfers, paying utility bills, linking UPI, and building emergency reserves.",
    image: "/banking-services/accounts-real/savings-account.jpg",
    imageAlt: "Person handling Indian rupee banknotes",
    features: [
      {
        title: "Safe Liquid Storage",
        text: "Hold funds in an RBI-regulated bank with quick access via UPI, ATM, debit card, net banking, or branch counters.",
      },
      {
        title: "Bank-Declared Interest",
        text: "Balances earn periodic interest (typically calculated daily and credited quarterly) as declared by the respective bank.",
      },
      {
        title: "Payments & Auto-Debit Hub",
        text: "Set up salary credits, recurring utility bills, loan EMIs, SIPs, and government DBT credits smoothly.",
      },
      {
        title: "Nomination Facility",
        text: "Registering a nominee simplifies fund access for family members in case of an unforeseen event.",
      },
    ],
    stepsTitle: "Typical Savings Account Opening Process",
    steps: [
      {
        title: "Choose Account Variant",
        text: "Compare regular, salary, senior citizen, or basic zero-balance accounts based on monthly balance needs.",
      },
      {
        title: "Submit Application & Details",
        text: "Fill basic personal, address, occupation, and nominee details through the partner bank's onboarding journey.",
      },
      {
        title: "Complete KYC Verification",
        text: "Finish Video KYC, Aadhaar eKYC, or in-person document verification as required by the bank.",
      },
      {
        title: "Activate Account & UPI",
        text: "Once opened, receive account/IFSC details, set net-banking/debit-card PINs, and link UPI if desired.",
      },
    ],
    docsTitle: "Documents & KYC Commonly Required",
    docs: [
      "PAN card (or Form 60 where eligible under bank/regulatory norms)",
      "Valid officially valid document (OVD) for identity & address proof (e.g., Aadhaar, Passport, Voter ID, Driving Licence)",
      "Active mobile number linked with Aadhaar (for OTP / eKYC flows)",
      "Passport-size photograph or live video capture during Video KYC",
      "Email ID for monthly e-statements and security alerts",
    ],
    comparison: {
      heading: "Regular Savings Account vs Basic / Zero-Balance (BSBD) Account",
      subheading: "Understand key balance, cheque, and digital-banking differences before choosing.",
      columns: ["Regular Savings Account", "Basic / Zero-Balance Account"],
      rows: [
        { feature: "Minimum average balance (MAB)", values: ["Usually required (varies by bank & city)", "Nil minimum balance requirement"] },
        { feature: "Non-maintenance fee", values: ["Applicable if balance drops below MAB", "None on basic variant"] },
        { feature: "Free monthly withdrawals / cheques", values: ["Broader limits & add-on perks", "Standard basic limits per RBI/bank rules"] },
        { feature: "Best suited for", values: ["Salaried, families & higher usage", "Students, first-time & low-balance users"] },
      ],
    },
    guidanceTitle: "Minimum Balance, Transactions, Interest & Safety",
    guidanceItems: [
      {
        icon: Landmark,
        title: "Minimum Balance Awareness",
        text: "Check whether your bank computes Monthly Average Balance (MAB) or Quarterly Average Balance (QAB) and verify non-maintenance charges.",
      },
      {
        icon: CheckCircle2,
        title: "Transaction & Transfer Limits",
        text: "Review free ATM withdrawals, IMPS/NEFT/RTGS limits, debit card annual fees, and cash-deposit thresholds across home and non-home branches.",
      },
      {
        icon: ShieldCheck,
        title: "Interest & Account Safety",
        text: "Interest rates are set by each bank and may vary by balance slab. Enable SMS/email alerts, use strong unique PINs, and never share OTPs or CVVs.",
      },
    ],
    disclaimer:
      "Interest rates, minimum balance rules, fees, and account features are determined solely by the participating bank. finUnique assists with enquiry/onboarding navigation only.",
    faqsTitle: "Savings Account FAQs",
    faqs: [
      ["What is the difference between a Regular and a Zero-Balance savings account?", "A regular account usually requires maintaining a monthly or quarterly average balance (MAB/QAB), whereas a basic/zero-balance account requires no minimum balance though certain transaction limits may apply."],
      ["Can I open a savings account completely online?", "Many banks allow digital onboarding using Aadhaar eKYC and Video KYC, subject to bank eligibility, location, and regulatory limits."],
      ["Is PAN mandatory to open a savings account?", "Banks generally require PAN card details; if you do not hold a PAN, ask the bank whether Form 60 is acceptable for the chosen account type."],
      ["How is savings account interest calculated?", "Banks in India generally calculate savings interest on the daily closing balance and credit it quarterly or semi-annually at the bank's declared rate."],
      ["What happens if I fail to maintain the minimum average balance?", "On regular accounts, banks may levy a non-maintenance charge per their published tariff schedule. Verify whether you hold a zero-balance or salary variant if fees apply."],
      ["Is money in a savings account protected?", "Eligible deposits in insured banks are covered under DICGC deposit insurance up to prevailing statutory limits per depositor per bank."],
      ["Should I add a nominee when opening a savings account?", "Yes. Adding a nominee keeps account records complete and simplifies claim settlement for your family if needed."],
      ["Are UPI, IMPS, and NEFT available on every savings account?", "Most active digital savings accounts support UPI, NEFT, IMPS, and net banking once KYC is completed and mobile banking is activated."],
      ["How do I keep my savings account safe from online fraud?", "Enable instant transaction alerts, use biometric/app lock, avoid clicking unknown KYC-expiry SMS links, and never share OTPs, UPI PINs, or debit card CVVs."],
      ["What happens if a savings account stays inactive for a long time?", "Accounts with no customer-initiated transactions for extended periods (typically 24 months under RBI rules) may become inoperative/dormant. Contact your bank with updated KYC to reactivate it safely."],
    ],
    deepDive: {
      eyebrow: "Account Management & Transactions",
      heading: "Managing daily banking, transfers & dormant-account rules",
      items: [
        {
          title: "NEFT, IMPS, RTGS & UPI Hygiene",
          text: "Use UPI/IMPS for instant everyday payments, NEFT for routine batch transfers, and RTGS for large-value settlements—always verify beneficiary names and IFSC codes first.",
        },
        {
          title: "Monthly Statement Checks",
          text: "Review e-statements once a month to spot duplicate debits, unexpected bank charges, or forgotten recurring mandates (AutoPay/SI) early.",
        },
        {
          title: "ATM & Debit Card Controls",
          text: "Keep domestic/international online, tap-to-pay, and ATM withdrawal limits set to sensible amounts inside your bank's official mobile app.",
        },
        {
          title: "Re-KYC & Keeping Accounts Active",
          text: "Complete periodic Re-KYC requests directly inside official bank apps or branches—and make occasional genuine transactions to avoid dormant-account status.",
        },
      ],
    },
  },

  "demat-account": {
    eyebrow: "Capital Markets Guide",
    title: "What Is a Demat Account & How It Works",
    intro:
      "A Demat (Dematerialised) account holds financial securities—such as shares, ETFs, mutual fund units (in demat mode), and bonds—in electronic form instead of paper certificates. It works alongside a Trading account and a linked Bank account to buy, hold, and sell investments.",
    image: "/banking-services/accounts-real/demat-account.jpg",
    imageAlt: "Person reviewing financial market charts on a laptop",
    features: [
      {
        title: "Paperless Electronic Holding",
        text: "Eliminates physical share-certificate damage, theft, forgery, or loss by storing securities electronically with depositories (NSDL/CDSL).",
      },
      {
        title: "3-Account Workflow",
        text: "Bank account supplies funds, Trading account places buy/sell orders on exchanges, and Demat account holds your resulting securities.",
      },
      {
        title: "Corporate Action Credits",
        text: "Eligible dividends go to your linked bank account, while bonus shares or stock splits credit directly into your Demat holdings.",
      },
      {
        title: "Unified Portfolio Tracking",
        text: "Monitor holdings via your broker app and consolidated account statements (CAS) issued periodically by the depository.",
      },
    ],
    stepsTitle: "Typical Demat Account Opening & KYC Process",
    steps: [
      {
        title: "Provide PAN & Contact Details",
        text: "Verify your mobile number and email ID via OTP and enter your PAN details for KYC lookup.",
      },
      {
        title: "Upload Bank & Income Proofs",
        text: "Link an active bank account (via cancelled cheque/statement/penny drop); income proof applies mainly to F&O segments.",
      },
      {
        title: "Complete Digital KYC & IPV",
        text: "Finish Aadhaar-based eSign/DigiLocker fetch and live selfie/in-person verification (IPV) as mandated.",
      },
      {
        title: "Receive BO ID & Activate",
        text: "After depository verification, your unique 16-digit Demat BO ID activates for buying and holding eligible securities.",
      },
    ],
    docsTitle: "Documents Commonly Needed for Demat KYC",
    docs: [
      "PAN card (mandatory for securities market accounts)",
      "Aadhaar card or accepted address proof for KYC & eSign",
      "Bank proof (cancelled cheque, bank statement, or passbook showing account & IFSC)",
      "Recent photograph / live selfie for In-Person Verification (IPV)",
      "Income proof (ITR, salary slip, or statement) if activating derivatives (F&O) segment",
    ],
    comparison: {
      heading: "Demat Account vs Trading Account vs Bank Account",
      subheading: "Understand the distinct role each account plays in your investing setup.",
      columns: ["Demat Account", "Trading Account", "Bank Account"],
      rows: [
        { feature: "Primary purpose", values: ["Holds electronic securities", "Places buy/sell market orders", "Holds & transfers cash"] },
        { feature: "Maintained with", values: ["Depository (CDSL/NSDL) via DP", "SEBI-registered stockbroker", "RBI-regulated bank"] },
        { feature: "What sits inside", values: ["Shares, ETFs, bonds, demat MFs", "Order history & open positions", "Rupee balance & dividends"] },
        { feature: "Needed for delivery equity", values: [true, true, true] },
      ],
    },
    guidanceTitle: "Charges, Considerations & Investor Safety",
    guidanceItems: [
      {
        icon: FileCheck2,
        title: "Understand Typical Charges",
        text: "Check account-opening fee, Annual Maintenance Charge (AMC), brokerage per order, DP debit charges on selling, STT, GST, and stamp duty before opening.",
      },
      {
        icon: AlertTriangle,
        title: "Market Risk Awareness",
        text: "Securities held in a Demat account are market-linked. Equity prices fluctuate, and past performance never guarantees future returns.",
      },
      {
        icon: LockKeyhole,
        title: "Investor Safety Habits",
        text: "Enable two-factor login, review monthly/quarterly CAS statements, add a nominee, and never share Demat login credentials, TPIN, or OTPs.",
      },
    ],
    disclaimer:
      "Investments in securities markets are subject to market risks. Read all related documents carefully before investing. Brokerage, AMC, and partner availability vary by provider.",
    faqsTitle: "Demat Account FAQs",
    faqs: [
      ["Is a Demat account required to buy shares in India?", "Yes. To hold delivery-based equity shares electronically on Indian exchanges, you need a Demat account paired with a Trading account and linked bank account."],
      ["Who holds my shares—the broker or the depository?", "Your securities are held electronically in India's central depositories (NSDL or CDSL); the broker/DP simply acts as the authorised intermediary managing access."],
      ["What is AMC (Annual Maintenance Charge)?", "AMC is the yearly or quarterly fee charged by a Depository Participant (DP) to maintain your Demat account. Check whether zero-AMC or BSDA terms apply."],
      ["What is a BSDA Demat account?", "A Basic Services Demat Account (BSDA) offers reduced or nil maintenance charges for eligible small retail holdings within SEBI-defined value thresholds."],
      ["What is a TPIN used for?", "For CDSL accounts, a TPIN (Transaction PIN) plus OTP authorises selling delivery shares from your Demat account for added security."],
      ["Can I hold mutual funds and bonds inside a Demat account?", "Yes, mutual fund units purchased in demat mode, ETFs, sovereign bonds, and corporate debentures can be held alongside shares in one Demat account."],
      ["What happens if I only hold shares and stop trading?", "Your holdings stay safely recorded in the depository, though applicable AMC charges may still apply unless covered by BSDA or zero-AMC terms."],
      ["Can I open more than one Demat account?", "Yes, individuals may hold multiple Demat accounts across different Depository Participants, each linked to their PAN—just remember AMC and tracking apply separately."],
      ["How do I protect myself from unauthorised trades or scams?", "Verify contract notes and CAS statements regularly, avoid unofficial Telegram/WhatsApp 'guaranteed return' tips, enable 2FA, and never share passwords, OTPs, or TPINs."],
      ["Can I apply for IPOs or transfer shares between Demat accounts?", "Yes. Eligible retail IPO applications use ASBA/UPI blocking linked to your bank and Demat BO ID, while transferring holdings between your own Demat accounts uses authorised DIS/CDSL Easiest flows."],
    ],
    deepDive: {
      eyebrow: "Charges & Securities Management",
      heading: "Typical Demat cost heads & managing electronic holdings",
      items: [
        {
          title: "Brokerage, AMC & DP Charges",
          text: "Compare account-opening fee, annual maintenance charge (AMC), per-order brokerage, and DP debit fee charged when selling delivery shares.",
        },
        {
          title: "Statutory Taxes & Levies",
          text: "Exchange trades carry applicable statutory charges (such as STT, GST, exchange transaction fee, SEBI turnover fee, and stamp duty)—always check contract notes.",
        },
        {
          title: "Corporate Actions & Dividends",
          text: "Bonus shares and stock splits credit straight to your Demat BO ID, while eligible dividends credit to the bank account mapped to that Demat record.",
        },
        {
          title: "CAS & Nomination Reviews",
          text: "Cross-check monthly/quarterly Consolidated Account Statements (CAS) sent by NSDL/CDSL and keep your nominee details current for family protection.",
        },
      ],
    },
  },

  "fixed-deposit": {
    eyebrow: "Term Deposit Guide",
    title: "Fixed Deposit (FD) Tenures, Interest & Maturity",
    intro:
      "A Fixed Deposit lets you lock a lump-sum amount with a bank or eligible institution for a fixed tenure at a pre-agreed interest rate announced at booking. Unlike market-linked investments, FD interest is declared upfront for predictable planning.",
    image: "/banking-services/accounts-real/fixed-deposit.jpg",
    imageAlt: "People reviewing financial documents and planning savings",
    features: [
      {
        title: "Pre-Declared Interest Rate",
        text: "The applicable interest rate is fixed at booking for your chosen tenure, shielding principal from daily equity-market swings.",
      },
      {
        title: "Flexible Tenure Options",
        text: "Banks commonly offer deposits spanning short-term windows (e.g., 7 days–1 year) through multi-year terms (up to 10 years).",
      },
      {
        title: "Senior Citizen Rate Option",
        text: "Many banks offer slightly higher FD interest rates to eligible senior citizens, subject to each bank's active card rate.",
      },
      {
        title: "Loan / Overdraft Against FD",
        text: "Where offered by the bank, eligible FDs can serve as collateral for an overdraft instead of breaking the deposit early.",
      },
    ],
    stepsTitle: "How Fixed Deposit Investments Work",
    steps: [
      {
        title: "Choose Amount & Tenure",
        text: "Decide the lump-sum deposit and match the maturity period to when you will actually need the funds.",
      },
      {
        title: "Pick Payout Mode",
        text: "Choose Cumulative (interest compounds & pays at maturity) or Non-Cumulative (monthly/quarterly/annual payout).",
      },
      {
        title: "Set Maturity Instruction",
        text: "Select either auto-renewal (principal only or principal + interest) or automatic credit to your linked savings account.",
      },
      {
        title: "Track Receipt & Maturity",
        text: "Save your FD advice/receipt noting principal, declared rate, maturity date, nominee, and TDS preferences.",
      },
    ],
    docsTitle: "Information & Documents Typically Needed",
    docs: [
      "Existing active savings account (for easiest online FD booking) or completed bank KYC",
      "PAN card (important for accurate TDS handling on interest income)",
      "Identity & address proof if opening a standalone FD with a new bank",
      "Nomination details for the deposit receipt",
      "Form 15G / 15H (where eligible) submitted per tax rules if seeking TDS exemption",
    ],
    comparison: {
      heading: "Cumulative FD vs Non-Cumulative FD",
      subheading: "Pick the payout structure matching whether you want long-term compounding or regular income.",
      columns: ["Cumulative FD", "Non-Cumulative FD"],
      rows: [
        { feature: "When interest is paid", values: ["At maturity (compounded)", "Monthly, quarterly, half-yearly or yearly"] },
        { feature: "Compounding effect", values: ["Higher (interest earns interest)", "Lower (interest paid out regularly)"] },
        { feature: "Regular cash-flow income", values: [false, true] },
        { feature: "Best suited for", values: ["Goal-based lump-sum growth", "Retirees & regular expense support"] },
      ],
    },
    guidanceTitle: "Premature Withdrawal, Penalties, Taxes & Renewal",
    guidanceItems: [
      {
        icon: AlertTriangle,
        title: "Premature Withdrawal & Penalty",
        text: "Non-callable FDs cannot be broken early. Regular callable FDs allow early closure, usually paying interest for the held period minus a bank-specified penalty.",
      },
      {
        icon: RefreshCcw,
        title: "Renewal & Maturity Process",
        text: "Check maturity instructions before the due date—auto-renewed FDs lock into the prevailing card rate on the renewal date, not the old booking rate.",
      },
      {
        icon: Info,
        title: "Taxation & TDS Reminder",
        text: "FD interest is taxable according to your income-tax slab, and banks deduct TDS when annual interest crosses statutory thresholds (5-year tax-saver FDs carry a lock-in).",
      },
    ],
    disclaimer:
      "FD interest rates, lock-ins, tax-saver eligibility, and premature-withdrawal penalties vary by bank and date. Any calculator example below is strictly illustrative.",
    faqsTitle: "Fixed Deposit FAQs",
    faqs: [
      ["What is the difference between Cumulative and Non-Cumulative FD?", "Cumulative FDs reinvest interest (compounding) and pay the entire sum at maturity; Non-Cumulative FDs pay interest periodically (monthly, quarterly, or annually) for regular income."],
      ["Can I withdraw a Fixed Deposit before maturity?", "Standard callable FDs generally allow premature withdrawal, though banks typically apply the lower held-period interest rate minus an early-withdrawal penalty. Non-callable FDs disallow early closure."],
      ["What is a 5-year Tax-Saver FD?", "A notified 5-year tax-saving bank FD qualifies for eligible deductions under prevailing tax rules (subject to chosen tax regime) but comes with a strict 5-year lock-in period and no premature withdrawal."],
      ["Is Fixed Deposit interest tax-free?", "No. Interest earned on regular bank FDs is taxable as income as per your applicable tax slab. Banks may deduct TDS if annual interest crosses statutory limits."],
      ["What happens on maturity if I forget to withdraw my FD?", "Depending on the instruction chosen at booking, the FD either auto-renews at the bank's prevailing rate on maturity or transfers principal + interest to your linked savings account."],
      ["Do senior citizens get higher FD interest rates?", "Many banks offer additional interest bps for eligible senior citizens over standard card rates—confirm exact eligibility and rate with the bank before booking."],
      ["Is it better to split one large FD into smaller deposits?", "FD laddering (splitting across multiple tenures or smaller receipts) improves liquidity so you only break a smaller deposit if urgent cash is needed."],
      ["Are bank Fixed Deposits insured?", "Eligible deposits held in DICGC-insured banks are covered up to the prevailing statutory deposit-insurance limit per depositor per bank (covering principal + interest)."],
      ["What is FD auto-renewal rate risk?", "When an FD auto-renews, it locks in the bank's current rate on that renewal date—always review prevailing rates before letting a deposit roll over automatically."],
      ["What is the difference between a Callable and Non-Callable FD?", "A callable FD permits premature withdrawal (usually with a penalty), whereas a non-callable FD disallows early exit until maturity—often offered only on larger deposit tiers."],
    ],
    deepDive: {
      eyebrow: "Interest Math & Exit Rules",
      heading: "How compounding, penalties & FD laddering work",
      items: [
        {
          title: "Quarterly Compounding Formula",
          text: "Most cumulative Indian bank FDs compound quarterly: A = P × (1 + r/4)^(4×t), where P is deposit, r is annual rate, and t is years. Effective yield slightly exceeds nominal rate.",
        },
        {
          title: "Simple vs Cumulative Payout",
          text: "Non-cumulative FDs pay simple/periodic interest to your savings account (monthly payouts are typically slightly discounted versus quarterly compounding).",
        },
        {
          title: "Callable vs Non-Callable Exit",
          text: "Breaking a callable FD early generally applies the lower held-period interest rate minus a bank-declared penalty. Check terms before locking emergency money.",
        },
        {
          title: "FD Laddering Strategy",
          text: "Splitting funds across staggered tenures (for example, 1-, 2-, and 3-year receipts) balances liquidity with predictable renewal windows.",
        },
      ],
    },
  },
};

function IllustrativeFdCalculator() {
  const [principal, setPrincipal] = useState(100000);
  const [rate, setRate] = useState(6.5);
  const [years, setYears] = useState(3);

  const p = Math.max(0, Number(principal) || 0);
  const r = Math.max(0, Number(rate) || 0) / 100;
  const t = Math.max(0.25, Number(years) || 1);
  // Quarterly compounding (standard Indian bank FD convention)
  const maturity = p * Math.pow(1 + r / 4, 4 * t);
  const interest = Math.max(0, maturity - p);
  const fmt = (n) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

  return (
    <div className="rounded-2xl border border-[#cde4ea] bg-[linear-gradient(135deg,#f1fafc,#f9fdff)] p-5 sm:p-7">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#026381] text-white">
          <Calculator size={19} aria-hidden="true" />
        </span>
        <div>
          <h4 className="text-base font-extrabold text-[#0C3D4C]">
            Illustrative FD Maturity Estimator (Quarterly Compounding)
          </h4>
          <p className="text-xs text-slate-600">
            Example calculation only — actual bank rates, compounding, and TDS vary by bank.
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <label className="block text-xs font-bold uppercase tracking-[0.08em] text-slate-600">
          Deposit Amount (₹)
          <input
            type="number"
            min="1000"
            step="5000"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#cfe5eb] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0C3D4C] outline-none focus:border-[#0289ad]"
          />
        </label>
        <label className="block text-xs font-bold uppercase tracking-[0.08em] text-slate-600">
          Illustrative Rate (% p.a.)
          <input
            type="number"
            min="1"
            max="12"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#cfe5eb] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0C3D4C] outline-none focus:border-[#0289ad]"
          />
        </label>
        <label className="block text-xs font-bold uppercase tracking-[0.08em] text-slate-600">
          Tenure (Years)
          <input
            type="number"
            min="0.5"
            max="10"
            step="0.5"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#cfe5eb] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0C3D4C] outline-none focus:border-[#0289ad]"
          />
        </label>
      </div>

      <div className="mt-5 grid gap-3 rounded-xl border border-[#d9edf2] bg-white p-4 sm:grid-cols-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Principal</p>
          <p className="mt-1 text-lg font-extrabold text-[#0C3D4C]">{fmt(p)}</p>
        </div>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Illustrative Interest</p>
          <p className="mt-1 text-lg font-extrabold text-[#57932d]">{fmt(interest)}</p>
        </div>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Estimated Maturity</p>
          <p className="mt-1 text-lg font-extrabold text-[#026381]">{fmt(maturity)}</p>
        </div>
      </div>
    </div>
  );
}

export default function BankingServicesGuide() {
  const [activeTab, setActiveTab] = useState("savings-account");
  const [openFaq, setOpenFaq] = useState(0);
  const current = bankingData[activeTab];

  const handleTab = (id) => {
    setActiveTab(id);
    setOpenFaq(0);
  };

  return (
    <section className="bg-[#f1f8fa] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl space-y-10">
        {/* Header + Interactive Switcher */}
        <div className="text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
            Complete Banking Guides
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#0C3D4C] sm:text-4xl">
            Savings Account, Demat Account &amp; Fixed Deposit
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600">
            Select a banking service below to review features, KYC documents, opening steps,
            charges, safety guidance, and detailed FAQs.
          </p>

          <div
            role="tablist"
            aria-label="Banking service guides"
            className="mx-auto mt-7 inline-flex flex-wrap justify-center gap-2 rounded-2xl border border-[#d7e9ed] bg-white p-2 shadow-sm"
          >
            {tabs.map(({ id, label, icon: Icon }) => {
              const selected = activeTab === id;
              return (
                <button
                  key={id}
                  id={`tab-${id}`}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => handleTab(id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-extrabold transition ${
                    selected
                      ? "bg-[#0C3D4C] text-white shadow-sm"
                      : "text-[#0C3D4C] hover:bg-[#eff8fa]"
                  }`}
                >
                  <Icon size={17} aria-hidden="true" />
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Detailed Product Panel */}
        <div
          id={activeTab}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
          className="overflow-hidden rounded-[28px] border border-[#d7e9ed] bg-white shadow-[0_18px_45px_rgba(12,61,76,0.07)]"
        >
          {/* Intro */}
          <div className="grid items-center gap-8 bg-[linear-gradient(135deg,#eaf8fb_0%,#f8fcfd_70%,#eff8ec_100%)] p-6 sm:p-10 lg:grid-cols-[1.1fr_.9fr]">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                {current.eyebrow}
              </p>
              <h3 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                {current.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{current.intro}</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {current.features.map((feat) => (
                  <article
                    key={feat.title}
                    className="rounded-2xl border border-[#d9edf2] bg-white p-4"
                  >
                    <h4 className="flex items-center gap-1.5 text-sm font-extrabold text-[#0C3D4C]">
                      <BadgeCheck size={15} className="shrink-0 text-[#65ae31]" aria-hidden="true" />
                      <span>{feat.title}</span>
                    </h4>
                    <p className="mt-1.5 text-xs leading-5 text-slate-600">{feat.text}</p>
                  </article>
                ))}
              </div>
            </div>
            <div className="relative mx-auto h-64 w-full max-w-sm overflow-hidden rounded-3xl border border-white bg-white/80 p-4 shadow-[0_14px_34px_rgba(12,61,76,0.08)] sm:h-72">
              <Image
                src={current.image}
                alt={current.imageAlt}
                fill
                sizes="(max-width: 1024px) 90vw, 380px"
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* FD Illustrative Estimator */}
          {activeTab === "fixed-deposit" && (
            <div className="border-t border-[#e3f0f3] bg-white p-6 sm:p-10">
              <IllustrativeFdCalculator />
            </div>
          )}

          {/* Opening Steps */}
          <div className="border-t border-[#e3f0f3] bg-[#07566c] p-6 text-white sm:p-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9de4ef]">
              Process Overview
            </p>
            <h3 className="mt-2 text-2xl font-extrabold">{current.stepsTitle}</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {current.steps.map((step, i) => (
                <article key={step.title} className="rounded-2xl border border-white/12 bg-white/7 p-5">
                  <span className="text-xs font-black tracking-[0.14em] text-[#91d05a]">
                    STEP 0{i + 1}
                  </span>
                  <h4 className="mt-2 text-base font-extrabold text-white">{step.title}</h4>
                  <p className="mt-1.5 text-xs leading-5 text-white/75">{step.text}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Comparison Table & Documents */}
          <div className="grid gap-8 border-t border-[#e3f0f3] bg-[#eaf7f9] p-6 sm:p-10 lg:grid-cols-[1.15fr_.85fr]">
            <div className="overflow-hidden rounded-2xl border border-[#d7e9ed] bg-white shadow-sm">
              <div className="border-b border-[#d7e9ed] bg-[#f3f9fb] px-5 py-4">
                <h3 className="text-lg font-extrabold text-[#0C3D4C]">{current.comparison.heading}</h3>
                <p className="mt-0.5 text-xs text-slate-600">{current.comparison.subheading}</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[500px] text-left text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
                  <thead className="bg-[#0C3D4C] text-white">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">Feature</th>
                      {current.comparison.columns.map((col) => (
                        <th key={col} scope="col" className="px-4 py-3 font-semibold">{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e3f0f3]">
                    {current.comparison.rows.map((row) => (
                      <tr key={row.feature} className="hover:bg-[#f7fbfc]">
                        <th scope="row" className="px-4 py-3 font-bold text-[#0C3D4C]">{row.feature}</th>
                        {row.values.map((v, i) => (
                          <td key={`${row.feature}-${i}`} className="px-4 py-3 text-xs text-slate-600">
                            {v === true ? (
                              <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                                <CheckCircle2 size={14} aria-hidden="true" /> Yes
                              </span>
                            ) : v === false ? (
                              <span className="text-slate-400">No</span>
                            ) : (
                              v
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-sm">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                <FileCheck2 size={20} aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{current.docsTitle}</h3>
              <ul className="mt-4 space-y-2.5 text-xs leading-5 text-slate-600">
                {current.docs.map((doc) => (
                  <li key={doc} className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#65ae31]" aria-hidden="true" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Deep Dive Product-Specific Section */}
          {current.deepDive && (
            <div className="border-t border-[#e3f0f3] bg-white p-6 sm:p-10">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                {current.deepDive.eyebrow}
              </p>
              <h3 className="mt-1.5 text-xl font-extrabold text-[#0C3D4C] sm:text-2xl">
                {current.deepDive.heading}
              </h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {current.deepDive.items.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-5 transition hover:border-[#8bcbd6] hover:bg-white hover:shadow-sm"
                  >
                    <h4 className="text-sm font-extrabold text-[#0C3D4C]">{item.title}</h4>
                    <p className="mt-2 text-xs leading-5 text-slate-600">{item.text}</p>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Safety, Charges & Important Guidance */}
          <div className="border-t border-[#e3f0f3] bg-white p-6 sm:p-10">
            <h3 className="text-xl font-extrabold text-[#0C3D4C]">{current.guidanceTitle}</h3>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {current.guidanceItems.map(({ icon: Icon, title, text }) => (
                <article key={title} className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-5">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <h4 className="mt-3.5 text-sm font-extrabold text-[#0C3D4C]">{title}</h4>
                  <p className="mt-1.5 text-xs leading-5 text-slate-600">{text}</p>
                </article>
              ))}
            </div>
            <p className="mt-5 flex items-start gap-2 rounded-xl border border-[#d7e9ed] bg-[#f3f9fb] p-3.5 text-xs leading-5 text-slate-600">
              <Info size={16} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
              <span>{current.disclaimer}</span>
            </p>
          </div>

          {/* FAQs */}
          <div className="border-t border-[#e3f0f3] bg-[#f6fafb] p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                  Frequently Asked Questions ({current.faqs.length})
                </p>
                <h3 className="mt-1.5 text-2xl font-extrabold text-[#0C3D4C]">{current.faqsTitle}</h3>
              </div>
              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#026381] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#0C3D4C]"
              >
                <Headphones size={14} aria-hidden="true" />
                Ask Support
              </Link>
            </div>
            <div className="mt-6 divide-y divide-[#dcebed] rounded-2xl border border-[#dcebed] bg-white px-5">
              {current.faqs.map(([q, a], idx) => {
                const open = openFaq === idx;
                return (
                  <div key={q}>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-extrabold text-[#0C3D4C] hover:text-[#0289ad]"
                    >
                      <span>{q}</span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 transition-transform ${open ? "rotate-180 text-[#0289ad]" : ""}`}
                        aria-hidden="true"
                      />
                    </button>
                    {open && <p className="pb-4 pr-6 text-xs leading-6 text-slate-600">{a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* All 3 Products At-a-Glance Comparison */}
        <div className="overflow-hidden rounded-[24px] border border-[#d7e9ed] bg-white shadow-[0_10px_28px_rgba(12,61,76,0.06)]">
          <div className="border-b border-[#d7e9ed] bg-[#f3f9fb] px-6 py-4">
            <h3 className="text-lg font-extrabold text-[#0C3D4C]">
              Savings Account vs Demat Account vs Fixed Deposit
            </h3>
            <p className="mt-0.5 text-xs text-slate-600">
              Match each banking service to your liquidity, safety, and long-term goals.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
              <thead className="bg-[#0C3D4C] text-white">
                <tr>
                  <th scope="col" className="px-6 py-3.5 font-semibold">Feature</th>
                  <th scope="col" className="px-6 py-3.5 font-semibold">Savings Account</th>
                  <th scope="col" className="px-6 py-3.5 font-semibold">Demat Account</th>
                  <th scope="col" className="px-6 py-3.5 font-semibold">Fixed Deposit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e3f0f3]">
                {[
                  ["Primary role", "Daily spending & liquid reserve", "Electronic holding of securities", "Fixed-tenure lump-sum savings"],
                  ["Liquidity / access", "Immediate (UPI / ATM / transfer)", "Market hours + settlement cycle", "Fixed term (early exit penalty may apply)"],
                  ["Return nature", "Bank-declared savings interest", "Market-linked (not guaranteed)", "Pre-declared fixed rate at booking"],
                  ["Typical regulator", "RBI-regulated bank", "SEBI / NSDL / CDSL framework", "RBI-regulated bank / issuer"],
                ].map(([f, s, d, fd]) => (
                  <tr key={f} className="hover:bg-[#f7fbfc]">
                    <th scope="row" className="px-6 py-3.5 font-bold text-[#0C3D4C]">{f}</th>
                    <td className="px-6 py-3.5 text-xs text-slate-600">{s}</td>
                    <td className="px-6 py-3.5 text-xs text-slate-600">{d}</td>
                    <td className="px-6 py-3.5 text-xs text-slate-600">{fd}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Cross-links to Loans */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#d7e9ed] bg-white p-6">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
              <Building2 size={21} aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-base font-extrabold text-[#0C3D4C]">
                Also exploring credit options?
              </h3>
              <p className="text-xs text-slate-600">
                Compare Instant Loan, Personal Loan, and Business Loan guidance.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5 text-xs font-bold">
            <Link href="/instant-loan" className="inline-flex items-center gap-1 rounded-xl bg-[#f3f9fb] px-3.5 py-2 text-[#026381] hover:bg-[#dff3f7]">
              Instant Loan <ArrowRight size={13} aria-hidden="true" />
            </Link>
            <Link href="/loan/personal-loan" className="inline-flex items-center gap-1 rounded-xl bg-[#f3f9fb] px-3.5 py-2 text-[#026381] hover:bg-[#dff3f7]">
              Personal Loan <ArrowRight size={13} aria-hidden="true" />
            </Link>
            <Link href="/loan/business-loan" className="inline-flex items-center gap-1 rounded-xl bg-[#f3f9fb] px-3.5 py-2 text-[#026381] hover:bg-[#dff3f7]">
              Business Loan <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
