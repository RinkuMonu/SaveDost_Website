import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";

import Image from "next/image";
import Link from "next/link";
import ServiceBanner from "../../../components/ServiceBanner";
import GetInsurance from "../../../components/GetInsurance";
import InsuranceProcessSteps from "../../../components/InsuranceProcessSteps";
import InsuranceDocumentsSection from "../../../components/InsuranceDocumentsSection";
import InsuranceBenefitsSection from "../../../components/InsuranceBenefitsSection";
// import PartnersSection from "../../../components/PartnersSection";
import ContactBanner from "../../../components/ContactBanner";
import FAQ from "../../../components/Bike Insurance/FAQ";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  CalendarClock,
  CheckCircle,
  FileSearch,
  WalletCards,
  ShieldCheck,
  Users,
  HeartHandshake,
  ClipboardCheck,
  AlertTriangle,
  Clock,
  FileText,
  Search,
  RefreshCw,
  HandCoins,
  Building2,
  CircleHelp,
} from "lucide-react";

const originalPageMetadata = {
  title: "Insurance Solutions | finUnique",
  description:
    "Explore car, bike, taxi, commercial vehicle, health, life, hospicash, and credit life insurance—with clear comparisons, key terms, policy checklists, and claim guidance.",
};

const categoryOverviewRows = [
  {
    category: "Car Insurance",
    protects: "Private cars against accidents, theft, fire, calamities & third-party liability",
    bestFor: "Private four-wheeler owners",
    checkFirst: "IDV, Zero Dep / Engine add-ons, NCB",
    href: "/insurance/car-insurance",
  },
  {
    category: "Bike Insurance",
    protects: "Two-wheelers against damage, theft, calamities & third-party liability",
    bestFor: "Motorcycle & scooter riders",
    checkFirst: "5-year new-bike TP rule, pillion cover, IDV",
    href: "/insurance/bike-insurance",
  },
  {
    category: "Taxi Insurance",
    protects: "Commercial cabs & passenger liabilities",
    bestFor: "Taxi & app-based cab owners",
    checkFirst: "PCV classification, permit, fitness & CNG/EV",
    href: "/insurance/taxi-insurance",
  },
  {
    category: "Commercial Vehicle",
    protects: "Trucks, tempos, buses & special business vehicles",
    bestFor: "Fleet & goods/passenger operators",
    checkFirst: "GVW, IMT-23 add-on, permits & cargo separation",
    href: "/insurance/commercial-vehicle",
  },
  {
    category: "Health Insurance",
    protects: "Hospitalisation, ICU, daycare & eligible medical bills",
    bestFor: "Individuals, families & senior parents",
    checkFirst: "Room-rent limits, co-pay, waiting periods",
    href: "/insurance/health-insurance",
  },
  {
    category: "Life Insurance",
    protects: "Family financial security via death/maturity benefits",
    bestFor: "Earning members with dependants or goals",
    checkFirst: "Sum assured, term, riders & nominee details",
    href: "/insurance/life-insurance",
  },
  {
    category: "Hospicash",
    protects: "Fixed daily cash during eligible hospital stays",
    bestFor: "Supplementing base health cover incidentals",
    checkFirst: "Min stay hours, annual day cap & ICU rate",
    href: "/insurance/hospicash",
  },
  {
    category: "Credit Life",
    protects: "Eligible outstanding loan balances on insured events",
    bestFor: "Borrowers with home, auto or business loans",
    checkFirst: "Decreasing vs level cover & prepayment rules",
    href: "/insurance/credit-life",
  },
];

const glossaryTerms = [
  {
    term: "Premium",
    definition:
      "The amount paid (annually, monthly, or one-time) to keep an insurance policy active for the stated term.",
  },
  {
    term: "Sum Insured / IDV",
    definition:
      "The maximum eligible payout limit. Motor policies use Insured Declared Value (IDV); health and life use sum insured/assured.",
  },
  {
    term: "Deductible & Co-Pay",
    definition:
      "The fixed amount (deductible) or percentage (co-pay) you pay out of pocket toward an eligible claim.",
  },
  {
    term: "Waiting Period",
    definition:
      "The initial period after buying a health/hospicash policy during which specified claims are not yet payable.",
  },
  {
    term: "No Claim Bonus (NCB)",
    definition:
      "A renewal discount or benefit earned for consecutive claim-free years on eligible motor or health policies.",
  },
  {
    term: "Exclusions",
    definition:
      "Events, conditions, or expenses specifically not covered under the policy wording—always read these before paying.",
  },
  {
    term: "Nominee",
    definition:
      "The person designated to receive eligible claim proceeds under life or personal-accident cover.",
  },
  {
    term: "Free-Look Period",
    definition:
      "A review window after policy delivery (on eligible products) to inspect terms and cancel if you disagree.",
  },
];

const smartChecks = [
  "Match the policy category to real use—for example, never insure a commercial cab under a private car policy.",
  "Compare cover limits, exclusions, deductibles, and waiting periods side by side instead of choosing on price alone.",
  "Disclose health history, vehicle modifications, CNG/EV kits, or occupation details accurately at application time.",
  "Check participating cashless network garages or hospitals near your home and regular travel routes.",
  "Save policy PDFs, renewal reminders, and insurer claim helpline numbers where your family or team can find them.",
];

const generalClaimSteps = [
  {
    title: "Notify the insurer promptly",
    text: "Call or report online as soon as reasonably possible using the policy number and accurate incident details.",
  },
  {
    title: "Keep original records safe",
    text: "Save prescriptions, bills, estimates, photos, permits, or certificates—incomplete records can delay assessment.",
  },
  {
    title: "Track your claim reference",
    text: "Submit forms promptly, respond to verification queries, and keep the reference number until final settlement.",
  },
];

const insuranceNeeds = [
  {
    icon: Users,
    title: "For individuals",
    text: "Individual health, life, motor, and personal accident policies can help address personal financial risks. Select cover according to your income, responsibilities, assets, and existing protection.",
  },
  {
    icon: HeartHandshake,
    title: "For families",
    text: "Family health plans and suitable life cover can support shared financial responsibilities. Review family members, age, medical history, sum insured, and policy limits before selecting a plan.",
  },
  {
    icon: Building2,
    title: "For business owners",
    text: "Commercial vehicle, employee-related, property, and other suitable business insurance can help address operational risks. Check business activity, vehicle usage, assets, and legal requirements.",
  },
  {
    icon: HandCoins,
    title: "For loan borrowers",
    text: "Credit life insurance may help cover eligible outstanding loan obligations on specified insured events. Understand the coverage amount, loan tenure, exclusions, and prepayment conditions.",
  },
  {
    icon: ShieldCheck,
    title: "For vehicle owners",
    text: "Choose motor insurance based on vehicle type, usage, IDV, third-party liability, own-damage protection, and optional covers. Keep registration and policy information accurate.",
  },
  {
    icon: Clock,
    title: "For senior citizens",
    text: "Review health insurance eligibility, co-payment, room limits, pre-existing disease waiting periods, renewal terms, and nearby network hospitals before choosing a policy.",
  },
];

const selectionSteps = [
  {
    number: "01",
    title: "Identify what you want to protect",
    text: "Start by identifying the financial risk you want to manage. It could be medical expenses, family income protection, vehicle damage, third-party liability, business operations, or an eligible loan balance.",
  },
  {
    number: "02",
    title: "Choose the correct insurance category",
    text: "Select a product that matches your requirement. A private car, commercial taxi, health plan, and life policy serve different purposes and have different eligibility conditions.",
  },
  {
    number: "03",
    title: "Compare coverage and exclusions",
    text: "Read the benefits, limits, exclusions, deductibles, waiting periods, optional covers, and claim conditions. A lower premium does not necessarily mean better protection.",
  },
  {
    number: "04",
    title: "Check premium and policy duration",
    text: "Understand the total payable premium, payment frequency, policy start and end dates, renewal conditions, and any applicable charges before proceeding.",
  },
  {
    number: "05",
    title: "Verify your information",
    text: "Check your name, date of birth, address, nominee, vehicle details, declared health information, and other application details before the policy is issued.",
  },
  {
    number: "06",
    title: "Save your policy documents",
    text: "After purchase, download the policy schedule and complete wording. Keep the insurer's contact details, policy number, and claim instructions accessible.",
  },
];

const renewalTips = [
  {
    title: "Start reviewing early",
    text: "Check your renewal date in advance so you have enough time to review coverage, premium changes, and available options.",
  },
  {
    title: "Review your current needs",
    text: "Your family size, health requirements, vehicle usage, loan balance, or business operations may have changed since the previous policy period.",
  },
  {
    title: "Check changes in policy terms",
    text: "Compare the renewal schedule with your existing policy and carefully review changes to limits, exclusions, deductibles, and optional benefits.",
  },
  {
    title: "Update personal and nominee details",
    text: "Make sure important details remain correct. Ask the insurer how to update any changed address, contact information, nominee, or other policy particulars.",
  },
  {
    title: "Keep payment confirmation",
    text: "Save the renewal receipt and verify the renewed policy document, policy period, and coverage details after payment.",
  },
];

const commonMistakes = [
  {
    title: "Choosing only by the lowest premium",
    text: "A low premium may come with lower limits, higher deductibles, restrictions, or fewer benefits. Compare the complete coverage and policy wording before deciding.",
  },
  {
    title: "Ignoring exclusions and waiting periods",
    text: "Some conditions, treatments, incidents, or expenses may not be covered immediately or at all. Read these provisions before purchasing.",
  },
  {
    title: "Providing incomplete information",
    text: "Incorrect vehicle usage, undisclosed medical history, wrong nominee details, or incomplete application information may affect underwriting and claim assessment.",
  },
  {
    title: "Not reviewing the sum insured",
    text: "Your financial responsibilities and protection needs can change. Check whether the selected cover remains appropriate for your current circumstances.",
  },
  {
    title: "Missing renewal dates",
    text: "A policy lapse or break in coverage may affect continuity benefits and may require fresh checks or underwriting, depending on the product.",
  },
  {
    title: "Not saving policy documents",
    text: "Without the policy schedule and relevant contact information, it can become difficult to check coverage or follow claim instructions when needed.",
  },
];

const claimPreparation = [
  "Keep the policy number and insurer contact details accessible.",
  "Understand the claim notification timeline and reporting process.",
  "Collect bills, invoices, prescriptions, repair estimates, and other relevant records.",
  "Keep incident details and supporting evidence accurate and complete.",
  "Follow the insurer's instructions for inspection, verification, and document submission.",
  "Save the claim reference number and follow up through official channels.",
];

const faqs = [
  {
    question: "What types of insurance can I explore?",
    answer:
      "Explore bike, car, taxi, commercial vehicle, health, life, hospicash, credit life, travel, and other general insurance options. Availability and eligibility depend on the insurer and product.",
  },
  {
    question: "How do I buy or renew a policy?",
    answer:
      "Choose a category, share the details requested for that product, and review the available cover, exclusions, premium, and terms. For renewals, keep your current policy details handy and follow the insurer or support team's instructions.",
  },
  {
    question: "What affects my premium?",
    answer:
      "Premiums vary by product and insurer. Factors may include age, health, location, vehicle or trip details, chosen cover, policy term, deductibles, and add-ons.",
  },
  {
    question: "What should I check before choosing a policy?",
    answer:
      "Compare the cover and limits, exclusions, waiting periods, deductibles, add-ons, renewal conditions, and claim requirements. Read the policy wording and confirm eligibility with the insurer.",
  },
  {
    question: "Why are accurate disclosures important when applying?",
    answer:
      "Insurers assess risk and price cover using the information you declare. Incomplete or inaccurate details—about health history, fuel/CNG kits, commercial use, or occupation—can cause delays or affect claim eligibility.",
  },
  {
    question: "What is the difference between cashless and reimbursement claims?",
    answer:
      "In a cashless claim at a participating network hospital or garage, the insurer settles eligible charges directly with the provider. In a reimbursement claim, you pay upfront and submit original bills and documents for eligible repayment.",
  },
  {
    question: "What is a free-look period?",
    answer:
      "On eligible policies (commonly life and health), a free-look period gives you a set number of days after receiving the policy document to review its terms and request cancellation if it does not meet your needs.",
  },
  {
    question: "What documents may be needed for a claim?",
    answer:
      "Requirements depend on the policy and claim. Common requests include policy and identity details, claim forms, bills or repair estimates, and supporting medical, vehicle, or incident records.",
  },
  {
    question: "How do I start a claim?",
    answer:
      "Notify the insurer promptly using the contact details in your policy, follow its claim instructions, and submit the requested records. Coverage and settlement are subject to policy terms and insurer assessment.",
  },
  {
    question: "Are all listed benefits included in every policy?",
    answer:
      "No. Benefits, optional add-ons, exclusions, and eligibility vary by product and insurer. Confirm what is included in the specific policy before paying.",
  },
  {
    question: "Can I have more than one insurance policy?",
    answer:
      "Depending on the insurance category and applicable rules, you may hold more than one policy. The way benefits are coordinated or claims are paid differs by product. Review the policy terms and disclose existing cover wherever required.",
  },
  {
    question: "Can I change my policy after purchasing it?",
    answer:
      "Some details may be changed through an endorsement or an insurer-approved process. Changes to coverage, nominee, address, or other details are subject to the product rules and insurer approval.",
  },
  {
    question: "Why should I review my policy every year?",
    answer:
      "Your needs, family responsibilities, assets, and financial commitments can change. Reviewing your policy helps you check whether its benefits, limits, and conditions remain suitable.",
  },
  {
    question: "Where can I find the exact coverage details?",
    answer:
      "Refer to the policy schedule, policy wording, benefit illustration where applicable, and official insurer documents. These documents explain the actual coverage, exclusions, limits, and claim conditions.",
  },
];

export default function InsurancePage() {
  const data = {
    id: 1,
    subheading: "Insurance Solutions",
    heading: "Protection for Every Journey",
    description:
      "Explore insurance for your health, family, vehicle, travel, and more—with clear guidance to help you understand cover, costs, and next steps.",
    bgImage: "/insurance/ibg.png",
    centerImage: "/insurance/i2.png",
    buttonText: "Explore Insurance",
    buttonHref: "#insurance-options",
  };

  return (
    <main>
      <ServiceBanner data={data} />

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-[28px] border border-[#d7e9ed] bg-[#f4fafb] p-6 shadow-[0_12px_30px_rgba(12,61,76,0.07)] sm:p-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-14 lg:p-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Understanding Insurance
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Financial protection for life&apos;s unexpected moments
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Insurance is an agreement with an insurer: you pay the stated premium and may
              receive benefits when a covered event occurs, subject to the policy terms. It can
              help you plan for eligible health, family, vehicle, travel, and property risks.
            </p>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Start with what you need to protect, then compare benefits, limits, exclusions,
              eligibility, renewal conditions, and claim requirements before choosing a policy.
            </p>
          </div>
          <div className="relative min-h-[260px] overflow-hidden rounded-[22px] sm:min-h-[320px]">
            <Image
              src="/insurance/v1.jpg"
              alt="Hands presenting a shield symbol for insurance protection"
              fill
              sizes="(max-width: 1024px) 90vw, 42vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C3D4C]/65 via-transparent to-transparent" />
            <p className="absolute bottom-5 left-5 right-5 text-sm font-semibold leading-6 text-white sm:bottom-7 sm:left-7 sm:right-7 sm:text-base">
              A clearer choice begins with knowing what is covered—and what is not.
            </p>
          </div>
        </div>
      </section>

      <section id="insurance-options" className="scroll-mt-24">
        <GetInsurance />
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Choose with confidence
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Know what your policy includes
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              A good fit depends on your needs and the policy wording—not just the premium.
              Compare these details before you buy or renew.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: BadgeCheck,
                title: "Cover & benefits",
                text: "Check covered events, limits, sum insured, deductibles, and optional add-ons.",
              },
              {
                icon: FileSearch,
                title: "Exclusions & eligibility",
                text: "Review exclusions, waiting periods, age or asset criteria, and insurer conditions.",
              },
              {
                icon: WalletCards,
                title: "Premium & payment",
                text: "Understand the premium, payment frequency, applicable charges, and due dates.",
              },
              {
                icon: CalendarClock,
                title: "Renewal & continuity",
                text: "Check the renewal date and terms early to avoid a gap in eligible cover.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                  <Icon size={23} />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Section: Insurance Needs */}
      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Protection for Different Needs
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Insurance solutions for every stage of life
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Insurance requirements can differ from person to person. Your age, family
              responsibilities, financial commitments, and assets can help determine which
              categories you may want to explore.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {insuranceNeeds.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-[0_8px_22px_rgba(12,61,76,0.04)]"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                  <Icon size={23} />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Section: How to Select Insurance */}
      <section className="bg-[#eaf7f9] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Step-by-Step Guidance
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              How to choose the right insurance policy
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Follow a simple review process to understand your requirements, compare available
              policies, and make a more informed decision.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {selectionSteps.map((step) => (
              <article
                key={step.number}
                className="relative overflow-hidden rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6"
              >
                <span className="text-3xl font-black text-[#b9e2ea]">
                  {step.number}
                </span>
                <h3 className="mt-3 text-lg font-extrabold text-[#0C3D4C]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {step.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Section: Individual and Family Coverage */}
      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Personal & Family Protection
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Plan protection around the people and things that matter
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Insurance planning is not the same for everyone. A young individual may prioritise
              health and personal financial protection, while a family may need to review
              healthcare costs, income protection, and long-term responsibilities.
            </p>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Vehicle owners may need to review third-party liability and own-damage protection.
              Business owners may have additional requirements related to commercial vehicles,
              employees, equipment, and operations.
            </p>
            <p className="mt-3 text-base leading-7 text-slate-600">
              The right combination depends on your circumstances. Review existing policies
              first so that you understand your current benefits and identify any gaps or
              overlapping covers.
            </p>
          </div>

          <div className="grid gap-4">
            <article className="rounded-2xl border border-[#d7e9ed] bg-white p-6">
              <div className="flex items-center gap-3">
                <ShieldCheck className="shrink-0 text-[#0289ad]" size={25} />
                <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                  Protect your health
                </h3>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Consider hospitalisation cover, eligible daycare procedures, room limits,
                waiting periods, co-payment, and network hospitals.
              </p>
              <Link
                href="/insurance/health-insurance"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#0289ad] hover:text-[#0C3D4C]"
              >
                Explore Health Insurance <ArrowRight size={15} />
              </Link>
            </article>

            <article className="rounded-2xl border border-[#d7e9ed] bg-white p-6">
              <div className="flex items-center gap-3">
                <Users className="shrink-0 text-[#0289ad]" size={25} />
                <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                  Protect your family
                </h3>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Review life cover, nominee information, policy duration, benefit structure,
                and the financial responsibilities your family may need to manage.
              </p>
              <Link
                href="/insurance/life-insurance"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#0289ad] hover:text-[#0C3D4C]"
              >
                Explore Life Insurance <ArrowRight size={15} />
              </Link>
            </article>

            <article className="rounded-2xl border border-[#d7e9ed] bg-white p-6">
              <div className="flex items-center gap-3">
                <WalletCards className="shrink-0 text-[#0289ad]" size={25} />
                <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                  Manage vehicle and loan risks
                </h3>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Check motor policy requirements, vehicle usage, IDV, and eligible loan
                protection based on your financial commitments.
              </p>
              <Link
                href="/insurance/car-insurance"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#0289ad] hover:text-[#0C3D4C]"
              >
                Explore Vehicle Insurance <ArrowRight size={15} />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Quick Comparison
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Compare every insurance category at a glance
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Jump straight to the guide that matches what you want to protect—vehicle, health,
              family, hospital incidentals, or loans.
            </p>
          </div>
          <div className="mt-10 overflow-hidden rounded-2xl border border-[#d7e9ed] bg-white shadow-[0_8px_22px_rgba(12,61,76,0.05)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] text-left text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
                <thead className="bg-[#0c3d4c] text-white">
                  <tr>
                    <th scope="col" className="px-6 py-3.5 font-semibold">
                      Category
                    </th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">
                      What It Helps Protect
                    </th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">
                      Commonly Chosen By
                    </th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">
                      Key Things to Check
                    </th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">
                      Guide
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3f0f3]">
                  {categoryOverviewRows.map((row) => (
                    <tr key={row.category} className="hover:bg-[#f7fbfc]">
                      <th scope="row" className="px-6 py-4 font-extrabold text-[#0C3D4C]">
                        {row.category}
                      </th>
                      <td className="px-6 py-4 text-slate-600">{row.protects}</td>
                      <td className="px-6 py-4 text-slate-600">{row.bestFor}</td>
                      <td className="px-6 py-4 text-slate-600">{row.checkFirst}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Link
                          href={row.href}
                          className="inline-flex items-center gap-1 font-bold text-[#0289ad] hover:text-[#0C3D4C]"
                        >
                          Explore
                          <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Section: Renewal Guide */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Stay Protected
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Why timely insurance renewal matters
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Renewing on time helps you maintain eligible coverage and avoid unnecessary
              interruptions. Make it a habit to review your policy before its expiry date.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {renewalTips.map((tip, index) => (
              <article
                key={tip.title}
                className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#dff3f7] text-sm font-extrabold text-[#027f9f]">
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">
                  {tip.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{tip.text}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#bfe4ec] bg-[#eaf7fa] p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-[#0289ad]">
                <RefreshCw size={25} />
              </span>
              <div>
                <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                  Make policy review a regular habit
                </h3>
                <p className="mt-1 text-sm leading-7 text-slate-600">
                  Keep track of expiry dates, review your coverage, and confirm renewal terms
                  with the insurer. Renewal conditions and continuity benefits vary by product.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Section: Common Mistakes */}
      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Important Things to Remember
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Common insurance mistakes you should avoid
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              A little attention before purchasing or renewing a policy can help you avoid
              confusion later. Keep these common points in mind.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {commonMistakes.map((mistake) => (
              <article
                key={mistake.title}
                className="rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-[0_6px_18px_rgba(12,61,76,0.04)]"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#fff2e8] text-[#d97732]">
                  <AlertTriangle size={21} />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">
                  {mistake.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {mistake.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Insurance Made Simple
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Common insurance terms explained plainly
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Understanding a few core terms makes comparing policy schedules and brochures much
              easier.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {glossaryTerms.map(({ term, definition }) => (
              <article
                key={term}
                className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-5 shadow-[0_6px_18px_rgba(12,61,76,0.04)]"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                  <BookOpen size={19} aria-hidden="true" />
                </span>
                <h3 className="mt-3 text-base font-extrabold text-[#0C3D4C]">{term}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{definition}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <article className="rounded-[24px] border border-[#d7e9ed] bg-[#f3f9fb] p-6 sm:p-8">
              <h3 className="text-xl font-extrabold text-[#0C3D4C]">
                5 smart checks before buying any policy
              </h3>
              <ul className="mt-5 grid gap-3">
                {smartChecks.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                    <CheckCircle
                      size={17}
                      className="mt-1 shrink-0 text-[#0289ad]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-[24px] border border-[#d7e9ed] bg-[#f3f9fb] p-6 sm:p-8">
              <h3 className="text-xl font-extrabold text-[#0C3D4C]">
                General steps when filing a claim
              </h3>
              <div className="mt-5 grid gap-3">
                {generalClaimSteps.map((step, index) => (
                  <div
                    key={step.title}
                    className="rounded-xl border border-[#d7e9ed] bg-white p-4"
                  >
                    <span className="text-xs font-extrabold tracking-[0.12em] text-[#0289ad]">
                      STEP 0{index + 1}
                    </span>
                    <h4 className="mt-1 text-sm font-extrabold text-[#0C3D4C]">{step.title}</h4>
                    <p className="mt-1 text-xs leading-5 text-slate-600">{step.text}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Additional Section: Claim Preparation */}
      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Be Claim Ready
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Prepare for a smoother insurance claim process
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Knowing the claim process before an unexpected event can make it easier to take
              the right next steps. Every insurer has its own notification process, document
              requirements, and assessment procedure.
            </p>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Keep your policy information accessible and follow the official instructions
              provided by the insurer. Submit accurate details and respond to requests for
              additional information within the specified timelines.
            </p>
          </div>

          <div className="rounded-[24px] border border-[#d7e9ed] bg-white p-6 shadow-[0_8px_22px_rgba(12,61,76,0.05)] sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                <ClipboardCheck size={24} />
              </span>
              <h3 className="text-xl font-extrabold text-[#0C3D4C]">
                Your claim preparation checklist
              </h3>
            </div>
            <ul className="mt-6 grid gap-4">
              {claimPreparation.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                  <CheckCircle
                    size={18}
                    className="mt-0.5 shrink-0 text-[#0289ad]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl bg-[#f3f9fb] p-4">
              <p className="flex items-start gap-2 text-xs leading-6 text-slate-600">
                <CircleHelp size={17} className="mt-0.5 shrink-0 text-[#0289ad]" />
                Claim approval and settlement depend on policy coverage, submitted evidence,
                applicable conditions, and the insurer&apos;s assessment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Section: Policy Document Review */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Before You Confirm
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Review your policy documents carefully
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Your policy documents contain the actual terms of your insurance contract. Take
              time to review the important details instead of relying only on a brochure or
              summary.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: FileText,
                title: "Policy schedule",
                text: "Check the policyholder name, policy number, coverage period, selected plan, premium, and insured details.",
              },
              {
                icon: Search,
                title: "Coverage wording",
                text: "Read the definitions, covered events, benefits, limits, exclusions, and conditions that apply to your policy.",
              },
              {
                icon: WalletCards,
                title: "Premium details",
                text: "Verify the premium amount, payment confirmation, applicable taxes, and any additional charges shown.",
              },
              {
                icon: CalendarClock,
                title: "Important dates",
                text: "Check the commencement date, expiry date, renewal timeline, and any product-specific waiting periods.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                  <Icon size={23} />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#d7e9ed] bg-[#f3f9fb] p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-[#0289ad]">
                <BookOpen size={24} />
              </span>
              <div>
                <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                  Keep a copy of every important insurance document
                </h3>
                <p className="mt-1 text-sm leading-7 text-slate-600">
                  Store policy schedules, premium receipts, endorsements, claim references,
                  and insurer communication safely. These records can help you access
                  information when you need to renew or make a claim.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <InsuranceProcessSteps />
      <InsuranceDocumentsSection />
      <InsuranceBenefitsSection />
      {/* <PartnersSection /> */}

      <div className="bg-[#f3f9fb] lg:px-16">
        <FAQ
          faqs={faqs.slice(0, 7)}
          backgroundClass="bg-[#f3f9fb]"
          theme={{
            expandedBackground: "bg-[#f3f9fb]",
            collapsedBackground: "bg-[#f3f9fb]",
            rowHover: "hover:bg-[#eaf5f7]",
          }}
          subheading="Understand insurance categories, policy selection, premiums, renewals, and claims. Exact terms and requirements depend on the insurer and policy."
        />
      </div>

      <ContactBanner />
    </main>
  );
}

export const metadata = buildApprovedPageMetadata("/insurance", originalPageMetadata);
