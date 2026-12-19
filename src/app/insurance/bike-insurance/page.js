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
  Bike,
  Building2,
  CheckCircle,
  Clock,
  CreditCard,
  DollarSign,
  Droplets,
  FileCheck,
  FileText,
  HardHat,
  Headphones,
  Info,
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
import Herobannerbike from "../../../../components/Bike Insurance/Herobannerbike";

export const metadata = {
  title: "Bike Insurance | finUnique",
  description:
    "Explore two-wheeler insurance options including third-party, standalone own-damage, and comprehensive cover, bike add-ons, inclusions, exclusions, NCB rules, renewal tips, and claim guidance.",
};

const coverageOptions = [
  {
    icon: Shield,
    title: "Third-party liability",
    description:
      "Helps meet covered legal liability for injury, death, or property damage caused to a third party while riding your two-wheeler, subject to policy terms.",
  },
  {
    icon: Bike,
    title: "Own-damage cover",
    description:
      "May cover insured damage or loss to your own bike or scooter from accidents, theft, fire, or listed natural calamities when paired with an active third-party policy.",
  },
  {
    icon: BadgeCheck,
    title: "Comprehensive cover",
    description:
      "Typically combines third-party liability and own-damage protection in one plan. Review inclusions, exclusions, deductibles, and optional add-ons before choosing.",
  },
];

const coverageComparison = [
  {
    feature: "Legal requirement under Motor Vehicles Act",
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
    feature: "Accidental damage to your bike or scooter",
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
    feature: "Optional add-on covers (e.g. Zero Dep, RSA)",
    thirdParty: false,
    ownDamage: true,
    comprehensive: true,
  },
  {
    feature: "Best suited for",
    thirdParty: "Older bikes with low resale value or minimal daily use",
    ownDamage: "New bikes already carrying a 5-year active third-party policy",
    comprehensive: "Daily-commute bikes, scooters, and newer two-wheelers",
  },
];

const typicalInclusions = [
  "Accidental collision, skid, or external impact damage (own-damage / comprehensive)",
  "Loss or total damage due to theft, burglary, or housebreaking",
  "Fire, explosion, self-ignition, or lightning damage",
  "Natural calamities such as floods, cyclones, earthquakes, landslides, and hailstorms",
  "Man-made events listed in the policy, such as riots, strikes, or malicious acts",
  "Legal liability for third-party bodily injury, death, or property damage",
  "Personal Accident (PA) cover for the registered owner-driver when opted/applicable",
];

const typicalExclusions = [
  "Normal wear and tear, ageing, rust, or gradual mechanical/electrical breakdown",
  "Riding without a valid driving licence, valid RC, or outside permitted licence class",
  "Riding under the influence of alcohol, drugs, or intoxicating substances",
  "Damage caused during racing, stunts, speed testing, or unauthorised commercial use",
  "Consequential loss (such as continuing to ride after engine oil leakage or flood stall)",
  "Depreciation on replaced parts (unless covered by a Zero Depreciation add-on)",
  "Incidents occurring outside the policy period or after the policy has lapsed",
];

const addOnCovers = [
  {
    icon: Sparkles,
    title: "Zero Depreciation",
    text: "Helps reduce depreciation deductions on eligible replaced plastic, rubber, fibre, glass, and metal parts during a claim, subject to insurer limits and bike age.",
  },
  {
    icon: Wrench,
    title: "Engine & Gearbox Protection",
    text: "Covers eligible internal engine or gearbox repairs caused by water ingression or lubricating oil leakage—often helpful during heavy monsoons.",
  },
  {
    icon: Headphones,
    title: "Roadside Assistance (RSA)",
    text: "Offers access to emergency support such as towing, puncture assistance, battery jump-start, or emergency fuel delivery when stranded on the road.",
  },
  {
    icon: Receipt,
    title: "Return to Invoice (RTI)",
    text: "In case of theft or total loss, may help bridge the gap between IDV and the two-wheeler's original invoice price, including eligible road tax and registration.",
  },
  {
    icon: Droplets,
    title: "Consumables Cover",
    text: "Helps cover eligible single-use items consumed during accidental repairs—such as engine oil, coolant, brake fluid, nuts, bolts, and washers.",
  },
  {
    icon: TrendingUp,
    title: "NCB Protection",
    text: "May let you retain your accumulated No Claim Bonus even after a limited number of eligible own-damage claims in a policy year.",
  },
  {
    icon: Users,
    title: "Pillion Rider PA Cover",
    text: "Provides optional personal accident protection for a pillion passenger against accidental injury or disability, up to the selected sum insured.",
  },
  {
    icon: HardHat,
    title: "Helmet & Accessories Cover",
    text: "Some insurers offer optional cover for eligible damaged helmets, riding gear, or declared electrical/non-electrical bike accessories.",
  },
];

const premiumFactors = [
  "Two-wheeler make, model, engine capacity (cc) or EV motor/battery rating",
  "Vehicle age, registration location (RTO zone), and chosen IDV",
  "Policy type (annual vs multi-year), add-ons, and voluntary deductible",
  "No Claim Bonus (NCB) eligibility, claim history, and applicable taxes",
];

const renewalChecklist = [
  "Check your expiry date early and renew before the policy lapses.",
  "Confirm whether your bike needs a full comprehensive or own-damage-only renewal.",
  "Verify IDV, engine/chassis details, NCB percentage, and selected add-ons.",
  "Save the renewed policy PDF and payment confirmation on your phone.",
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
    title: "Pick a realistic IDV",
    text: "Insured Declared Value (IDV) reflects your bike's current market value and caps payouts for theft or total loss. Keep it accurate instead of lowering it just to trim the premium.",
  },
  {
    title: "Know the 5-year new-bike TP rule",
    text: "New two-wheelers in India typically include a mandatory 5-year third-party cover paired with a 1-year own-damage cover—check which component is due at renewal.",
  },
  {
    title: "Avoid policy lapses",
    text: "Renewing on time keeps cover continuous, avoids break-in vehicle inspections for own-damage plans, and helps protect your accumulated NCB.",
  },
  {
    title: "Consider multi-year plans for convenience",
    text: "Eligible multi-year own-damage or comprehensive plans can reduce yearly renewal reminders and lock in insurer-offered pricing terms for the selected tenure.",
  },
  {
    title: "Disclose EV specs & fitted accessories",
    text: "Declare fitted crash guards, luggage racks, extra lighting, or electric two-wheeler battery and charger details so your policy schedule matches your vehicle.",
  },
];

const claimSteps = [
  {
    title: "Make the situation safe",
    text: "Move to a safe spot if possible, seek medical help first for any injury, and follow applicable traffic or police reporting requirements.",
  },
  {
    title: "Notify the insurer",
    text: "Report the incident promptly with your policy number and incident details. Follow the insurer's inspection instructions before starting repairs.",
  },
  {
    title: "Submit supporting records",
    text: "Provide requested documents, keep your claim reference number, and save repair estimates, invoices, and insurer communications.",
  },
];

const claimModes = [
  {
    icon: Building2,
    title: "Cashless Garage Claim",
    subtitle: "Preferred when using an insurer network workshop",
    points: [
      "Inform the insurer and bring your bike or scooter to an authorised network garage.",
      "Submit required documents and wait for surveyor inspection and repair approval.",
      "Once repaired, the insurer settles eligible charges directly with the workshop.",
      "You pay only the applicable deductible, depreciation, and non-covered items.",
    ],
  },
  {
    icon: Wallet,
    title: "Reimbursement Claim",
    subtitle: "Useful when repairing at a non-network garage",
    points: [
      "Notify the insurer before repairs and complete any required inspection steps.",
      "Pay the workshop upfront after repairs and collect original GST bills and receipts.",
      "Submit the completed claim form, invoices, payment proof, and supporting photos.",
      "Eligible amounts are reimbursed to your bank account after insurer assessment.",
    ],
  },
];

const claimDocuments = [
  "Active bike insurance policy copy / schedule",
  "Vehicle Registration Certificate (RC)",
  "Valid Driving Licence for the two-wheeler category",
  "Owner's KYC / identity and address proof (as requested)",
  "Incident summary with date, time, location, and clear photos",
  "Repair estimate, final GST invoice, and payment receipts",
  "FIR / police report for theft, third-party injury, or major incidents",
  "Completed claim form and bank details (for reimbursement claims)",
];

export default function page() {
  const data = {
    subheading: "Best Bike Insurance Online",
    heading: "Har Ride Ke Liye Smart Protection",
    description:
      "Insure your bike online quickly. Get protection against accidents, theft, or natural disasters. Compare plans, enjoy instant approval, and ride confidently without any hassle or worry",
    bgImage: "/image/3-1.jpg",
    paymentHref: "/service-payment/bike-insurance",
    paymentLabel: "Pay Bike Insurance Premium",
    // centerImage: '/image/bike-ins-banner.JPG',
  };
  const aboutData = {
    badge: "About Us",
    heading: "Your Trusted Bike Insurance Partner",
    paragraphs: [
      "Your bike is more than just a vehicle as it’s your freedom, your passion, and your everyday companion. That’s why we focus on providing bike insurance that truly protects what matters most to you.",
      "With over 10 years of experience in the insurance industry, we’ve assisted thousands of riders in getting the coverage they need. Our commitment to transparency, fast claim settlements, and customer satisfaction has made us a preferred choice for online bike insurance.",
    ],
    stats: [
      { value: "3.5 Lakh+", label: "Happy Users" },
      { value: "98%", label: "Claim Success Rate" },
      { value: "24/7", label: "Support Available" },
    ],
    image: {
      src: "/insurance/about.jpg",
      alt: "Bike Insurance",
    },
    floatingCard: {
      iconPath: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
      title: "Instant Policy Activation",
      desc: "Get covered in minutes with our streamlined digital process",
    },
  };

  // const featuresData = {
  //   sectionTitle: "Elaborated Bike Insurance Plans",
  //   sectionDesc:
  //     "Get our wide range of two-wheeler insurance to cover your bike, a policy that would ensure utmost peace of mind when riding your bike.",
  //   features: [
  //     {
  //       icon: Shield,
  //       title: "Comprehensive Coverage",
  //       description:
  //         "Complete coverage against accidents, theft, natural disasters, and third-party cover.",
  //     },
  //     {
  //       icon: Clock,
  //       title: "Instant Policy Issuance",
  //       description:
  //         "In a few minutes, you can get your bike insured online in the most convenient and simple way.",
  //     },
  //     {
  //       icon: DollarSign,
  //       title: "Affordable Premiums",
  //       description:
  //         "Low charges and captivating discounts to save riders with flexibility in payment.",
  //     },
  //     {
  //       icon: FileText,
  //       title: "Easy Claims Process",
  //       description:
  //         "Uncomplicated and clear claims settlement having minimum documentation and quick approvals.",
  //     },
  //     {
  //       icon: Headphones,
  //       title: "24/7 Customer Support",
  //       description:
  //         "24/7 customer support for policy questions, claims, and roadside emergencies.",
  //     },
  //     {
  //       icon: Award,
  //       title: "Cashless Repairs",
  //       description:
  //         "Get 5000+ network garages in India to shop painlessly without cash.",
  //     },
  //   ],
  // };

  const whydata = {
    title1: "Why Choose BikeSecure?",
    title2: "India’s Most Trusted Bike Insurance Partner",
    desc: "We offer comprehensive two-wheeler insurance plans with unmatched benefits and dedicated customer support. Join over 1 million satisfied riders who trust us to protect their bikes.",
    features: [
      {
        icon: Shield,
        title: "Comprehensive Coverage",
        description:
          "Safeguard your bike from accidents, theft, natural events, and third-party liabilities.",
      },
      {
        icon: Clock,
        title: "Instant Policy Issuance",
        description:
          "Get your bike insured online in minutes through a quick, simple, and paperless process",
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
          "Get your bike repaired at 5000+ network garages across India without paying cash.",
      },
      {
        icon: Wallet,
        title: "Affordable Premiums",
        description: "Get competitive rates with flexible payment options and zero hidden charges.",
      },
      {
        icon: FileCheck,
        title: "Quick Claim Settlement",
        description: "Get your claims processed quickly with a 95% settlement rate within 7 days.",
      },
    ],
  };

  const processdata = {
    title1: "Simple & Fast Process",
    title2: "Fast Insurance in 4 Steps",
    desc: "Paperless, quick, and simple get full two-wheeler coverage online in minutes.",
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
      question: "What does bike insurance cover?",
      answer:
        "Coverage depends on the plan type. Third-party policies cover legal liability for injury, death, or property damage caused to others. Own-damage and comprehensive plans may also cover accidents, theft, fire, and listed natural or man-made events, subject to policy terms and exclusions.",
    },
    {
      question: "Is bike insurance mandatory in India?",
      answer:
        "Yes. At least a valid third-party liability two-wheeler insurance policy is compulsory under the Motor Vehicles Act to ride on Indian roads. Comprehensive cover is optional but recommended for protection against damage or theft of your own bike or scooter.",
    },
    {
      question: "How is the bike insurance premium calculated?",
      answer:
        "Insurers look at your bike's make, model, engine capacity (cc) or EV motor/battery capacity, age, registration zone (RTO), Insured Declared Value (IDV), selected plan tenure, optional add-ons, voluntary deductible, and No Claim Bonus (NCB) eligibility, plus applicable taxes.",
    },
    {
      question: "What is IDV in bike insurance?",
      answer:
        "Insured Declared Value (IDV) is your two-wheeler's estimated current market value agreed with the insurer. It is the maximum amount payable under the policy if your bike is stolen or declared a total loss, subject to deductibles and policy conditions.",
    },
    {
      question: "What is the difference between third-party and comprehensive bike insurance?",
      answer:
        "Third-party insurance covers only legal liabilities toward third parties and their property. Comprehensive insurance combines third-party liability with own-damage cover for your own bike or scooter and lets you choose optional add-ons such as Zero Depreciation or Roadside Assistance.",
    },
    {
      question: "Why do new bikes have a 5-year third-party policy?",
      answer:
        "For newly registered two-wheelers in India, insurers commonly issue a 5-year mandatory third-party liability cover bundled with a 1-year own-damage cover (or a multi-year comprehensive plan). After the first year, owners often only need to renew the own-damage cover until the 5-year TP term ends.",
    },
    {
      question: "Is a pillion rider covered under bike insurance?",
      answer:
        "A standard third-party or base own-damage policy may not automatically include personal accident cover for a pillion rider. You can usually add optional Pillion Rider PA cover for an extra premium, subject to insurer limits and policy terms.",
    },
    {
      question: "What is Zero Depreciation cover for bikes and scooters?",
      answer:
        "Zero Depreciation (bumper-to-bumper) is an optional add-on that reduces depreciation deductions on eligible replaced plastic, rubber, fibre, and metal parts during an own-damage claim. Availability depends on the bike's age and insurer claim limits.",
    },
    {
      question: "How does No Claim Bonus (NCB) work when switching insurers or buying a new bike?",
      answer:
        "NCB is a renewal discount on the own-damage premium earned for consecutive claim-free years. Because NCB belongs to the policyholder, you can typically transfer it when switching insurers or purchasing a new two-wheeler, subject to continuity timelines and insurer documentation.",
    },
    {
      question: "What happens if my bike insurance policy expires?",
      answer:
        "Riding without at least valid third-party cover is against the law and leaves you financially exposed to third-party claims. For own-damage cover, a lapsed policy may require a fresh inspection before renewal, and missing the grace window can reset your accumulated NCB.",
    },
    {
      question: "Are electric scooters and EV bikes covered differently?",
      answer:
        "Yes, electric two-wheelers can have different pricing and add-ons compared to petrol models. Check how the battery pack, motor, charger, and cables are covered—and confirm exclusions for water ingression or non-approved charging equipment.",
    },
    {
      question: "How can I file a bike insurance claim?",
      answer:
        "Ensure everyone's safety, notify your insurer promptly with your policy number and incident details, and complete any required inspection before repairs. You can opt for a cashless claim at an authorised network garage or submit original bills for a reimbursement claim at a non-network workshop.",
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
      rep: "Kelash Singh",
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
    <main className="overflow-hidden bg-linear-to-b from-[#f7fcfd] via-white to-[#f4fafb] text-[#0c3d4c]">
      <Herobannerbike data={data} />
      <AboutSection aboutData={aboutData} />
      {/* <Features data={Features} /> */}
      <WhyChooseUs whydata={whydata} />

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Understand your cover
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Choose protection that fits your bike and daily ride
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Compare the type of cover, limits, deductibles, and exclusions. Exact inclusions and
              eligibility depend on the insurer and issued policy wording.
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
                Compare bike insurance plan types
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                A side-by-side overview of standard two-wheeler insurance options.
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
              Review both sides before buying so there are fewer surprises during a claim. Exact
              benefits and exclusions follow your issued policy wording.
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
              Customise your bike cover with useful add-ons
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Add-ons can be added to eligible comprehensive or standalone own-damage policies at an
              extra premium. Availability depends on vehicle age and insurer terms.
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
              Add-on availability, claim frequency caps, deductibles, and sub-limits differ by
              insurer. Check the endorsement wording before adding any cover to your policy.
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
              The insurer calculates the final premium using your two-wheeler and cover details.
              Review the quote and policy schedule before paying.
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
              Renew on time to keep riding legally and avoid a gap in eligible own-damage cover.
              Confirm start dates and policy terms with the insurer.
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
              href="/service-payment/bike-insurance"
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
              NCB &amp; Smart Riding Guide
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Understand No Claim Bonus &amp; tips before renewing
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Claim-free riding rewards you with own-damage renewal discounts over time, while
              thoughtful cover choices keep your two-wheeler properly protected.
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
                a renewal discount on the own-damage portion of your premium:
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
                NCB applies only to the own-damage premium component—not third-party liability or
                add-ons. Eligibility may reset after an own-damage claim (unless protected by an NCB
                Protection add-on) or if renewal is delayed beyond the insurer&apos;s grace window.
              </p>
            </article>

            <article className="rounded-[24px] border border-[#d7e9ed] bg-white p-6 sm:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                <Award size={23} aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-2xl font-extrabold text-[#0C3D4C]">
                Practical tips for bike &amp; scooter owners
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
              Each claim is assessed against the policy. Contact your insurer promptly for
              claim-specific instructions, inspections, and deadlines.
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
              Requirements vary by insurer and incident type. Keep these common records ready when
              reporting a two-wheeler claim:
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
              This is a general checklist. Additional forms or supporting records may be required
              depending on your policy wording and the nature of the incident.
            </p>
          </div>
        </div>
      </section>

      <DynamicTable headers={headers} rows={rows} />
      <FAQ
        faqs={faqs}
        subheading="Answers to common questions about two-wheeler plans, multi-year policies, pillion cover, NCB, EV scooters, renewals, and claims. Exact terms depend on the insurer and policy."
      />
      <ContactBanner />
    </main>
  );
}
