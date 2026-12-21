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
  CheckCircle,
  Clock,
  CreditCard,
  DollarSign,
  Droplets,
  FileCheck,
  FileText,
  Headphones,
  Info,
  Minus,
  Package,
  Receipt,
  Search,
  Shield,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Truck,
  Users,
  Wallet,
  Wrench,
  XCircle,
} from "lucide-react";
import DynamicTable from "../../../../components/DynamicTable";

export const metadata = {
  title: "Commercial Vehicle Insurance | finUnique",
  description:
    "Explore commercial vehicle insurance for goods carriers, trucks, buses, and fleet vehicles—covering plan types, IMT-23 and add-ons, inclusions, exclusions, NCB, permits, and claim guidance.",
};

const coverageOptions = [
  {
    icon: Shield,
    title: "Third-party liability",
    description:
      "Helps meet covered legal liability for injury, death, or property damage caused to third parties, as required under the Motor Vehicles Act.",
  },
  {
    icon: Truck,
    title: "Own-damage cover",
    description:
      "May cover insured accidental damage, theft, fire, or listed natural calamities affecting your commercial vehicle when paired with an active third-party policy.",
  },
  {
    icon: BadgeCheck,
    title: "Comprehensive cover",
    description:
      "Combines third-party liability and own-damage protection for business vehicles, with optional add-ons such as IMT-23, Zero Depreciation, or RSA where eligible.",
  },
];

const vehicleCategories = [
  {
    icon: Truck,
    title: "Goods Carrying Vehicles (GCV)",
    text: "Trucks, mini-trucks, tempos, tankers, and pickup vans used to transport commercial goods or materials.",
  },
  {
    icon: Users,
    title: "Passenger Carrying Vehicles (PCV)",
    text: "Buses, school buses, vans, and auto-rickshaws operating commercially to carry passengers.",
  },
  {
    icon: Wrench,
    title: "Miscellaneous & Special Vehicles (Misc-D)",
    text: "Tractors, cranes, excavators, ambulances, and construction/utility vehicles used in operations.",
  },
];

const coverageComparison = [
  {
    feature: "Legal requirement for commercial vehicles",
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
    feature: "Accidental damage to your business vehicle",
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
    feature: "Optional add-ons (IMT-23, Zero Dep, RSA)",
    thirdParty: false,
    ownDamage: true,
    comprehensive: true,
  },
  {
    feature: "Best suited for",
    thirdParty: "Older vehicles needing basic statutory compliance",
    ownDamage: "Vehicles that already hold an active third-party policy",
    comprehensive: "Active fleet, goods carriers, and newer business vehicles",
  },
];

const typicalInclusions = [
  "Accidental collision, overturning, or external impact damage (own-damage / comprehensive)",
  "Loss or total damage caused by theft, burglary, or housebreaking",
  "Fire, explosion, self-ignition, or lightning damage",
  "Natural calamities such as floods, storms, earthquakes, landslides, and hailstorms",
  "Man-made events listed in the policy, such as riots, strikes, or malicious acts",
  "Legal liability for third-party bodily injury, death, or property damage",
  "Owner-driver PA cover when opted/applicable, plus endorsed trailer/body where declared",
];

const typicalExclusions = [
  "Normal wear and tear, tyre bursts without accident, or mechanical/electrical breakdown",
  "Driving without a valid commercial driving licence, RC, permit, or fitness certificate",
  "Overloading goods or passengers beyond the licensed GVW or seating capacity",
  "Carrying unauthorised hazardous goods or operating outside permitted routes",
  "Driving under the influence of alcohol, drugs, or intoxicating substances",
  "Consequential loss (such as continuing to drive after engine/oil leakage damage)",
  "Loss of or damage to cargo/goods inside the vehicle (needs separate marine/transit cover)",
];

const addOnCovers = [
  {
    icon: ShieldCheck,
    title: "IMT-23 Cover",
    text: "Helps cover eligible damage to commonly excluded commercial parts such as tyres, tubes, lamps, mudguards, bonnets, bumpers, and paintwork—subject to depreciation/terms.",
  },
  {
    icon: Sparkles,
    title: "Zero Depreciation",
    text: "Reduces depreciation deductions on eligible replaced parts during an own-damage claim, subject to vehicle age, category, and insurer caps.",
  },
  {
    icon: Wrench,
    title: "Engine & Gearbox Protection",
    text: "Covers eligible internal engine or gearbox repairs due to water ingression or lubricating oil leakage where available for the vehicle class.",
  },
  {
    icon: Headphones,
    title: "Roadside Assistance (RSA)",
    text: "Access to eligible towing, jump-start, or breakdown assistance on highways and city routes to help minimise downtime.",
  },
  {
    icon: Droplets,
    title: "Consumables Cover",
    text: "Helps cover eligible single-use repair items like engine oil, coolant, brake fluid, grease, nuts, and bolts.",
  },
  {
    icon: Users,
    title: "Paid Driver & Helper Cover",
    text: "Provides optional legal liability or personal accident cover for paid drivers, cleaners, or conductors as permitted under the policy.",
  },
  {
    icon: Receipt,
    title: "Return to Invoice (RTI)",
    text: "In case of theft or total loss, may help bridge the gap between IDV and the original invoice value for eligible commercial vehicles.",
  },
  {
    icon: Package,
    title: "Towing & Trailer Endorsement",
    text: "Ask about higher towing-charge limits or endorsing attached trailers/custom bodies so every operating unit is reflected on the policy.",
  },
];

const premiumFactors = [
  "Vehicle category (GCV, PCV, or Misc-D), make, model, and body type",
  "Gross Vehicle Weight (GVW), engine/battery capacity, or seating capacity",
  "Vehicle age, registration zone (RTO), permit type, and Insured Declared Value (IDV)",
  "Selected add-ons (such as IMT-23), deductibles, NCB, and applicable taxes",
];

const renewalChecklist = [
  "Align renewal reminders for insurance, permit, fitness certificate, and PUC.",
  "Confirm correct GVW, vehicle class, trailer/body endorsement, and IDV.",
  "Check NCB eligibility and verify any previous-year claims are reflected accurately.",
  "Keep updated policy copies inside every vehicle and in your central fleet records.",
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
    title: "Consider IMT-23 for goods carriers",
    text: "Standard commercial policies often exclude tyres, lamps, bumpers, and mudguards unless IMT-23 is added. Check whether your vehicle category benefits from it.",
  },
  {
    title: "Separate vehicle cover from cargo cover",
    text: "Commercial motor insurance covers the vehicle and third-party liability—not the goods you carry. Ask about marine/transit insurance if you need cargo protection.",
  },
  {
    title: "Strictly avoid overloading",
    text: "Operating above the RC-approved Gross Vehicle Weight (GVW) or seating limit breaches policy terms and is a common cause of reduced or rejected claims.",
  },
  {
    title: "Keep permits & fitness certificates current",
    text: "National/state permits, fitness certificates, PUC, and valid commercial licences are checked during claims—track expiry dates before trips begin.",
  },
  {
    title: "Endorse custom bodies & attached trailers",
    text: "For trucks, tankers, or tippers with separately built bodies or trailers, confirm both chassis and body/trailer values are declared properly.",
  },
];

const claimSteps = [
  {
    title: "Secure the site & vehicle",
    text: "Ensure safety for the driver and public, arrange medical help if required, and follow police/traffic reporting rules for commercial accidents.",
  },
  {
    title: "Notify the insurer promptly",
    text: "Share policy details, RC, route/load summary, and incident photos. Obtain surveyor inspection instructions before dismantling or moving for repairs.",
  },
  {
    title: "Submit compliance & repair records",
    text: "Provide commercial permits, fitness certificate, estimates, and final invoices. Track your claim reference number until settlement.",
  },
];

const claimModes = [
  {
    icon: Building2,
    title: "Cashless Garage Claim",
    subtitle: "Preferred at authorised commercial network workshops",
    points: [
      "Report the incident and move the vehicle to an authorised network garage.",
      "Submit policy, permit, licence, and incident records for surveyor assessment.",
      "Upon approval, the insurer settles eligible repair bills directly with the garage.",
      "You pay only the applicable deductible, depreciation, and non-covered parts.",
    ],
  },
  {
    icon: Wallet,
    title: "Reimbursement Claim",
    subtitle: "Used when repairing at a non-network workshop",
    points: [
      "Notify the insurer before starting repairs and allow required inspection.",
      "Pay the repair bill upfront and retain original GST invoices and receipts.",
      "Submit the claim form, commercial compliance documents, bills, and bank details.",
      "Eligible amounts are reimbursed after insurer review and verification.",
    ],
  },
];

const claimDocuments = [
  "Active commercial vehicle policy copy / schedule",
  "Vehicle Registration Certificate (RC) & valid Fitness Certificate",
  "Valid commercial Driving Licence of the driver",
  "Valid national/state Permit & PUC certificate",
  "Load challan / trip sheet / LR copy (for goods-carrying claims)",
  "Incident photos, repair estimate, GST invoice, and payment receipts",
  "FIR / police report for theft, third-party injury, or major incidents",
  "Completed claim form, KYC, and bank details (for reimbursement claims)",
];

export default function page() {
  const data = {
    subheading: "Commercial Vehicle Insurance",
    heading: "Jab Gadi Safe, To Business Safe",
    description:
      "Protect your business vehicles with reliable insurance coverage that safeguards against accidents, damages, theft, and third-party liabilities so your operations never slow down.",
    bgImage: "/image/1.jpg",
    paymentHref: "/service-payment/commercial-vehicle-insurance",
    paymentLabel: "Pay Commercial Vehicle Premium",
    // centerImage: '/image/truck.png',
  };
  const aboutData = {
    badge: "About Us",
    heading: "Your Reliable Partner in Commercial Vehicle Insurance",
    paragraphs: [
      "We know your commercial vehicle is more than just a means of transport as it is the backbone of your business. That’s why we focus on providing comprehensive insurance solutions that safeguard your vehicles, your cargo, and your livelihood.",
      "With years of experience in the insurance sector, we’ve supported countless businesses in finding coverage that fits their specific needs. Our commitment to transparent policies, fast claim settlements, and exceptional customer service makes us a trusted partner for commercial vehicle owners across India.",
    ],
    stats: [
      { value: "3.5 Lakh+", label: "Happy Users" },
      { value: "98%", label: "Claim Success Rate" },
      { value: "24/7", label: "Support Available" },
    ],
    image: {
      src: "/insurance/about.jpg",
      alt: "Commercial Vehicle Insurance",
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
    title2: "Why Choose finUnique Commercial Insurance",
    desc: "Protect your trucks, tempos, buses, and fleet vehicles with coverage guidance tailored to business operations.",
    features: [
      {
        icon: Shield,
        title: "Comprehensive Coverage",
        description:
          "Safeguard your commercial vehicle from accidents, theft, natural events, and third-party liabilities.",
      },
      {
        icon: Clock,
        title: "Fast Digital Renewal",
        description:
          "Compare and renew commercial policies online through a clear, streamlined process.",
      },
      {
        icon: Headphones,
        title: "24/7 Customer Support",
        description:
          "Dependable assistance for policy queries, renewals, and roadside claim guidance.",
      },
      {
        icon: BadgeCheck,
        title: "Cashless Network Options",
        description:
          "Access eligible cashless repairs at participating insurer network garages across India.",
      },
      {
        icon: Wallet,
        title: "Transparent Premiums",
        description:
          "Review clear quotes based on vehicle class, GVW, IDV, and add-ons with no hidden surprises.",
      },
      {
        icon: FileCheck,
        title: "Structured Claim Guidance",
        description:
          "Clear checklists covering permit, fitness certificate, and load records to support smoother claims.",
      },
    ],
  };

  const processdata = {
    title1: "Simple & Fast Process",
    title2: "Fast Insurance in 4 Steps",
    desc: "Paperless, quick, and simple get full coverage online in minutes for your Business Vehicle.",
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
      question: "What types of vehicles fall under commercial vehicle insurance?",
      answer:
        "Commercial motor insurance covers goods-carrying vehicles (trucks, tempos, pickups, tankers), passenger-carrying vehicles (buses, vans, auto-rickshaws), and miscellaneous/special vehicles (tractors, cranes, excavators, ambulances).",
    },
    {
      question: "Is commercial vehicle insurance mandatory in India?",
      answer:
        "Yes. Under the Motor Vehicles Act, at least a valid third-party liability policy is mandatory for every commercial vehicle operating on Indian roads.",
    },
    {
      question: "How is the commercial vehicle insurance premium calculated?",
      answer:
        "Premiums depend on vehicle category (GCV, PCV, or Misc-D), make, model, Gross Vehicle Weight (GVW) or seating capacity, age, RTO zone, permit type, Insured Declared Value (IDV), add-ons (like IMT-23), deductibles, and No Claim Bonus (NCB), plus applicable taxes.",
    },
    {
      question: "What is IDV in commercial vehicle insurance?",
      answer:
        "Insured Declared Value (IDV) is your vehicle's agreed current market value (including declared body/trailer value where applicable). It caps payouts in case of theft or total loss, subject to deductibles and policy conditions.",
    },
    {
      question: "What is IMT-23 cover and why do fleet owners check for it?",
      answer:
        "IMT-23 is a popular commercial add-on that covers eligible damage to parts commonly excluded in base policies—such as lamps, tyres, tubes, mudguards, bonnets, bumpers, and paintwork—subject to applicable depreciation and policy terms.",
    },
    {
      question: "Does commercial motor insurance cover the goods carried in my truck?",
      answer:
        "No. Standard commercial motor insurance covers the vehicle and third-party liability, not cargo/goods inside. Protecting goods in transit generally requires a separate marine or goods-in-transit policy.",
    },
    {
      question: "What happens if a vehicle is overloaded or has an expired permit during a claim?",
      answer:
        "Overloading beyond the RC-approved GVW/seating limit or operating with an expired permit, fitness certificate, or commercial driving licence violates policy conditions and may result in reduced or rejected claims.",
    },
    {
      question: "Are paid drivers, helpers, or cleaners covered?",
      answer:
        "Paid driver legal liability may be included or opted as per statutory rules, and additional personal accident cover for cleaners, conductors, or helpers can often be added depending on the insurer and policy type.",
    },
    {
      question: "Can I transfer my insurance to a new vehicle?",
      answer:
        "No, a motor insurance policy is tied to a specific vehicle. When selling a vehicle, the policy is usually transferred to the new owner, while your eligible No Claim Bonus (NCB) may be retained and transferred to your replacement vehicle.",
    },
    {
      question: "How do I file a commercial vehicle claim?",
      answer:
        "Secure the scene, notify your insurer promptly, and arrange surveyor inspection before repairs. Keep RC, permit, fitness certificate, commercial driving licence, load challan/trip sheet (for goods vehicles), estimates, and GST invoices ready.",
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
    <main className="overflow-hidden bg-gradient-to-b from-[#f7fcfd] via-white to-[#f4fafb] text-[#0c3d4c]">
      <Herobanner data={data} />
      <AboutSection aboutData={aboutData} />
      {/* <Features data={featuresData} /> */}
      <WhyChooseUs whydata={whydata} />

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Vehicle Categories &amp; Plans
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Coverage built for goods, passenger &amp; utility fleets
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Choose the policy category that matches how your vehicle is registered and used, then
              compare cover limits, exclusions, and add-ons.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {vehicleCategories.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#d7e9ed] bg-[#f3f9fb] p-6"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-white text-[#027f9f] shadow-sm">
                  <Icon size={23} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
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
                Compare commercial vehicle plan types
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                A side-by-side overview of commercial motor insurance options.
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
              Review standard coverage and commercial exclusions before buying. Exact terms always
              follow the issued policy wording.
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
              Tailor business vehicle protection with add-ons
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Add-ons can be selected with eligible comprehensive or standalone own-damage plans at
              an additional premium. Availability varies by vehicle class, age, and insurer.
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
              Commercial add-on availability, IMT endorsements, sub-limits, and depreciation rules
              vary by insurer and vehicle class. Review endorsement wording before buying.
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
              Commercial premiums reflect vehicle weight, passenger capacity, permit zone, and cover
              options. Review the quote schedule carefully before paying.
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
              Renew on time so fleet operations continue uninterrupted and vehicles stay legally
              compliant on every trip.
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
              href="/service-payment/commercial-vehicle-insurance"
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
              NCB &amp; Fleet Owner Guide
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Understand NCB &amp; key checks for commercial fleets
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Claim-free renewals help trim own-damage costs, while compliance with GVW, permits,
              and endorsements helps protect claims.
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
                Eligibility may reset after a claim or delayed renewal beyond the grace period.
              </p>
            </article>

            <article className="rounded-[24px] border border-[#d7e9ed] bg-white p-6 sm:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                <Award size={23} aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-2xl font-extrabold text-[#0C3D4C]">
                Practical tips for business vehicle owners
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
              Notify your insurer promptly for claim-specific instructions.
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
              Requirements vary by vehicle class and incident. Keep these common records ready:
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
        subheading="Answers to common questions about GCV, PCV, and Misc-D policies, IMT-23, cargo exclusions, permits, overloading, NCB, and claims. Exact terms depend on the insurer and policy."
      />
      <ContactBanner />
    </main>
  );
}
