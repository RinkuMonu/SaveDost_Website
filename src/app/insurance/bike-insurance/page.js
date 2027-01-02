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

const originalPageMetadata = {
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

/* NEW CONTENT: Bike insurance by vehicle type */
const bikeTypes = [
  {
    icon: Bike,
    title: "Commuter Bikes",
    description:
      "Commuter motorcycles are often used for office travel, college, shopping, and everyday journeys. If your bike is used regularly, consider a policy that includes both third-party liability and own-damage protection. Check the insured value, repair network availability near your home or workplace, and whether useful add-ons such as roadside assistance are offered.",
    points: [
      "Review comprehensive cover for everyday accidental damage.",
      "Check nearby cashless garages and towing support.",
      "Keep registration and policy details updated.",
    ],
  },
  {
    icon: Sparkles,
    title: "Premium and Sports Bikes",
    description:
      "Premium motorcycles and sports bikes may have higher repair costs because of specialised parts, technology, and labour. Check whether the insurer supports your particular make and model, and understand how depreciation, deductibles, and parts replacement affect a claim. Declare approved modifications and accessories wherever required.",
    points: [
      "Compare IDV with the vehicle's current market value.",
      "Review Zero Depreciation eligibility and claim limits.",
      "Check repair support for specialised components.",
    ],
  },
  {
    icon: Bike,
    title: "Scooters and Family Two-Wheelers",
    description:
      "Scooters are commonly used for short-distance family travel and daily errands. A suitable policy should be easy to renew and should clearly explain accidental damage, theft protection, and applicable personal accident benefits. If more than one family member rides the scooter, ensure each rider has the appropriate valid driving licence.",
    points: [
      "Check the policy details and registered owner information.",
      "Review applicable owner-driver personal accident cover.",
      "Keep the scooter locked and use basic anti-theft precautions.",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Electric Bikes and Scooters",
    description:
      "Electric two-wheelers have components such as battery packs, motors, controllers, charging cables, and chargers. Their coverage can differ by insurer and product. Read the policy wording carefully to understand accidental damage, water-related exclusions, battery protection, and the conditions applicable to charging equipment.",
    points: [
      "Confirm battery and motor coverage in writing.",
      "Check exclusions related to water ingress and charging.",
      "Declare accessories and approved modifications.",
    ],
  },
  {
    icon: Award,
    title: "Vintage and Older Two-Wheelers",
    description:
      "Older motorcycles may have a lower insured value but can still be important for daily mobility or personal use. Compare the premium with the vehicle's IDV and likely repair costs. Third-party cover remains important, while the value of additional own-damage protection depends on the bike's condition, availability of parts, and your budget.",
    points: [
      "Verify the vehicle's age and registration details.",
      "Choose a realistic IDV instead of an arbitrary value.",
      "Review inspection requirements before renewal.",
    ],
  },
  {
    icon: Users,
    title: "Regular Long-Distance Riders",
    description:
      "If you frequently travel between cities or take long weekend rides, consider the practical support available across your usual routes. Roadside assistance, towing limits, network workshop locations, and emergency contact procedures can be especially useful when you are far from home.",
    points: [
      "Review roadside assistance availability and service limits.",
      "Save insurer helpline and policy details offline.",
      "Check geographical limits and policy exclusions.",
    ],
  },
];

/* NEW CONTENT: Safe riding and maintenance practices */
const safetyPractices = [
  {
    icon: CheckCircle,
    title: "Inspect your bike before every ride",
    text: "Take a few moments to check tyre pressure, tyre condition, brakes, lights, indicators, mirrors, horn, and visible fluid leaks. If you notice a serious mechanical issue, get it inspected before riding. Regular checks can help identify small problems before they become safety risks.",
  },
  {
    icon: HardHat,
    title: "Wear a suitable helmet and protective gear",
    text: "Use a properly fitted, standards-compliant helmet and fasten its strap correctly. Gloves, closed footwear, and protective clothing can provide additional protection. A pillion passenger should also wear a suitable helmet and sit securely.",
  },
  {
    icon: Clock,
    title: "Follow speed limits and road conditions",
    text: "Maintain a safe speed, keep enough distance from other vehicles, and slow down on wet, uneven, or poorly lit roads. Avoid sudden braking and sharp turns, especially on loose gravel or slippery surfaces. Follow traffic signs and local road rules.",
  },
  {
    icon: Users,
    title: "Ride responsibly with a pillion",
    text: "Carry only the permitted number of passengers. Ensure the pillion has a proper seat and footrest, wears a helmet, and understands how to sit safely. Avoid sudden acceleration or braking that could affect passenger balance.",
  },
  {
    icon: Wrench,
    title: "Follow the manufacturer's service schedule",
    text: "Regular servicing helps maintain brakes, tyres, suspension, chain, battery, and engine components. Keep service invoices and records. Use suitable replacement parts and authorised service support where required by the manufacturer or policy conditions.",
  },
  {
    icon: Droplets,
    title: "Take extra care during monsoon weather",
    text: "Reduce speed on wet roads, avoid flooded stretches, and do not attempt to restart a bike that has stalled in deep water. Water ingress can cause mechanical damage and may be treated differently under insurance terms. Contact roadside assistance if the vehicle is unsafe to move.",
  },
];

/* NEW CONTENT: Documents and compliance */
const bikeDocuments = [
  {
    title: "Registration Certificate (RC)",
    text: "Keep your RC details accessible and make sure the registration number, chassis number, engine number, and registered owner information match the vehicle and insurance schedule.",
  },
  {
    title: "Valid Driving Licence",
    text: "The person riding the bike must hold a valid driving licence for the appropriate vehicle category. Check the licence validity and restrictions before allowing another person to ride.",
  },
  {
    title: "Active Insurance Policy",
    text: "Keep a digital or printed copy of your active policy. Verify the policy period, vehicle details, coverage type, IDV, add-ons, and contact details of the insurer.",
  },
  {
    title: "Pollution Under Control Certificate",
    text: "Maintain a valid PUC certificate wherever applicable. Follow the applicable emission-testing requirements for your vehicle and location.",
  },
  {
    title: "Purchase Invoice and Service Records",
    text: "Keep the purchase invoice, service bills, and repair records safely. These may help you verify vehicle details, accessories, maintenance history, or support a claim when requested.",
  },
  {
    title: "Finance or Hypothecation Details",
    text: "If the bike is financed, verify that the financier or hypothecation information is correctly reflected in the relevant vehicle records and policy documents. Update records when the loan is closed, as applicable.",
  },
  {
    title: "EV Battery and Charger Information",
    text: "For an electric two-wheeler, retain purchase and warranty documents for the battery, motor, and charger. Check whether these components are included in the insurance schedule or covered under separate terms.",
  },
  {
    title: "Personal Accident and Nominee Details",
    text: "Review the owner-driver personal accident cover and nominee details wherever applicable. Confirm that the information is accurate and that the selected cover meets your requirements.",
  },
];

/* NEW CONTENT: Policy selection checklist */
const policySelectionTips = [
  {
    icon: Shield,
    title: "Start with the right policy type",
    text: "Third-party insurance addresses covered legal liabilities towards other people and their property. Standalone own-damage insurance may cover damage to your own vehicle when paired with a valid third-party policy. Comprehensive insurance generally combines both. Choose based on your vehicle, usage, and risk exposure.",
  },
  {
    icon: DollarSign,
    title: "Compare IDV and premium together",
    text: "A lower quote is not automatically the better option. Compare the IDV offered by each insurer and understand how it affects a theft or total-loss claim. An unrealistically low IDV can reduce the amount available in such situations, while a higher IDV may increase the premium.",
  },
  {
    icon: Receipt,
    title: "Understand deductibles and depreciation",
    text: "A deductible is the amount you may have to bear when a claim is approved. Parts depreciation and other deductions can also affect the final settlement. Read the policy wording and sample claim calculations so you understand what you may need to pay yourself.",
  },
  {
    icon: Sparkles,
    title: "Select add-ons based on actual needs",
    text: "Zero Depreciation, Roadside Assistance, Engine Protection, and other add-ons can be useful in specific situations. Do not select every add-on automatically. Check the additional premium, eligibility, claim limits, exclusions, and whether the benefit is relevant to your bike.",
  },
  {
    icon: Building2,
    title: "Check cashless garage availability",
    text: "Look for network garages close to your home, office, or regular travel area. A large network is useful only when suitable workshops are accessible for your vehicle. Confirm whether your preferred workshop is currently authorised by the insurer.",
  },
  {
    icon: Headphones,
    title: "Review claim support and service",
    text: "Check the insurer's claim reporting process, helpline availability, inspection requirements, document checklist, and grievance support. Understand how to track a claim and whom to contact if you need assistance.",
  },
  {
    icon: FileText,
    title: "Read the policy schedule before payment",
    text: "Verify your name, registration number, engine and chassis details, policy dates, selected covers, IDV, nominee information, and declared accessories. Correct any error before relying on the policy.",
  },
  {
    icon: BadgeCheck,
    title: "Compare policy wording, not just marketing",
    text: "Two plans with similar names may have different conditions, sub-limits, exclusions, deductibles, and add-on benefits. Compare the actual wording and coverage schedule to make an informed decision.",
  },
];

/* NEW CONTENT: Accident response and claim mistakes */
const accidentDoList = [
  "Stop at a safe location and switch off the vehicle if it is safe to do so.",
  "Check whether anyone is injured and arrange emergency medical assistance where needed.",
  "Follow applicable traffic and police reporting requirements, especially for injury, major damage, theft, or third-party involvement.",
  "Take clear photographs of the bike, surrounding area, vehicle damage, and relevant details when it is safe and lawful to do so.",
  "Inform the insurer promptly and note the claim reference number and instructions.",
  "Wait for inspection or approval where required before beginning repairs.",
  "Keep repair estimates, invoices, receipts, medical records, and all claim-related communication.",
  "Cooperate with the insurer's surveyor and provide accurate information about the incident.",
];

const accidentAvoidList = [
  "Do not leave an injured person without arranging appropriate help.",
  "Do not argue, threaten, or put yourself in danger at the accident location.",
  "Do not hide, alter, or misrepresent facts about the incident.",
  "Do not authorise major repairs before checking the insurer's inspection requirements.",
  "Do not discard damaged parts, receipts, or documents that may be requested.",
  "Do not assume every repair or accessory is automatically payable under the policy.",
  "Do not share OTPs, passwords, or sensitive banking credentials with unknown callers claiming to process a claim.",
  "Do not delay claim intimation beyond the timeline specified in your policy.",
];

export default function page() {
  const data = {
    subheading: "Two-Wheeler Insurance",
    heading: "Smart Protection for Your Bike or Scooter",
    description:
      "Compare third-party liability and comprehensive cover for your bike or scooter, and add optional protections where eligible. Buy or renew online; actual benefits depend on the policy terms and the insurer's assessment.",
    bgImage: "/image/3-1.jpg",
    paymentHref: "/service-payment/bike-insurance",
    paymentLabel: "Pay Bike Insurance Premium",
  };

  const aboutData = {
    badge: "About Us",
    heading: "Your Trusted Bike Insurance Partner",
    paragraphs: [
      "Your bike is more than just a vehicle—it’s your freedom, your passion, and your everyday companion. That’s why we focus on providing bike insurance that truly protects what matters most to you.",
      "We work with transparency and customer satisfaction at the core, helping riders select cover that fits their needs. Exact benefits, claim settlements, and terms depend on the policy wording and the insurer's assessment.",
    ],
    stats: [
      { value: "Rider-focused service", label: "Happy Users" },
      { value: "Subject to policy terms", label: "Claim Success Rate" },
      { value: "Through insurer support channels", label: "Support Available" },
    ],
    image: {
      src: "/insurance/about.jpg",
      alt: "Bike Insurance",
    },
    floatingCard: {
      iconPath: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
      title: "Online Policy Activation",
      desc: "Complete your purchase online and receive your policy after the insurer assesses and approves your application.",
    },
  };

  const whydata = {
    title1: "Why Choose BikeSecure?",
    title2: "India’s Most Trusted Bike Insurance Partner",
    desc: "Compare third-party liability, own-damage, and comprehensive cover for your bike or scooter, and add optional protections where eligible. Actual benefits depend on the policy terms and the insurer's assessment.",
    features: [
      {
        icon: Shield,
        title: "Comprehensive Coverage",
        description:
          "Combines third-party liability with own-damage protection for your bike or scooter from accidents, theft, fire, and listed events. Exact cover depends on the plan and insurer.",
      },
      {
        icon: Clock,
        title: "Simple Online Purchase",
        description:
          "Choose a plan, share your two-wheeler details, and complete the purchase online. The insurer issues the policy after assessing your application.",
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
          "Repair your bike or scooter at a network garage where the insurer settles eligible bills directly. You pay only applicable deductibles and non-covered items.",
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
    title2: "Four Steps to Your Bike Policy",
    desc: "Choose a plan, share your bike details, and complete the purchase online. The insurer issues the policy after assessing your application.",
    steps: [
      {
        number: "1",
        icon: FileText,
        title: "Enter Vehicle Details",
        description:
          "Share your bike's registration number and basic details in a simple online form.",
      },
      {
        number: "2",
        icon: Search,
        title: "Compare Plans",
        description:
          "Compare third-party liability, own-damage, and comprehensive options to select the cover that suits your two-wheeler.",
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
          "Receive your policy document online once the insurer assesses and approves your application. Ride with confidence from day one.",
      },
    ],
  };

  const faqs = [
    {
      question: "What does bike insurance cover?",
      answer:
        "Coverage depends on the plan type. Third-party policies cover your legal liability for injury, death, or property damage caused to others while riding your two-wheeler. Own-damage and comprehensive plans may additionally cover accidents, theft, fire, and listed natural or man-made events affecting your own bike or scooter, subject to policy terms and exclusions.",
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
      question: "Can I transfer my bike insurance when I sell my bike?",
      answer:
        "Yes, a two-wheeler insurance policy can usually be transferred to the new owner when the bike is sold. The transfer must be completed with the insurer and reflected in the registration records, subject to the insurer's documentation and timelines. The new owner should arrange the transfer promptly after purchase.",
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
        "Yes, electric two-wheelers can have different cover options compared to petrol models. Check how the battery pack, motor, charger, and cables are covered, and confirm exclusions for water ingression or non-approved charging equipment.",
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
    <main className="overflow-hidden bg-linear-to-b from-[#f7fcfd] via-white to-[#f4fafb] text-[#0c3d4c]">
      <Herobannerbike data={data} />
      <AboutSection aboutData={aboutData} />
      {/* <Features data={Features} /> */}
      <WhyChooseUs whydata={whydata} />

      {/* EXISTING SECTION: COVERAGE OPTIONS */}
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
              <table className="w-full min-w-[680px] text-left text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
                <thead className="bg-[#0c3d4c] text-white">
                  <tr>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Feature</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Third-Party Liability</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Standalone Own-Damage</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Comprehensive Cover</th>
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

      {/* EXISTING SECTION: INCLUSIONS AND EXCLUSIONS */}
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
                    <CheckCircle size={17} className="mt-1 shrink-0 text-emerald-600" aria-hidden="true" />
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
                    <XCircle size={17} className="mt-1 shrink-0 text-rose-500" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* EXISTING SECTION: ADD-ON COVERS */}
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

      {/* EXISTING SECTION: PREMIUM AND RENEWAL */}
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
                  <CheckCircle className="mt-1 shrink-0 text-[#0289ad]" size={17} aria-hidden="true" />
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
                  <FileCheck className="mt-1 shrink-0 text-[#0289ad]" size={17} aria-hidden="true" />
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

      {/* EXISTING SECTION: NCB AND TIPS */}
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

      {/* NEW SECTION 1: BIKE INSURANCE BY VEHICLE TYPE */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Insurance for every rider
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Bike insurance options for different types of two-wheelers
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Every two-wheeler has different usage patterns, repair needs, and ownership costs.
              Understand what to review when selecting insurance for your particular vehicle.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {bikeTypes.map(({ icon: Icon, title, description, points }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6 shadow-[0_8px_22px_rgba(12,61,76,0.04)] transition hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(12,61,76,0.08)]"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                  <Icon size={23} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                <ul className="mt-4 grid gap-2 border-t border-[#d7e9ed] pt-4">
                  {points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm leading-6 text-slate-600">
                      <CheckCircle size={16} className="mt-1 shrink-0 text-[#0289ad]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* NEW SECTION 2: SAFE RIDING AND MAINTENANCE */}
      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Ride safe, stay protected
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Essential bike safety and maintenance tips
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Insurance is an important financial safeguard, but safe riding habits and regular
              maintenance also play a major role in reducing avoidable risks on the road.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {safetyPractices.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-[#d7e9ed] bg-white p-6">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>

          <div className="mt-7 rounded-2xl border border-[#cce6ec] bg-white p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                <Info size={21} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                  Remember: safe riding comes first
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Insurance does not replace responsible riding, vehicle maintenance, or compliance
                  with traffic rules. Keep your bike in roadworthy condition, use protective gear,
                  and never ride when tired or under the influence of alcohol or intoxicating
                  substances. These habits can help protect you, your pillion passenger, and other
                  road users.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION 3: DOCUMENTS AND LEGAL COMPLIANCE */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Keep your documents ready
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Important documents every bike owner should maintain
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Updated vehicle and rider documents make routine checks, policy renewals, and claim
              communication easier. Keep digital copies safely and verify important details
              periodically.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {bikeDocuments.map(({ title, text }, index) => (
              <article
                key={title}
                className="flex gap-4 rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                  <FileText size={21} aria-hidden="true" />
                </span>
                <div>
                  <div className="text-xs font-bold tracking-wider text-[#0289ad]">
                    DOCUMENT 0{index + 1}
                  </div>
                  <h3 className="mt-1 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{text}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-7 rounded-2xl border border-[#d7e9ed] bg-[#f3f9fb] p-6 sm:p-8">
            <h3 className="text-xl font-extrabold text-[#0C3D4C]">
              Keep your insurance information accurate
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              If you change your address, transfer ownership, modify the vehicle, or update
              registration details, check whether your insurer and relevant vehicle records need
              to be updated. An incorrect registration number, chassis number, or policyholder
              detail can create avoidable delays when you need assistance. Contact the insurer or
              the relevant authority for the correct update process.
            </p>
          </div>
        </div>
      </section>

      {/* NEW SECTION 4: HOW TO CHOOSE A POLICY */}
      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Make an informed decision
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              How to choose the right bike insurance policy
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              The right policy is not always the one with the lowest displayed premium. Compare
              protection, deductibles, claim support, and policy conditions before making a choice.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {policySelectionTips.map(({ icon: Icon, title, text }, index) => (
              <article
                key={title}
                className="rounded-2xl border border-[#d7e9ed] bg-white p-6 sm:p-7"
              >
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#0289ad]">
                      FACTOR 0{index + 1}
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{text}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-7 rounded-2xl bg-[#0c3d4c] p-6 text-white sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-xl font-extrabold">Ready to review your bike insurance?</h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-white/80">
                  Check your current policy details, compare available cover options, and make sure
                  the selected protection matches your vehicle and riding requirements.
                </p>
              </div>
              <Link
                href="/service-payment/bike-insurance"
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0c3d4c] transition hover:bg-[#dff3f7]"
              >
                Explore payment options
                <CreditCard size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION 5: ACCIDENT DOS AND DON'TS */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Be prepared for unexpected situations
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              What to do and what to avoid after a bike accident
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              An accident can be stressful. Prioritise safety, follow applicable reporting
              requirements, and contact your insurer for the next steps. Proper documentation can
              help the claim assessment process.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <article className="rounded-[24px] border border-[#d7e9ed] bg-[#f7fbfc] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
                  <CheckCircle size={22} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-extrabold text-[#0C3D4C]">What you should do</h3>
                  <p className="text-xs font-medium text-slate-500">
                    Helpful steps after an incident
                  </p>
                </div>
              </div>
              <ul className="mt-6 grid gap-4">
                {accidentDoList.map((item, index) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-7 text-slate-600">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-100 text-xs font-extrabold text-emerald-700">
                      {index + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-[24px] border border-[#d7e9ed] bg-[#f7fbfc] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-rose-50 text-rose-700">
                  <AlertTriangle size={22} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-extrabold text-[#0C3D4C]">What you should avoid</h3>
                  <p className="text-xs font-medium text-slate-500">
                    Common mistakes that may create complications
                  </p>
                </div>
              </div>
              <ul className="mt-6 grid gap-4">
                {accidentAvoidList.map((item, index) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-7 text-slate-600">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-rose-100 text-xs font-extrabold text-rose-700">
                      {index + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <div className="mt-7 rounded-2xl border border-[#d7e9ed] bg-[#f3f9fb] p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                <Info size={21} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                  Important information about claims
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Claim approval and settlement depend on the policy schedule, coverage selected,
                  exclusions, deductibles, documents, and the insurer&apos;s assessment. The steps above
                  are general guidance and do not guarantee claim approval. Always follow the
                  instructions and timelines communicated by your insurer.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXISTING SECTION: CLAIM PROCESS */}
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
              Each claim is assessed against the policy. Contact your insurer promptly for
              claim-specific instructions, inspections, and deadlines.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {claimSteps.map((step, index) => (
              <article key={step.title} className="rounded-2xl border border-[#d7e9ed] bg-white p-6">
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
              <article key={title} className="rounded-2xl border border-[#d7e9ed] bg-white p-6 sm:p-7">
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
                    <li key={point} className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
                      <CheckCircle size={16} className="mt-1 shrink-0 text-[#0289ad]" aria-hidden="true" />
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
              Requirements vary by insurer and incident type. Keep these common records ready when
              reporting a two-wheeler claim:
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {claimDocuments.map((doc) => (
                <li key={doc} className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
                  <FileCheck size={17} className="mt-1 shrink-0 text-[#0289ad]" aria-hidden="true" />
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

      {/* EXISTING COMPONENTS: KEEPING THEIR ORIGINAL DATA AND ORDER */}
      <DynamicTable headers={headers} rows={rows} />
      <FAQ
        faqs={faqs.slice(0, 7)}
        backgroundClass="bg-[#f3f9fb]"
        subheading="Answers to common questions about two-wheeler plans, multi-year policies, pillion cover, NCB, EV scooters, renewals, and claims. Exact terms depend on the insurer and policy."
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
      <ContactBanner />
    </main>
  );
}

export const metadata = buildApprovedPageMetadata("/insurance/bike-insurance", originalPageMetadata);
