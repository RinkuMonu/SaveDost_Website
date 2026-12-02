import ServiceBanner from "../ServiceBanner";
import ContactBanner from "../ContactBanner";
import FAQ from "../Bike Insurance/FAQ";
import { ShieldCheck, HeartPulse, Wallet, Clock3, FileCheck2, PhoneCall } from "lucide-react";

const DATA = {
  "health-insurance": {
    features: [
      { icon: HeartPulse, title: "Hospitalization Cover", text: "Sample coverage for eligible hospitalization and treatment expenses." },
      { icon: ShieldCheck, title: "Cashless Network", text: "Sample cashless hospital support information for display." },
      { icon: Wallet, title: "Affordable Premiums", text: "Illustrative premium options for individuals and families." },
      { icon: FileCheck2, title: "Easy Claims", text: "Simple claim guidance with sample documentation checklist." },
    ],
    plans: [
      { name: "Individual Health", price: "₹499/mo*", cover: "₹5 Lakh", points: ["Cashless hospitalization", "Pre/post hospitalization", "24x7 support"] },
      { name: "Family Floater", price: "₹999/mo*", cover: "₹10 Lakh", points: ["Covers family members", "No-claim bonus info", "Easy renewal"] },
      { name: "Senior Care", price: "₹1,499/mo*", cover: "₹5 Lakh", points: ["Senior-focused benefits", "Day-care procedures", "Claim assistance"] },
    ],
    faqs: [
      { question: "What does health insurance cover?", answer: "Coverage depends on the policy. This page shows sample plan information for eligible hospitalization and medical expenses." },
      { question: "Can I cover my family?", answer: "Yes, family floater options are commonly available. Final eligibility and terms depend on insurer policy." },
      { question: "Is cashless treatment available?", answer: "Many insurers offer cashless treatment at network hospitals, subject to policy terms and approval." },
    ],
  },
  "life-insurance": {
    features: [
      { icon: ShieldCheck, title: "Family Protection", text: "Sample term-life benefit information for financial security." },
      { icon: Wallet, title: "Flexible Cover", text: "Illustrative cover amounts based on user needs." },
      { icon: Clock3, title: "Long-Term Planning", text: "Sample options for long-term protection goals." },
      { icon: PhoneCall, title: "Advisor Support", text: "Guidance for understanding policy terms and documents." },
    ],
    plans: [
      { name: "Term Protect", price: "₹399/mo*", cover: "₹50 Lakh", points: ["Pure protection plan", "Flexible tenure", "Nominee benefit"] },
      { name: "Family Secure", price: "₹799/mo*", cover: "₹1 Crore", points: ["Higher cover option", "Add-on riders info", "Tax benefit info*"] },
      { name: "Savings Plus", price: "₹1,199/mo*", cover: "₹25 Lakh", points: ["Protection + savings info", "Long-term planning", "Policy support"] },
    ],
    faqs: [
      { question: "What is life insurance?", answer: "Life insurance provides financial protection to nominees in eligible events, as per policy terms. Displayed plans are sample examples." },
      { question: "How much cover do I need?", answer: "Cover depends on income, liabilities, and family goals. Consult insurer/policy terms before purchase." },
      { question: "Are premiums fixed?", answer: "Premiums depend on plan, age, cover, and insurer underwriting." },
    ],
  },
  hospicash: {
    features: [
      { icon: Wallet, title: "Daily Cash Benefit", text: "Sample fixed daily cash benefit during eligible hospitalization." },
      { icon: ShieldCheck, title: "Simple Protection", text: "Supplementary cover alongside health insurance." },
      { icon: Clock3, title: "Quick Support", text: "Illustrative claim support for covered hospital stays." },
      { icon: FileCheck2, title: "Easy Documents", text: "Basic document checklist shown as sample guidance." },
    ],
    plans: [
      { name: "Basic Hospicash", price: "₹199/mo*", cover: "₹1,000/day", points: ["Daily cash benefit", "Min. 24-hr stay info", "Easy enrollment"] },
      { name: "Family Hospicash", price: "₹349/mo*", cover: "₹2,000/day", points: ["Family option", "ICU benefit info", "Support assistance"] },
      { name: "Plus Hospicash", price: "₹499/mo*", cover: "₹3,000/day", points: ["Higher daily benefit", "Extended stay info", "Renewal support"] },
    ],
    faqs: [
      { question: "What is hospicash insurance?", answer: "Hospicash provides a fixed daily cash amount during eligible hospitalization, subject to policy terms." },
      { question: "Is it same as health insurance?", answer: "No. It complements health insurance by providing daily cash; it may not cover actual hospital bills directly." },
      { question: "How is benefit paid?", answer: "Benefit payment depends on insurer claim approval and policy conditions." },
    ],
  },
  "credit-life": {
    features: [
      { icon: ShieldCheck, title: "Loan Protection", text: "Sample coverage for outstanding loan in eligible events." },
      { icon: Wallet, title: "Reduce Family Burden", text: "Helps protect family from loan repayment stress." },
      { icon: FileCheck2, title: "Simple Enrollment", text: "Illustrative enrollment with loan-linked details." },
      { icon: PhoneCall, title: "Claim Guidance", text: "Support information for nominee/claim process." },
    ],
    plans: [
      { name: "Personal Loan Cover", price: "₹149/mo*", cover: "Loan outstanding", points: ["Linked to loan", "Nominee support", "Simple terms"] },
      { name: "Home Loan Cover", price: "₹299/mo*", cover: "Loan outstanding", points: ["Long tenure option", "Family protection", "Policy assistance"] },
      { name: "Business Loan Cover", price: "₹399/mo*", cover: "Loan outstanding", points: ["Business liability cover", "Flexible options", "Claim guidance"] },
    ],
    faqs: [
      { question: "What is credit life insurance?", answer: "Credit life insurance helps cover outstanding loan repayment in eligible events as per policy terms." },
      { question: "Is it mandatory with loans?", answer: "Usually not mandatory; it depends on lender/product. Check lender and policy terms." },
      { question: "Who receives benefit?", answer: "Benefit handling depends on policy structure and lender/nominee terms." },
    ],
  },
};

export default function InsuranceCategoryPage({ slug, subheading, heading, description, heroImage }) {
  const data = DATA[slug] || DATA["health-insurance"];
  const banner = {
    id: 1,
    subheading,
    heading,
    description,
    bgImage: "/insurance/ibg.png",
    centerImage: heroImage,
    buttonText: "Explore Plans",
    buttonHref: "#plans",
  };

  return (
    <main>
      <ServiceBanner data={banner} />
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">Key Benefits</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">Why consider {subheading.toLowerCase()}</h2>
            <p className="mt-3 text-base leading-7 text-slate-600">Sample information shown for frontend demonstration. Final terms depend on insurer/policy.</p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {data.features.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6 shadow-sm">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]"><Icon size={23} /></span>
                <h3 className="mt-5 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="plans" className="scroll-mt-24 bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">Sample Plans</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">Illustrative {subheading} plans</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {data.plans.map((plan) => (
              <article key={plan.name} className="rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_30px_rgba(12,61,76,0.07)]">
                <p className="text-sm font-bold text-[#0289ad]">{plan.cover} cover</p>
                <h3 className="mt-2 text-xl font-extrabold text-[#0C3D4C]">{plan.name}</h3>
                <p className="mt-3 text-2xl font-black text-[#026381]">{plan.price}</p>
                <ul className="mt-5 space-y-2 text-sm text-slate-600">
                  {plan.points.map((pt) => <li key={pt} className="flex gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#0289ad]" />{pt}</li>)}
                </ul>
                <button type="button" className="mt-6 w-full rounded-xl bg-[#026381] px-4 py-3 text-sm font-bold text-white hover:bg-[#0C3D4C]">Get Quote</button>
              </article>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-slate-500">*Sample prices/benefits for frontend display only. Actual premiums, coverage, and terms are subject to insurer underwriting and policy wording.</p>
        </div>
      </section>
      <div className="bg-white lg:px-16">
        <FAQ faqs={data.faqs} subheading={`Common questions about ${subheading.toLowerCase()}.`} />
      </div>
      <ContactBanner />
    </main>
  );
}
