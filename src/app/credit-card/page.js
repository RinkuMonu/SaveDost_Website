<<<<<<< HEAD
"use client";

=======
>>>>>>> ae6139874a53df0bcad21eda7b3a3c576282bcf0
import { BadgePercent, CheckCircle2, Clock3, CreditCard, ShieldCheck } from "lucide-react";
import ServiceBanner from "../../../components/ServiceBanner";
import CreditSlider from "../../../components/CreditSlider";
import CardGrid from "../../../components/CardGrid";
import CreditComp from "../../../components/CreditComp";
import FAQ from "../../../components/Bike Insurance/FAQ";
import ContactBanner from "../../../components/ContactBanner";

const creditFaqs = [
  {
    question: "What factors do banks check before approving a credit card?",
    answer:
      "Issuing banks evaluate age, income stability, employment type, credit score (CIBIL/Experian), existing debt obligations, and city/pincode serviceability. Final approval rests solely with the bank.",
  },
  {
    question: "What is the difference between a cashback card and a rewards card?",
    answer:
      "Cashback cards return a percentage of eligible spending directly as statement credit, while rewards cards accumulate points redeemable for vouchers, flights, hotels, or partner catalogues.",
  },
  {
    question: "Should I pay only the Minimum Amount Due?",
    answer:
      "Paying only the minimum avoids a late fee, but remaining balances attract high monthly finance charges (often 36%+ APR). Paying the full statement balance before the due date avoids interest.",
  },
  {
    question: "What are annual fees and fee-waiver milestones?",
    answer:
      "Many cards charge a joining or annual renewal fee, which banks may waive if your annual eligible spending crosses a stated milestone—always check the card's Most Important Terms & Conditions (MITC).",
  },
  {
    question: "How does credit utilisation affect my credit score?",
    answer:
      "Keeping card usage under roughly 30% of your total sanctioned credit limit and paying bills on time generally supports a healthier credit profile.",
  },
  {
    question: "Can I apply for a secured card without prior credit history?",
    answer:
      "Yes—several banks offer fixed-deposit-backed secured credit cards designed for first-time borrowers looking to build credit history responsibly.",
  },
  {
    question: "How do I pay my credit card bill safely?",
    answer:
      "Pay the Total Amount Due at least 2–3 days before the statement due date through supported bill-payment/bank rails and retain your confirmation receipt.",
  },
  {
    question: "Does submitting a credit card application guarantee approval?",
    answer:
      "No. Final eligibility, credit limit, fees, and card issuance decisions are made solely by the issuing bank or financial institution.",
  },
  {
    question: "What charges should I compare before choosing a credit card?",
    answer:
      "Compare joining and annual fees, fee-waiver spend criteria, finance charges on revolving dues, late-payment penalties, cash-advance fees, and foreign-currency markups.",
  },
];

const features = [
  {
    icon: Clock3,
    title: "Simple Application",
    text: "Complete the application with basic details and required documents through a clear process.",
  },
  {
    icon: BadgePercent,
    title: "Rewards & Offers",
    text: "Explore cards offering cashback, reward points, travel privileges, and lifestyle benefits.",
  },
  {
    icon: CreditCard,
    title: "Flexible Payments",
    text: "Use convenient payment options and convert eligible purchases into manageable EMIs.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Card Usage",
    text: "Benefit from security controls and assistance provided by the issuing bank.",
  },
];

export default function CreditCardPage() {
  const data = {
    id: 1,
    subheading: "Credit Card Solutions",
    heading: "Find a Credit Card That Fits Your Lifestyle",
    description:
      "Compare credit-card options for rewards, cashback, travel, shopping, and everyday spending—then choose benefits that match your needs.",
    bgImage: "/credit/creditbg.png",
    centerImage: "/credit/credit2.png",
    buttonText: "Explore Cards",
    buttonHref: "#credit-cards",
  };

  return (
    <main>
      {/* Existing top-section design and image remain unchanged; only copy is updated. */}
      <ServiceBanner data={data} />
      <CreditComp />
      <CreditSlider />

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Card Benefits
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Features designed for everyday convenience
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Understand the common advantages available across different credit-card options.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6 transition hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(12,61,76,0.1)]"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                  <Icon size={23} />
                </span>
                <h3 className="mt-5 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="credit-cards"
        className="scroll-mt-24 bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
      >
        <CardGrid />
      </section>

<<<<<<< HEAD
      {/* Credit Card Comparison & Responsible Usage Guide */}
=======
>>>>>>> ae6139874a53df0bcad21eda7b3a3c576282bcf0
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="overflow-hidden rounded-2xl border border-[#d7e9ed] shadow-[0_8px_22px_rgba(12,61,76,0.05)]">
            <div className="border-b border-[#d7e9ed] bg-[#f3f9fb] px-6 py-4">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Card Categories Compared
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#0C3D4C]">
                Pick the card type that matches how you spend
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead className="bg-[#0c3d4c] text-white">
                  <tr>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Card Type</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Primary Benefit</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Key Watch-Out</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Best Suited For</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3f0f3]">
                  {[
                    ["Cashback Cards", "Direct % return on online, food, or utility spend", "Monthly cashback caps & excluded MCCs", "Everyday online shoppers"],
                    ["Travel & Lounge Cards", "Airport lounge access, air miles & forex perks", "Higher annual fee & spend criteria", "Frequent flyers"],
                    ["Fuel & Commute Cards", "Fuel surcharge waivers & reward points", "Partner petrol pump restrictions", "Daily car/bike commuters"],
                    ["FD-Backed / Secured Cards", "Easier entry with fixed-deposit collateral", "FD stays lien-marked while card is active", "First-time credit builders"],
                  ].map(([type, benefit, watch, best]) => (
                    <tr key={type} className="hover:bg-[#f7fbfc]">
                      <th scope="row" className="px-6 py-4 font-extrabold text-[#0C3D4C]">{type}</th>
                      <td className="px-6 py-4 text-slate-600">{benefit}</td>
                      <td className="px-6 py-4 text-slate-600">{watch}</td>
                      <td className="px-6 py-4 text-slate-600">{best}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-[26px] border border-[#d7e9ed] bg-[#f7fbfc] p-6 sm:p-8">
            <h3 className="text-xl font-extrabold text-[#0C3D4C]">
              Smart habits before &amp; after getting a credit card
            </h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                "Read the MITC for joining fee, annual fee waiver, and forex markup.",
                "Pay the Total Amount Due (not just Minimum Due) every billing cycle.",
                "Keep credit utilisation comfortably under 30% of your limit.",
                "Disable international or unused tap-to-pay channels inside the bank app.",
                "Avoid ATM cash withdrawals on credit cards due to immediate interest & fees.",
                "Review monthly statements promptly to flag unrecognised charges.",
              ].map((tip) => (
                <li
                  key={tip}
                  className="flex items-start gap-2.5 rounded-xl border border-[#d9edf2] bg-white p-4 text-sm leading-6 text-slate-600"
                >
                  <CheckCircle2
                    size={17}
                    className="mt-1 shrink-0 text-[#65ae31]"
                    aria-hidden="true"
                  />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[24px] border border-[#d7e9ed] bg-[#0C3D4C] p-6 text-white sm:p-9">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9de4ef]">
              How Card Applications Work
            </p>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              4 steps from comparing cards to issuer decision
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["STEP 01", "Pick Card Category", "Choose cashback, rewards, travel, fuel, or FD-backed secured options matching your spending."],
                ["STEP 02", "Review Fees & Criteria", "Check annual fees, fee-waiver spend slabs, income requirements, and interest charges."],
                ["STEP 03", "Submit Application & KYC", "Provide accurate identity, income, and employment details for bank verification."],
                ["STEP 04", "Bank Review & Decision", "The issuing bank independently evaluates eligibility, credit limit, and card dispatch."],
              ].map(([step, title, text]) => (
                <article key={title} className="rounded-2xl border border-white/12 bg-white/7 p-5">
                  <span className="text-xs font-black tracking-[0.14em] text-[#91d05a]">{step}</span>
                  <h3 className="mt-2 text-base font-extrabold">{title}</h3>
                  <p className="mt-1.5 text-xs leading-5 text-white/75">{text}</p>
                </article>
              ))}
            </div>
            <p className="mt-5 text-xs leading-5 text-white/70">
              Important: finUnique facilitates card information and application journeys only.
              Approval, credit limit, rewards structure, and fees are determined solely by the
              issuing bank. Never share card CVVs, PINs, or OTPs with anyone.
            </p>
          </div>
        </div>
      </section>

      <FAQ
        faqs={creditFaqs}
        label="Credit Card Help"
        title="Credit Card FAQs"
        subheading="Clear answers on eligibility, cashback vs rewards, minimum due, utilisation, and secured cards. Approval is determined by the issuing bank."
      />
      <ContactBanner />
    </main>
  );
}
