"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Lightbulb, Droplets, Fuel, Router, Smartphone,
  FileText, ShieldCheck, CheckCircle2, Clock
} from "lucide-react";
import styles from "./BillPaymentsExtras.module.css";

const categories = [
  {
    name: "Electricity",
    icon: Lightbulb,
    image: "/image/electricity-vect.webp",
    title: "Electricity Bill Payment",
    text: "Before paying an electricity bill, select your electricity distribution company and locate the consumer number printed on your latest invoice. Review the billing period, payable amount and due date. For supported prepaid meters, check the registered meter details before proceeding with a recharge.",
    details: ["Electricity provider", "Consumer or CA number", "Current bill amount and due date"]
  },
  {
    name: "Water",
    icon: Droplets,
    image: "/home/water3d.png",
    title: "Online Water Bill Payment",
    text: "Water utility bills may include consumption charges, fixed service fees and previous outstanding amounts. Check your municipal water board and registered consumer connection details. Review the latest payable amount before confirming a payment.",
    details: ["Municipal water board", "Consumer identification number", "Billing period"]
  },
  {
    name: "Gas",
    icon: Fuel,
    image: "/home/gasbill3d.png",
    title: "Gas Bills and LPG Payments",
    text: "Households using piped natural gas can review their consumption-based bills using the registered customer details. LPG refill payments follow the applicable distributor process. Confirm your gas provider and customer information before continuing.",
    details: ["Gas provider", "Registered customer or BP number", "Bill or booking reference"]
  },
  {
    name: "Broadband",
    icon: Router,
    image: "/image/broadband-vec.jpg",
    title: "Broadband and Landline Bill Payment",
    text: "Keep track of recurring internet and landline bills by reviewing your plan, registered account number and billing cycle. The amount may include subscription charges, additional usage or outstanding dues. Always verify account information before payment.",
    details: ["Internet service provider", "Account or subscriber ID", "Current subscription charges"]
  },
  {
    name: "Mobile & DTH",
    icon: Smartphone,
    image: "/home/bill-payments.png",
    title: "Mobile Postpaid and DTH Bills",
    text: "Review postpaid mobile bills and television subscription charges using the registered customer or subscriber details. Check your operator, billing period and applicable plan charges. Available services and payment options depend on the participating provider.",
    details: ["Registered mobile or subscriber number", "Service operator", "Plan or outstanding bill amount"]
  },
  {
    name: "Other Bills",
    icon: FileText,
    image: "/financial-payments/credit-card-bill.png",
    title: "Other Recurring Bill Payments",
    text: "Organise recurring obligations such as credit card bills, FASTag and eligible loan repayments alongside household utilities. Each category has its own account identifiers, billing rules and processing requirements. Verify the provider's current payment instructions.",
    details: ["Correct bill category", "Registered account reference", "Applicable payable amount"]
  }
];

const articles = [
  {
    title: "Manage Household Bills in One Monthly Plan",
    text: "Electricity, water, internet, gas and mobile services often have different billing dates. Creating a monthly expense plan helps households identify upcoming obligations and organise payments. Use the most recent invoices rather than relying on last month's amount, because consumption charges and subscription costs can change."
  },
  {
    title: "Understand Your Utility Bill Before Paying",
    text: "A utility invoice may contain several important details, including a billing period, consumer number, previous balance, service charges and payment due date. Review these details carefully. If a fetched amount differs from your expectations, check the original invoice or contact the service provider before authorising the payment."
  },
  {
    title: "Manage Bills for Multiple Properties",
    text: "Families and businesses may need to manage utility payments for more than one connection. Maintain a separate record of each property's electricity, gas, water and internet accounts. Use the correct consumer identification number and verify the registered account information to reduce payment errors."
  },
  {
    title: "Keep Track of Bill Due Dates",
    text: "Review upcoming billing dates regularly and include them in your preferred calendar or expense register. Account for weekends, holidays and any processing time specified by the provider. Paying before the applicable deadline can help avoid unnecessary late charges or interruptions, depending on the biller's terms."
  },
  {
    title: "Keep Digital Payment Receipts Organised",
    text: "Retain the transaction reference, date, biller name, amount and available payment confirmation. These records can help when reviewing household expenses or raising a billing query. Store receipts securely and avoid sharing sensitive account information through public channels."
  },
  {
    title: "What to Do When a Bill Payment Is Pending",
    text: "A pending status does not necessarily mean that the bill has been settled or that a transaction has failed. Check the available transaction status and your payment account before making another attempt. Contact the authorised support channel if the outcome remains unclear."
  },
  {
    title: "Avoid Common Bill Payment Mistakes",
    text: "Selecting the wrong biller or entering an incorrect consumer number may result in an unsuccessful or misdirected payment. Match the account identifier with the original invoice, verify the fetched information where available and review the final amount before confirming the transaction."
  },
  {
    title: "Review Monthly Utility Spending",
    text: "Comparing electricity, water, gas and internet expenses over several months can help households understand changes in their regular costs. Keep records by category and distinguish recurring charges from occasional fees. Use the information to build a realistic household expense plan."
  }
];

const fields = [
  "Electricity",
  "Water",
  "Gas",
  "Broadband",
  "Mobile Postpaid",
  "DTH",
  "Other Bills"
];

const checklist = [
  "Select the correct bill category and provider.",
  "Verify the registered consumer or account number.",
  "Review the payable amount and due date.",
  "Check the transaction status before retrying.",
  "Keep your available receipt and transaction reference."
];

const questions = [
  ["What details do I need for online bill payments?", "Required details vary by biller. Depending on the service, you may need a consumer number, account number, subscriber ID or registered mobile number."],
  ["Can I pay bills for another connection?", "Where supported, you may enter the registered details of another connection. Confirm the provider and account information before proceeding."],
  ["Why is my bill amount different from last month?", "Consumption, subscription changes, outstanding balances and additional provider charges can affect the total amount."],
  ["Why is my service provider not available?", "Biller availability depends on the connected directory and supported services. Check the provider name and category or contact support."],
  ["What should I do if my account is debited but the payment status is unclear?", "Check the transaction status and retain your reference number. Contact authorised support before attempting the same payment again."],
  ["Does the monthly bill calculator pay my bills?", "No. It is a planning tool that adds the amounts you enter. It does not fetch bills, debit money or schedule payments."]
];

export function BillPaymentsHeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="rounded-[28px] border border-[#d9e9ec] bg-white p-4 shadow-lg">
        <div className={`${styles.floating} relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#eef8fa]`}>
          <Image
            src="/bbps/billpayment.png"
            alt="Digital utility bill payment illustration"
            fill
            priority
            sizes="(max-width: 768px) 90vw, 420px"
            className="object-contain p-3"
          />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {[Lightbulb, Droplets, Fuel, Router, Smartphone].map((Icon, i) => (
          <span
            key={i}
            className={`${styles.serviceIcon} grid h-11 w-11 place-items-center rounded-xl border border-[#d9e9ec] bg-white text-[#026381]`}
            style={{ animationDelay: `${i * 0.24}s` }}
          >
            <Icon size={21} aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function BillPaymentsExtras() {
  const [active, setActive] = useState(0);
  const [amounts, setAmounts] = useState({});
  const [completed, setCompleted] = useState([]);

  const selected = categories[active];

  const total = fields.reduce((sum, field) => {
    const value = Number(amounts[field] || 0);
    return sum + (Number.isFinite(value) && value >= 0 ? value : 0);
  }, 0);

  const currency = total.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2
  });

  return (
    <>

      <section id="bill-category-guide" className="scroll-mt-28 border-t border-[#dcebed] bg-[#eef8fa] px-6 py-12 sm:px-10 lg:px-14 lg:py-16">

        <h2 className="text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
          Explore Everyday Bill Payment Services
        </h2>

        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
          Choose a utility category to understand the information you need before making a bill payment.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
          {categories.map(({ name, icon: Icon }, index) => (
            <button
              key={name}
              type="button"
              aria-pressed={active === index}
              onClick={() => setActive(index)}
              className={`flex min-h-14 items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition-colors ${
                active === index
                  ? "border-[#026381] bg-[#026381] text-white"
                  : "border-[#d9e9ec] bg-white text-[#0C3D4C] hover:bg-[#dff3f7]"
              }`}
            >
              <Icon size={18} aria-hidden="true" />
              {name}
            </button>
          ))}
        </div>

        <div className="mt-6 grid items-center gap-7 rounded-2xl border border-[#d9e9ec] bg-white p-6 lg:grid-cols-2" aria-live="polite">

          <div key={selected.name} className={styles.fadeIn}>
            <h3 className="text-xl font-extrabold text-[#0C3D4C]">
              {selected.title}
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              {selected.text}
            </p>

            <h4 className="mt-5 font-bold text-[#0C3D4C]">
              Keep these details ready
            </h4>

            <ul className="mt-3 space-y-3">
              {selected.details.map(detail => (
                <li key={detail} className="flex items-center gap-2 text-sm text-slate-600">
                  <CheckCircle2 size={16} className="shrink-0 text-green-600" />
                  {detail}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#f4fafb]">
            <Image
              key={selected.image}
              src={selected.image}
              alt={selected.title + " illustration"}
              fill
              sizes="(max-width: 768px) 90vw, 500px"
              className="object-contain p-5"
            />
          </div>
        </div>
      </section>

      <section id="bill-budget" className="scroll-mt-28 bg-[#0C3D4C] px-6 py-12 text-white sm:px-10 lg:px-14 lg:py-16">

        <h2 className="text-2xl font-extrabold sm:text-3xl">
          Monthly Household Bill Calculator
        </h2>

        <p className="mt-3 max-w-3xl text-sm leading-7 text-white/80">
          Enter your estimated monthly bill amounts to calculate
          your total household utility budget.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">

          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map(field => (
              <label key={field} className="block text-sm font-semibold">
                {field} (₹)
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0"
                  value={amounts[field] || ""}
                  onChange={event => {
                    const value = event.target.value;
                    if (value === "" || Number(value) >= 0) {
                      setAmounts(previous => ({
                        ...previous,
                        [field]: value
                      }));
                    }
                  }}
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-300"
                />
              </label>
            ))}
          </div>

          <div className="flex flex-col justify-center rounded-2xl bg-white p-6 text-[#0C3D4C]">
            <p className="text-sm font-semibold">
              Estimated Monthly Bill Budget
            </p>

            <p aria-live="polite" className="mt-3 break-words text-4xl font-extrabold text-[#026381]">
              {currency}
            </p>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              Combined total of the bill amounts you entered.
            </p>

            <button
              type="button"
              onClick={() => setAmounts({})}
              className="mt-5 rounded-xl bg-[#026381] px-5 py-3 font-semibold text-white hover:bg-[#0C3D4C]"
            >
              Reset Calculator
            </button>

            <p className="mt-4 text-xs leading-5 text-slate-500">
              Planning tool only. No actual bills are fetched or paid.
            </p>
          </div>

        </div>
      </section>

      <section className="bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-16">

        <h2 className="text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
          A Complete Guide to Online Bill Payments
        </h2>

        <p className="mt-3 text-sm leading-7 text-slate-600">
          Practical information to help you organise utility expenses,
          review bill details and maintain payment records.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {articles.map(item => (
            <article
              key={item.title}
              className="rounded-2xl border border-[#dcebed] bg-[#f7fbfc] p-6 transition-all motion-safe:hover:-translate-y-1 hover:shadow-md"
            >
              <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {item.text}
              </p>
            </article>
          ))}
        </div>

      </section>

      <section className="border-t border-[#dcebed] bg-[#eef8fa] px-6 py-12 sm:px-10 lg:px-14">

        <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
          Understanding Bill Payment Status
        </h2>

        <div className="mt-6 grid gap-4 md:grid-cols-3">

          <article className="rounded-2xl border border-green-200 bg-green-50 p-5">
            <CheckCircle2 size={24} className="text-green-700" />
            <h3 className="mt-3 font-extrabold text-green-800">Successful</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Review the confirmation details and retain your available transaction reference.
            </p>
          </article>

          <article className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <Clock size={24} className="text-amber-700" />
            <h3 className="mt-3 font-extrabold text-amber-800">Pending</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Check the latest transaction status before attempting another payment.
            </p>
          </article>

          <article className="rounded-2xl border border-red-200 bg-red-50 p-5">
            <ShieldCheck size={24} className="text-red-700" />
            <h3 className="mt-3 font-extrabold text-red-800">Failed or Unclear</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Check whether money was debited and contact authorised support if necessary.
            </p>
          </article>

        </div>
      </section>

      <section className="grid gap-8 bg-white px-6 py-12 sm:px-10 lg:grid-cols-2 lg:px-14 lg:py-16">

        <div>
          <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
            Bill Payment Safety Checklist
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            Review these important details before completing a utility payment.
            Never share your OTP, PIN or password with anyone.
          </p>

          <p aria-live="polite" className="mt-5 font-semibold text-[#026381]">
            {completed.length} of {checklist.length} completed
          </p>

          <div
            role="progressbar"
            aria-label="Checklist progress"
            aria-valuenow={completed.length}
            aria-valuemin={0}
            aria-valuemax={checklist.length}
            className="mt-3 h-3 overflow-hidden rounded-full bg-[#e1edef]"
          >
            <div
              className="h-full rounded-full bg-[#026381] transition-all"
              style={{ width: `${completed.length / checklist.length * 100}%` }}
            />
          </div>

          <Link
            href="/contact"
            className="mt-6 inline-flex rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white hover:bg-[#0C3D4C]"
          >
            Contact Support
          </Link>
        </div>

        <div className="rounded-2xl border border-[#dcebed] bg-[#f7fbfc] p-5">
          {checklist.map((item, index) => (
            <label key={item} className="flex cursor-pointer items-start gap-3 border-b border-slate-200 py-4 text-sm leading-6 text-slate-700">
              <input
                type="checkbox"
                checked={completed.includes(index)}
                onChange={event => {
                  const checked = event.target.checked;
                  setCompleted(previous => checked
                    ? [...previous, index]
                    : previous.filter(value => value !== index));
                }}
                className="mt-1 h-4 w-4 accent-[#026381]"
              />
              {item}
            </label>
          ))}

          <button
            type="button"
            onClick={() => setCompleted([])}
            className="mt-4 rounded-lg border border-[#026381] px-4 py-2 text-sm font-semibold text-[#026381]"
          >
            Reset Checklist
          </button>
        </div>
      </section>

      <section className="border-t border-[#dcebed] bg-[#f6fafb] px-6 py-12 sm:px-10 lg:px-14">

        <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
          More Questions About Bill Payments
        </h2>

        <div className="mt-6 space-y-3">
          {questions.map(([question, answer]) => (
            <details key={question} className="rounded-xl border border-[#d9e9ec] bg-white p-5">
              <summary className="cursor-pointer text-sm font-bold text-[#0C3D4C]">
                {question}
              </summary>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </section>

    </>
  );
}
