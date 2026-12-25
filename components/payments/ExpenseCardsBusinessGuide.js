"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

const categories = [
  {
    name: "Employee Expenses",
    title: "Simplify Everyday Employee Spending",
    text: "Organise approved employee purchases without relying entirely on personal payments and manual reimbursements. Define spending policies for office supplies, client meetings, equipment and other approved business requirements."
  },
  {
    name: "Travel & Fuel",
    title: "Manage Business Travel and Fuel Expenses",
    text: "Plan transport, fuel, parking, accommodation and meal budgets for travelling employees. Maintain separate expense records for each business trip and review actual costs against the approved budget."
  },
  {
    name: "Subscriptions",
    title: "Organise Software and Recurring Expenses",
    text: "Track software subscriptions, digital tools, cloud services and recurring business purchases. Review renewal dates, assign responsible owners and identify unnecessary subscriptions."
  },
  {
    name: "Branch Expenses",
    title: "Manage Department and Branch Spending",
    text: "Create separate planned budgets for departments and branches. Organise supplier invoices, maintenance expenses, office equipment and operational purchases according to business requirements."
  }
];

const articles = [
  {
    title: "Employee Expense Cards for Growing Businesses",
    text: "As businesses grow, managing expenses across employees and departments becomes increasingly important. A structured expense card arrangement can help separate approved business purchases from personal spending. Companies can define purchase categories, spending policies and responsibilities for individual employees, subject to the available card controls."
  },
  {
    title: "Corporate Travel Expense Management",
    text: "Business travel involves several different cost categories, including transportation, accommodation, meals and parking. Establish a planned travel budget before departure, retain merchant receipts and review expenses after each trip. This gives finance teams a clearer understanding of travel-related spending."
  },
  {
    title: "Fuel and Transportation Expenses",
    text: "Businesses with delivery teams, sales representatives and field employees often need to manage regular transportation expenses. Maintain trip records, fuel receipts and approved travel allocations to understand operational costs and identify unexpected spending."
  },
  {
    title: "Department-wise Budget Planning",
    text: "Different departments have different operational requirements. Sales teams may require travel budgets, administration teams may purchase office supplies, and technology teams may manage subscriptions. Planning separate allocations makes it easier to monitor departmental spending and review budget performance."
  },
  {
    title: "Corporate Purchase Approvals",
    text: "Create a consistent approval process for business purchases. Routine expenses can follow an established policy, while larger or unusual purchases may require additional review. Clearly defined responsibilities help employees understand which expenses are permitted."
  },
  {
    title: "Expense Tracking and Reconciliation",
    text: "Compare posted card transactions with employee receipts, supplier invoices and approved purchase records. Investigate missing documentation, duplicate transactions and unexpected merchant charges before completing monthly reconciliation."
  },
  {
    title: "Manage Recurring Business Payments",
    text: "Keep a record of active software services, subscriptions and renewal dates. Assign responsibility for each recurring expense and regularly review whether the service is still required. Card acceptance and recurring payments depend on applicable issuer and merchant terms."
  },
  {
    title: "Expense Card Security",
    text: "Keep card information confidential and never share OTPs or security credentials. Review unfamiliar transactions promptly, contact the authorised support channel and use available card-blocking controls where supported by the issuing partner."
  }
];

/*
const questions = [
  ["Who can benefit from business expense cards?", "Businesses with employees, departments, field teams and recurring operational purchases may benefit from structured expense management."],
  ["Can expense cards be used for travel?", "Eligible travel purchases may be supported depending on the card product and merchant acceptance."],
  ["Can businesses plan separate employee budgets?", "Yes. Businesses can create separate planned budgets. Actual card limit settings depend on issuer capabilities."],
  ["Why should employees retain receipts?", "Receipts provide purchase details and help finance teams verify and reconcile business expenses."],
  ["Does the calculator change my card limit?", "No. It provides a planning estimate only and does not access accounts or change card limits."]
];
*/

export default function ExpenseCardsBusinessGuide() {
  const pathname = usePathname();
  const [active, setActive] = useState(0);
  const [employees, setEmployees] = useState("10");
  const [budget, setBudget] = useState("5000");

  if (pathname !== "/expense-cards" &&
      pathname !== "/expense-cards/") return null;

  const valid = employees !== "" && budget !== "" &&
    Number.isInteger(Number(employees)) &&
    Number(employees) > 0 && Number(budget) >= 0 &&
    Number.isFinite(Number(employees) * Number(budget));

  const total = valid ? Number(employees) * Number(budget) : 0;

  return (
    <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">

        <div className="bg-[#edf8fa] p-6 md:p-10">
          <h2 className="text-2xl font-bold text-[#103f4d] md:text-3xl">
            Expense Cards for Every Business Need
          </h2>
          <p className="mt-3 text-slate-600">
            Explore practical ways to organise employee spending,
            business travel and everyday corporate expenses.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {categories.map((item, index) => (
              <button
                key={item.name}
                type="button"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
                className={active === index
                  ? "rounded-xl bg-[#05627c] px-5 py-3 text-sm font-semibold text-white"
                  : "rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#103f4d] hover:bg-slate-100"}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="mt-5 rounded-2xl bg-white p-6" aria-live="polite">
            <h3 className="text-xl font-bold text-[#103f4d]">
              {categories[active].title}
            </h3>
            <p className="mt-3 leading-7 text-slate-600">
              {categories[active].text}
            </p>
          </div>
        </div>

        <div className="bg-[#103f4d] p-6 text-white md:p-10">
          <h2 className="text-2xl font-bold">
            Monthly Business Expense Calculator
          </h2>
          <p className="mt-2 text-slate-200">
            Estimate your monthly employee spending allocation.
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <label className="block">
              Number of Employees
              <input
                type="number"
                min="1"
                step="1"
                value={employees}
                onChange={e => setEmployees(e.target.value)}
                className="mt-2 w-full rounded-lg bg-white p-3 text-slate-900"
              />
            </label>
            <label className="block">
              Monthly Budget per Employee (₹)
              <input
                type="number"
                min="0"
                value={budget}
                onChange={e => setBudget(e.target.value)}
                className="mt-2 w-full rounded-lg bg-white p-3 text-slate-900"
              />
            </label>
            <div className="rounded-xl bg-white p-4 text-[#103f4d]" aria-live="polite">
              <p className="text-sm font-semibold">Estimated Monthly Budget</p>
              <p className="mt-2 break-words text-2xl font-bold">
                {valid ? total.toLocaleString("en-IN", {
                  style: "currency", currency: "INR"
                }) : "Enter valid amounts"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setEmployees("10");
              setBudget("5000");
            }}
            className="mt-5 rounded-lg bg-white px-5 py-2 font-semibold text-[#103f4d]"
          >
            Reset Calculator
          </button>
          <p className="mt-4 text-xs text-slate-200">
            Illustrative budget estimate only. No actual card limits or payments are changed.
          </p>
        </div>

        <div className="p-6 md:p-10">
          <h2 className="text-2xl font-bold text-[#103f4d]">
            Complete Guide to Business Expense Management
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {articles.map(item => (
              <article key={item.title} className="rounded-2xl border border-slate-200 bg-[#f6fbfc] p-6">
                <h3 className="text-lg font-bold text-[#103f4d]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/*
        <div className="bg-[#edf8fa] p-6 md:p-10">
          <h2 className="text-2xl font-bold text-[#103f4d]">
            Frequently Asked Questions About Business Spending
          </h2>
          <div className="mt-5 space-y-3">
            {questions.map(([question, answer]) => (
              <details key={question} className="rounded-xl border border-slate-200 bg-white p-4">
                <summary className="cursor-pointer font-semibold text-[#103f4d]">
                  {question}
                </summary>
                <p className="mt-3 leading-7 text-slate-600">{answer}</p>
              </details>
            ))}
          </div>
        </div>
        */}

        <div className="bg-[#103f4d] p-8 text-center text-white">
          <h2 className="text-2xl font-bold">
            Plan Your Business Expenses with FinUnique
          </h2>
          <p className="mt-3 text-slate-200">
            Contact our team to learn about available expense card services,
            eligibility and product terms.
          </p>
          <Link
            href="/contact"
            className="mt-5 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-[#103f4d]"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </section>
  );
}
