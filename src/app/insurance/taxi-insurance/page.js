import { buildApprovedPageMetadata } from "../../../../components/SEO/approvedPageSeo";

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

const originalPageMetadata = {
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

/* NEW CONTENT: Taxi categories and their insurance needs */
const taxiTypes = [
  {
    icon: CarFront,
    title: "Personal Commercial Taxi",
    description:
      "Sedan and hatchback taxis used for local city travel, airport transfers, office commutes, and pre-booked rides need a policy that clearly identifies the vehicle as a commercial passenger-carrying taxi.",
    points: [
      "Check the passenger-carrying classification in the policy schedule.",
      "Review third-party liability and own-damage protection together.",
      "Choose roadside assistance if the taxi operates for long hours.",
      "Confirm that the vehicle's seating capacity matches the RC.",
    ],
  },
  {
    icon: Users,
    title: "App-Based Cab & Ride-Hailing Taxi",
    description:
      "Vehicles attached to ride-hailing platforms may operate across multiple areas and complete frequent trips. Their insurance should match the actual commercial use and applicable permit conditions.",
    points: [
      "Ensure the insurer is informed about commercial and app-based usage.",
      "Keep platform, permit, and vehicle documents updated where applicable.",
      "Check passenger liability provisions and optional driver covers.",
      "Review the cashless garage network in the areas where the cab operates.",
    ],
  },
  {
    icon: Building2,
    title: "Corporate & Employee Transport Cab",
    description:
      "Cabs used for employee transportation, office pick-up and drop services, and corporate travel may have fixed routes, schedules, and multiple authorised drivers.",
    points: [
      "Confirm that the policy reflects the vehicle's actual permitted use.",
      "Maintain authorised driver and trip records where required.",
      "Review hired-driver liability and passenger-related benefits.",
      "Coordinate renewal dates across all vehicles in the fleet.",
    ],
  },
  {
    icon: Wallet,
    title: "Tourist & Outstation Taxi",
    description:
      "Tourist taxis and outstation cabs may travel longer distances and operate across different regions. Permit validity, route permissions, roadside support, and repair access are important considerations.",
    points: [
      "Check permit validity and the permitted operating area before travel.",
      "Review roadside assistance and towing limits for long-distance trips.",
      "Check whether the insurer has suitable network garages along common routes.",
      "Keep policy, RC, licence, permit, and emergency contact details accessible.",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Electric & CNG Taxi",
    description:
      "Alternative-fuel taxis need accurate vehicle and fuel-system details in their records. Confirm how the battery, motor, charging equipment, or approved fuel kit is treated under the policy.",
    points: [
      "Ensure the CNG/LPG kit is declared and endorsed wherever required.",
      "Check battery and EV component coverage in the policy wording.",
      "Review exclusions related to charging equipment and accessories.",
      "Keep installation and service records for approved fuel-system components.",
    ],
  },
  {
    icon: Award,
    title: "Taxi Fleet & Multiple Cab Owners",
    description:
      "Owners operating several taxis can benefit from a coordinated insurance review. Each vehicle should have correct registration, usage, driver, permit, and coverage information.",
    points: [
      "Maintain a vehicle-wise policy and renewal register.",
      "Compare IDV, deductibles, add-ons, and claim history for each cab.",
      "Check whether a fleet arrangement is available and suitable.",
      "Assign responsibility for document updates and claim notifications.",
    ],
  },
];

/* NEW CONTENT: Passenger and driver safety practices */
const safetyPractices = [
  {
    title: "Complete a pre-trip vehicle inspection",
    description:
      "Before starting the day's trips, check tyres, brakes, headlights, indicators, mirrors, wipers, seat belts, horn, and visible fluid leaks. Report any safety-related defect and get it checked before operating the taxi.",
  },
  {
    title: "Keep passenger capacity within limits",
    description:
      "Never carry more passengers than the seating capacity approved for the vehicle. Ensure passengers use available seat belts and keep luggage secured without blocking exits or visibility.",
  },
  {
    title: "Avoid distracted driving",
    description:
      "Do not operate a phone while driving. Use navigation instructions safely, stop at a permitted location before responding to calls or messages, and avoid any activity that takes attention away from the road.",
  },
  {
    title: "Follow rest and fatigue management",
    description:
      "Long working hours can affect concentration and reaction time. Plan suitable breaks, avoid driving when tired, and arrange another authorised driver when necessary.",
  },
  {
    title: "Follow speed and traffic rules",
    description:
      "Maintain a safe speed according to road, weather, traffic, and visibility conditions. Follow lane discipline, traffic signals, parking rules, and local restrictions applicable to commercial taxis.",
  },
  {
    title: "Keep emergency information accessible",
    description:
      "Keep insurer helpline details, vehicle registration information, emergency contacts, and basic incident instructions available to the driver. Make sure drivers know how to report an accident.",
  },
  {
    title: "Maintain the vehicle regularly",
    description:
      "Follow the manufacturer's service schedule and retain maintenance records. Timely servicing can help identify worn tyres, brake issues, battery problems, and other mechanical concerns.",
  },
  {
    title: "Train every authorised driver",
    description:
      "Drivers should understand the vehicle controls, passenger safety expectations, emergency procedures, route requirements, and the importance of carrying valid commercial documents.",
  },
];

/* NEW CONTENT: Commercial taxi compliance documents */
const complianceDocuments = [
  {
    document: "Registration Certificate (RC)",
    purpose:
      "Confirms vehicle registration and important details such as vehicle class, seating capacity, fuel type, and registered owner.",
    action:
      "Check that the vehicle details match the insurance policy and update records when any permitted change is made.",
  },
  {
    document: "Commercial Taxi Permit",
    purpose:
      "Establishes the permitted commercial passenger-carrying use and applicable operating area or route conditions.",
    action:
      "Review validity, route or area permissions, and the vehicle category before accepting trips.",
  },
  {
    document: "Fitness Certificate",
    purpose:
      "Confirms that the vehicle meets applicable fitness requirements for operation.",
    action:
      "Track the validity date and arrange inspection or renewal as required by the relevant authority.",
  },
  {
    document: "Driving Licence & Applicable Badge",
    purpose:
      "Confirms that the driver holds the required authorisation for the vehicle and commercial driving activity.",
    action:
      "Verify licence validity, vehicle class authorisation, and any applicable badge or local requirements.",
  },
  {
    document: "Pollution Under Control (PUC)",
    purpose:
      "Records compliance with applicable vehicle emission requirements.",
    action:
      "Keep the certificate valid and arrange testing within the prescribed period.",
  },
  {
    document: "Motor Insurance Policy",
    purpose:
      "Records the insured vehicle, policy period, coverage type, IDV, deductibles, and selected endorsements.",
    action:
      "Check the registration number, commercial usage, owner details, policy dates, and declared accessories.",
  },
  {
    document: "Fuel Kit / EV Component Records",
    purpose:
      "Supports accurate identification of approved CNG/LPG kits or relevant electric vehicle components.",
    action:
      "Keep installation invoices and related approvals, and ensure applicable changes are recorded in policy documents.",
  },
  {
    document: "Trip & Driver Records",
    purpose:
      "Can help operators maintain operational accountability and provide relevant information if an incident occurs.",
    action:
      "Maintain accurate driver assignment, trip, and incident records according to business and legal requirements.",
  },
];

/* NEW CONTENT: Policy selection checklist */
const policySelectionSteps = [
  {
    number: "01",
    title: "Confirm the correct vehicle category",
    description:
      "Start by confirming that the vehicle is insured as a commercial passenger-carrying taxi. A private car policy may not be suitable for a vehicle used to carry passengers for a fare. Verify the classification against the RC, permit, and actual usage.",
  },
  {
    number: "02",
    title: "Compare the coverage, not just the premium",
    description:
      "A lower quote may have different deductibles, exclusions, IDV, add-on availability, or claim conditions. Compare the benefits and policy wording side by side before making a decision.",
  },
  {
    number: "03",
    title: "Review the Insured Declared Value",
    description:
      "IDV is an important factor in own-damage insurance and total-loss or theft assessment. Check whether the quoted IDV is reasonable for the vehicle's age, condition, and insurer's valuation process.",
  },
  {
    number: "04",
    title: "Check deductibles and out-of-pocket costs",
    description:
      "Understand the compulsory deductible and any voluntary deductible selected. Also review depreciation, consumables, and other non-payable expenses that may remain your responsibility during a repair claim.",
  },
  {
    number: "05",
    title: "Select add-ons based on actual usage",
    description:
      "A taxi that travels long distances may benefit from roadside assistance, while a newer vehicle may need a closer review of zero depreciation or return-to-invoice eligibility. Select only add-ons that are available and useful for your vehicle.",
  },
  {
    number: "06",
    title: "Check the cashless garage network",
    description:
      "Review the insurer's authorised repair network in the city and locations where the taxi usually operates. Ask about towing support, repair approval steps, and the process for non-network repairs.",
  },
  {
    number: "07",
    title: "Verify all policy details before payment",
    description:
      "Check the registration number, make and model, fuel type, seating capacity, commercial usage, permit information, owner details, policy period, and declared accessories. Correct any mismatch before the policy is issued.",
  },
  {
    number: "08",
    title: "Save the policy and renewal reminders",
    description:
      "Keep a digital copy and a backup of the policy schedule. Record renewal dates for insurance and other commercial documents so that important validity periods are not missed.",
  },
];

/* NEW CONTENT: Accident response and claim preparation */
const accidentDos = [
  "Stop at a safe place where possible and switch on hazard lights.",
  "Check whether passengers, drivers, or other road users need immediate medical assistance.",
  "Contact emergency services or police when required by the situation or applicable rules.",
  "Inform the insurer promptly and follow its instructions for inspection and repairs.",
  "Take clear photographs of vehicle damage, the scene, and relevant details when it is safe to do so.",
  "Exchange relevant contact and vehicle information with the other parties involved.",
  "Keep the claim reference number and copies of all documents submitted.",
];

const accidentDonts = [
  "Do not leave an injured person without arranging appropriate assistance.",
  "Do not admit legal liability or sign unclear settlement documents at the accident scene.",
  "Do not start major repairs before following the insurer's inspection and approval process, unless emergency action is necessary for safety.",
  "Do not hide or change important incident details while reporting the claim.",
  "Do not submit altered, incomplete, or inaccurate documents.",
  "Do not assume every repair item or loss of income is covered by the policy.",
];

const claimDelayReasons = [
  {
    title: "Incorrect vehicle or usage details",
    description:
      "A mismatch between the policy, RC, permit, fuel type, or actual commercial use can require additional verification.",
  },
  {
    title: "Expired or missing documents",
    description:
      "Missing permit, fitness, licence, or other applicable records may lead to additional checks during claim assessment.",
  },
  {
    title: "Late claim notification",
    description:
      "Delaying intimation can make it harder to verify the incident and may affect the claim process under the policy conditions.",
  },
  {
    title: "Repairs started before inspection",
    description:
      "Beginning repairs before the insurer's required inspection or approval can create difficulty in assessing the damage.",
  },
  {
    title: "Incomplete bills or photographs",
    description:
      "Missing repair estimates, final invoices, payment proofs, or incident photographs can lead to requests for additional information.",
  },
  {
    title: "Unclear incident information",
    description:
      "Different versions of the incident, missing dates or locations, and incomplete driver information may require clarification.",
  },
];

export default function page() {
  const data = {
    subheading: "TAXI INSURANCE",
    heading: "Commercial Taxi Insurance for Cabs and Ride-Hailing Vehicles",
    description:
      "Compare third-party liability and own-damage cover for commercial taxis, cabs, and ride-hailing vehicles, with optional protections where eligible. Buy or renew online; actual benefits depend on the policy terms and the insurer's assessment.",
    bgImage: "/image/4-1.jpg",
    paymentHref: "/service-payment/taxi-insurance",
    paymentLabel: "Pay Taxi Insurance Premium",
    // centerImage: '/image/taxi.png',
  };

  const aboutData = {
    badge: "About Us",
    heading: "Insurance That Protects Your Daily Earnings",
    paragraphs: [
      "Your commercial taxi works hard every day, and so do you. We help drivers and fleet owners select taxi insurance that addresses the risks of passenger-carrying operations.",
      "Our goal is to make cover easier to understand and access, so you can focus on your trips. Exact benefits, claim settlements, and terms depend on the policy wording and the insurer's assessment.",
    ],
    stats: [
      { value: "Driver-focused service", label: "Happy Users" },
      { value: "Subject to policy terms", label: "Claim Success Rate" },
      { value: "Through insurer support channels", label: "Support Available" },
    ],
    image: {
      src: "/insurance/taxi-insurance-about.png",
      alt: "Taxi Insurance",
    },
    floatingCard: {
      iconPath: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
      title: "Online Policy Activation",
      desc: "Complete your purchase online and receive your policy after the insurer assesses and approves your application.",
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
  //             "Simple, transparent claims settlement with minimal documentation and quick approvals.",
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
    desc: "Compare third-party liability and own-damage cover for commercial taxis, cabs, and ride-hailing vehicles, with optional protections where eligible. Actual benefits depend on the policy terms and the insurer's assessment.",
    features: [
      {
        icon: Shield,
        title: "Comprehensive Coverage",
        description:
          "Combines third-party liability with own-damage protection for commercial taxis and cabs from accidents, theft, fire, and listed events. Exact cover depends on the plan and insurer.",
      },
      {
        icon: Clock,
        title: "Simple Online Purchase",
        description:
          "Choose a plan, share your commercial vehicle details, and complete the purchase online. The insurer issues the policy after assessing your application.",
      },
      {
        icon: Headphones,
        title: "Customer Support",
        description:
          "Assistance with claims, policy questions, and roadside emergencies, subject to the insurer's support hours and channels.",
      },
      {
        icon: BadgeCheck,
        title: "Cashless Garage Claims",
        description:
          "Repair your taxi at a network garage where the insurer settles eligible bills directly. You pay only applicable deductibles and non-covered items.",
      },
      {
        icon: Wallet,
        title: "Clear Premium Details",
        description: "Review the premium, deductibles, and cover limits in the policy schedule before you buy or renew.",
      },
      {
        icon: FileCheck,
        title: "Smooth Claim Process",
        description: "Eligible claims are assessed and processed through the insurer's standard procedure. Settlement timelines depend on the insurer.",
      },
    ],
  };

  const processdata = {
    title1: "Simple Online Process",
    title2: "Four Steps to Your Taxi Policy",
    desc: "Choose a plan, share your taxi details, and complete the purchase online. The insurer issues the policy after assessing your application.",
    steps: [
      {
        number: "1",
        icon: FileText,
        title: "Enter Vehicle Details",
        description:
          "Share your taxi's registration number, permit details, and basic information in a simple online form.",
      },
      {
        number: "2",
        icon: Search,
        title: "Compare Plans",
        description:
          "Compare third-party liability, own-damage, and comprehensive options to select the cover that suits your commercial cab.",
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
        title: "Get Your Policy",
        description:
          "Receive your policy document online once the insurer assesses and approves your application. Operate with confidence from day one.",
      },
    ],
  };

  const faqs = [
    {
      question: "What does taxi insurance cover?",
      answer:
        "Coverage depends on the plan type. Third-party policies cover your legal liability for injury, death, or property damage caused to third parties or fare-paying passengers. Own-damage and comprehensive policies may additionally cover accidents, theft, fire, and listed events affecting your own taxi, subject to policy terms and exclusions.",
    },
    {
      question: "Is taxi insurance mandatory in India?",
      answer:
        "Yes, third-party commercial insurance is legally mandatory for taxis and passenger-carrying cabs under the Motor Vehicles Act. It covers liabilities arising from injury, death, or property damage to third parties, including fare-paying passengers.",
    },
    {
      question: "Can I use private car insurance for a commercial taxi?",
      answer:
        "No. A private car policy is not suitable for fare-paying passenger use and can lead to claim rejection. Commercial cabs require a Passenger Carrying Vehicle (PCV) policy that reflects commercial usage.",
    },
    {
      question: "Is a commercial permit required for taxi insurance?",
      answer:
        "Yes, a valid commercial taxi permit is generally required to operate as a taxi. Insurers typically require the permit, fitness certificate, RC, and commercial driving licence to be valid at the time of an incident or claim.",
    },
    {
      question: "Are fare-paying passengers and hired drivers covered?",
      answer:
        "Third-party liability covers legal liability toward fare-paying passengers within policy limits. Optional Paid Driver or Passenger Personal Accident (PA) cover may be available depending on the insurer and plan.",
    },
    {
      question: "Does taxi insurance cover ride-hailing cabs?",
      answer:
        "Ride-hailing cabs used for commercial fare collection typically need a commercial passenger-carrying policy. You should inform the insurer about app-based or ride-hailing usage so the policy matches actual operations.",
    },
    {
      question: "Is fleet cover available for multiple taxis?",
      answer:
        "Fleet cover may be available for owners operating multiple taxis, allowing coordinated management of policies, renewals, and claims across vehicles. Availability and terms depend on the insurer and the number of vehicles.",
    },
    {
      question: "What happens if my taxi insurance policy expires?",
      answer:
        "Operating a commercial taxi without valid third-party cover violates the law and leaves you exposed to third-party claims. For own-damage cover, a lapsed policy may require a fresh inspection before renewal, and missing the grace window can reset your accumulated No Claim Bonus.",
    },
    {
      question: "How does downtime affect a taxi owner?",
      answer:
        "When a commercial taxi is off the road after an incident, the owner loses earning opportunities until repairs are completed. Cashless garage repairs and prompt claim reporting can help reduce downtime, subject to insurer terms.",
    },
    {
      question: "How do I file a taxi insurance claim?",
      answer:
        "Prioritise passenger safety, notify your insurer promptly with your policy number and incident details, and follow its inspection instructions before beginning repairs. Submit commercial compliance documents, estimates, and bills to proceed with a cashless or reimbursement claim.",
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
    <main className="overflow-hidden bg-gradient-to-b from-[#f7fcfd] via-white to-[#f4fafb] text-[#0c3d4c]">
      <Herobanner data={data} />
      <AboutSection aboutData={aboutData} />
      {/* <Features data={featuresData} /> */}
      <WhyChooseUs whydata={whydata} />

      {/* EXISTING SECTION: Coverage options */}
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
              <table className="w-full min-w-[680px] text-left text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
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

      {/* EXISTING SECTION: Inclusions and exclusions */}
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

      {/* EXISTING SECTION: Add-on covers */}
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

      {/* EXISTING SECTION: Premium and renewal */}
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

      {/* EXISTING SECTION: NCB and practical tips */}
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

      {/* NEW SECTION 1: Taxi types and suitable coverage */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Taxi Insurance by Vehicle Type
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Insurance guidance for different types of taxis
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Every taxi business has different operating needs. A city cab, tourist taxi, electric
              cab, and multi-vehicle fleet may need different coverage features and document checks.
              Understand your vehicle&apos;s usage before selecting a policy.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {taxiTypes.map(({ icon: Icon, title, description, points }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6 shadow-[0_8px_22px_rgba(12,61,76,0.04)]"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                  <Icon size={23} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                <ul className="mt-4 grid gap-2.5 border-t border-[#d7e9ed] pt-4">
                  {points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm leading-6 text-slate-600">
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

          <div className="mt-7 rounded-2xl border border-[#bfe2e9] bg-[#f0fafc] p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <Info size={22} className="mt-1 shrink-0 text-[#0289ad]" aria-hidden="true" />
              <div>
                <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                  Important: Match insurance with actual taxi usage
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  The vehicle category, permit, registration details, and policy description should
                  accurately reflect how the taxi is used. Do not assume that a policy for one type
                  of passenger vehicle automatically covers another type of commercial operation.
                  Ask the insurer to confirm the correct category and applicable terms before
                  purchasing or renewing the policy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION 2: Driver and passenger safety */}
      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto grid max-w-3xl gap-3 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Safe Taxi Operations
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Driver and passenger safety should come first
            </h2>
            <p className="text-base leading-7 text-slate-600">
              Insurance provides financial protection for covered events, but safe driving and
              regular vehicle maintenance help reduce avoidable risks. Build these habits into your
              daily taxi operations.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {safetyPractices.map((item, index) => (
              <article
                key={item.title}
                className="rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-[0_8px_22px_rgba(12,61,76,0.04)]"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#dff3f7] text-sm font-extrabold text-[#027f9f]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-base font-extrabold text-[#0C3D4C]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <article className="rounded-2xl border border-[#d7e9ed] bg-white p-6 sm:p-8">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
                <ShieldCheck size={22} aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-xl font-extrabold text-[#0C3D4C]">
                Build a daily vehicle checklist
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                A short inspection before the first trip can help identify issues that may otherwise
                interrupt the working day.
              </p>
              <ul className="mt-5 grid gap-3">
                {[
                  "Check tyre condition and pressure.",
                  "Test brakes, headlights, indicators, and hazard lights.",
                  "Check mirrors, windscreen, wipers, and seat belts.",
                  "Look for visible leaks or warning lights.",
                  "Confirm that emergency contacts and documents are accessible.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
                    <CheckCircle size={17} className="mt-1 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-[#d7e9ed] bg-white p-6 sm:p-8">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                <Users size={22} aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-xl font-extrabold text-[#0C3D4C]">
                Create a passenger-friendly journey
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Professional service and careful driving help build passenger confidence and support
                a safer operating environment.
              </p>
              <ul className="mt-5 grid gap-3">
                {[
                  "Confirm the destination and route before starting the trip.",
                  "Allow passengers to board and exit safely.",
                  "Keep luggage secured and avoid obstructing exits.",
                  "Drive smoothly and follow traffic rules.",
                  "Stop in a safe and permitted place for emergencies.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
                    <CheckCircle size={17} className="mt-1 shrink-0 text-[#0289ad]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* NEW SECTION 3: Commercial taxi compliance */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Documents &amp; Legal Compliance
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Important documents every taxi owner should track
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Commercial taxi operations involve several vehicle and driver documents. Keep the
              applicable records valid, updated, and consistent with the details mentioned in your
              insurance policy.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-[#d7e9ed] bg-white shadow-[0_8px_22px_rgba(12,61,76,0.05)]">
            <div className="border-b border-[#d7e9ed] bg-[#f3f9fb] px-6 py-5">
              <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                Commercial taxi document checklist
              </h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Use this checklist to organise the records relevant to your vehicle and operating
                category.
              </p>
            </div>

            <div className="divide-y divide-[#e3f0f3]">
              {complianceDocuments.map((item, index) => (
                <article
                  key={item.document}
                  className="grid gap-3 px-5 py-5 sm:grid-cols-[56px_1fr] sm:px-6"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-sm font-extrabold text-[#027f9f]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4 className="text-base font-extrabold text-[#0C3D4C]">{item.document}</h4>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{item.purpose}</p>
                    <p className="mt-2 text-sm leading-6 text-[#026381]">
                      <span className="font-bold">What to do: </span>
                      {item.action}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Clock,
                title: "Track expiry dates",
                text: "Maintain a calendar or digital reminder for insurance, permit, fitness, PUC, and driver document renewals.",
              },
              {
                icon: FileCheck,
                title: "Keep records together",
                text: "Store clear digital copies of important documents and keep accessible copies in accordance with applicable requirements.",
              },
              {
                icon: BadgeCheck,
                title: "Verify policy details",
                text: "Compare the policy schedule with the RC, permit, vehicle category, fuel type, and actual commercial usage.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6"
              >
                <Icon size={24} className="text-[#0289ad]" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>

          <p className="mt-6 rounded-xl border border-[#d7e9ed] bg-[#f3f9fb] p-4 text-xs leading-6 text-slate-600">
            Document requirements can vary by vehicle category, permit type, state rules, and
            applicable regulations. Confirm the latest requirements with the relevant authority and
            insurer. This page is a general information guide and is not a substitute for legal or
            regulatory advice.
          </p>
        </div>
      </section>

      {/* NEW SECTION 4: Choosing the right taxi insurance */}
      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Smart Policy Selection
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              How to choose the right taxi insurance policy
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Selecting a taxi insurance policy involves more than checking the premium amount.
              Consider vehicle usage, passenger-carrying requirements, repair support, deductibles,
              add-ons, and the policy&apos;s exclusions before making your choice.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {policySelectionSteps.map((item) => (
              <article
                key={item.number}
                className="flex gap-4 rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-[0_8px_22px_rgba(12,61,76,0.035)]"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#dff3f7] text-sm font-extrabold text-[#027f9f]">
                  {item.number}
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-[#0C3D4C]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-[24px] bg-[#0c3d4c] p-7 text-white sm:p-9">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8fe0ed]">
                  Before you purchase
                </p>
                <h3 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                  Review the policy schedule and wording carefully
                </h3>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-white/75">
                  Confirm the insured vehicle, commercial usage, coverage period, IDV, deductibles,
                  add-ons, exclusions, and claim procedure. If any detail is unclear, ask the insurer
                  for written clarification before completing the purchase.
                </p>
              </div>
              <Link
                href="/service-payment/taxi-insurance"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0c3d4c] transition hover:bg-[#dff3f7]"
              >
                Explore Taxi Insurance
                <CreditCard size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION 5: Accident response and claim preparation */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Accident &amp; Claim Support
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              What to do after a taxi accident
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              An accident can be stressful for the driver, passengers, and vehicle owner. Follow a
              clear process, prioritise safety, report the incident accurately, and maintain the
              records needed for the insurer&apos;s assessment.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <article className="rounded-[24px] border border-[#cfe9dd] bg-[#f6fcf8] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-100 text-emerald-700">
                  <CheckCircle size={22} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-extrabold text-[#0C3D4C]">What you should do</h3>
                  <p className="text-xs font-medium text-slate-500">
                    Basic steps after an incident
                  </p>
                </div>
              </div>
              <ul className="mt-6 grid gap-3">
                {accidentDos.map((item) => (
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

            <article className="rounded-[24px] border border-[#f0d8d8] bg-[#fffafa] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-rose-100 text-rose-700">
                  <AlertTriangle size={22} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-extrabold text-[#0C3D4C]">What you should avoid</h3>
                  <p className="text-xs font-medium text-slate-500">
                    Actions that may complicate the process
                  </p>
                </div>
              </div>
              <ul className="mt-6 grid gap-3">
                {accidentDonts.map((item) => (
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

          <div className="mt-10">
            <div className="mx-auto max-w-3xl text-center">
              <h3 className="text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                Common reasons a taxi insurance claim may take longer
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                A claim may require additional verification when important details or documents are
                missing. These are common areas to review, not a guarantee of claim approval or
                rejection.
              </p>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {claimDelayReasons.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-5"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                    <Info size={20} aria-hidden="true" />
                  </span>
                  <h4 className="mt-3 text-base font-extrabold text-[#0C3D4C]">{item.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-[#d7e9ed] bg-[#f3f9fb] p-6 sm:p-8">
            <h3 className="text-xl font-extrabold text-[#0C3D4C]">
              Keep a taxi claim information folder
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Taxi owners and fleet managers can save time by keeping essential vehicle and policy
              details organised before an incident happens.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "Policy number and insurer helpline",
                "Vehicle registration and RC copy",
                "Permit and driver licence details",
                "Previous service and repair records",
                "Emergency contact information",
                "Claim reference and communication records",
                "Incident photographs and repair estimates",
                "Invoices and payment receipts",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2 rounded-xl border border-[#d7e9ed] bg-white p-3 text-sm leading-5 text-slate-600"
                >
                  <FileCheck size={16} className="mt-0.5 shrink-0 text-[#0289ad]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EXISTING SECTION: Claim process */}
      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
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
                className="rounded-2xl border border-[#d7e9ed] bg-white p-6"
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
                className="rounded-2xl border border-[#d7e9ed] bg-white p-6 sm:p-7"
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

          <div className="mt-6 rounded-2xl border border-[#d7e9ed] bg-white p-6 sm:p-8">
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

      {/* EXISTING COMPONENTS */}
      <DynamicTable headers={headers} rows={rows} />
      <ContactBanner />

      {/* FAQ KEPT AT THE END */}
      <FAQ
        faqs={faqs.slice(0, 7)}
        backgroundClass="bg-[#f3f9fb]"
        subheading="Clear answers about commercial taxi plans, permits, passenger liability, CNG/EV cabs, NCB, renewals, and claims. Exact terms depend on the insurer and policy."
        theme={{
          sectionBorder: "border-[#d7e9ed]",
          labelBorder: "border-[#7ac9d6]",
          labelBackground: "bg-white",
          labelText: "text-[#027f9f]",
          titleText: "text-[#0C3D4C]",
          divider: "bg-[#0289ad]",
          subheadingText: "text-slate-600",
          accordionBorder: "border-[#d7e9ed]",
          expandedBackground: "bg-white",
          collapsedBackground: "bg-[#f7fbfc]",
          questionText: "text-[#0C3D4C]",
          questionHover: "hover:text-[#0289ad]",
          iconBorder: "border-[#7ac9d6]",
          iconBackground: "bg-white",
          iconText: "text-[#027f9f]",
          expandedIconBorder: "border-[#0289ad]",
          expandedIconBackground: "bg-[#0289ad]",
          expandedIconText: "text-white",
          iconHover: "group-hover:border-[#027f9f] group-hover:bg-[#e5f5f8] group-hover:text-[#027f9f]",
          rowHover: "hover:bg-[#f7fbfc]",
          answerText: "text-slate-600",
          focusOutline: "focus-visible:outline-[#0289ad]",
        }}
      />
    </main>
  );
}

export const metadata = buildApprovedPageMetadata("/insurance/taxi-insurance", originalPageMetadata);
