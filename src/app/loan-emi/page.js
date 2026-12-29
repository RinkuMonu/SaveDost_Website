"use client";

import React from "react";
import EMICal2 from "../../../components/EMICal2";
import ToolscardsContent from "../../../components/Toolscards";
import ServiceBanner from "../../../components/ServiceBanner";
export default function LoanEMIPage() {
  // Loan-specific content rendered through the same hero used on the Credit Card page.
  const heroData = {
    subheading: "Loan EMI Calculator",
    heading: "Plan Your Loan With a Clear Monthly EMI",
    description:
      "Enter the loan amount, interest rate, and tenure to estimate your monthly EMI and understand the total repayment before making a decision.",
    bgImage: "/loan/loanbg.png",
    centerImage: "/image/loan-img.png",
    buttonText: "Calculate EMI",
    buttonHref: "#emi-calculator",
  };

  const data = [
    {
      title: "Accurate EMI Calculation",
      description:
        "Get precise EMI results based on loan amount, interest rate, and tenure for better financial planning.",
      image: "/images/money-transfer.jpg",
    },
    {
      title: "Instant EMI Results",
      description:
        "Calculate your monthly loan EMI instantly and plan your budget without confusion.",
      image: "/images/recharge-bills.jpg",
    },
    {
      title: "Smart Loan Planning",
      description:
        "Compare different loan options and choose the best EMI plan as per your financial needs.",
      image: "/images/verification.jpg",
    },
  ];

  return (
    <main className="flex min-h-screen flex-col overflow-hidden bg-[#f7fbfc]">
      {/* CREDIT-CARD-STYLE LOAN HERO: shared visual structure with loan-specific content. */}
      <ServiceBanner data={heroData} />

      {/* REDESIGNED CALCULATOR AREA: existing EMI state and calculations remain intact. */}
      <section id="emi-calculator" className="scroll-mt-24 bg-white px-4 sm:px-6 lg:px-12">
        <EMICal2 />
      </section>

      {/* REDESIGNED BENEFIT CARDS: content is unchanged, only presentation is updated. */}
      <section className="bg-[#eff8fa] px-4 py-14 sm:px-6 lg:px-12 lg:py-20">
        <ToolscardsContent cardsData={data} />
      </section>

      {/* finUnique Loan EMI Guide */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-6xl space-y-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
              finUnique EMI Planning
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#0C3D4C] sm:text-3xl">
              Calculate EMIs Across All finUnique Loans
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { title: "Personal Loan EMI", desc: "Plan fixed monthly repayments for weddings, travel, medical, or urgent personal expenses." },
                { title: "Business Loan EMI", desc: "Match working capital, inventory, or equipment loan EMIs with your business cash flow." },
                { title: "Home Loan EMI", desc: "Compare long-term tenures (10–30 years) to keep your housing EMI comfortable." },
                { title: "Gold Loan EMI", desc: "Estimate interest and principal repayment on short-term secured gold loans." },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                  <h3 className="text-base font-semibold text-[#0C3D4C]">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-[#6B7280]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      <section className="border-y border-[#dededb] bg-[#FAFAFA] px-4 py-14 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#75612f]">Loan Help Centre</p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-[#102b3f] sm:text-4xl">Loan EMI FAQs</h2>
          <div className="mt-8 divide-y divide-[#dededb] border-y border-[#dededb]">
            {[
              { q: "How is monthly EMI calculated?", a: "EMI depends on three factors: loan principal amount, annual interest rate, and repayment tenure in months." },
              { q: "Does a longer tenure reduce my EMI?", a: "Yes, a longer tenure lowers your monthly EMI, though total interest paid over the loan term is higher." },
              { q: "Can I use this calculator for Business and Personal Loans?", a: "Yes, you can adjust the amount, interest rate, and tenure to estimate EMIs for any loan type on finUnique." },
              { q: "Are there any charges for using the EMI calculator?", a: "No, the finUnique Loan EMI Calculator is completely free to use as many times as you like." },
              { q: "Can I change the loan tenure in the EMI calculator?", a: "Yes. Adjust the tenure field to compare how repayment length changes your estimated monthly EMI." },
              { q: "Does this calculator show the final lender quote?", a: "No. It provides an estimate only; the lending institution determines the approved rate, charges, tenure, and final repayment terms." },
            ].map((faq) => (
              <details key={faq.q} className="group px-1 open:bg-white">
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
