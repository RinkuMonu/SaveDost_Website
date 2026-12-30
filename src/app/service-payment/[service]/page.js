import { buildApprovedPageMetadata } from "../../../../components/SEO/approvedPageSeo";
import Link from "next/link";
import { redirect } from "next/navigation";
import PaymentServiceNavigation from "../../../../components/payments/PaymentServiceNavigation";
import ServiceProviderSelector from "../../../../components/ServiceProviderSelector";
import ServicePaymentForm from "../../../../components/payments/ServicePaymentForm";
import MobileRechargeForm from "../../../../components/payments/MobileRechargeForm";
import DthRechargeForm from "../../../../components/payments/DthRechargeForm";
import ServiceInformation from "../../../../components/payments/ServiceInformation";
import RecurringMandateExperience from "../../../../components/recurring-mandates/RecurringMandateExperience";
import UpiQrExperience from "../../../../components/upi-qr/UpiQrExperience";
import BankTransferExperience from "../../../../components/bank-transfer/BankTransferExperience";
import UpiCashpointExperience from "../../../../components/upi-cashpoint/UpiCashpointExperience";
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
import BusBookingGuide from "../../../../components/travel-bus/BusBookingGuide";
import BusServiceInformation from "../../../../components/travel-bus/BusServiceInformation";
import TrainBookingGuide from "../../../../components/travel-train/TrainBookingGuide";
import TrainServiceInformation from "../../../../components/travel-train/TrainServiceInformation";
import FlightBookingGuide from "../../../../components/travel-flight/FlightBookingGuide";
import FlightServiceInformation from "../../../../components/travel-flight/FlightServiceInformation";
import HotelBookingGuide from "../../../../components/travel-hotel/HotelBookingGuide";
import HotelServiceInformation from "../../../../components/travel-hotel/HotelServiceInformation";
import MobileRechargeSectionGuide from "../../../../components/utility-guides/MobileRechargeSectionGuide";
import DthRechargeSectionGuide from "../../../../components/utility-guides/DthRechargeSectionGuide";
import FastagRechargeSectionGuide from "../../../../components/utility-guides/FastagRechargeSectionGuide";
import ElectricityBillSectionGuide from "../../../../components/utility-guides/ElectricityBillSectionGuide";
import WaterBillSectionGuide from "../../../../components/utility-guides/WaterBillSectionGuide";
import PipedGasSectionGuide from "../../../../components/utility-guides/PipedGasSectionGuide";
import BroadbandSectionGuide from "../../../../components/utility-guides/BroadbandSectionGuide";
import LpgCylinderSectionGuide from "../../../../components/utility-guides/LpgCylinderSectionGuide";
import OttSubscriptionSectionGuide from "../../../../components/utility-guides/OttSubscriptionSectionGuide";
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
    return buildApprovedPageMetadata("/service-payment/" + service, {
      title: "DTH Recharge Overview & Online Payment",
      description:
        "Recharge a DTH account using its subscriber ID, review available operator choices, track transaction status, and find plan and troubleshooting guides.",
    });
  }
  if (service === "fastag") {
    return buildApprovedPageMetadata("/service-payment/" + service, {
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
    });
  }
  return buildApprovedPageMetadata("/service-payment/" + service);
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
        {service === "bus-booking" ? (
          <BusBookingGuide />
        ) : service === "train-booking" ? (
          <TrainBookingGuide />
        ) : service === "flight-booking" ? (
          <FlightBookingGuide />
        ) : service === "hotel-booking" ? (
          <HotelBookingGuide />
        ) : null}
        <ServiceProviderSelector service={service} />
        <ServiceOffers
          serviceSlug={activeService.slug}
          serviceName={activeService.label || activeService.title}
        />
        {service === "mobile" ? (
          <MobileRechargeSectionGuide />
        ) : service === "dth" ? (
          <DthRechargeSectionGuide />
        ) : service === "fastag" ? (
          <FastagRechargeSectionGuide />
        ) : service === "electricity" ? (
          <ElectricityBillSectionGuide />
        ) : service === "water" ? (
          <WaterBillSectionGuide />
        ) : service === "piped-gas" ? (
          <PipedGasSectionGuide />
        ) : service === "broadband" ? (
          <BroadbandSectionGuide />
        ) : service === "cylinder" ? (
          <LpgCylinderSectionGuide />
        ) : service === "ott" ? (
          <OttSubscriptionSectionGuide />
        ) : (
          <>
            {activeService.slug === "upi-cashpoint" ? (
              <UpiCashpointExperience />
            ) : activeService.slug === "bank-transfer" ? (
              <BankTransferExperience />
            ) : activeService.slug === "upi-qr" ? (
              <UpiQrExperience />
            ) : ["upi-autopay", "enach", "e-nach", "upi-autopay-enach"].includes(activeService.slug) ? (
              <RecurringMandateExperience serviceSlug={activeService.slug} />
            ) : service === "hotel-booking" ? (
              <HotelServiceInformation service={activeService} />
            ) : service === "flight-booking" ? (
              <FlightServiceInformation service={activeService} />
            ) : service === "train-booking" ? (
              <TrainServiceInformation service={activeService} />
            ) : service === "bus-booking" ? (
              <BusServiceInformation service={activeService} />
            ) : (
              <ServiceInformation service={activeService} />
            )}
          </>
        )}
      </section>
    </main>
  );
}
