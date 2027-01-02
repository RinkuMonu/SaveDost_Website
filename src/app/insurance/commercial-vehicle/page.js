import { buildApprovedPageMetadata } from "../../../../components/SEO/approvedPageSeo";

import Link from "next/link";
import Herobanner from "../../../../components/Bike Insurance/Herobanner";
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
  ClipboardCheck,
  MapPin,
  Settings,
  Gauge,
  CalendarCheck,
  CircleHelp,
  Scale,
} from "lucide-react";
import DynamicTable from "../../../../components/DynamicTable";

const originalPageMetadata = {
  title: "Commercial Vehicle Insurance | finUnique",
  description:
    "Explore commercial vehicle insurance for trucks, buses, goods carriers, passenger vehicles, and business fleets. Compare coverage, add-ons, premiums, compliance requirements, and claims.",
};

const coverageOptions = [
  {
    icon: Shield,
    title: "Third-party liability",
    description:
      "Helps meet covered legal liability for injury, death, or property damage caused to third parties, as required under applicable motor vehicle laws.",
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
      "Combines third-party liability and own-damage protection, with optional add-ons such as IMT-23, Zero Depreciation, or Roadside Assistance where eligible.",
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
    text: "Buses, school buses, vans, taxis, and auto-rickshaws operating commercially to carry passengers.",
  },
  {
    icon: Wrench,
    title: "Miscellaneous & Special Vehicles (Misc-D)",
    text: "Tractors, cranes, excavators, ambulances, and construction or utility vehicles used for business operations.",
  },
];

const coverageComparison = [
  {
    feature: "Legal requirement",
    thirdParty: "Mandatory",
    ownDamage: "Optional with active TP",
    comprehensive: "Meets TP requirement",
  },
  {
    feature: "Third-party injury, death, or property damage",
    thirdParty: true,
    ownDamage: false,
    comprehensive: true,
  },
  {
    feature: "Accidental damage to your vehicle",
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
    feature: "Optional add-ons",
    thirdParty: false,
    ownDamage: true,
    comprehensive: true,
  },
  {
    feature: "Best suited for",
    thirdParty: "Basic statutory protection",
    ownDamage: "Vehicles with active TP cover",
    comprehensive: "Business vehicles needing broader protection",
  },
];

const typicalInclusions = [
  "Accidental collision, overturning, or external impact damage under eligible own-damage cover.",
  "Loss or total damage caused by theft, burglary, or housebreaking.",
  "Fire, explosion, self-ignition, or lightning damage.",
  "Natural calamities such as floods, storms, earthquakes, landslides, and hailstorms.",
  "Man-made events listed in the policy, such as riots, strikes, or malicious acts.",
  "Legal liability for third-party bodily injury, death, or property damage.",
  "Owner-driver personal accident cover when opted for or applicable under policy terms.",
];

const typicalExclusions = [
  "Normal wear and tear, routine maintenance, or mechanical/electrical breakdown.",
  "Driving without a valid driving licence or required vehicle documents.",
  "Overloading goods or passengers beyond permitted limits.",
  "Operating outside the permitted use, route, or vehicle category.",
  "Driving under the influence of alcohol, drugs, or intoxicating substances.",
  "Consequential loss, including damage caused by continuing to drive after a warning or leak.",
  "Loss of or damage to cargo inside the vehicle unless separately insured.",
];

const addOnCovers = [
  {
    icon: ShieldCheck,
    title: "IMT-23 Cover",
    text: "Helps cover eligible damage to commonly excluded commercial vehicle parts such as tyres, tubes, lamps, mudguards, bonnets, bumpers, and paintwork, subject to policy terms.",
  },
  {
    icon: Sparkles,
    title: "Zero Depreciation",
    text: "Reduces depreciation deductions on eligible replaced parts during an own-damage claim, subject to vehicle age, category, and insurer limits.",
  },
  {
    icon: Wrench,
    title: "Engine & Gearbox Protection",
    text: "May cover eligible internal engine or gearbox repairs due to water ingression or lubricating oil leakage where available.",
  },
  {
    icon: Headphones,
    title: "Roadside Assistance",
    text: "Provides access to eligible towing, jump-start, or breakdown assistance on highways and city routes.",
  },
  {
    icon: Droplets,
    title: "Consumables Cover",
    text: "Helps cover eligible single-use repair items such as engine oil, coolant, brake fluid, grease, nuts, and bolts.",
  },
  {
    icon: Users,
    title: "Paid Driver & Helper Cover",
    text: "Provides optional legal liability or personal accident cover for paid drivers, cleaners, or conductors as permitted under the policy.",
  },
  {
    icon: DollarSign,
    title: "Return to Invoice",
    text: "May help bridge the gap between IDV and the original invoice value in eligible theft or total-loss situations.",
  },
  {
    icon: Package,
    title: "Towing & Trailer Endorsement",
    text: "Ask about towing-charge limits and endorsements for attached trailers or custom bodies so the insured vehicle details are accurate.",
  },
];

const premiumFactors = [
  "Vehicle category, make, model, and body type.",
  "Gross Vehicle Weight (GVW), engine capacity, or passenger seating capacity.",
  "Vehicle age, registration zone, permit type, and Insured Declared Value (IDV).",
  "Selected add-ons, deductibles, NCB, and applicable taxes.",
];

const renewalChecklist = [
  "Align renewal reminders for insurance, permit, fitness certificate, and PUC.",
  "Confirm correct GVW, vehicle class, trailer/body endorsement, and IDV.",
  "Check NCB eligibility and verify previous-year claims are reflected accurately.",
  "Keep updated policy copies inside every vehicle and in central fleet records.",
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
    text: "Check whether your vehicle category benefits from IMT-23, which may cover eligible damage to parts commonly excluded in a standard policy.",
  },
  {
    title: "Keep cargo cover separate",
    text: "Commercial motor insurance generally covers the vehicle and third-party liability, not the goods being transported. Ask about goods-in-transit insurance for cargo protection.",
  },
  {
    title: "Avoid overloading",
    text: "Operate within the GVW and seating capacity recorded in the vehicle documents. Overloading can create legal and claim-related complications.",
  },
  {
    title: "Keep permits and fitness certificates current",
    text: "Track expiry dates for permits, fitness certificates, PUC, and commercial driving licences.",
  },
  {
    title: "Declare custom bodies and trailers",
    text: "For trucks, tankers, or tippers with separately built bodies or trailers, confirm that the relevant details and values are correctly declared.",
  },
];

const claimSteps = [
  {
    title: "Secure the site and vehicle",
    text: "Ensure the safety of the driver and public, arrange medical help if required, and follow police or traffic reporting requirements.",
  },
  {
    title: "Notify the insurer promptly",
    text: "Share policy details, vehicle documents, incident information, and photographs. Follow the insurer's surveyor inspection instructions.",
  },
  {
    title: "Submit documents and repair records",
    text: "Provide the required permits, fitness certificate, repair estimates, invoices, and claim documents. Keep the claim reference number safe.",
  },
];

const claimModes = [
  {
    icon: Building2,
    title: "Cashless Garage Claim",
    subtitle: "At an authorised insurer network workshop",
    points: [
      "Report the incident and contact the insurer.",
      "Move the vehicle to an authorised network garage, where possible.",
      "Submit the required policy and vehicle documents for assessment.",
      "The insurer settles eligible repair costs directly with the garage after approval.",
      "You pay applicable deductibles and non-covered expenses.",
    ],
  },
  {
    icon: Wallet,
    title: "Reimbursement Claim",
    subtitle: "When repairs are carried out at a non-network workshop",
    points: [
      "Notify the insurer before starting repairs.",
      "Arrange the required inspection or survey.",
      "Pay the repair bill and retain original invoices and receipts.",
      "Submit the claim form and supporting documents.",
      "Eligible amounts are reimbursed after insurer review.",
    ],
  },
];

const claimDocuments = [
  "Active commercial vehicle policy copy or schedule.",
  "Vehicle Registration Certificate (RC).",
  "Valid Fitness Certificate, where applicable.",
  "Valid commercial Driving Licence of the driver.",
  "Valid national/state permit and PUC, where applicable.",
  "Load challan, trip sheet, or LR copy for goods-carrying claims.",
  "Incident photographs, repair estimate, GST invoice, and payment receipts.",
  "FIR or police report for theft, third-party injury, or major incidents.",
  "Completed claim form, KYC, and bank details for reimbursement claims.",
];

/* New Section 1: Vehicle-wise insurance guidance */
const vehicleGuidance = [
  {
    icon: Truck,
    title: "Truck and Heavy Goods Vehicles",
    description:
      "Heavy goods vehicles often travel long distances and may carry valuable or heavy consignments. Review own-damage protection, third-party liability, declared vehicle value, trailer details, and suitable add-ons.",
    points: [
      "Check the correct GVW and vehicle body details.",
      "Review IMT-23 and towing-related options.",
      "Confirm whether attached trailers are correctly endorsed.",
      "Consider roadside assistance for long-distance operations.",
    ],
  },
  {
    icon: Package,
    title: "Mini Trucks, Pickups and Delivery Vans",
    description:
      "Light commercial vehicles used for local deliveries, distribution, and small business transport need cover that matches frequent trips and regular loading or unloading activity.",
    points: [
      "Confirm the correct commercial vehicle category.",
      "Check daily-use and operating-area details.",
      "Review accidental damage and theft protection.",
      "Keep vehicle usage and registration details updated.",
    ],
  },
  {
    icon: Users,
    title: "Buses, Taxis and Passenger Vehicles",
    description:
      "Passenger-carrying vehicles have specific seating, permit, and usage requirements. The policy should accurately reflect the vehicle's permitted passenger capacity and commercial use.",
    points: [
      "Verify seating capacity and vehicle classification.",
      "Check permit and fitness certificate requirements.",
      "Review applicable passenger and employee liabilities.",
      "Understand the policy's geographical and usage conditions.",
    ],
  },
  {
    icon: Wrench,
    title: "Construction and Special Purpose Vehicles",
    description:
      "Cranes, tractors, excavators, and other specialised vehicles may have different operating conditions from ordinary road vehicles. Confirm the exact vehicle class and permitted use before selecting cover.",
    points: [
      "Declare the correct make, model, and equipment details.",
      "Confirm whether the vehicle operates on-road, off-road, or both.",
      "Review special equipment and attachment requirements.",
      "Ask about applicable exclusions and endorsements.",
    ],
  },
];

/* New Section 2: Fleet safety and risk management */
const fleetSafetyTips = [
  {
    icon: ClipboardCheck,
    title: "Schedule regular vehicle inspections",
    text: "Check brakes, tyres, lights, mirrors, steering, and essential safety equipment at planned intervals. Record inspections so maintenance issues can be followed up.",
  },
  {
    icon: Users,
    title: "Train drivers and helpers",
    text: "Encourage defensive driving, safe loading practices, rest breaks, and compliance with traffic rules. Keep driver licence and training records updated.",
  },
  {
    icon: Gauge,
    title: "Monitor vehicle load and condition",
    text: "Avoid overloading and ensure goods are secured properly. Check that the vehicle is suitable for the type of material being transported.",
  },
  {
    icon: MapPin,
    title: "Plan routes responsibly",
    text: "Consider road conditions, height and weight restrictions, weather, and authorised routes before dispatching vehicles.",
  },
  {
    icon: CalendarCheck,
    title: "Track maintenance and renewals",
    text: "Maintain a central record of servicing, insurance, permits, fitness certificates, and other expiry dates for each vehicle.",
  },
  {
    icon: AlertTriangle,
    title: "Create an accident response process",
    text: "Make sure drivers know whom to contact, how to secure the accident site, and how to report an incident to the business and insurer.",
  },
];

/* New Section 3: Documents and compliance */
const complianceDocuments = [
  {
    title: "Registration Certificate (RC)",
    text: "Verify that the registration details, vehicle class, ownership, and recorded vehicle specifications are accurate.",
  },
  {
    title: "Commercial Permit",
    text: "Keep the applicable state or national permit valid for the routes and activities in which the vehicle operates.",
  },
  {
    title: "Fitness Certificate",
    text: "Check the fitness certificate's validity and renewal requirements applicable to the vehicle category.",
  },
  {
    title: "Pollution Under Control (PUC)",
    text: "Maintain a valid PUC certificate wherever required and track its expiry date.",
  },
  {
    title: "Driving Licence",
    text: "Confirm that the driver holds a valid licence and the required authorisation for the vehicle being driven.",
  },
  {
    title: "Goods and Trip Records",
    text: "For goods carriers, maintain relevant invoices, consignment notes, load challans, trip sheets, and other transport records.",
  },
];

/* New Section 4: Choosing the right policy */
const policySelectionSteps = [
  {
    number: "01",
    title: "Identify your vehicle category",
    text: "Start with the correct classification: goods carrying, passenger carrying, or miscellaneous/special vehicle. Policy options and pricing can differ by category.",
  },
  {
    number: "02",
    title: "Decide the level of protection",
    text: "Compare third-party liability, standalone own-damage, and comprehensive cover based on the vehicle's existing policy and your business risk.",
  },
  {
    number: "03",
    title: "Check IDV and declared details",
    text: "Review the Insured Declared Value, registration details, GVW, seating capacity, body type, and any trailer or special equipment details.",
  },
  {
    number: "04",
    title: "Compare add-ons and deductibles",
    text: "Consider add-ons relevant to your vehicle and operations. Compare their limits, exclusions, deductibles, and additional premium.",
  },
  {
    number: "05",
    title: "Read policy wording before payment",
    text: "Check exclusions, claim conditions, geographical limits, network garage availability, and renewal terms before purchasing.",
  },
];

  const faqs = [
    {
      question: "What types of vehicles fall under commercial vehicle insurance?",
      answer:
        "Commercial motor insurance covers goods-carrying vehicles such as trucks, tempos, pickups, and tankers; passenger-carrying vehicles such as buses, vans, and auto-rickshaws; and miscellaneous or special vehicles such as tractors, cranes, excavators, and ambulances.",
    },
    {
      question: "Is commercial vehicle insurance mandatory in India?",
      answer:
        "A valid third-party motor insurance policy is generally mandatory for vehicles operating on public roads in India. Additional cover such as own-damage protection may be selected depending on your requirements.",
    },
    {
      question: "What is Gross Vehicle Weight (GVW)?",
      answer:
        "Gross Vehicle Weight (GVW) is the maximum permissible weight of a vehicle, including the vehicle itself and its load, as recorded in the registration documents. It is an important factor in determining applicable premium, permits, and cover for commercial vehicles.",
    },
    {
      question: "Is cover for goods carried in the vehicle separate?",
      answer:
        "Standard commercial motor insurance generally covers the vehicle and third-party liability, not the goods being transported. Goods-in-transit or marine insurance may be required for cargo protection, depending on the insurer and policy.",
    },
    {
      question: "What is the difference between goods-carrying and passenger-carrying vehicles?",
      answer:
        "Goods-carrying vehicles such as trucks, tempos, and tankers transport materials or goods and are classified by GVW and body type. Passenger-carrying vehicles such as buses, vans, and auto-rickshaws transport people and are classified by seating capacity and permit type. Cover options and conditions can differ between these categories.",
    },
    {
      question: "Can I get cover for an attached trailer?",
      answer:
        "Cover for an attached trailer or custom-built body may be available as an endorsement or add-on, subject to the insurer and vehicle category. You should declare trailer details and values accurately in the policy schedule.",
    },
    {
      question: "Are fleet options available for multiple commercial vehicles?",
      answer:
        "Fleet-related arrangements may be available for businesses owning or operating multiple commercial vehicles, allowing coordinated management of policies, renewals, and claims. Availability and terms depend on the insurer and the number and type of vehicles.",
    },
    {
      question: "How is the commercial vehicle insurance premium calculated?",
      answer:
        "Premiums may depend on vehicle category, make, model, GVW or seating capacity, age, registration zone, permit type, IDV, selected add-ons, deductibles, NCB, and applicable taxes.",
    },
    {
      question: "What is IDV in commercial vehicle insurance?",
      answer:
        "Insured Declared Value (IDV) is the value assigned to the insured vehicle for the policy period. It is an important factor in eligible theft or total-loss claims and is subject to policy conditions and deductibles.",
    },
    {
      question: "What happens if a vehicle is overloaded?",
      answer:
        "Overloading beyond the permitted GVW or passenger capacity can violate legal and policy conditions. It may affect claim assessment or admissibility, depending on the circumstances and policy wording.",
    },
    {
      question: "How do loading and unloading risks affect a claim?",
      answer:
        "Damage occurring during loading or unloading may be treated differently under policy terms, depending on the cause and circumstances. Review your policy wording and applicable endorsements to understand what is covered during these activities.",
    },
    {
      question: "Can I transfer my insurance to a new vehicle?",
      answer:
        "A motor insurance policy is linked to a specific vehicle. When a vehicle is sold, the policy transfer process must be completed as per applicable rules. NCB eligibility and transfer to a replacement vehicle are subject to insurer terms.",
    },
    {
      question: "How do I file a commercial vehicle claim?",
      answer:
        "Secure the accident site, arrange medical help if required, notify the insurer promptly, and follow surveyor instructions. Keep the RC, permit, fitness certificate, driving licence, and relevant trip or load records ready.",
    },
  ];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-7 text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
}

function IconCard({ icon: Icon, title, text, points }) {
  return (
    <article className="rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-[0_8px_22px_rgba(12,61,76,0.04)]">
      <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
        <Icon size={23} aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
      {points && (
        <ul className="mt-4 grid gap-2.5">
          {points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2 text-sm leading-6 text-slate-600"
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
      )}
    </article>
  );
}

export default function CommercialVehicleInsurancePage() {
  const data = {
    subheading: "Commercial Vehicle Insurance",
    heading: "Commercial Vehicle Insurance for Trucks, Tempos, Buses, and Fleets",
    description:
      "Compare third-party liability and own-damage cover for goods carriers, passenger vehicles, and special-purpose commercial vehicles, with optional protections where eligible. Buy or renew online; actual benefits depend on the policy terms and the insurer's assessment.",
    bgImage: "/image/1.jpg",
    paymentHref: "/service-payment/commercial-vehicle-insurance",
    paymentLabel: "Pay Commercial Vehicle Premium",
  };

  const aboutData = {
    badge: "About Us",
    heading: "Your Reliable Partner in Commercial Vehicle Insurance",
    paragraphs: [
      "Your commercial vehicle is more than a means of transport. It is an important part of your business operations. The right insurance can help protect your vehicle against covered risks and support your business when unexpected incidents occur.",
      "We help commercial vehicle owners understand policy options, coverage types, add-ons, renewals, and claim requirements. Exact benefits, claim settlements, and terms depend on the policy wording and the insurer's assessment.",
    ],
    stats: [
      { value: "Owner-focused service", label: "Happy Users" },
      { value: "Subject to policy terms", label: "Claim Success Rate" },
      { value: "Through insurer support channels", label: "Support Available" },
    ],
    image: {
      src: "/insurance/about.jpg",
      alt: "Commercial Vehicle Insurance",
    },
    floatingCard: {
      iconPath: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
      title: "Online Process",
      desc: "Explore policy options through a simple digital process.",
    },
  };

  const whydata = {
    title1: "Why Choose Us",
    title2: "Why Choose finUnique Commercial Insurance",
    desc: "Compare third-party liability and own-damage cover for goods carriers, passenger vehicles, and special-purpose commercial vehicles, with optional protections where eligible. Actual benefits depend on the policy terms and the insurer's assessment.",
    features: [
      {
        icon: Shield,
        title: "Coverage Guidance",
        description:
          "Understand cover options for accidents, theft, natural events, and third-party liabilities for commercial vehicles.",
      },
      {
        icon: Clock,
        title: "Simple Online Process",
        description:
          "Choose a plan, share your commercial vehicle details, and complete the purchase online. The insurer issues the policy after assessing your application.",
      },
      {
        icon: Headphones,
        title: "Customer Support",
        description:
          "Get assistance with policy queries, renewals, and claim-related guidance, subject to the insurer's support hours and channels.",
      },
      {
        icon: BadgeCheck,
        title: "Cashless Network Options",
        description:
          "Explore eligible cashless repairs at participating insurer network garages for commercial vehicles.",
      },
      {
        icon: Wallet,
        title: "Premium Transparency",
        description:
          "Understand quote factors such as vehicle class, GVW, IDV, and add-ons before you buy or renew.",
      },
      {
        icon: FileCheck,
        title: "Claim Documentation Guidance",
        description:
          "Review common document requirements, including permits, fitness certificates, and trip records.",
      },
    ],
  };

  const processdata = {
    title1: "Simple Online Process",
    title2: "Four Steps to Your Commercial Vehicle Policy",
    desc: "Choose a plan, share your commercial vehicle details, and complete the purchase online. The insurer issues the policy after assessing your application.",
    steps: [
      {
        number: "1",
        icon: FileText,
        title: "Enter Vehicle Details",
        description:
          "Share your commercial vehicle's registration number, GVW, and basic details in a simple online form.",
      },
      {
        number: "2",
        icon: Search,
        title: "Compare Plans",
        description:
          "Compare third-party liability, own-damage, and comprehensive options to select the cover that suits your commercial vehicle.",
      },
      {
        number: "3",
        icon: CreditCard,
        title: "Make Payment",
        description:
          "Complete a secure online payment for the plan you choose.",
      },
      {
        number: "4",
        icon: CheckCircle,
        title: "Receive Policy",
        description:
          "Receive your policy document online once the insurer assesses and approves your application. Operate with confidence from day one.",
      },
    ],
  };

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
    <main className="overflow-hidden bg-gradient-to-b from-[#f7fcfd] via-white to-[#f4fafb] text-[#0c3d4c]">
      <Herobanner data={data} />
      <AboutSection aboutData={aboutData} />
      <WhyChooseUs whydata={whydata} />

      {/* Vehicle Categories and Coverage Options */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Vehicle Categories & Plans"
            title="Coverage built for goods, passenger and utility fleets"
            description="Choose the policy category that matches how your vehicle is registered and used. Compare coverage, exclusions, and add-ons before making a decision."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {vehicleCategories.map(({ icon: Icon, title, text }) => (
              <IconCard key={title} icon={Icon} title={title} text={text} />
            ))}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {coverageOptions.map(({ icon: Icon, title, description }) => (
              <IconCard
                key={title}
                icon={Icon}
                title={title}
                text={description}
              />
            ))}
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-[#d7e9ed] bg-white shadow-[0_8px_22px_rgba(12,61,76,0.05)]">
            <div className="border-b border-[#d7e9ed] bg-[#f3f9fb] px-6 py-4">
              <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                Compare commercial vehicle plan types
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                A side-by-side overview of common commercial motor insurance options.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
                <thead className="bg-[#0c3d4c] text-white">
                  <tr>
                    <th className="px-6 py-3.5 font-semibold">Feature</th>
                    <th className="px-6 py-3.5 font-semibold">Third-Party</th>
                    <th className="px-6 py-3.5 font-semibold">Own-Damage</th>
                    <th className="px-6 py-3.5 font-semibold">Comprehensive</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3f0f3]">
                  {coverageComparison.map((row) => {
                    const renderCell = (value) => {
                      if (value === true) {
                        return (
                          <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                            <CheckCircle size={16} />
                            Covered
                          </span>
                        );
                      }

                      if (value === false) {
                        return (
                          <span className="inline-flex items-center gap-1.5 text-slate-400">
                            <Minus size={16} />
                            Not included
                          </span>
                        );
                      }

                      return <span className="text-slate-600">{value}</span>;
                    };

                    return (
                      <tr key={row.feature} className="hover:bg-[#f7fbfc]">
                        <th className="px-6 py-4 font-bold text-[#0C3D4C]">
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

      {/* Inclusions and Exclusions */}
      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Inclusions & Exclusions"
            title="What's typically covered—and what is not"
            description="Review standard coverage and common commercial vehicle exclusions before buying. Exact terms depend on the issued policy wording."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <article className="rounded-[24px] border border-[#d7e9ed] bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
                  <ShieldCheck size={22} />
                </span>
                <h3 className="text-xl font-extrabold text-[#0C3D4C]">
                  Common Inclusions
                </h3>
              </div>
              <ul className="mt-5 grid gap-3">
                {typicalInclusions.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                    <CheckCircle size={17} className="mt-1 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-[24px] border border-[#d7e9ed] bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-rose-50 text-rose-700">
                  <AlertTriangle size={22} />
                </span>
                <h3 className="text-xl font-extrabold text-[#0C3D4C]">
                  Common Exclusions
                </h3>
              </div>
              <ul className="mt-5 grid gap-3">
                {typicalExclusions.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                    <XCircle size={17} className="mt-1 shrink-0 text-rose-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Add-on Covers */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Optional Add-On Covers"
            title="Tailor business vehicle protection with add-ons"
            description="Add-ons can be selected with eligible comprehensive or standalone own-damage plans at an additional premium. Availability varies by vehicle class, age, and insurer."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {addOnCovers.map(({ icon: Icon, title, text }) => (
              <IconCard key={title} icon={Icon} title={title} text={text} />
            ))}
          </div>

          <p className="mt-5 flex items-start gap-2 rounded-xl border border-[#d7e9ed] bg-[#f3f9fb] px-4 py-3 text-xs leading-5 text-slate-600">
            <Info size={16} className="mt-0.5 shrink-0 text-[#0289ad]" />
            <span>
              Commercial add-on availability, IMT endorsements, sub-limits, and depreciation rules
              vary by insurer and vehicle class. Review the endorsement wording before buying.
            </span>
          </p>
        </div>
      </section>

      <Process processdata={processdata} />

      {/* Premium and Renewal */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-2">
          <article className="rounded-[24px] border border-[#d7e9ed] bg-[#f7fbfc] p-6 sm:p-8">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
              <DollarSign size={23} />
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
                  <CheckCircle size={17} className="mt-1 shrink-0 text-[#0289ad]" />
                  <span>{factor}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-[24px] border border-[#d7e9ed] bg-[#f7fbfc] p-6 sm:p-8">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
              <Clock size={23} />
            </span>
            <h2 className="mt-4 text-2xl font-extrabold text-[#0C3D4C]">
              A simple renewal checklist
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Renew on time so fleet operations can continue without an avoidable insurance gap.
            </p>
            <ul className="mt-5 grid gap-3">
              {renewalChecklist.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                  <FileCheck size={17} className="mt-1 shrink-0 text-[#0289ad]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/service-payment/commercial-vehicle-insurance"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0C3D4C]"
            >
              Pay or renew premium
              <CreditCard size={17} />
            </Link>
          </article>
        </div>
      </section>

      {/* NCB and Fleet Owner Guide */}
      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="NCB & Fleet Owner Guide"
            title="Understand NCB and key checks for commercial fleets"
            description="Claim-free renewals may help reduce eligible own-damage costs. Accurate vehicle details and policy compliance are also important."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
            <article className="rounded-[24px] border border-[#d7e9ed] bg-white p-6 sm:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                <TrendingUp size={23} />
              </span>
              <h3 className="mt-4 text-2xl font-extrabold text-[#0C3D4C]">
                No Claim Bonus (NCB) slab
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                The following NCB slab illustration is provided for reference only. Commercial vehicle
                NCB eligibility and slabs must be confirmed from the specific insurer and policy.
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
                NCB generally applies to the own-damage premium and not third-party liability.
                Eligibility, transfer, and applicable discount are subject to policy terms.
              </p>
            </article>

            <article className="rounded-[24px] border border-[#d7e9ed] bg-white p-6 sm:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                <Award size={23} />
              </span>
              <h3 className="mt-4 text-2xl font-extrabold text-[#0C3D4C]">
                Practical tips for business vehicle owners
              </h3>
              <ul className="mt-5 grid gap-4">
                {keyTermsAndTips.map((tip) => (
                  <li key={tip.title} className="rounded-xl border border-[#d7e9ed] bg-[#f7fbfc] p-4">
                    <h4 className="text-sm font-extrabold text-[#0C3D4C]">{tip.title}</h4>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{tip.text}</p>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* NEW SECTION 1: Vehicle-wise insurance guide */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Vehicle-wise Insurance Guide"
            title="Choose protection based on the vehicle you operate"
            description="Different commercial vehicles have different business uses and operating risks. Review the key insurance considerations for your vehicle type."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {vehicleGuidance.map((item) => (
              <IconCard
                key={item.title}
                icon={item.icon}
                title={item.title}
                text={item.description}
                points={item.points}
              />
            ))}
          </div>
        </div>
      </section>

      {/* NEW SECTION 2: Fleet safety */}
      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Fleet Safety & Risk Management"
            title="Build safer operations for your commercial fleet"
            description="Insurance is one part of managing business vehicle risks. Regular maintenance, trained drivers, and clear operating procedures can help reduce avoidable incidents."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {fleetSafetyTips.map((item) => (
              <IconCard
                key={item.title}
                icon={item.icon}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#cfe5ea] bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                <ShieldCheck size={24} />
              </span>
              <div>
                <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                  Make safety part of your daily fleet routine
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  A documented inspection process and responsible driving practices can support
                  vehicle upkeep and help your team respond more effectively to unexpected events.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION 3: Legal documents and compliance */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Documents & Compliance"
            title="Keep essential commercial vehicle documents updated"
            description="Vehicle documents and operating permissions may be checked during inspections and claim assessments. Requirements vary by vehicle class, route, and applicable rules."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {complianceDocuments.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                  <FileCheck size={21} />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.text}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-[#d7e9ed] bg-[#f3f9fb]">
            <div className="flex items-start gap-3 p-5 sm:p-6">
              <Info size={21} className="mt-0.5 shrink-0 text-[#0289ad]" />
              <div>
                <h3 className="font-extrabold text-[#0C3D4C]">
                  Important document reminder
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Keep digital and physical copies of relevant vehicle documents accessible.
                  Confirm the latest requirements with the appropriate authority and insurer for
                  your specific vehicle category and operating area.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION 4: Policy selection guide */}
      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Buying Guide"
            title="How to choose the right commercial vehicle insurance"
            description="Compare more than just the premium. The right policy should reflect your vehicle details, business usage, cover requirements, and ability to manage unexpected repair costs."
          />

          <div className="mx-auto mt-10 max-w-4xl">
            <div className="grid gap-4">
              {policySelectionSteps.map((step) => (
                <article
                  key={step.number}
                  className="flex flex-col gap-4 rounded-2xl border border-[#d7e9ed] bg-white p-5 sm:flex-row sm:p-6"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#dff3f7] text-sm font-extrabold text-[#027f9f]">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {step.text}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-2xl bg-[#0c3d4c] p-6 text-white sm:p-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <h3 className="text-xl font-extrabold">
                  Looking for commercial vehicle insurance?
                </h3>
                <p className="mt-2 text-sm leading-6 text-white/80">
                  Review the available payment and renewal process, and check your vehicle details
                  before proceeding.
                </p>
              </div>
              <Link
                href="/service-payment/commercial-vehicle-insurance"
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0c3d4c] transition hover:bg-[#dff3f7]"
              >
                Explore Insurance
                <CreditCard size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Claim Process */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="In Case of a Claim"
            title="Know what to do after an incident"
            description="Each claim is assessed against the policy wording and applicable conditions. Notify your insurer promptly and follow the instructions provided."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {claimSteps.map((step, index) => (
              <article
                key={step.title}
                className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6"
              >
                <span className="text-sm font-extrabold tracking-[0.12em] text-[#0289ad]">
                  STEP 0{index + 1}
                </span>
                <h3 className="mt-3 text-lg font-extrabold text-[#0C3D4C]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {step.text}
                </p>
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
                    <Icon size={21} />
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                      {title}
                    </h3>
                    <p className="text-xs font-medium text-slate-500">
                      {subtitle}
                    </p>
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
                <li
                  key={doc}
                  className="flex items-start gap-2.5 text-sm leading-6 text-slate-600"
                >
                  <FileCheck
                    size={17}
                    className="mt-1 shrink-0 text-[#0289ad]"
                  />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-5 text-slate-500">
              This is a general checklist. Additional forms or supporting records may be required
              depending on policy wording and the nature of the incident.
            </p>
          </div>
        </div>
      </section>

      <DynamicTable headers={headers} rows={rows} />

      <ContactBanner />

      {/* FAQ kept as the last content section */}
      <FAQ
        faqs={faqs.slice(0, 7)}
        backgroundClass="bg-[#f3f9fb]"
        theme={{
          expandedBackground: "bg-[#f3f9fb]",
          collapsedBackground: "bg-[#f3f9fb]",
          rowHover: "hover:bg-[#eaf5f7]",
        }}
        subheading="Find answers to common questions about goods carriers, passenger vehicles, special vehicles, coverage options, add-ons, premiums, permits, NCB, and commercial vehicle claims. Actual coverage depends on the insurer and policy wording."
      />
    </main>
  );
}

export const metadata = buildApprovedPageMetadata("/insurance/commercial-vehicle", originalPageMetadata);
