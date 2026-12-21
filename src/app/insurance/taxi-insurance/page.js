import React from "react";
import Link from "next/link";
import Herobanner from "../../../../components/Bike Insurance/Herobanner";
import Features from "../../../../components/Bike Insurance/Features";
import WhyChooseUs from "../../../../components/Bike Insurance/WhyChooseUs";
import FAQ from "../../../../components/Bike Insurance/FAQ";
import Process from "../../../../components/Bike Insurance/Process";
import ContactBanner from "../../../../components/ContactBanner";
import AboutSection from "../../../../components/Bike Insurance/AboutSection";
import {
  AlertTriangle,
  Award,
  BadgeCheck,
  Building2,
  CarFront,
  CheckCircle,
  Clock,
  CreditCard,
  DollarSign,
  Droplets,
  FileCheck,
  FileText,
  Headphones,
  Info,
  KeyRound,
  Minus,
  Receipt,
  Search,
  Shield,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
  Wrench,
  XCircle,
} from "lucide-react";
import DynamicTable from "../../../../components/DynamicTable";

export const metadata = {
  title: "Taxi Insurance | finUnique",
  description:
    "Explore commercial taxi and cab insurance plans including third-party, own-damage, and comprehensive cover, add-ons, inclusions, exclusions, NCB rules, permit tips, and claim guidance.",
};

const coverageOptions = [
  {
    icon: Shield,
    title: "Third-party liability",
    description:
      "Helps meet covered legal liability for injury, death, or property damage caused to third parties or passengers, subject to policy terms and Motor Vehicles Act rules.",
  },
  {
    icon: CarFront,
    title: "Own-damage cover",
    description:
      "May cover insured accidental damage, theft, fire, or listed natural calamities affecting your commercial taxi when paired with an active third-party policy.",
  },
  {
    icon: BadgeCheck,
    title: "Comprehensive cover",
    description:
      "Combines third-party liability and own-damage protection for commercial passenger cabs, with options to attach add-ons based on insurer eligibility.",
  },
];

const coverageComparison = [
  {
    feature: "Legal requirement for commercial taxis",
    thirdParty: "Mandatory",
    ownDamage: "Optional (with active TP)",
    comprehensive: "Meets mandate",
  },
  {
    feature: "Third-party injury, death, or property damage",
    thirdParty: true,
    ownDamage: false,
    comprehensive: true,
  },
  {
    feature: "Accidental damage to your own taxi/cab",
    thirdParty: false,
    ownDamage: true,
    comprehensive: true,
  },
  {
    feature: "Theft, fire, and listed natural calamities",
    thirdParty: false,
    ownDamage: true,
    comprehensive: true,
  },
  {
    feature: "Optional add-ons (Zero Dep, Engine, RSA)",
    thirdParty: false,
    ownDamage: true,
    comprehensive: true,
  },
  {
    feature: "Best suited for",
    thirdParty: "Older cabs with lower market value needing legal compliance",
    ownDamage: "Taxis that already carry an active third-party policy",
    comprehensive: "Daily fleet cabs, app-based taxis, and newer vehicles",
  },
];

const typicalInclusions = [
  "Accidental collision or impact damage to the insured taxi (own-damage / comprehensive)",
  "Loss or total damage due to theft, burglary, or housebreaking",
  "Fire, explosion, self-ignition, or lightning damage",
  "Natural calamities such as floods, cyclones, earthquakes, landslides, and hailstorms",
  "Listed man-made risks such as riots, strikes, or malicious acts",
  "Legal liability for third-party bodily injury, death, or property damage",
  "Personal Accident (PA) cover for the registered owner-driver when opted/applicable",
];

const typicalExclusions = [
  "Normal wear and tear, tyre/brake ageing, or gradual mechanical/electrical breakdown",
  "Driving without a valid commercial driving licence/badge, RC, permit, or fitness certificate",
  "Carrying more passengers than the seating capacity approved on the RC/permit",
  "Driving under the influence of alcohol, drugs, or intoxicating substances",
  "Consequential loss (such as continuing to drive after engine oil leakage or flood stall)",
  "Operating outside the geographical route/area permitted on the commercial permit",
  "Depreciation on replaced parts (unless covered by an eligible Zero Depreciation add-on)",
];

const addOnCovers = [
  {
    icon: Sparkles,
    title: "Zero Depreciation",
    text: "Helps reduce depreciation deductions on eligible replaced plastic, rubber, glass, and metal parts during repairs, subject to vehicle age and insurer limits.",
  },
  {
    icon: Wrench,
    title: "Engine & Gearbox Protection",
    text: "Covers eligible internal engine or gearbox damage caused by water ingression or lubricating oil leakage—important for high-mileage city and highway cabs.",
  },
  {
    icon: Headphones,
    title: "Roadside Assistance (RSA)",
    text: "Provides towing, puncture assistance, battery jump-start, or emergency fuel support so breakdowns cause less downtime.",
  },
  {
    icon: Receipt,
    title: "Return to Invoice (RTI)",
    text: "In case of theft or total loss, may help bridge the gap between IDV and the cab's original invoice price, subject to insurer terms.",
  },
  {
    icon: Droplets,
    title: "Consumables Cover",
    text: "Helps pay for eligible single-use items consumed in repairs—such as engine oil, coolant, brake fluid, nuts, bolts, and AC gas.",
  },
  {
    icon: TrendingUp,
    title: "NCB Protection",
    text: "May let fleet or single-cab owners retain accumulated No Claim Bonus even after a limited number of eligible own-damage claims.",
  },
  {
    icon: Users,
    title: "Paid Driver & Passenger Cover",
    text: "Offers optional legal liability or personal accident cover for a hired driver and fare-paying passengers as permitted by policy rules.",
  },
  {
    icon: KeyRound,
    title: "Key & Lock Replacement",
    text: "Helps cover replacement of lost, stolen, or damaged vehicle keys and locks where offered by the insurer.",
  },
];

const premiumFactors = [
  "Cab make, model, fuel type (petrol, diesel, CNG, EV), and seating capacity",
  "Vehicle age, commercial permit type, and registration zone (RTO)",
  "Insured Declared Value (IDV), selected plan, and optional add-ons",
  "Voluntary deductible, No Claim Bonus (NCB), claim history, and applicable taxes",
];

const renewalChecklist = [
  "Check expiry dates for insurance, permit, fitness certificate, and PUC together.",
  "Confirm commercial passenger-carrying classification on the policy schedule.",
  "Review IDV, CNG/EV kit endorsement, seating capacity, and NCB percentage.",
  "Keep a digital and printed copy of the renewed policy inside the taxi.",
];

const ncbSchedule = [
  { year: "After 1st claim-free year", discount: "20%" },
  { year: "After 2nd consecutive claim-free year", discount: "25%" },
  { year: "After 3rd consecutive claim-free year", discount: "35%" },
  { year: "After 4th consecutive claim-free year", discount: "45%" },
  { year: "After 5th consecutive claim-free year", discount: "50%" },
];

const keyTermsAndTips = [
  {
    title: "Never use a private car policy for a taxi",
    text: "Using a white-plate private policy for fare-paying rides can lead to claim rejection. Always ensure the policy specifies commercial passenger-carrying use.",
  },
  {
    title: "Keep permit, fitness & licence valid",
    text: "During a claim, insurers verify the taxi permit, fitness certificate, RC, PUC, and commercial driving licence/badge. Expired compliance documents can affect payout.",
  },
  {
    title: "Declare CNG/LPG kits & EV battery details",
    text: "Commercial cabs often run on CNG or electric powertrains. Make sure factory-fitted or external kits and accessories are endorsed on the policy schedule.",
  },
  {
    title: "Avoid overloading passengers",
    text: "Carrying passengers beyond the seating limit mentioned in the RC and permit breaches policy conditions and can complicate claims.",
  },
  {
    title: "Protect uptime with cashless garage checks",
    text: "Before buying, check which authorised workshops near your city or route participate in the insurer's cashless repair network to minimise lost earning days.",
  },
];

const claimSteps = [
  {
    title: "Prioritise passenger safety",
    text: "Move to a safe location, arrange medical aid if anyone is hurt, and follow police or traffic reporting rules applicable to commercial vehicles.",
  },
  {
    title: "Notify the insurer promptly",
    text: "Share your policy number, taxi registration, driver details, and incident photos. Wait for insurer inspection instructions before beginning repairs.",
  },
  {
    title: "Submit records & track claim",
    text: "Provide commercial compliance documents, estimates, and final bills. Keep the claim reference number until settlement or repair completion.",
  },
];

const claimModes = [
  {
    icon: Building2,
    title: "Cashless Garage Claim",
    subtitle: "Preferred for faster turnaround at network workshops",
    points: [
      "Report the claim and take the taxi to an authorised network garage.",
      "Share policy, RC, permit, licence, and incident documents for surveyor inspection.",
      "After approval, the insurer settles eligible repair charges directly with the garage.",
      "You pay only the applicable deductible, depreciation, and non-covered items.",
    ],
  },
  {
    icon: Wallet,
    title: "Reimbursement Claim",
    subtitle: "Available when repairing at a non-network garage",
    points: [
      "Notify the insurer before repairs and complete any required inspection.",
      "Pay the workshop upfront and collect original GST invoices and payment receipts.",
      "Submit the claim form, bills, compliance documents, and bank details.",
      "Eligible amounts are reimbursed after insurer verification and assessment.",
    ],
  },
];

const claimDocuments = [
  "Active commercial taxi insurance policy copy",
  "Vehicle Registration Certificate (RC)",
  "Valid commercial Driving Licence / badge of the driver",
  "Valid taxi Permit, Fitness Certificate & PUC",
  "Incident summary with date, time, location, and clear photos",
  "Repair estimate, final GST invoice, and payment receipts",
  "FIR / police report for theft, third-party injury, or major incidents",
  "Completed claim form, KYC, and bank details (for reimbursement claims)",
];

export default function page() {
  const data = {
    subheading: "TAXI INSURANCE",
    heading: "Har Ride Secure, Tension Bilkul Door",
    description:
      "Your taxi works hard every day to make sure it’s protected. Get reliable taxi insurance that covers damages, liabilities, and risks so your income never stops.",
    bgImage: "/image/4-1.jpg",
    paymentHref: "/service-payment/taxi-insurance",
    paymentLabel: "Pay Taxi Insurance Premium",
    // centerImage: '/image/taxi.png',
  };
  const aboutData = {
    badge: "About Us",
    heading: "Insurance That Protects Your Daily Earnings",
    paragraphs: [
      "Your taxi works hard every day, and so do you. At finUnique, we provide reliable taxi insurance that safeguards your vehicle and your income from unexpected risks like accidents, theft, and legal liabilities.",
      "We aim to make insurance easy to understand and quick to access, helping drivers stay protected while focusing on their rides and earnings.",
    ],
    stats: [
      { value: "3.5 Lakh+", label: "Happy Users" },
      { value: "98%", label: "Claim Success Rate" },
      { value: "24/7", label: "Support Available" },
    ],
    image: {
      src: "/insurance/about.jpg",
      alt: "Taxi Insurance",
    },
    floatingCard: {
      iconPath: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
      title: "Instant Policy Activation",
      desc: "Get covered in minutes with our streamlined digital process",
    },
  };

  // const featuresData = {
  //     sectionTitle: "Comprehensive Bike Insurance Features",
  //     sectionDesc:
  //         "Protect your bike with our extensive coverage options designed to give you complete peace of mind on every ride.",
  //     features: [
  //         {
  //             icon: Shield,
  //             title: "Comprehensive Coverage",
  //             description:
  //                 "Complete protection against theft, accidents, natural disasters, and third-party liabilities.",
  //         },
  //         {
  //             icon: Clock,
  //             title: "Instant Policy Issuance",
  //             description:
  //                 "Get your bike insured in minutes with our quick and hassle-free digital process.",
  //         },
  //         {
  //             icon: DollarSign,
  //             title: "Affordable Premiums",
  //             description:
  //                 "Competitive pricing with flexible payment options and attractive discounts for safe riders.",
  //         },
  //         {
  //             icon: FileText,
  //             title: "Easy Claims Process",
  //             description:
  //                 "Simple, transparent claims settlement with minimal documentation and quick approvals.",
  //         },
  //         {
  //             icon: Headphones,
  //             title: "24/7 Customer Support",
  //             description:
  //                 "Round-the-clock assistance for policy queries, claims, and roadside emergencies.",
  //         },
  //         {
  //             icon: Award,
  //             title: "Cashless Repairs",
  //             description:
  //                 "Access to 5000+ network garages across India for hassle-free cashless repairs.",
  //         },
  //     ],
  // };

  const whydata = {
    title1: "Why Choose Us",
    title2: "Why Choose finUnique Taxi Insurance",
    desc: "Protect your commercial taxi and daily earnings with coverage options tailored for passenger-carrying vehicles.",
    features: [
      {
        icon: Shield,
        title: "Comprehensive Coverage",
        description:
          "Safeguard your taxi from accidents, theft, natural events, and third-party liabilities.",
      },
      {
        icon: Clock,
        title: "Instant Policy Issuance",
        description:
          "Get your cab insured online in minutes through a quick, simple, and paperless process.",
      },
      {
        icon: Headphones,
        title: "24/7 Customer Support",
        description:
          "Quick and dependable assistance for claims, policies, and roadside emergencies 24/7.",
      },
      {
        icon: BadgeCheck,
        title: "Cashless Claims",
        description:
          "Get your taxi repaired at network garages across India without paying cash upfront for eligible claims.",
      },
      {
        icon: Wallet,
        title: "Affordable Premiums",
        description: "Compare competitive rates with transparent terms and zero hidden charges.",
      },
      {
        icon: FileCheck,
        title: "Smooth Claim Guidance",
        description:
          "Clear checklist support for permit, licence, and repair records to help avoid claim delays.",
      },
    ],
  };

  const processdata = {
    // title1: "Fast Insurance in 4 Steps",
    title2: "Get Insured in 4 Easy Steps",
    desc: "Paperless, quick, and simple get full four-wheeler coverage online in minutes",
    steps: [
      {
        number: "1",
        icon: FileText,
        title: "Enter Vehicle Details",
        description:
          "Provide your Vehicle registration number and basic information in our simple, user-friendly form.",
      },
      {
        number: "2",
        icon: Search,
        title: "Compare Plans",
        description:
          "Explore and compare various vehicle insurance plans to choose the one that best fits your needs, whether it’s a new policy or renewal.",
      },
      {
        number: "3",
        icon: CreditCard,
        title: "Make Payment",
        description:
          "Select your preferred plan and complete a secure online payment using multiple convenient options.",
      },
      {
        number: "4",
        icon: CheckCircle,
        title: "Get Instant Policy",
        description:
          "Receive your insurance policy immediately via email and SMS. Ride safely and confidently from day one.",
      },
    ],
  };

  const faqs = [
    {
      question: "Is taxi insurance mandatory in India?",
      answer:
        "Yes, third-party commercial insurance is legally mandatory for all taxis and passenger-carrying cabs under the Motor Vehicles Act. It covers liabilities arising from injury, death, or property damage to third parties.",
    },
    {
      question: "Can I use private car insurance for a commercial taxi or app-based cab?",
      answer:
        "No. Using a private car policy for fare-paying passengers violates policy terms and can lead to claim rejection. Commercial cabs (yellow-plate vehicles) require a Passenger Carrying Vehicle (PCV) policy.",
    },
    {
      question: "How is the taxi insurance premium calculated?",
      answer:
        "Premiums depend on vehicle make, model, fuel type (petrol, diesel, CNG, or EV), age, seating capacity, permit area, Insured Declared Value (IDV), selected add-ons, deductibles, and No Claim Bonus (NCB) eligibility, plus applicable taxes.",
    },
    {
      question: "What is IDV in taxi insurance?",
      answer:
        "IDV (Insured Declared Value) is the estimated current market value of your taxi agreed with the insurer. It represents the maximum amount payable in case of total loss or theft, subject to deductibles and policy conditions.",
    },
    {
      question: "Are passengers and a hired driver covered under taxi insurance?",
      answer:
        "Third-party liability covers legal liability toward fare-paying passengers as per policy limits, while additional Paid Driver or Passenger Personal Accident (PA) options can be checked depending on the insurer and plan.",
    },
    {
      question: "What happens if my taxi permit or fitness certificate is expired during a claim?",
      answer:
        "Insurers require valid commercial compliance documents—including permit, fitness certificate, RC, and commercial driving licence—at the time of an incident. Expired documents can delay or result in denial of an own-damage claim.",
    },
    {
      question: "What are popular add-on covers for taxis?",
      answer:
        "Commonly chosen add-ons include Zero Depreciation, Engine & Gearbox Protection, Roadside Assistance (RSA), Consumables Cover, Return to Invoice (RTI), and NCB Protection. Availability depends on vehicle age and insurer terms.",
    },
    {
      question: "Does CNG or EV taxi insurance require extra checks?",
      answer:
        "Yes. Factory-fitted or external CNG/LPG kits should be endorsed on both the RC and policy schedule. For electric taxis, review how the battery pack, motor, charger, and cables are covered.",
    },
    {
      question: "How does No Claim Bonus (NCB) work for taxis?",
      answer:
        "NCB is a renewal discount on the own-damage premium earned for consecutive claim-free policy years (up to 50% after 5 years under standard tariff slabs). It applies only to the own-damage component and can be affected by claims or late renewals.",
    },
    {
      question: "How do I file a taxi insurance claim?",
      answer:
        "Ensure safety, notify your insurer promptly, and wait for inspection instructions before repairs. You can opt for a cashless repair at a network garage or submit original GST bills and compliance records for a reimbursement claim.",
    },
  ];

  const headers = [
    { key: "rep", label: "Sales Rep" },
    { key: "dealId", label: "Deal ID" },
    { key: "amount", label: "Amount" },
    { key: "payout", label: "Payout" },
    { key: "status", label: "Status" },
  ];
  const rows = [
    {
      id: 1,
      rep: "Raghu Sharma",
      dealId: "D-9A3BEE",
      amount: "₹1000",
      payout: "₹2000",
      status: "Paid",
    },
    {
      id: 2,
      rep: "Ramkesh Meena",
      dealId: "D-8C1FDD",
      amount: "₹720",
      payout: "₹1400",
      status: "Paid",
    },
    {
      id: 3,
      rep: "Kailash Singh",
      dealId: "D-7G2HFF",
      amount: "₹680",
      payout: "₹2200",
      status: "Pending",
    },
    {
      id: 4,
      rep: "Ramesh Jaat",
      dealId: "D-6K5LMM",
      amount: "₹900",
      payout: "₹1300",
      status: "Unpaid",
    },
    {
      id: 5,
      rep: "Rajesh Yadav",
      dealId: "D-5N4PQR",
      amount: "₹1370",
      payout: "₹615",
      status: "Paid",
    },
  ];

  return (
    // REDESIGN SCOPE: Presentation wrapper only; component data and behavior remain unchanged.
    <main className="overflow-hidden bg-gradient-to-b from-[#f7fcfd] via-white to-[#f4fafb] text-[#0c3d4c]">
      <Herobanner data={data} />
      <AboutSection aboutData={aboutData} />
      {/* <Features data={featuresData} /> */}
      <WhyChooseUs whydata={whydata} />

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Understand your cover
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Choose protection built for commercial passenger cabs
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Compare the cover type, permit alignment, deductibles, and exclusions. Exact benefits
              depend on the insurer and policy wording.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {coverageOptions.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6 shadow-[0_8px_22px_rgba(12,61,76,0.05)]"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                  <Icon size={23} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-[#d7e9ed] bg-white shadow-[0_8px_22px_rgba(12,61,76,0.05)]">
            <div className="border-b border-[#d7e9ed] bg-[#f3f9fb] px-6 py-4">
              <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                Compare taxi insurance plan types
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                A side-by-side overview of commercial passenger-carrying vehicle plans.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead className="bg-[#0c3d4c] text-white">
                  <tr>
                    <th scope="col" className="px-6 py-3.5 font-semibold">
                      Feature
                    </th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">
                      Third-Party Liability
                    </th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">
                      Standalone Own-Damage
                    </th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">
                      Comprehensive Cover
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3f0f3]">
                  {coverageComparison.map((row) => {
                    const renderCell = (value) => {
                      if (value === true) {
                        return (
                          <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                            <CheckCircle size={16} aria-hidden="true" />
                            Covered
                          </span>
                        );
                      }
                      if (value === false) {
                        return (
                          <span className="inline-flex items-center gap-1.5 font-medium text-slate-400">
                            <Minus size={16} aria-hidden="true" />
                            Not included
                          </span>
                        );
                      }
                      return <span className="text-slate-600">{value}</span>;
                    };

                    return (
                      <tr key={row.feature} className="hover:bg-[#f7fbfc]">
                        <th scope="row" className="px-6 py-4 font-bold text-[#0C3D4C]">
                          {row.feature}
                        </th>
                        <td className="px-6 py-4">{renderCell(row.thirdParty)}</td>
                        <td className="px-6 py-4">{renderCell(row.ownDamage)}</td>
                        <td className="px-6 py-4">{renderCell(row.comprehensive)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Inclusions &amp; Exclusions
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              What&apos;s typically covered—and what is not
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Review common inclusions and commercial exclusions before you buy. Always verify the
              exact terms in your issued policy wording.
            </p>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <article className="rounded-[24px] border border-[#d7e9ed] bg-white p-6 shadow-[0_8px_22px_rgba(12,61,76,0.05)] sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
                  <ShieldCheck size={22} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-extrabold text-[#0C3D4C]">Common Inclusions</h3>
                  <p className="text-xs font-medium text-slate-500">
                    Subject to policy type and insurer terms
                  </p>
                </div>
              </div>
              <ul className="mt-5 grid gap-3">
                {typicalInclusions.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                    <CheckCircle
                      size={17}
                      className="mt-1 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-[24px] border border-[#d7e9ed] bg-white p-6 shadow-[0_8px_22px_rgba(12,61,76,0.05)] sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-rose-50 text-rose-700">
                  <AlertTriangle size={22} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-extrabold text-[#0C3D4C]">Common Exclusions</h3>
                  <p className="text-xs font-medium text-slate-500">
                    Typically not payable under a standard policy
                  </p>
                </div>
              </div>
              <ul className="mt-5 grid gap-3">
                {typicalExclusions.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                    <XCircle
                      size={17}
                      className="mt-1 shrink-0 text-rose-500"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Optional Add-On Covers
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Strengthen your cab policy with add-ons
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Add-ons can be selected with eligible comprehensive or standalone own-damage taxi
              policies at an extra premium. Availability varies by cab age and insurer.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {addOnCovers.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6 shadow-[0_8px_22px_rgba(12,61,76,0.04)] transition hover:-translate-y-0.5 hover:border-[#7ac9d6] hover:shadow-[0_14px_28px_rgba(12,61,76,0.09)]"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
          <p className="mt-5 flex items-start gap-2 rounded-xl border border-[#d7e9ed] bg-[#f3f9fb] px-4 py-3 text-xs leading-5 text-slate-600">
            <Info size={16} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
            <span>
              Commercial add-on eligibility, claim limits, and deductibles vary by insurer. Review
              the endorsement wording before adding any optional benefit.
            </span>
          </p>
        </div>
      </section>

      <Process processdata={processdata} />

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-2">
          <article className="rounded-[24px] border border-[#d7e9ed] bg-[#f7fbfc] p-6 sm:p-8">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
              <DollarSign size={23} aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-2xl font-extrabold text-[#0C3D4C]">
              What can affect your premium?
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Insurers calculate commercial taxi premiums using vehicle, permit, and cover details.
              Review the quote carefully before paying.
            </p>
            <ul className="mt-5 grid gap-3">
              {premiumFactors.map((factor) => (
                <li key={factor} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                  <CheckCircle
                    className="mt-1 shrink-0 text-[#0289ad]"
                    size={17}
                    aria-hidden="true"
                  />
                  <span>{factor}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-[24px] border border-[#d7e9ed] bg-[#f7fbfc] p-6 sm:p-8">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
              <Clock size={23} aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-2xl font-extrabold text-[#0C3D4C]">
              A simple renewal checklist
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Renew before expiry so your taxi stays compliant and your income isn&apos;t interrupted
              by lapsed cover or inspection delays.
            </p>
            <ul className="mt-5 grid gap-3">
              {renewalChecklist.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                  <FileCheck
                    className="mt-1 shrink-0 text-[#0289ad]"
                    size={17}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/service-payment/taxi-insurance"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0C3D4C]"
            >
              Pay or renew premium
              <CreditCard size={17} aria-hidden="true" />
            </Link>
          </article>
        </div>
      </section>

      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              NCB &amp; Compliance Guide
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Understand NCB &amp; smart habits for cab owners
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Safe driving helps keep own-damage renewals lower over time, while valid commercial
              records help claims move smoothly.
            </p>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
            <article className="rounded-[24px] border border-[#d7e9ed] bg-white p-6 sm:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                <TrendingUp size={23} aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-2xl font-extrabold text-[#0C3D4C]">
                No Claim Bonus (NCB) slab
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                For every consecutive claim-free year on an eligible own-damage policy, you may earn
                a renewal discount on the own-damage component:
              </p>
              <div className="mt-5 overflow-hidden rounded-xl border border-[#d7e9ed] bg-[#f7fbfc]">
                {ncbSchedule.map((item) => (
                  <div
                    key={item.year}
                    className="flex items-center justify-between border-b border-[#e6f2f5] px-4 py-3 text-sm last:border-b-0"
                  >
                    <span className="text-slate-700">{item.year}</span>
                    <span className="rounded-full bg-[#dff3f7] px-3 py-0.5 font-extrabold text-[#026381]">
                      {item.discount}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs leading-5 text-slate-500">
                NCB applies only to the own-damage premium—not third-party liability or add-ons.
                Eligibility may reset after a claim (unless protected by NCB Protection) or delayed
                renewal beyond the insurer&apos;s grace period.
              </p>
            </article>

            <article className="rounded-[24px] border border-[#d7e9ed] bg-white p-6 sm:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                <Award size={23} aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-2xl font-extrabold text-[#0C3D4C]">
                Practical tips for taxi &amp; fleet owners
              </h3>
              <ul className="mt-5 grid gap-4">
                {keyTermsAndTips.map((tip) => (
                  <li
                    key={tip.title}
                    className="rounded-xl border border-[#d7e9ed] bg-[#f7fbfc] p-4"
                  >
                    <h4 className="text-sm font-extrabold text-[#0C3D4C]">{tip.title}</h4>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{tip.text}</p>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              In case of a claim
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Know what to do after an incident
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Each claim is assessed against policy wording and commercial compliance records.
              Contact your insurer promptly for claim-specific steps.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {claimSteps.map((step, index) => (
              <article
                key={step.title}
                className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6"
              >
                <span className="text-sm font-extrabold tracking-[0.12em] text-[#0289ad]">
                  STEP 0{index + 1}
                </span>
                <h3 className="mt-3 text-lg font-extrabold text-[#0C3D4C]">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{step.text}</p>
              </article>
            ))}
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            {claimModes.map(({ icon: Icon, title, subtitle, points }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6 sm:p-7"
              >
                <div className="flex items-start gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                    <p className="text-xs font-medium text-slate-500">{subtitle}</p>
                  </div>
                </div>
                <ul className="mt-4 grid gap-2.5">
                  {points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-6 text-slate-600"
                    >
                      <CheckCircle
                        size={16}
                        className="mt-1 shrink-0 text-[#0289ad]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-[#d7e9ed] bg-[#f3f9fb] p-6 sm:p-8">
            <h3 className="text-lg font-extrabold text-[#0C3D4C]">
              Documents the insurer may request
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Keep these common commercial vehicle records ready when submitting a taxi claim:
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {claimDocuments.map((doc) => (
                <li key={doc} className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
                  <FileCheck
                    size={17}
                    className="mt-1 shrink-0 text-[#0289ad]"
                    aria-hidden="true"
                  />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-5 text-slate-500">
              This is a general checklist. The insurer may request additional documents depending on
              your policy wording and the incident.
            </p>
          </div>
        </div>
      </section>

      <FAQ
        faqs={faqs}
        subheading="Clear answers about commercial taxi plans, permits, passenger liability, CNG/EV cabs, NCB, renewals, and claims. Exact terms depend on the insurer and policy."
      />
      <DynamicTable headers={headers} rows={rows} />
      <ContactBanner />
    </main>
  );
}
