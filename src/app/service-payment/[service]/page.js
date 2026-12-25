import Link from "next/link";
import { redirect } from "next/navigation";
import PaymentServiceNavigation from "../../../../components/payments/PaymentServiceNavigation";
import ServiceProviderSelector from "../../../../components/ServiceProviderSelector";
import ServicePaymentForm from "../../../../components/payments/ServicePaymentForm";
import MobileRechargeForm from "../../../../components/payments/MobileRechargeForm";
import DthRechargeForm from "../../../../components/payments/DthRechargeForm";
import ServiceInformation from "../../../../components/payments/ServiceInformation";
import ServicePaymentIntro from "../../../../components/payments/ServicePaymentIntro";
import ServiceOffers from "../../../../components/payments/ServiceOffers";
import ScrollReveal from "../../../../components/ScrollReveal";
import BusBookingFlow from "../../../../components/travel-bus/BusBookingFlow";
import TrainBookingFlow from "../../../../components/travel-train/TrainBookingFlow";
import FlightBookingFlow from "../../../../components/travel-flight/FlightBookingFlow";
import HotelBookingFlow from "../../../../components/travel-hotel/HotelBookingFlow";
import GiftCardsPage from "../../../../components/payments/GiftCardsPage";
import TrainBookingPage from "../../../../components/payments/TrainBookingPage";
import TravelBookingGuide from "../../../../components/TravelBookingGuide";
import DthRechargeOverviewGuide from "../../../../components/service-guides/DthRechargeOverviewGuide";
import {
  AlertTriangle,
  ArrowRight,
  BadgeIndianRupee,
  CarFront,
  CheckCircle2,
  CircleEllipsis,
  CircleHelp,
  Clock3,
  CreditCard,
  Droplets,
  FileText,
  Fuel,
  Gift,
  Headphones,
  Hotel,
  Landmark,
  Lightbulb,
  ListChecks,
  LockKeyhole,
  PlaneTakeoff,
  ReceiptText,
  RefreshCw,
  Router,
  SatelliteDish,
  Search,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  TrainFront,
  BusFront,
  Tv,
  Wallet,
  Wrench,
  ScanLine,
  BadgeCheck,
  Coins,
  Repeat2,
  XCircle,
} from "lucide-react";

const services = [
  {
    slug: "mobile",
    label: "Mobile",
    icon: Smartphone,
    title: "Recharge or Pay Mobile Bill",
    fields: ["Mobile Number", "Operator", "Amount"],
    action: "Proceed to Recharge",
    modes: ["Prepaid", "Postpaid"],
  },
  {
    slug: "fastag",
    label: "FASTag Recharge",
    icon: CarFront,
    title: "Recharge Your FASTag",
    fields: ["Vehicle Registration Number", "FASTag Issuer Bank", "Amount"],
    action: "Proceed to Recharge",
  },
  {
    slug: "upi-cashpoint",
    label: "UPI Cashpoint",
    icon: BadgeIndianRupee,
    title: "Withdraw Cash with UPI Cashpoint",
    fields: ["Mobile Number", "Withdrawal Amount", "UPI ID"],
    action: "Proceed to Withdraw",
  },
  {
    slug: "ott",
    label: "OTT Subscription",
    icon: Tv,
    title: "Pay or Renew OTT Subscription",
    fields: ["OTT Platform", "Registered Mobile or Email", "Plan Amount"],
    action: "Proceed to Pay",
  },
  {
    slug: "dth",
    label: "DTH Recharge",
    icon: SatelliteDish,
    title: "Recharge Your DTH",
    fields: ["Subscriber ID", "DTH Operator", "Amount"],
    action: "Proceed to Recharge",
  },
  {
    slug: "electricity",
    label: "Electricity Bill",
    icon: Lightbulb,
    title: "Pay Electricity Bill",
    fields: ["State", "Electricity Board", "Consumer Number"],
    action: "Fetch Bill",
  },
  {
    slug: "loan-emi",
    label: "Loan EMI",
    icon: BadgeIndianRupee,
    title: "Pay Loan EMI",
    fields: ["Lender", "Loan Account Number", "Mobile Number"],
    action: "Fetch EMI",
  },
  {
    slug: "insurance",
    label: "Insurance / LIC",
    icon: ShieldCheck,
    title: "Pay Insurance Premium",
    fields: ["Insurance Provider", "Policy Number", "Date of Birth"],
    action: "Fetch Premium",
  },
  {
    slug: "piped-gas",
    label: "Piped Gas Bill",
    icon: Fuel,
    title: "Pay Piped Gas Bill",
    fields: ["Gas Provider", "Consumer Number", "Mobile Number"],
    action: "Fetch Bill",
  },
  {
    slug: "cylinder",
    label: "Book a Cylinder",
    icon: Fuel,
    title: "Book LPG Cylinder",
    fields: ["LPG Provider", "Consumer ID", "Mobile Number"],
    action: "Proceed to Booking",
  },
  {
    slug: "water",
    label: "Water",
    icon: Droplets,
    title: "Pay Water Bill",
    fields: ["Water Board", "Consumer Number", "Mobile Number"],
    action: "Fetch Bill",
  },
  {
    slug: "broadband",
    label: "Broadband/Landline",
    icon: Router,
    title: "Pay Broadband or Landline Bill",
    fields: ["Provider", "Account Number", "Mobile Number"],
    action: "Fetch Bill",
  },
  {
    slug: "challan",
    label: "Challan",
    icon: Landmark,
    title: "Pay Traffic Challan",
    fields: ["Vehicle Number", "Chassis Number", "Mobile Number"],
    action: "Fetch Challan",
  },
  {
    slug: "more",
    label: "More",
    icon: CircleEllipsis,
    title: "Explore More Services",
    fields: ["Select Service", "Customer ID", "Mobile Number"],
    action: "Continue",
  },
  {
    slug: "nps",
    title: "Make NPS Contribution",
    fields: ["PRAN Number", "Date of Birth", "Contribution Amount"],
    action: "Proceed to Pay",
  },
  {
    slug: "upi-autopay",
    label: "UPI AutoPay",
    icon: Repeat2,
    title: "Set Up UPI AutoPay Mandate",
    fields: ["UPI ID", "Biller or Merchant", "Mandate Amount"],
    action: "Proceed to Set Up",
  },
  {
    slug: "enach",
    label: "eNACH Mandate",
    icon: Landmark,
    title: "Set Up eNACH Mandate",
    fields: ["Bank Account Number", "IFSC Code", "Mandate Amount"],
    action: "Proceed to Register",
  },
  {
    slug: "bank-transfer",
    label: "Bank Transfer",
    icon: Landmark,
    title: "Send Money via IMPS / NEFT / RTGS",
    fields: ["Beneficiary Account Number", "IFSC Code", "Amount"],
    action: "Proceed to Transfer",
  },
  {
    slug: "upi-qr",
    label: "UPI QR Payments",
    icon: ScanLine,
    title: "Accept or Pay with UPI QR",
    fields: ["Business or UPI Name", "UPI ID / VPA", "Amount"],
    action: "Generate / Pay QR",
  },
  {
    slug: "identity-verification",
    label: "Identity & KYC",
    icon: BadgeCheck,
    title: "Verify Identity & KYC Details",
    fields: ["Verification Type", "Document / ID Number", "Mobile Number"],
    action: "Proceed to Verify",
  },
  {
    slug: "digital-gold",
    label: "Digital Gold",
    icon: Coins,
    title: "Buy or Invest in Digital Gold",
    fields: ["Customer Name", "Mobile Number", "Amount"],
    action: "Proceed to Buy",
  },
  {
    slug: "digital-silver",
    label: "Digital Silver",
    icon: Coins,
    title: "Buy or Invest in Digital Silver",
    fields: ["Customer Name", "Mobile Number", "Amount"],
    action: "Proceed to Buy",
  },
  {
    slug: "add-money",
    label: "Add Money / Wallet",
    icon: Wallet,
    title: "Add Money to Your Account",
    fields: ["Mobile Number", "Amount", "Payment Method"],
    action: "Proceed to Add Money",
  },
  {
    slug: "cable-tv",
    title: "Pay Cable TV Bill",
    fields: ["Cable Operator", "Subscriber ID", "Amount"],
    action: "Proceed to Pay",
  },
  {
    slug: "prepaid-meter",
    title: "Recharge Prepaid Meter",
    fields: ["Electricity Board", "Meter Number", "Amount"],
    action: "Proceed to Recharge",
  },
  {
    slug: "credit-card-bill",
    title: "Pay Credit Card Bill",
    fields: ["Card Issuer", "Credit Card Number", "Amount"],
    action: "Proceed to Pay",
  },
  {
    slug: "recurring-deposit",
    title: "Pay Recurring Deposit",
    fields: ["Bank or Institution", "RD Account Number", "Amount"],
    action: "Proceed to Pay",
  },
  {
    slug: "rental-payment",
    title: "Make Rental Payment",
    fields: ["Tenant Name", "Landlord Mobile Number", "Amount"],
    action: "Proceed to Pay",
  },
  {
    slug: "subscription",
    title: "Pay Subscription",
    fields: ["Subscription Provider", "Customer ID", "Amount"],
    action: "Proceed to Pay",
  },
  {
    slug: "education-fees",
    title: "Pay Education Fees",
    fields: ["Institution", "Student ID", "Amount"],
    action: "Proceed to Pay",
  },
  {
    slug: "ncmc",
    title: "Recharge NCMC Card",
    fields: ["Card Issuer", "NCMC Card Number", "Amount"],
    action: "Proceed to Recharge",
  },
  {
    slug: "housing-society",
    title: "Pay Housing Society Charges",
    fields: ["Housing Society", "Flat or Member ID", "Amount"],
    action: "Proceed to Pay",
  },
  {
    slug: "club-fees",
    title: "Pay Club or Association Fees",
    fields: ["Club or Association", "Membership ID", "Amount"],
    action: "Proceed to Pay",
  },
  {
    slug: "municipal",
    title: "Pay Municipal Bill",
    fields: ["Municipality", "Property or Consumer ID", "Mobile Number"],
    action: "Fetch Bill",
  },
  {
    slug: "donation",
    title: "Make a Donation",
    fields: ["Organisation", "Donor Name", "Amount"],
    action: "Proceed to Donate",
  },
  {
    slug: "gift-card",
    label: "Gift Cards",
    icon: Gift,
    title: "Buy a Gift Card",
    fields: ["Gift Card Brand", "Recipient Mobile or Email", "Amount"],
    action: "Proceed to Buy",
  },
  {
    slug: "car-insurance",
    label: "Car Insurance",
    icon: CarFront,
    title: "Pay Car Insurance Premium",
    fields: ["Insurance Provider", "Vehicle Registration Number", "Policy Number"],
    action: "Fetch Premium",
  },
  {
    slug: "bike-insurance",
    label: "Bike Insurance",
    icon: CarFront,
    title: "Pay Bike Insurance Premium",
    fields: ["Insurance Provider", "Vehicle Registration Number", "Policy Number"],
    action: "Fetch Premium",
  },
  {
    slug: "taxi-insurance",
    label: "Taxi Insurance",
    icon: CarFront,
    title: "Pay Taxi Insurance Premium",
    fields: ["Insurance Provider", "Taxi Registration Number", "Policy Number"],
    action: "Fetch Premium",
  },
  {
    slug: "commercial-vehicle-insurance",
    label: "Commercial Vehicle Insurance",
    icon: CarFront,
    title: "Pay Commercial Vehicle Insurance Premium",
    fields: ["Insurance Provider", "Vehicle Registration Number", "Policy Number"],
    action: "Fetch Premium",
  },
  {
    slug: "bus-booking",
    label: "Bus Booking",
    icon: BusFront,
    title: "Book a Bus Ticket",
    fields: ["Departure City", "Destination City", "Travel Date"],
    action: "Search Buses",
  },
  {
    slug: "train-booking",
    label: "Train Booking",
    icon: TrainFront,
    title: "Book a Train Ticket",
    fields: ["Departure Station", "Destination Station", "Travel Date"],
    action: "Search Trains",
  },
  {
    slug: "flight-booking",
    label: "Flight Booking",
    icon: PlaneTakeoff,
    title: "Book a Flight Ticket",
    fields: ["Departure Airport or City", "Destination Airport or City", "Travel Date"],
    action: "Search Flights",
  },
  {
    slug: "hotel-booking",
    label: "Hotel Booking",
    icon: Hotel,
    title: "Book a Hotel Stay",
    fields: ["Destination", "Check-in Date", "Check-out Date"],
    action: "Search Hotels",
  },
];

const remainingServices = [
  "Mobile Postpaid",
  "Prepaid Meter",
  "Cable TV",
  "Landline Postpaid",
  "Credit Card Bill",
  "Recurring Deposit",
  "Rental Payment",
  "Subscription Payment",
  "Education Fees",
  "NPS Contribution",
  "NCMC Recharge",
  "Housing Society",
  "Clubs & Association Fees",
  "Municipal Services",
  "Municipal Taxes",
  "Donation",
  "Gift Card",
  "Car Insurance",
  "Bike Insurance",
  "Taxi Insurance",
  "Commercial Vehicle Insurance",
  "Bus Booking",
  "Train Booking",
  "Flight Booking",
  "Hotel Booking",
];

export function generateStaticParams() {
  return services.map(({ slug }) => ({ service: slug }));
}

export async function generateMetadata({ params }) {
  const { service } = await params;
  if (service === "dth") {
    return {
      title: "DTH Recharge Overview & Online Payment",
      description:
        "Recharge a DTH account using its subscriber ID, review available operator choices, track transaction status, and find plan and troubleshooting guides.",
    };
  }
  if (service === "fastag") {
    return {
      title: "FASTag Recharge Online | Balance Check, Status & Help Guide",
      description:
        "Recharge your FASTag online, verify vehicle and issuer details, understand balance checking, toll deductions, low-balance and failed transaction troubleshooting, and FAQs.",
      keywords: [
        "FASTag recharge online",
        "FASTag balance check",
        "FASTag transaction history",
        "NETC FASTag guide",
        "FASTag blacklisted help",
        "FASTag failed recharge",
      ],
    };
  }
  return {};
}

export default async function ServicePaymentPage({ params }) {
  const { service } = await params;
  const activeService = services.find((item) => item.slug === service) || services[0];

  
  

  return (
    <main className="min-h-[610px] bg-[linear-gradient(180deg,#f1f8fa_0%,#f4f7fb_28%,#f4f7fb_100%)]">
      <section className="bg-[#026381] px-4 pb-20 pt-5 text-white sm:px-6 lg:px-8">
        <PaymentServiceNavigation activeSlug={service} />
      </section>

      <section className="mx-auto -mt-14 max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        {service === "bus-booking" ? (
          <div className="relative overflow-hidden rounded-[30px] border border-[#cfe6eb] bg-white p-4 shadow-[0_20px_55px_rgba(12,61,76,0.1)] sm:p-6 lg:p-8">
            <div className="mb-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00a8e8]">
                finUnique Travel
              </p>
              <h1 className="mt-1 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                Book Bus Tickets
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Search buses, select seats, add passengers, and pay securely from your wallet.
              </p>
            </div>
            <BusBookingFlow />
          </div>
        ) : service === "train-booking" ? (
          <div className="relative overflow-hidden rounded-[30px] border border-[#cfe6eb] bg-white p-4 shadow-[0_20px_55px_rgba(12,61,76,0.1)] sm:p-6 lg:p-8">
            <div className="mb-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00a8e8]">
                finUnique Travel
              </p>
              <h1 className="mt-1 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                Book Train Tickets
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Search trains, select seats, add passengers, and pay securely from your wallet.
              </p>
            </div>
            <><p className="mx-auto max-w-6xl p-4 text-sm text-slate-600">Availability and fares must be confirmed in the finUnique app. No ticket or payment is created here.</p><TrainBookingFlow /></>
          </div>
        ) : service === "flight-booking" ? (
          <div className="relative overflow-hidden rounded-[30px] border border-[#cfe6eb] bg-white p-4 shadow-[0_20px_55px_rgba(12,61,76,0.1)] sm:p-6 lg:p-8">
            <div className="mb-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00a8e8]">
                finUnique Travel
              </p>
              <h1 className="mt-1 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                Book Flight Tickets
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Search flights, select seats, add passengers, and pay securely from your wallet.
              </p>
            </div>
            <FlightBookingFlow />
          </div>
        ) : service === "hotel-booking" ? (
          <div className="relative overflow-hidden rounded-[30px] border border-[#cfe6eb] bg-white p-4 shadow-[0_20px_55px_rgba(12,61,76,0.1)] sm:p-6 lg:p-8">
            <div className="mb-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00a8e8]">
                finUnique Travel
              </p>
              <h1 className="mt-1 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                Book Hotels
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Search hotels, choose rooms, add guests, and pay securely from your wallet.
              </p>
            </div>
            <HotelBookingFlow />
          </div>
        ) : (
          <div className="relative overflow-hidden rounded-[30px] border border-[#cfe6eb] bg-[radial-gradient(circle_at_top_right,rgba(130,201,80,0.16),transparent_32%),radial-gradient(circle_at_bottom_left,rgba(0,168,232,0.14),transparent_34%),linear-gradient(135deg,#e9f6f8,#f7fbfc)] p-4 shadow-[0_20px_55px_rgba(12,61,76,0.1)] sm:p-6 lg:grid lg:grid-cols-[450px_1fr] lg:items-stretch lg:gap-6 lg:p-7">
            <span className="pointer-events-none absolute left-[42%] top-8 h-3 w-3 rounded-full bg-[#82c950]" />
            <span className="pointer-events-none absolute bottom-10 right-[4%] h-5 w-5 rounded-full border-4 border-[#00a8e8]/30" />
            <ScrollReveal
              direction="left"
              className="relative z-10 flex w-full justify-center lg:items-start lg:justify-start"
            >
              {activeService.slug === "mobile" ? (
                <MobileRechargeForm slug={activeService.slug} />
              ) : activeService.slug === "dth" ? (
                <DthRechargeForm slug={activeService.slug} />
              ) : (
                <ServicePaymentForm
                  slug={activeService.slug}
                  title={activeService.title}
                  fields={activeService.fields}
                  action={activeService.action}
                  modes={activeService.modes}
                  remainingServices={remainingServices}
                />
              )}
            </ScrollReveal>
            <div className="lg:sticky lg:top-24 lg:self-start">
              <ServicePaymentIntro
                serviceSlug={activeService.slug}
                serviceTitle={activeService.label || activeService.title}
              />
            </div>
          </div>
        )}
        {["bus-booking", "train-booking", "flight-booking", "hotel-booking"].includes(service) && (
          <TravelBookingGuide service={service} />
        )}
        <ServiceProviderSelector service={service} />
        <ServiceOffers
          serviceSlug={activeService.slug}
          serviceName={activeService.label || activeService.title}
        />
        {service === "dth" ? (
          <DthRechargeOverviewGuide />
        ) : service === "fastag" ? (
          <section className="mt-12 space-y-10 fastagGuide" aria-labelledby="fastag-intro-heading">
            {/* 1. Introduction to FASTag & Its Purpose */}
            <article
              id="fastag-intro"
              className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-[linear-gradient(135deg,#eaf8fb_0%,#ffffff_70%,#f0f8ec_100%)] p-6 shadow-[0_14px_35px_rgba(12,61,76,0.06)] sm:p-10"
            >
              <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-3xl">
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                    Complete FASTag Recharge Guide
                  </p>
                  <h2
                    id="fastag-intro-heading"
                    className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl"
                  >
                    Introduction to FASTag &amp; Its Purpose
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    FASTag is a passive Radio Frequency Identification (RFID) sticker affixed to a
                    vehicle&apos;s windscreen under India&apos;s National Electronic Toll Collection
                    (NETC) programme—operated jointly by NHAI, IHMCL, and NPCI. Its purpose is to
                    let vehicles cross highway toll plazas cashlessly while automatically debiting
                    the linked prepaid account.
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    Under the official <strong className="text-[#0C3D4C]">One Vehicle, One FASTag</strong>{" "}
                    mandate, each vehicle must carry only one active FASTag, and a tag cannot be
                    swapped between vehicles. If multiple tags exist for the same vehicle number,
                    older tags are deactivated or blacklisted.
                  </p>
                </div>
                <Link
                  href="/service-payment/recharge-history"
                  className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-[#cfe5eb] bg-white px-4 py-2.5 text-xs font-bold text-[#0C3D4C] shadow-sm transition hover:border-[#0289ad] hover:text-[#0289ad]"
                >
                  <ReceiptText size={14} aria-hidden="true" />
                  View Recharge History
                </Link>
              </div>
            </article>

            {/* 2. How FASTag Works at Toll Plazas */}
            <section
              id="fastag-how-it-works"
              className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_30px_rgba(12,61,76,0.06)] sm:p-10"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                  <RefreshCw size={20} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0289ad]">
                    At the Toll Plaza
                  </p>
                  <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
                    How FASTag Works at Toll Plazas
                  </h2>
                </div>
              </div>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
                Unlike a recharge (which adds funds into your tag wallet), a toll crossing triggers
                four automated checks in real time without stopping for cash:
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ["RFID Reader Scan", "Overhead lane antennas read the unique encrypted tag ID affixed inside your windscreen."],
                  ["Status Validation", "The plaza server verifies via NETC whether the tag is Active, Low Balance, or Blacklisted."],
                  ["Vehicle-Class Fare", "The applicable toll rate is calculated using your vehicle category and journey type."],
                  ["Auto Debit & SMS", "Balance is deducted from your issuer wallet, the boom barrier lifts, and an SMS alert arrives."],
                ].map(([title, desc], i) => (
                  <article key={title} className="group rounded-2xl border border-[#d9edf2] border-l-4 border-l-transparent bg-[#f7fbfc] p-5 transition-all duration-300 hover:translate-x-1 hover:border-l-[#0289ad] hover:bg-white hover:shadow-[0_10px_24px_rgba(2,99,129,0.09)]">
                    <span className="inline-block text-xs font-black tracking-[0.14em] text-[#0289ad] transition-transform duration-300 group-hover:translate-x-0.5">
                      STAGE 0{i + 1}
                    </span>
                    <h3 className="mt-2 text-base font-extrabold text-[#0C3D4C]">{title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-slate-600">{desc}</p>
                  </article>
                ))}
              </div>
            </section>

            {/* 3. How to Recharge Online + 4. Step-by-Step Process */}
            <section
              id="fastag-recharge-online"
              className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-[#07566c] p-6 text-white sm:p-10"
            >
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9de4ef]">
                Digital Top-Up Flow
              </p>
              <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                How to Recharge FASTag Online &amp; Step-by-Step Process
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-7 text-white/75">
                Online FASTag recharge lets you add funds remotely using your vehicle registration
                number and issuing bank—no cash counters, no highway queue stops, and instant
                digital reference tracking.
              </p>
              <ol
                id="fastag-process"
                className="scroll-mt-24 mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
              >
                {[
                  ["01", "Select Issuer Bank", "Pick the bank that issued your tag from the recharge form above."],
                  ["02", "Enter Vehicle Number", "Type the registration number exactly as printed on your RC (no spaces)."],
                  ["03", "Enter Top-Up Amount", "Add an amount that covers upcoming tolls plus bank minimum balance rules."],
                  ["04", "Verify & Pay", "Double-check vehicle number and issuer bank before completing payment."],
                  ["05", "Confirm With Issuer", "Save the payment reference and check your issuer wallet before travelling."],
                ].map(([num, title, text]) => (
                  <li key={num} className="rounded-2xl border border-white/12 bg-white/7 p-5">
                    <span className="text-xs font-black tracking-[0.14em] text-[#91d05a]">
                      STEP {num}
                    </span>
                    <h3 className="mt-2 text-base font-extrabold text-white">{title}</h3>
                    <p className="mt-1.5 text-xs leading-6 text-white/75">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* 5. Issuing Banks & Available Services */}
            <section
              id="fastag-banks"
              className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_30px_rgba(12,61,76,0.06)] sm:p-10"
            >
              <div className="max-w-3xl">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                  Bank Directory
                </p>
                <h2 className="mt-1.5 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                  FASTag Issuing Banks Listed on This Page
                </h2>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  The banks below match the selector shown above. Each issuing bank directly
                  controls tag issuance, KYC/KYV updates, monthly statements, security deposits,
                  replacement stickers, and account closure.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {["Axis Bank", "ICICI Bank", "IDFC FIRST", "Kotak Bank", "YES BANK"].map((bank) => (
                  <span
                    key={bank}
                    className="group inline-flex items-center gap-2 rounded-full border border-[#cfe5eb] bg-[#f7fbfc] px-4 py-2 text-sm font-bold text-[#0C3D4C] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0289ad] hover:bg-white hover:shadow-sm"
                  >
                    <Landmark size={15} className="text-[#0289ad] transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                    {bank}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-xs leading-5 text-slate-500">
                Note: Always select the exact bank logo printed on your windscreen tag or SMS
                alerts. SaveDost does not imply exclusive bank partnerships or publish bank-specific
                minimum balance fees.
              </p>
            </section>

            {/* 6. Account Details Lookup */}
            <section
              id="fastag-account-details"
              className="scroll-mt-24 overflow-hidden rounded-[28px] border border-[#d7e9ed] bg-white shadow-[0_12px_30px_rgba(12,61,76,0.06)]"
            >
              <div className="flex items-start gap-3 border-b border-[#d7e9ed] bg-[#f3f9fb] px-6 py-5 sm:px-8">
                <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                  <Search size={19} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0289ad]">
                    Account Lookup
                  </p>
                  <h2 className="mt-1 text-2xl font-extrabold text-[#0C3D4C]">
                    How to Find Your FASTag Wallet or Vehicle Account Details
                  </h2>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[660px] text-left text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
                  <thead className="bg-[#0c3d4c] text-white">
                    <tr>
                      <th scope="col" className="px-6 py-3.5 font-semibold">Detail</th>
                      <th scope="col" className="px-6 py-3.5 font-semibold">Where to Find It</th>
                      <th scope="col" className="px-6 py-3.5 font-semibold">When You Need It</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e3f0f3]">
                    {[
                      ["Vehicle Registration No. (VRN)", "RC book, number plate, or issuer app profile", "Every online FASTag recharge"],
                      ["Issuing Bank Name", "Logo printed on windscreen tag or old SMS alerts", "Selecting the right provider before paying"],
                      ["Tag ID / Barcode No.", "Printed directly on the back/bottom of the sticker", "Issuer disputes, replacement, or closure requests"],
                      ["Chassis / Engine Number", "Vehicle RC or insurance policy schedule", "New-car temporary-to-permanent VRN linking"],
                      ["Registered Mobile No.", "Phone receiving FASTag debit/credit SMS alerts", "Logging in to issuer portal to check balance"],
                    ].map(([detail, where, when]) => (
                      <tr key={detail} className="hover:bg-[#f7fbfc]">
                        <th scope="row" className="px-6 py-3.5 font-bold text-[#0C3D4C]">{detail}</th>
                        <td className="px-6 py-3.5 text-slate-600">{where}</td>
                        <td className="px-6 py-3.5 text-slate-600">{when}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 7. Recharge Amounts & Balance Management (Distinct Definitions) */}
            <section
              id="fastag-amounts"
              className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_30px_rgba(12,61,76,0.06)] sm:p-10"
            >
              <div className="max-w-3xl">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                  Avoid Balance Confusion
                </p>
                <h2 className="mt-1.5 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                  Wallet Balance vs Recharge Amount vs Toll Deduction
                </h2>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Customers often confuse these three figures when reconciling bank alerts. Keeping
                  them distinct makes tracking highway expenses straightforward:
                </p>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                <article className="rounded-2xl border border-[#d9edf2] border-l-4 border-l-transparent bg-[#f7fbfc] p-5 transition-all duration-300 hover:translate-x-1 hover:border-l-[#0289ad] hover:bg-white hover:shadow-[0_10px_24px_rgba(2,99,129,0.08)]">
                  <h3 className="text-base font-extrabold text-[#0C3D4C]">FASTag Wallet Balance</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    The total usable rupee credit currently held inside your issuing bank&apos;s
                    FASTag account (separate from any refundable security deposit held by the bank).
                  </p>
                </article>
                <article className="rounded-2xl border border-[#d9edf2] border-l-4 border-l-transparent bg-[#f7fbfc] p-5 transition-all duration-300 hover:translate-x-1 hover:border-l-[#0289ad] hover:bg-white hover:shadow-[0_10px_24px_rgba(2,99,129,0.08)]">
                  <h3 className="text-base font-extrabold text-[#0C3D4C]">Recharge Amount</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    The top-up sum you pay during a single online recharge transaction to increase
                    your wallet balance ahead of future travel.
                  </p>
                </article>
                <article className="rounded-2xl border border-[#d9edf2] border-l-4 border-l-transparent bg-[#f7fbfc] p-5 transition-all duration-300 hover:translate-x-1 hover:border-l-[#0289ad] hover:bg-white hover:shadow-[0_10px_24px_rgba(2,99,129,0.08)]">
                  <h3 className="text-base font-extrabold text-[#0C3D4C]">Toll Deduction</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    The actual plaza-specific fare debited from your wallet after your vehicle
                    crosses an electronic toll lane (based on vehicle class and single/return rules).
                  </p>
                </article>
              </div>
              <div className="mt-5 rounded-2xl border border-[#cfe5eb] bg-[#eaf7f9] p-4 text-xs leading-6 text-[#0C3D4C]">
                <strong>Illustrative example:</strong> If your wallet balance is ₹150, you add a
                recharge amount of ₹500, and then cross a plaza with a ₹115 toll deduction, your
                remaining usable wallet balance becomes ₹535.
              </div>
            </section>

            {/* 8. Minimum Balance & Low-Balance Rules (NPCI 60-min Rule) */}
            <section
              id="fastag-low-balance"
              className="scroll-mt-24 rounded-[28px] border border-amber-200 bg-amber-50/55 p-6 sm:p-10"
            >
              <div className="flex items-start gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-amber-100 text-amber-800">
                  <AlertTriangle size={21} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-amber-800">
                    Official Validation Window
                  </p>
                  <h2 className="mt-1 text-2xl font-extrabold text-[#0C3D4C]">
                    Minimum Balance, Low Balance &amp; the 60-Minute Rule
                  </h2>
                </div>
              </div>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <article className="rounded-2xl border border-amber-200/80 bg-white p-5">
                  <h3 className="text-base font-extrabold text-[#0C3D4C]">
                    Issuer Minimum / Threshold Balances
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Each issuing bank sets its own minimum threshold and refundable security deposit
                    by vehicle class. If your usable balance drops below the threshold, your tag
                    switches to Low Balance—check exact rules inside your issuing bank&apos;s app
                    rather than relying on a single figure across all banks.
                  </p>
                </article>
                <article className="rounded-2xl border border-amber-200/80 bg-white p-5">
                  <h3 className="text-base font-extrabold text-[#0C3D4C]">
                    NPCI 60-Minute / +10-Minute Validation Rule
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Under NPCI guidelines, if a tag remains blacklisted or low-balance for{" "}
                    <strong className="text-[#0C3D4C]">more than 60 minutes before</strong> a toll
                    scan and stays inactive{" "}
                    <strong className="text-[#0C3D4C]">up to 10 minutes after</strong> the read,
                    the transaction can be declined. Avoid last-second top-ups directly inside the
                    toll lane—recharge well before you reach the plaza.
                  </p>
                </article>
              </div>
            </section>

            {/* 9. Transaction History & Balance Checking */}
            <section
              id="fastag-transactions"
              className="scroll-mt-24 overflow-hidden rounded-[28px] border border-[#d7e9ed] bg-white shadow-[0_12px_30px_rgba(12,61,76,0.06)]"
            >
              <div className="border-b border-[#d7e9ed] bg-[#f3f9fb] px-6 py-5 sm:px-8">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                  Record Reconciliation
                </p>
                <h2 className="mt-1 text-2xl font-extrabold text-[#0C3D4C]">
                  FASTag Transaction History &amp; Balance Checking
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[660px] text-left text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
                  <thead className="bg-[#0c3d4c] text-white">
                    <tr>
                      <th scope="col" className="px-6 py-3.5 font-semibold">Record</th>
                      <th scope="col" className="px-6 py-3.5 font-semibold">Where to Check</th>
                      <th scope="col" className="px-6 py-3.5 font-semibold">What It Verifies</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e3f0f3]">
                    {[
                      ["Recharge Receipt", "SaveDost Recharge History", "Payment date, entered vehicle number, top-up status & reference ID"],
                      ["Live Wallet Balance", "Issuer bank app, portal, or SMS option", "Current usable credit and Active/Low/Blacklisted status"],
                      ["Toll Deduction Statement", "Issuer bank statement or debit alerts", "Plaza name, date/time, vehicle class & deducted toll amount"],
                      ["Vehicle / Tag Mapping", "Issuer account profile & RC copy", "Confirms the tag is properly linked to your current registration"],
                    ].map(([rec, where, ver]) => (
                      <tr key={rec} className="hover:bg-[#f7fbfc]">
                        <th scope="row" className="px-6 py-3.5 font-bold text-[#0C3D4C]">{rec}</th>
                        <td className="px-6 py-3.5 text-slate-600">{where}</td>
                        <td className="px-6 py-3.5 text-slate-600">{ver}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 10. Payment Methods & 11. Status Check */}
            <section className="grid gap-6 lg:grid-cols-2">
              <article
                id="fastag-payment-methods"
                className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_30px_rgba(12,61,76,0.06)] sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                    <CreditCard size={20} aria-hidden="true" />
                  </span>
                  <h2 className="text-xl font-extrabold text-[#0C3D4C]">
                    FASTag Recharge Payment Methods
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Complete your recharge using the active payment options displayed inside the
                  finUnique app or checkout screen. Supported digital methods depend on live partner
                  availability and may include UPI apps, debit/credit cards, net banking, or wallet
                  balance.
                </p>
                <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600">
                  {[
                    "Review any displayed total or applicable fee before authorising.",
                    "Do not refresh or press Back while your bank/UPI app confirms payment.",
                    "Avoid sending money to personal UPI IDs claiming to recharge FASTag.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="mt-1 shrink-0 text-[#65ae31]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article
                id="fastag-status"
                className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_30px_rgba(12,61,76,0.06)] sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                    <ReceiptText size={20} aria-hidden="true" />
                  </span>
                  <h2 className="text-xl font-extrabold text-[#0C3D4C]">
                    How to Check FASTag Recharge Status
                  </h2>
                </div>
                <div className="mt-4 space-y-3">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
                    <p className="flex items-center gap-2 text-sm font-extrabold">
                      <CheckCircle2 size={16} aria-hidden="true" /> Success
                    </p>
                    <p className="mt-1 text-xs leading-5 opacity-90">
                      Save the reference ID and verify the updated wallet balance inside your
                      issuing bank&apos;s app before heading out.
                    </p>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
                    <p className="flex items-center gap-2 text-sm font-extrabold">
                      <Clock3 size={16} aria-hidden="true" /> Pending
                    </p>
                    <p className="mt-1 text-xs leading-5 opacity-90">
                      Settlement is awaiting bank or NETC confirmation. Check Recharge History
                      again before making another payment.
                    </p>
                  </div>
                  <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-900">
                    <p className="flex items-center gap-2 text-sm font-extrabold">
                      <XCircle size={16} aria-hidden="true" /> Failed
                    </p>
                    <p className="mt-1 text-xs leading-5 opacity-90">
                      Top-up was not credited. Retain your reference ID and bank SMS so any debit
                      can be traced.
                    </p>
                  </div>
                </div>
              </article>
            </section>

            {/* 12. What to Do When Recharge Fails */}
            <section
              id="fastag-failed"
              className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_30px_rgba(12,61,76,0.06)] sm:p-10"
            >
              <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
                What to Do When a FASTag Recharge Fails
              </h2>
              <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ["Hold Second Payment", "Wait until Recharge History resolves from Pending so you avoid two separate debits."],
                  ["Check Bank Alert", "Confirm whether money actually left your bank account or the UPI request expired."],
                  ["Verify VRN & Issuer", "Inspect your receipt to confirm the registration number and bank were entered correctly."],
                  ["Share One Reference", "Escalate unresolved debits once with the transaction reference, date, and amount."],
                ].map(([title, desc], idx) => (
                  <li key={title} className="rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-4">
                    <span className="text-xs font-black text-[#0289ad]">ACTION 0{idx + 1}</span>
                    <h3 className="mt-1.5 text-sm font-extrabold text-[#0C3D4C]">{title}</h3>
                    <p className="mt-1 text-xs leading-5 text-slate-600">{desc}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* 13. Blacklisting & 14. Tag Problems */}
            <section className="grid gap-6 lg:grid-cols-2">
              <article
                id="fastag-blacklist"
                className="scroll-mt-24 rounded-[28px] border border-rose-200 bg-rose-50/45 p-6 sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-rose-100 text-rose-800">
                    <ShieldAlert size={21} aria-hidden="true" />
                  </span>
                  <h2 className="text-xl font-extrabold text-[#0C3D4C]">
                    FASTag Blacklisting &amp; Common Reasons
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  A blacklisted or hotlisted tag is treated at toll lanes like having no valid
                  FASTag—which can trigger higher non-FASTag penalties. Common causes include:
                </p>
                <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-700">
                  {[
                    "Insufficient or negative wallet balance below the bank's required threshold.",
                    "Duplicate older tag superseded under the One Vehicle, One FASTag rule.",
                    "Incomplete KYC/KYV records or mismatch with the government Vahan database.",
                    "Temporary registration number not updated to the permanent VRN on time.",
                    "Loose/unaffixed tag flagged by toll monitoring authorities.",
                  ].map((reason) => (
                    <li key={reason} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-600" />
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article
                id="fastag-tag-problems"
                className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_30px_rgba(12,61,76,0.06)] sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                    <Wrench size={20} aria-hidden="true" />
                  </span>
                  <h2 className="text-xl font-extrabold text-[#0C3D4C]">
                    How to Resolve Tag-Related Problems
                  </h2>
                </div>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
                  {[
                    "Always keep the sticker permanently affixed behind the centre windscreen—never hold a loose tag out the window.",
                    "Simplified KYV note: for private cars, jeeps, and vans, NHAI has relaxed repetitive KYV uploads; where requested, only a front image showing the number plate and affixed tag is needed (side-profile photos are no longer mandated).",
                    "Verify RC details auto-fetched from Vahan match your permanent VRN, chassis number, and vehicle class.",
                    "Avoid dark metallic tint film right over the RFID sticker, as it can block overhead reader scans.",
                  ].map((fix) => (
                    <li key={fix} className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="mt-1 shrink-0 text-[#65ae31]" aria-hidden="true" />
                      <span>{fix}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </section>

            {/* 15. Replacement, Closure & Account Management */}
            <section
              id="fastag-lifecycle"
              className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_30px_rgba(12,61,76,0.06)] sm:p-10"
            >
              <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
                FASTag Replacement, Closure &amp; Account Management
              </h2>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                <article className="rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-5">
                  <h3 className="text-base font-extrabold text-[#0C3D4C]">Selling a Vehicle</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Request tag closure through your issuing bank before handing over the vehicle,
                    so future tolls are not debited from your wallet. Remove the old sticker once
                    closed.
                  </p>
                </article>
                <article className="rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-5">
                  <h3 className="text-base font-extrabold text-[#0C3D4C]">Damaged Sticker / Glass</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    If your windscreen is replaced or the RFID sticker tears, order a replacement
                    tag linked to the same wallet/VRN through your issuing bank instead of peeling
                    and re-gluing it.
                  </p>
                </article>
                <article className="rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-5">
                  <h3 className="text-base font-extrabold text-[#0C3D4C]">Switching Issuing Banks</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Remember the One Vehicle, One FASTag rule: formally close older unused tags with
                    their respective issuers and claim any eligible balance or security deposit per
                    bank rules.
                  </p>
                </article>
              </div>
            </section>

            {/* 16. Common Toll Deduction Problems & Disputes */}
            <section
              id="fastag-disputes"
              className="scroll-mt-24 overflow-hidden rounded-[28px] border border-[#d7e9ed] bg-white shadow-[0_12px_30px_rgba(12,61,76,0.06)]"
            >
              <div className="border-b border-[#d7e9ed] bg-[#f3f9fb] px-6 py-5 sm:px-8">
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0289ad]">
                  Dispute Guide
                </p>
                <h2 className="mt-1 text-2xl font-extrabold text-[#0C3D4C]">
                  Common Toll Deduction Problems &amp; Disputes
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
                  <thead className="bg-[#0c3d4c] text-white">
                    <tr>
                      <th scope="col" className="px-6 py-3.5 font-semibold">Toll Issue</th>
                      <th scope="col" className="px-6 py-3.5 font-semibold">Evidence to Collect</th>
                      <th scope="col" className="px-6 py-3.5 font-semibold">Where to Escalate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e3f0f3]">
                    {[
                      ["Double deduction at same plaza", "Both SMS alerts, plaza name, timestamp & txn IDs", "FASTag issuing bank dispute desk"],
                      ["Wrong vehicle class fare charged", "Vehicle RC copy + toll debit receipt showing class", "FASTag issuing bank"],
                      ["Toll charged when car did not travel", "Statement entry, vehicle location/RC proof", "FASTag issuing bank (check clone/Vahan mapping)"],
                      ["Incorrect return-trip toll fare", "Entry/exit crossing times + both toll alerts", "FASTag issuing bank"],
                      ["Penalty despite recharging at plaza", "Recharge timestamp vs toll scan time (60-min rule)", "Review bank alert & official plaza receipt"],
                    ].map(([issue, ev, who]) => (
                      <tr key={issue} className="hover:bg-[#f7fbfc]">
                        <th scope="row" className="px-6 py-3.5 font-bold text-[#0C3D4C]">{issue}</th>
                        <td className="px-6 py-3.5 text-slate-600">{ev}</td>
                        <td className="px-6 py-3.5 text-slate-600">{who}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 17. Refund & Failed Transaction Information */}
            <section
              id="fastag-refunds"
              className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_30px_rgba(12,61,76,0.06)] sm:p-10"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                  <ShieldCheck size={21} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0289ad]">
                    Reversal Clarity
                  </p>
                  <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
                    FASTag Refund &amp; Failed Transaction Information
                  </h2>
                </div>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                <article className="rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-5">
                  <h3 className="text-base font-extrabold text-[#0C3D4C]">Failed Recharge Debit</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    If your bank account or wallet is debited for a Failed recharge, eligible
                    reversals return to the original payment source per applicable bank and
                    payment-network settlement cycles.
                  </p>
                </article>
                <article className="rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-5">
                  <h3 className="text-base font-extrabold text-[#0C3D4C]">Wrong Vehicle Recharge</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Top-ups already credited to another valid FASTag account are generally
                    non-reversible. Contact payment support and your issuer immediately with the
                    reference ID to review options.
                  </p>
                </article>
                <article className="rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-5">
                  <h3 className="text-base font-extrabold text-[#0C3D4C]">Closure Balance &amp; Deposit</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Remaining usable wallet balance and any refundable security deposit upon tag
                    closure are settled directly by the issuing bank per its closure terms.
                  </p>
                </article>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#d7e9ed] bg-[#f3f9fb] px-5 py-4 text-xs text-slate-600">
                <span className="flex items-center gap-2">
                  <LockKeyhole size={15} className="shrink-0 text-[#026381]" aria-hidden="true" />
                  Never share OTPs, UPI PINs, or passwords when raising a support query.
                </span>
                <div className="flex gap-2.5">
                  <Link
                    href="/refund-policy"
                    className="rounded-lg border border-[#cfe5eb] bg-white px-3.5 py-2 font-bold text-[#0C3D4C] hover:border-[#0289ad]"
                  >
                    Refund Policy
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#026381] px-3.5 py-2 font-bold text-white hover:bg-[#0C3D4C]"
                  >
                    <Headphones size={13} aria-hidden="true" />
                    Contact Support
                  </Link>
                </div>
              </div>
            </section>

            {/* 18. Tips Before Travelling */}
            <section
              id="fastag-tips"
              className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-[linear-gradient(135deg,#eaf8fb_0%,#ffffff_100%)] p-6 shadow-[0_12px_30px_rgba(12,61,76,0.06)] sm:p-10"
            >
              <div className="flex items-center gap-2.5">
                <ListChecks size={21} className="text-[#026381]" aria-hidden="true" />
                <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
                  Tips for Managing FASTag Balance Before Travelling
                </h2>
              </div>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 text-sm leading-6 text-slate-600">
                {[
                  "Check balance and Active status at least a couple of hours before departure so the 60-minute validation rule never catches you off guard.",
                  "Enable low-balance alerts or auto-recharge in your issuing bank's app if you drive on highways frequently.",
                  "Inspect the windscreen sticker before long trips—damaged, peeled, or blocked tags can slow lane passage.",
                  "Frequent private-car highway travellers can also check eligibility for NHAI's official FASTag Annual Pass via the Rajmargyatra app or NHAI website.",
                ].map((tip) => (
                  <li
                    key={tip}
                    className="flex items-start gap-2.5 rounded-xl border border-[#cfe5eb] bg-white p-4"
                  >
                    <CheckCircle2 size={16} className="mt-1 shrink-0 text-[#65ae31]" aria-hidden="true" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 19. Frequently Asked Questions */}
            <section
              id="fastag-faqs"
              className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_30px_rgba(12,61,76,0.06)] sm:p-10"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                  <CircleHelp size={21} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0289ad]">
                    Quick Answers
                  </p>
                  <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
                    FASTag Recharge FAQs (7)
                  </h2>
                </div>
              </div>
              <div className="mt-6 grid gap-3 md:grid-cols-2">
                {[
                  ["What does the 'One Vehicle, One FASTag' rule mean?", "Only one active FASTag is permitted per vehicle, and a tag cannot be used on multiple vehicles. If multiple tags are mapped to one registration number, older tags are deactivated or blacklisted."],
                  ["How does the NPCI 60-minute rule affect my recharge?", "If a tag stays blacklisted or low-balance for more than 60 minutes before a toll scan and remains inactive up to 10 minutes after read time, the plaza can decline it. Recharge well ahead of reaching a toll booth."],
                  ["Is KYV still mandatory for private cars, jeeps, and vans?", "NHAI has relaxed routine repetitive KYV uploads for private cars, jeeps, and vans; when verification is requested, side-profile photos are no longer required—only a front photo showing the number plate and affixed tag."],
                  ["Why is my security deposit not showing inside my usable toll balance?", "Issuing banks hold the security deposit separately as collateral when issuing the tag. Only your prepaid wallet balance can be used for toll deductions; deposits are settled on tag closure."],
                  ["Can I recharge my FASTag while a temporary registration number is active?", "Always check with your issuing bank and update your temporary registration to the permanent VRN on time, since un-updated tags linked to Vahan records risk being blacklisted."],
                  ["Can I use one FASTag sticker in two family cars?", "No. Moving or holding a loose unaffixed tag across vehicles violates NETC rules and can lead to monitoring, penalties, or hotlisting."],
                  ["What if my FASTag is active and funded, yet the boom barrier did not open?", "The reader may have missed a damaged or tinted sticker, or the plaza may have had a temporary network lag. Follow lane instructions and keep the receipt or SMS alert."],
                  ["How do I dispute a double toll deduction?", "Keep both SMS/statement debit alerts, the plaza name, crossing date/time, and transaction reference IDs, then raise a dispute directly with your FASTag issuing bank."],
                  ["What should I do if money left my bank on a failed FASTag recharge?", "Avoid recharging again immediately. Check Recharge History for the final status and keep your reference ID; eligible reversals return per applicable bank and payment-network settlement cycles."],
                  ["Does closing a FASTag automatically refund my remaining balance?", "Balance and refundable security deposit settlements are processed by your issuing bank after you submit a formal closure request and meet its verification terms."],
                ].slice(0, 7).map(([q, a]) => (
                  <details
                    key={q}
                    className="rounded-xl border border-[#d9edf2] bg-[#f8fbfc] px-5 py-4 transition-all duration-200 hover:border-[#0289ad]/50 hover:translate-x-0.5 open:border-[#0289ad]/60 open:bg-white open:shadow-sm"
                  >
                    <summary className="cursor-pointer text-sm font-bold leading-6 text-[#0C3D4C]">
                      {q}
                    </summary>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{a}</p>
                  </details>
                ))}
              </div>
            </section>
          </section>
        ) : (
          <ServiceInformation
            service={activeService}
            showFaq={
              !["ott", "bank-transfer", "cylinder", "cable-tv", "upi-cashpoint"].includes(
                service,
              )
            }
          />
        )}
        {service === "mobile" && (
          <div className="mt-8 space-y-8">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
                finUnique Mobile Services
              </p>
              <h2 className="mt-1 text-xl font-bold text-[#0C3D4C] sm:text-2xl">
                Instant Prepaid Recharge &amp; Postpaid Bill Payments
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#6B7280]">
                Recharge any prepaid mobile number or clear postpaid bills in seconds via Bharat Connect (BBPS) across all major Indian telecom operators.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { title: "All Major Operators", desc: "Supports Jio, Airtel, Vi (Vodafone Idea), and BSNL across all circles." },
                  { title: "Browse Best Plans", desc: "Compare data packs, unlimited calling, 5G upgrades, and validity plans." },
                  { title: "Instant Confirmation", desc: "Get real-time recharge status and digital receipts via SMS and finUnique." },
                  { title: "Safe & 24x7 Available", desc: "Pay anytime using UPI, cards, netbanking, or your finUnique wallet." },
                ].map((item) => (
                  <div key={item.title} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                    <h3 className="text-sm font-semibold text-[#0C3D4C]">{item.title}</h3>
                    <p className="mt-1.5 text-xs text-[#6B7280]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-lg font-bold text-[#0C3D4C]">Mobile Recharge FAQs</h3>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {[
                  { q: "How long does a mobile recharge take on finUnique?", a: "Most prepaid recharges and postpaid bill payments are processed instantly within seconds." },
                  { q: "Which telecom operators are supported?", a: "You can recharge Jio, Airtel, Vi, and BSNL numbers across all Indian telecom circles." },
                  { q: "What if my payment is deducted but recharge fails?", a: "In rare cases of operator timeout, the amount is automatically refunded to your original payment method or finUnique wallet." },
                  { q: "Can I pay my postpaid mobile bill here?", a: "Yes, simply switch to the Postpaid option, enter your mobile number and operator, and pay your bill." },
                  { q: "Can I recharge a number on a different operator?", a: "Yes. Select the operator currently serving the number and verify the fetched details before paying." },
                  { q: "What should I check before confirming a recharge?", a: "Review the mobile number, operator, circle, plan benefits, and validity because completed recharges may not be reversible." },
                ].map((faq) => (
                  <div key={faq.q} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                    <h4 className="text-sm font-semibold text-[#0C3D4C]">{faq.q}</h4>
                    <p className="mt-1 text-xs text-[#6B7280]">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {service === "ott" && (
          <div className="mt-8 space-y-6">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8 lg:grid lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
                  finUnique Entertainment &amp; OTT
                </p>
                <h2 className="mt-1 text-xl font-bold text-[#0C3D4C] sm:text-2xl">
                  Instant OTT Subscriptions &amp; Streaming Renewals
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-[#6B7280]">
                  Subscribe to or renew your favorite video, music, and sports streaming platforms in seconds with instant activation and exclusive finUnique offers.
                </p>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:mt-0">
                {[
                  "Netflix",
                  "Amazon Prime Video",
                  "Disney+ Hotstar",
                  "SonyLIV",
                  "ZEE5",
                  "JioCinema Premium",
                  "Spotify Premium",
                  "YouTube Premium",
                ].map((platform) => (
                  <div
                    key={platform}
                    className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm font-semibold text-[#0C3D4C]"
                  >
                    {platform}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8 lg:grid lg:grid-cols-[0.7fr_1.3fr] lg:gap-8">
              <h3 className="text-lg font-bold text-[#0C3D4C]">OTT Subscription FAQs</h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:mt-0">
                {[
                  { q: "How quickly is my OTT subscription activated?", a: "Most OTT plans and voucher codes are delivered and activated after payment confirmation; timing can depend on the platform." },
                  { q: "Can I renew an existing OTT plan?", a: "Yes, choose the supported platform and plan, then enter the account details requested before confirming." },
                  { q: "What payment methods are accepted?", a: "Available payment options are shown during checkout. Review them before confirming the renewal." },
                  { q: "Are there any cashback or bundle deals?", a: "Check the offers shown on the page and review each offer's eligibility and terms before payment." },
                  { q: "Which subscription details should I review?", a: "Verify the streaming platform, plan, account identifier, price, and validity period before continuing." },
                  { q: "What if payment succeeds but my subscription is not active?", a: "Check the transaction status and keep its reference. Contact support or the platform before paying again." },
                ].map((faq) => (
                  <div key={faq.q} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                    <h4 className="text-sm font-semibold text-[#0C3D4C]">{faq.q}</h4>
                    <p className="mt-1 text-xs text-[#6B7280]">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {service === "bank-transfer" && (
          <div className="mt-8 space-y-8">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
                finUnique Bank Transfers
              </p>
              <h2 className="mt-1 text-xl font-bold text-[#0C3D4C] sm:text-2xl">
                Fast, Secure Bank-to-Bank Transfers (IMPS, NEFT &amp; RTGS)
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#6B7280]">
                Send money directly to any Indian bank account using Account Number and IFSC code—available 24x7 with instant confirmation.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { title: "24x7 Instant IMPS", desc: "Transfer funds anytime, including weekends and bank holidays, with instant credit." },
                  { title: "NEFT & RTGS Support", desc: "Flexible transfer modes for both everyday payments and high-value settlements." },
                  { title: "IFSC & Account Check", desc: "Verify recipient bank details before sending to prevent failed or wrong transfers." },
                  { title: "Instant UTR & Receipts", desc: "Get a unique UTR reference number and downloadable receipt for every transfer." },
                ].map((item) => (
                  <div key={item.title} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                    <h3 className="text-sm font-semibold text-[#0C3D4C]">{item.title}</h3>
                    <p className="mt-1.5 text-xs text-[#6B7280]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-lg font-bold text-[#0C3D4C]">Bank Transfer FAQs</h3>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {[
                  { q: "How fast is an IMPS bank transfer?", a: "IMPS transfers are processed in real time; final credit timing can depend on the banks involved." },
                  { q: "What details do I need to send money?", a: "Enter the recipient's account number, IFSC code, and any other details requested for the transfer." },
                  { q: "Can I save frequent recipients?", a: "Use the Contact Book if available to save and verify recipients for future transfers." },
                  { q: "Where do I find my transfer reference?", a: "Completed transfers show a UTR or transaction reference in the relevant transaction history." },
                  { q: "What should I verify before confirming a transfer?", a: "Check the recipient name, account number, IFSC, amount, and transfer mode carefully." },
                  { q: "What if a transfer is pending or sent to the wrong account?", a: "Keep the UTR and contact your bank promptly. Do not retry until you confirm the status." },
                ].map((faq) => (
                  <div key={faq.q} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                    <h4 className="text-sm font-semibold text-[#0C3D4C]">{faq.q}</h4>
                    <p className="mt-1 text-xs text-[#6B7280]">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
{service === "cylinder" && (
          <div className="mx-auto mt-8 max-w-5xl space-y-6">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 text-center shadow-sm sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
                finUnique LPG Booking
              </p>
              <h2 className="mt-1 text-xl font-bold text-[#0C3D4C] sm:text-2xl">
                Book Your LPG Gas Cylinder Online in Seconds
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-sm text-[#6B7280]">
                Book Indane, Bharat Gas, or HP Gas cylinders anytime via Bharat Connect (BBPS) with instant booking confirmation and secure digital payments.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
              <div className="relative grid gap-4 [counter-reset:lpg-step]">
                {[
                  { title: "All Major LPG Providers", desc: "Supports Indane (IndianOil), Bharat Gas, and HP Gas across India." },
                  { title: "Quick Consumer Lookup", desc: "Enter your Consumer ID or registered mobile number to fetch booking details." },
                  { title: "24x7 Instant Booking", desc: "Book your refill cylinder anytime without waiting on IVRS calls." },
                  { title: "Digital Receipt & Tracking", desc: "Get instant booking reference and pay securely via UPI, cards, or wallet." },
                ].map((item) => (
                  <div key={item.title} className="relative ml-4 grid gap-2 border-l-2 border-[#d7e9ed] bg-[#F8FAFC] p-4 pl-8 sm:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] sm:items-center [counter-increment:lpg-step] before:absolute before:-left-[1.2rem] before:top-4 before:grid before:h-8 before:w-8 before:place-items-center before:rounded-full before:border-2 before:border-[#d7e9ed] before:bg-white before:text-sm before:font-bold before:text-[#026381] before:content-[counter(lpg-step)]">
                    <h3 className="text-sm font-semibold text-[#0C3D4C]">{item.title}</h3>
                    <p className="mt-1.5 text-xs text-[#6B7280]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-lg font-bold text-[#0C3D4C]">LPG Cylinder Booking FAQs</h3>
              <div className="mt-4 grid gap-3">
                {[
                  { q: "Which LPG gas providers are supported?", a: "Available LPG providers are shown on the booking form; confirm your provider before continuing." },
                  { q: "What details do I need to book a cylinder?", a: "Select your LPG provider and enter the consumer number or registered mobile details requested." },
                  { q: "Can I pay online for my LPG cylinder?", a: "Use the payment options shown during checkout and review the final amount before confirming." },
                  { q: "How will I know my booking is confirmed?", a: "Check for the booking confirmation and save the booking or transaction reference." },
                  { q: "Can I book a cylinder at any time?", a: "Booking availability depends on the LPG provider and its service schedule; check the status shown during the request." },
                  { q: "What if my payment is deducted but the booking is pending?", a: "Check the transaction history and keep the reference. Contact support before submitting another payment." },
                ].map((faq) => (
                  <div key={faq.q} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                    <h4 className="text-sm font-semibold text-[#0C3D4C]">{faq.q}</h4>
                    <p className="mt-1 text-xs text-[#6B7280]">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}
      </section>
    </main>
  );
}
