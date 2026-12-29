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
  Car,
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
import CarInsuranceBannerSection from "../../../../components/Carinsurancebanner";

const originalPageMetadata = {
  title: "Car Insurance | finUnique",
  description:
    "Explore private car insurance options including third-party, own-damage, and comprehensive cover, add-ons, inclusions, exclusions, NCB rules, renewal checklists, and claim guidance.",
};

const coverageOptions = [
  {
    icon: Shield,
    title: "Third-party liability",
    description:
      "Helps meet covered legal liability for injury, death, or property damage caused to a third party, subject to policy terms.",
  },
  {
    icon: Car,
    title: "Own-damage cover",
    description:
      "May cover insured damage to your own car from events such as accidents, fire, theft, or natural hazards listed in the policy.",
  },
  {
    icon: BadgeCheck,
    title: "Comprehensive cover",
    description:
      "Typically combines third-party liability and own-damage protection. Check the exact inclusions, exclusions, deductibles, and add-ons.",
  },
];

const premiumFactors = [
  "Car make, model, age, and registration location",
  "Insured declared value (IDV) and selected cover",
  "Chosen add-ons, voluntary deductible, and claim history",
  "Applicable taxes and insurer-specific pricing",
];

const renewalChecklist = [
  "Check the expiry date and renew before the policy lapses.",
  "Review the IDV, registered details, cover, and add-ons.",
  "Disclose changes and confirm any no-claim bonus eligibility.",
  "Save the renewed policy and payment confirmation.",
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
    feature: "Accidental damage to your own car",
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
    thirdParty: "Older cars with low usage or minimal market value",
    ownDamage: "Owners who already hold an active third-party policy",
    comprehensive: "Newer or daily-use cars needing wider protection",
  },
];

const typicalInclusions = [
  "Accidental collision or impact damage to the insured car (own-damage / comprehensive)",
  "Loss or damage caused by theft, burglary, or housebreaking",
  "Fire, explosion, self-ignition, or lightning damage",
  "Natural calamities such as floods, storms, earthquakes, landslides, and hail",
  "Man-made risks listed in the policy, such as riots, strikes, or malicious acts",
  "Legal liability for third-party bodily injury, death, or property damage",
  "Personal Accident (PA) cover for the registered owner-driver when opted/applicable",
];

const typicalExclusions = [
  "Normal wear and tear, ageing, rust, or gradual mechanical/electrical breakdown",
  "Damage incurred while driving without a valid driving licence or valid RC",
  "Driving under the influence of alcohol, drugs, or intoxicating substances",
  "Consequential loss (such as continuing to drive after engine/oil leakage damage)",
  "Depreciation on replaced parts (unless covered via a Zero Depreciation add-on)",
  "Using a private car for racing, speed testing, or unauthorised commercial hire",
  "Claims arising outside the policy period or after a policy has lapsed",
];

const addOnCovers = [
  {
    icon: Sparkles,
    title: "Zero Depreciation",
    text: "Helps reduce depreciation deductions on eligible replaced plastic, rubber, glass, and metal parts during a claim, subject to claim limits and car age.",
  },
  {
    icon: Wrench,
    title: "Engine & Gearbox Protection",
    text: "Covers eligible repairs for internal engine or gearbox damage caused by water ingression or lubricating oil leakage—often excluded in base plans.",
  },
  {
    icon: Headphones,
    title: "Roadside Assistance (RSA)",
    text: "Provides access to support such as towing, flat-tyre assistance, battery jump-start, or emergency fuel delivery when your car breaks down.",
  },
  {
    icon: Receipt,
    title: "Return to Invoice (RTI)",
    text: "In case of theft or total loss, may help bridge the gap between IDV and the car's original invoice value, including eligible road tax and registration.",
  },
  {
    icon: Droplets,
    title: "Consumables Cover",
    text: "Helps pay for eligible single-use items consumed during repairs—such as engine oil, coolant, brake fluid, nuts, bolts, washers, and AC gas.",
  },
  {
    icon: TrendingUp,
    title: "NCB Protection",
    text: "May let you retain your accumulated No Claim Bonus even after a limited number of eligible own-damage claims during a policy year.",
  },
  {
    icon: KeyRound,
    title: "Key & Lock Replacement",
    text: "Helps cover the cost of replacing lost, stolen, or damaged car keys and re-coding or replacing locks where offered by the insurer.",
  },
  {
    icon: Users,
    title: "Passenger & PA Cover",
    text: "Offers optional personal accident protection for co-passengers or a paid driver, alongside applicable owner-driver PA cover rules.",
  },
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
    title: "Choose a realistic IDV",
    text: "Insured Declared Value (IDV) reflects your car's current market value and caps payouts for theft or total loss. Avoid lowering it just to trim the premium.",
  },
  {
    title: "Understand deductibles",
    text: "Compulsory deductibles apply to eligible claims. Opting for a voluntary deductible can lower your premium, but increases what you pay out of pocket per claim.",
  },
  {
    title: "Avoid policy lapses",
    text: "Renew before expiry to keep cover continuous. A lapsed own-damage policy may require a fresh vehicle inspection and can affect NCB if not renewed in time.",
  },
  {
    title: "Match add-ons to your car's age & city",
    text: "Newer cars and flood-prone or high-traffic areas often benefit from Zero Dep, Engine Protection, and RSA; older cars may only need selective covers.",
  },
  {
    title: "Declare modifications & fuel type",
    text: "Always disclose fitted CNG/LPG kits, aftermarket accessories, or EV battery details so the policy accurately reflects your vehicle and avoids claim disputes.",
  },
];

const claimModes = [
  {
    icon: Building2,
    title: "Cashless Garage Claim",
    subtitle: "Preferred when using an insurer network workshop",
    points: [
      "Inform the insurer and take the car to an authorised network garage.",
      "Submit the required documents and let the surveyor inspect the damage.",
      "Once approved, the insurer settles eligible repair bills directly with the garage.",
      "You pay only the applicable deductible, depreciation, and non-covered items.",
    ],
  },
  {
    icon: Wallet,
    title: "Reimbursement Claim",
    subtitle: "Helpful when repairing at a non-network garage",
    points: [
      "Notify the insurer before repairs and get inspection approval where required.",
      "Get the car repaired and pay the garage upfront, collecting all original bills.",
      "Submit the claim form, invoices, payment receipts, and supporting records.",
      "Eligible amounts are reimbursed to your account after insurer assessment.",
    ],
  },
];

const claimDocuments = [
  "Active car insurance policy copy / schedule",
  "Vehicle Registration Certificate (RC)",
  "Valid Driving Licence of the person driving",
  "Owner's KYC / identity and address proof (as requested)",
  "Incident summary with date, time, location, and clear photos",
  "Repair estimate, final GST invoice, and payment receipts",
  "FIR / police report for theft, third-party injury, or major incidents",
  "Completed claim form and bank details (for reimbursement claims)",
];

const claimSteps = [
  {
    title: "Make the situation safe",
    text: "Prioritise safety, contact emergency services if needed, and follow any reporting requirements that apply.",
  },
  {
    title: "Notify the insurer",
    text: "Report the incident promptly, share accurate details, and follow the insurer's instructions before repairs or settlement.",
  },
  {
    title: "Submit supporting records",
    text: "Provide the requested documents and keep the claim reference, estimates, bills, and insurer communications.",
  },
];

/* Additional content: vehicle categories */
const vehicleUsageTypes = [
  {
    icon: Car,
    title: "Daily City Commuter Cars",
    description:
      "Cars used for office travel, shopping, school runs, and everyday city journeys may benefit from a policy that balances own-damage protection with third-party liability. Frequent traffic exposure makes accidental damage, minor collisions, and timely roadside assistance important considerations.",
    points: [
      "Review comprehensive cover for regular city driving.",
      "Check the availability of nearby cashless network garages.",
      "Consider roadside assistance if the car is used every day.",
    ],
  },
  {
    icon: Building2,
    title: "Long-Distance and Highway Cars",
    description:
      "Vehicles regularly used for intercity travel may face different risks, including long hours on highways, breakdowns in unfamiliar locations, and exposure to changing weather conditions. Review assistance services and claim support across your usual travel routes.",
    points: [
      "Check towing distance and roadside assistance conditions.",
      "Review engine protection and consumables add-ons where suitable.",
      "Keep emergency contacts and policy details accessible.",
    ],
  },
  {
    icon: Users,
    title: "Family and Multi-Passenger Cars",
    description:
      "Family vehicles often carry multiple passengers and luggage. Owners should review applicable personal accident protection, passenger-related covers, and the vehicle's permitted seating capacity. Never exceed the approved seating capacity.",
    points: [
      "Understand owner-driver and passenger PA cover separately.",
      "Check child-seat and seat-belt arrangements.",
      "Keep vehicle registration and insurance details updated.",
    ],
  },
  {
    icon: Sparkles,
    title: "Electric Vehicles",
    description:
      "Electric car owners should review how the policy treats the battery, electric motor, charging equipment, and accessories. Some insurers may offer EV-specific protection or separate conditions for battery-related damage.",
    points: [
      "Confirm battery and motor coverage in the policy wording.",
      "Check whether a home or portable charger is covered.",
      "Disclose accessories and modifications accurately.",
    ],
  },
  {
    icon: Wrench,
    title: "CNG and LPG Cars",
    description:
      "Cars fitted with factory-installed or approved external CNG/LPG kits need accurate fuel-type and kit details in the insurance records. Owners should confirm that the relevant kit is properly endorsed and that registration records match the vehicle configuration.",
    points: [
      "Declare the fitted fuel kit to the insurer.",
      "Confirm the kit details appear correctly in the policy.",
      "Maintain required inspection and safety records.",
    ],
  },
  {
    icon: Award,
    title: "Premium and High-Value Cars",
    description:
      "High-value vehicles may have expensive parts, specialised repair requirements, and higher replacement costs. Review the IDV carefully and check whether the insurer has suitable authorised workshops and add-ons for your specific model.",
    points: [
      "Compare IDV and total-loss settlement conditions.",
      "Check authorised workshop availability.",
      "Review zero depreciation and return-to-invoice eligibility.",
    ],
  },
];

/* Additional content: policy selection checklist */
const policySelectionFactors = [
  {
    title: "Compare the cover, not only the premium",
    text: "A lower quote may have a different IDV, deductible, add-on selection, or coverage limit. Compare the same vehicle details and similar cover options across quotes before making a decision.",
  },
  {
    title: "Check the Insured Declared Value",
    text: "IDV is an important factor in determining the maximum payable amount for theft or total loss under an eligible own-damage claim. Select a realistic value based on the vehicle's age and applicable insurer calculation.",
  },
  {
    title: "Review the compulsory and voluntary deductibles",
    text: "A deductible is the amount you may need to contribute towards an eligible claim. A voluntary deductible can reduce the premium, but it also increases your out-of-pocket expense when you make a claim.",
  },
  {
    title: "Understand the add-on conditions",
    text: "Do not select every available add-on automatically. Review the car's age, usage, location, repair costs, claim limits, and exclusions to decide which optional covers are useful.",
  },
  {
    title: "Check cashless garage availability",
    text: "Look for network workshops near your home, workplace, and regular travel routes. Confirm that the garage can service your car's make and model and ask the insurer about the current cashless process.",
  },
  {
    title: "Read exclusions and claim conditions",
    text: "Review policy wording for exclusions, waiting conditions, deductibles, claim reporting requirements, and repair approval procedures. These details can affect the amount payable during a claim.",
  },
];

/* Additional content: safe driving and vehicle care */
const vehicleCareTips = [
  {
    icon: CheckCircle,
    title: "Inspect tyres regularly",
    text: "Check tyre pressure, tread depth, and visible damage at regular intervals. Correct tyre pressure supports better handling and braking, while worn tyres can increase the risk of skidding, especially on wet roads.",
  },
  {
    icon: Wrench,
    title: "Follow the service schedule",
    text: "Get your car serviced according to the manufacturer's recommendations. Timely inspection of brakes, suspension, engine oil, coolant, battery, and other essential parts can help identify problems before they become serious.",
  },
  {
    icon: ShieldCheck,
    title: "Use seat belts and child restraints",
    text: "Ensure the driver and every passenger use the appropriate seat belt. Children should travel in suitable child restraints based on their age, height, and weight. Follow the vehicle manufacturer's safety guidance.",
  },
  {
    icon: Droplets,
    title: "Take care during heavy rain",
    text: "Reduce speed on wet roads, maintain a safe distance, and avoid driving through deep or unknown water. Water entering the engine can cause serious damage and may not be covered under a standard policy.",
  },
  {
    icon: Clock,
    title: "Avoid distracted and tired driving",
    text: "Do not use a handheld phone while driving. Take breaks on long journeys and avoid driving when tired. Follow speed limits and keep enough distance from the vehicle ahead.",
  },
  {
    icon: KeyRound,
    title: "Protect your vehicle from theft",
    text: "Lock the car, avoid leaving valuables in plain sight, and park in secure, well-lit areas where possible. Keep spare keys safe and use the vehicle's available security features.",
  },
];

/* Additional content: documents and compliance */
const vehicleDocuments = [
  {
    title: "Registration Certificate (RC)",
    text: "Keep the vehicle's registration details available and ensure that the registration number, owner information, fuel type, and vehicle particulars match the insurance policy.",
  },
  {
    title: "Valid Motor Insurance Policy",
    text: "Carry or maintain access to a valid insurance policy. Check the policy period, vehicle registration number, coverage type, and insured details after purchase or renewal.",
  },
  {
    title: "Driving Licence",
    text: "The person driving the vehicle should hold a valid driving licence appropriate for the vehicle class. Check the licence validity and applicable restrictions before driving.",
  },
  {
    title: "Pollution Under Control Certificate",
    text: "Maintain a valid Pollution Under Control (PUC) certificate wherever required. Follow the applicable testing and renewal requirements for your vehicle.",
  },
  {
    title: "Fitness and Permit Records",
    text: "For vehicles where fitness certification or permits apply, keep the relevant documents valid and updated. Requirements can differ depending on vehicle category and use.",
  },
  {
    title: "Fuel Kit and Modification Records",
    text: "For approved CNG/LPG kits, EV-related changes, or other permitted modifications, keep supporting records and ensure that relevant changes are reflected in official and insurance records.",
  },
];

/* Additional content: accident response guide */
const accidentResponse = [
  {
    number: "01",
    title: "Stop and secure the location",
    text: "Stop the vehicle safely and switch on hazard lights where appropriate. Move away from immediate danger if it is safe to do so. Do not create additional risks for other road users.",
  },
  {
    number: "02",
    title: "Check for injuries and seek help",
    text: "Check whether anyone needs medical assistance. Contact emergency services when required and cooperate with the relevant authorities. Safety and medical attention should always come before vehicle repairs.",
  },
  {
    number: "03",
    title: "Record accurate incident details",
    text: "When safe, note the date, time, location, vehicle details, and what happened. Take clear photographs of the vehicles, visible damage, and surroundings without putting yourself or others at risk.",
  },
  {
    number: "04",
    title: "Inform the insurer promptly",
    text: "Use the insurer's official claim helpline, website, or app to report the incident. Share accurate information and keep the claim reference number and communication records.",
  },
  {
    number: "05",
    title: "Follow inspection and repair instructions",
    text: "Ask the insurer whether a survey or inspection is required before repairs. Use an appropriate workshop and retain estimates, invoices, receipts, and other requested documents.",
  },
  {
    number: "06",
    title: "Track the claim until closure",
    text: "Respond to requests for additional information and review the claim settlement details. Keep a copy of the final approval, settlement statement, and repair documents for your records.",
  },
];

const claimMistakes = [
  "Delaying claim notification without a valid reason or missing the insurer's reporting requirements.",
  "Starting major repairs before checking whether insurer inspection or approval is required.",
  "Providing incomplete or inaccurate incident details in the claim form.",
  "Not keeping photographs, repair estimates, original bills, or payment receipts.",
  "Assuming every repair item, accessory, or mechanical issue is automatically covered.",
  "Ignoring deductibles, depreciation, sub-limits, and other policy conditions.",
  "Driving the vehicle when it may be unsafe or continuing to drive after serious damage.",
  "Not checking whether the repair workshop follows the insurer's cashless process.",
];

export default function page() {
  const aboutData = {
    badge: "About Us",
    heading: "Your Trusted Partner in Car Insurance",
    paragraphs: [
      "We know your car is more than just a vehicle, it’s your comfort, freedom, and daily companion. That’s why we provide comprehensive car insurance solutions to protect what matters most.",
      "With decades of experience, we’ve helped thousands of drivers buy and renew car insurance online, selecting plans that fit their needs. Our focus on transparency, fast claim settlements, and customer satisfaction has made us a preferred choice for online car insurance.",
    ],
    stats: [
      { value: "3.5 Lakh+", label: "Happy Users" },
      { value: "98%", label: "Claim Success Rate" },
      { value: "24/7", label: "Support Available" },
    ],
    image: {
      src: "/insurance/about.jpg",
      alt: "Car Insurance",
    },
    floatingCard: {
      iconPath: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
      title: "Instant Policy Issuance",
      desc: "The process of getting your car insurance policy online takes minutes to achieve the goal in a hassle-free manner.",
    },
  };

  // const featuresData = {
  //     sectionTitle: "Comprehensive Automobile Insurance Bundle",
  //     sectionDesc: "Guard your vehicle against all damages and enjoy a wide variety of car covers, which aim at providing total relaxation whenever you are driving.",
  //     features: [
  //         {
  //             icon: Shield,
  //             title: "Comprehensive Coverage",
  //             description: "Complete coverage of accidents, theft, fire, natural disasters, and liabilities by third parties.",
  //         },
  //         {
  //             icon: Clock,
  //             title: "Instant Policy Issuance",
  //             description: "The process of getting your car insurance policy online takes minutes to achieve the goal in a hassle-free manner.",
  //         },
  //         {
  //             icon: DollarSign,
  //             title: "Affordable Premiums",
  //             description: "Competitive rates and payments and discounts for safe drivers.",
  //         },
  //         {
  //             icon: FileText,
  //             title: "Easy Claims Process",
  //             description: "Minimal documentation and simple and transparent claims settlement.",
  //         },
  //         {
  //             icon: Headphones,
  //             title: "24/7 Customer Support",
  //             description: "Policy inquiries, claims, and emergency roadside assistance.",
  //         },
  //         {
  //             icon: Award,
  //             title: "Cashless Repairs",
  //             description: "Use the local garage to get hassle-free cashless repairs throughout the nation.",
  //         },
  //     ],
  // };

  const whydata = {
    title1: "Why Choose Us",
    title2: "Why Choose finUnique Insurance ",
    desc: "Compare third-party liability and comprehensive cover for your car, and add optional protections such as Zero Depreciation, Engine Protect, or Roadside Assistance where eligible. Actual benefits depend on the policy terms and the insurer's assessment.",
    features: [
      {
        icon: Shield,
        title: "Comprehensive Coverage",
        description:
          "Combines third-party liability with protection for damage to your own car from accidents, theft, fire, and listed events. Exact cover depends on the plan and insurer.",
      },
      {
        icon: Clock,
        title: "Simple Online Purchase",
        description:
          "Choose a plan, share your car details, and complete the purchase online. The insurer issues the policy after assessing your application.",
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
          "Repair your car at a network garage where the insurer settles eligible bills directly. You pay only applicable deductibles and non-covered items.",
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
    title2: "Four Steps to Your Car Policy",
    desc: "Choose a plan, share your car details, and complete the purchase online. The insurer issues the policy after assessing your application.",
    steps: [
      {
        number: "1",
        icon: FileText,
        title: "Enter Vehicle Details",
        description:
          "Share your car's registration number and basic details in a simple online form.",
      },
      {
        number: "2",
        icon: Search,
        title: "Compare Plans",
        description:
          "Compare third-party liability, own-damage, and comprehensive options to select the cover that suits your car.",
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
        title: "Get Instant Policy",
        description:
          "Receive your policy document online once the insurer assesses and approves your application. Drive with confidence from day one.",
      },
    ],
  };

  const faqs = [
    {
      question: "What does car insurance cover?",
      answer:
        "Coverage depends on the plan you select. Third-party policies cover your legal liability for injury, death, or property damage caused to others. Own-damage and comprehensive policies may additionally cover accidents, theft, fire, and listed natural or man-made events affecting your own car, subject to policy terms and exclusions.",
    },
    {
      question: "Is car insurance mandatory in India?",
      answer:
        "Yes. A valid third-party liability car insurance policy is legally mandatory under the Motor Vehicles Act to drive on Indian roads. Comprehensive cover is optional but chosen widely for wider own-damage protection.",
    },
    {
      question: "How is the car insurance premium calculated?",
      answer:
        "Insurers consider your car's make, model, variant, fuel type, engine or battery capacity, age, registration location (RTO zone), Insured Declared Value (IDV), selected plan, optional add-ons, deductibles, and No Claim Bonus (NCB) eligibility, plus applicable taxes.",
    },
    {
      question: "What is IDV in car insurance?",
      answer:
        "Insured Declared Value (IDV) is your car's estimated current market value agreed with the insurer. It is the maximum amount payable under the policy if your car is stolen or declared a total loss, subject to deductibles and policy conditions.",
    },
    {
      question: "What is the difference between third-party and comprehensive car insurance?",
      answer:
        "Third-party insurance covers only your legal liability toward other people and their property. Comprehensive insurance combines third-party liability with own-damage cover for your own car and lets you add optional protections such as Zero Depreciation or Engine Protection.",
    },
    {
      question: "What is Zero Depreciation cover?",
      answer:
        "Zero Depreciation is an optional add-on that reduces depreciation deductions on eligible replaced parts during a claim. It is commonly considered for newer cars, subject to insurer age limits and claim caps.",
    },
    {
      question: "How does No Claim Bonus (NCB) work?",
      answer:
        "NCB is a renewal discount earned on the own-damage portion of your premium for every claim-free policy year. Because NCB belongs to the policyholder rather than the car, you can usually transfer it when switching insurers or purchasing a new vehicle, subject to insurer documentation and continuity timelines.",
    },
    {
      question: "What documents are needed for a claim?",
      answer:
        "Typical documents include your active car insurance policy copy or schedule, Vehicle Registration Certificate (RC), valid Driving Licence, owner's KYC or identity and address proof, an incident summary with date, time, location and photos, repair estimate and final GST invoice, payment receipts, and an FIR or police report for theft, third-party injury, or major incidents. Additional documents may be required depending on the policy and incident.",
    },
    {
      question: "What happens if my car insurance policy expires?",
      answer:
        "Driving without at least valid third-party cover violates the law and leaves you exposed to accident liabilities. For own-damage cover, a lapsed policy may require a fresh vehicle inspection before renewal, and missing the grace window can cause you to lose your accumulated NCB.",
    },
    {
      question: "What is the difference between cashless and reimbursement claims?",
      answer:
        "In a cashless claim at a network garage, the insurer settles eligible repair costs directly with the workshop and you pay only applicable deductibles or non-covered expenses. In a reimbursement claim at a non-network garage, you pay the bill first and claim the eligible amount back with original invoices and documents.",
    },
    {
      question: "Are electric (EV) or CNG/LPG cars covered differently?",
      answer:
        "Yes, fuel and powertrain type can affect premiums and available add-ons. EV owners should check how battery packs, chargers, and cables are covered, while CNG/LPG car owners must declare factory-fitted or external kits so they are endorsed on the policy schedule.",
    },
    {
      question: "How do I file a car insurance claim?",
      answer:
        "Prioritise safety, notify your insurer promptly with your policy number and incident details, and follow its inspection instructions before beginning repairs. Submit the requested records such as RC, driving licence, photos, estimates, and bills to proceed with a cashless or reimbursement claim.",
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
    <main className="overflow-hidden bg-gradient-to-b from-[#f7fcfd] via-white to-[#f4fafb] text-[#0c3d4c]">
      <CarInsuranceBannerSection />
      <AboutSection aboutData={aboutData} />
      {/* <Features data={featuresData} /> */}

      <WhyChooseUs whydata={whydata} />

      {/* Existing Section: Coverage Options */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Understand your cover
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Choose protection that fits your car and your needs
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Compare the type of cover, limits, deductibles, and exclusions. The policy wording
              and insurer determine what is covered for your vehicle.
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
                Compare car insurance plan types
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                A quick side-by-side view of how standard private car policies differ.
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

      {/* Existing Section: Inclusions and Exclusions */}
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
              Knowing both sides helps prevent surprises during a claim. Exact terms, limits, and
              exclusions always follow your issued policy wording.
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

      {/* Existing Section: Add-on Covers */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Optional Add-On Covers
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Tailor your policy with extra protection
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Add-ons can be selected with eligible comprehensive or standalone own-damage plans at
              an additional premium. Availability varies by car age and insurer.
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
              Add-on eligibility, claim frequency limits, waiting conditions, and sub-limits differ
              across insurers. Review each add-on&apos;s endorsement wording before adding it to your
              policy.
            </span>
          </p>
        </div>
      </section>

      <Process processdata={processdata} />

      {/* Existing Section: Premium and Renewal */}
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
              The insurer calculates the final premium using the vehicle and cover details. Review
              the quote and policy schedule before paying.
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
              Renew on time to avoid an unintended gap in cover. Confirm the new policy&apos;s
              start date, terms, and premium with the insurer.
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
              href="/service-payment/car-insurance"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0C3D4C]"
            >
              Pay or renew premium
              <CreditCard size={17} aria-hidden="true" />
            </Link>
          </article>
        </div>
      </section>

      {/* Existing Section: NCB and Buying Guide */}
      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              NCB &amp; Smart Buying Guide
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Understand No Claim Bonus &amp; ways to choose wisely
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Safe driving can reduce your own-damage renewal cost over time, while thoughtful cover
              choices help you balance premium and real-world protection.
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
                NCB applies only to the own-damage premium component, not third-party liability or
                add-ons. Eligibility may reset after an own-damage claim (unless protected by an NCB
                Protection add-on) or if renewal is delayed beyond the insurer&apos;s grace window.
              </p>
            </article>

            <article className="rounded-[24px] border border-[#d7e9ed] bg-white p-6 sm:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                <Award size={23} aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-2xl font-extrabold text-[#0C3D4C]">
                Practical tips before you buy or renew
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

      {/* NEW SECTION 1: Insurance by Vehicle and Usage Type */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Insurance for Every Car
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Find car insurance based on your vehicle and driving needs
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Every vehicle has a different purpose, usage pattern, and maintenance requirement.
              Understanding how you use your car can help you select suitable insurance protection
              and optional covers.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {vehicleUsageTypes.map(({ icon: Icon, title, description, points }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6 shadow-[0_8px_22px_rgba(12,61,76,0.04)] transition hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(12,61,76,0.08)]"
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

          <div className="mt-8 rounded-2xl border border-[#bfe2e9] bg-[#f0fafc] p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <Info size={21} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
              <div>
                <h3 className="font-extrabold text-[#0C3D4C]">
                  Select cover according to actual vehicle usage
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Always provide correct information about the vehicle&apos;s registration category,
                  fuel type, modifications, and intended usage. A private car policy may not cover
                  unauthorised commercial use. Confirm the permitted usage and applicable terms
                  directly in the policy schedule.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION 2: Policy Selection Guide */}
      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Smart Policy Selection
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              How to choose the right car insurance policy
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Choosing a suitable policy is about more than finding the lowest premium. Consider
              your vehicle&apos;s value, driving habits, repair costs, and the support available when
              you need to make a claim.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {policySelectionFactors.map((factor, index) => (
              <article
                key={factor.title}
                className="flex gap-4 rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-[0_8px_22px_rgba(12,61,76,0.04)]"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#dff3f7] text-sm font-extrabold text-[#027f9f]">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-[#0C3D4C]">{factor.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{factor.text}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-[#d7e9ed] bg-white">
            <div className="bg-[#0c3d4c] px-6 py-5 text-white">
              <h3 className="text-xl font-extrabold">A quick policy comparison checklist</h3>
              <p className="mt-1 text-sm text-white/80">
                Review these details before confirming your car insurance purchase.
              </p>
            </div>

            <div className="grid gap-0 divide-y divide-[#e3f0f3] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              <div className="p-6">
                <h4 className="font-bold text-[#0C3D4C]">Vehicle and coverage details</h4>
                <ul className="mt-4 grid gap-3">
                  {[
                    "Correct registration number and vehicle variant",
                    "Accurate IDV and selected policy type",
                    "Declared fuel type and accessories",
                    "Suitable add-ons and deductible options",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm leading-6 text-slate-600">
                      <CheckCircle size={16} className="mt-1 shrink-0 text-[#0289ad]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6">
                <h4 className="font-bold text-[#0C3D4C]">Insurer and claim support</h4>
                <ul className="mt-4 grid gap-3">
                  {[
                    "Network garages near your location",
                    "Claim reporting and inspection procedure",
                    "Policy exclusions and settlement conditions",
                    "Customer support and roadside assistance terms",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm leading-6 text-slate-600">
                      <CheckCircle size={16} className="mt-1 shrink-0 text-[#0289ad]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION 3: Vehicle Safety and Maintenance */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Drive Safe, Stay Protected
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Essential car safety and maintenance tips
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Responsible driving and regular vehicle maintenance can help reduce avoidable risks.
              A well-maintained car also makes everyday journeys more comfortable and reliable.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {vehicleCareTips.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <article className="rounded-2xl border border-[#d7e9ed] bg-[#f3f9fb] p-6 sm:p-7">
              <h3 className="flex items-center gap-2 text-lg font-extrabold text-[#0C3D4C]">
                <ShieldCheck size={21} className="text-[#0289ad]" />
                Before starting your journey
              </h3>
              <ul className="mt-4 grid gap-3">
                {[
                  "Check mirrors, lights, indicators, and windscreen visibility.",
                  "Confirm that tyres are properly inflated and visibly undamaged.",
                  "Ensure that seat belts are working and passengers are seated safely.",
                  "Keep your driving licence, RC, insurance, and required documents accessible.",
                  "Plan your route and check weather or traffic conditions for longer journeys.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
                    <CheckCircle size={16} className="mt-1 shrink-0 text-[#0289ad]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-[#d7e9ed] bg-[#f3f9fb] p-6 sm:p-7">
              <h3 className="flex items-center gap-2 text-lg font-extrabold text-[#0C3D4C]">
                <Wrench size={21} className="text-[#0289ad]" />
                During regular vehicle maintenance
              </h3>
              <ul className="mt-4 grid gap-3">
                {[
                  "Follow the service intervals recommended by the manufacturer.",
                  "Check engine oil, coolant, brake fluid, and other essential fluids.",
                  "Get unusual sounds, warning lights, and vibrations inspected promptly.",
                  "Maintain service invoices and repair records for future reference.",
                  "Check battery health, air conditioning, and essential safety equipment.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
                    <CheckCircle size={16} className="mt-1 shrink-0 text-[#0289ad]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* NEW SECTION 4: Vehicle Documents and Compliance */}
      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Documents &amp; Compliance
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Important documents every car owner should maintain
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Keeping vehicle documents updated helps you stay organised while driving, renewing
              insurance, and handling an unexpected incident. Requirements may vary by vehicle
              category and applicable rules.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {vehicleDocuments.map((document) => (
              <article
                key={document.title}
                className="rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-[0_8px_22px_rgba(12,61,76,0.04)]"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                  <FileText size={21} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{document.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{document.text}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#bfe2e9] bg-white p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <Info size={22} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
              <div>
                <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                  Keep your insurance information accurate
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  If you change your address, install an approved fuel kit, modify the vehicle, or
                  update ownership details, check whether the insurer needs to be informed. Keep
                  your policy schedule consistent with the vehicle&apos;s valid registration records.
                  Incorrect or incomplete information can create difficulties during policy
                  servicing or claim assessment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Existing Section: Claim Process */}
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
              claim-specific instructions and deadlines.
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
              reporting a claim:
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

      {/* NEW SECTION 5: Accident Response and Claim Mistakes */}
      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Accident Support Guide
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              What should you do after a car accident?
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              An accident can be stressful, but following a clear process can help protect
              everyone involved and make it easier to provide accurate information when reporting
              an insurance claim.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {accidentResponse.map((step) => (
              <article
                key={step.number}
                className="flex gap-4 rounded-2xl border border-[#d7e9ed] bg-white p-6"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#dff3f7] text-sm font-extrabold text-[#027f9f]">
                  {step.number}
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-[#0C3D4C]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{step.text}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <article className="rounded-2xl border border-emerald-200 bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
                  <CheckCircle size={22} aria-hidden="true" />
                </span>
                <h3 className="text-xl font-extrabold text-[#0C3D4C]">
                  Things you should do
                </h3>
              </div>

              <ul className="mt-5 grid gap-3">
                {[
                  "Prioritise personal safety and medical assistance.",
                  "Contact the insurer through its official claim channel.",
                  "Record accurate details and take photographs when safe.",
                  "Keep the claim reference number and all communication records.",
                  "Follow surveyor instructions and retain repair documents.",
                  "Cooperate with the insurer and authorities when required.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
                    <CheckCircle size={17} className="mt-1 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-rose-200 bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-rose-50 text-rose-600">
                  <AlertTriangle size={22} aria-hidden="true" />
                </span>
                <h3 className="text-xl font-extrabold text-[#0C3D4C]">
                  Common mistakes to avoid
                </h3>
              </div>

              <ul className="mt-5 grid gap-3">
                {claimMistakes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
                    <XCircle size={17} className="mt-1 shrink-0 text-rose-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <div className="mt-8 rounded-2xl border border-[#bfe2e9] bg-white p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <Info size={22} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
              <div>
                <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                  Important information about claim approval
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Reporting an accident does not automatically guarantee claim approval. The
                  insurer assesses the incident, policy validity, coverage, exclusions, documents,
                  and applicable conditions. Always provide truthful information and follow the
                  insurer&apos;s official claim procedure. In case of injury, danger, or a serious
                  incident, seek appropriate emergency assistance first.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Existing FAQ */}
      <FAQ
        faqs={faqs.slice(0, 7)}
        backgroundClass="bg-[#EEF4F8]"
        subheading="Answers to common questions about car insurance plans, add-ons, NCB, renewals, EV/CNG policies, and claims. Exact terms depend on the insurer and policy."
      />

      {/* Existing Components */}
      <DynamicTable headers={headers} rows={rows} />
      <ContactBanner />
    </main>
  );
}

export const metadata = buildApprovedPageMetadata("/insurance/car-insurance", originalPageMetadata);
