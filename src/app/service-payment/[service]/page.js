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
import {
  BadgeIndianRupee,
  CarFront,
  CircleEllipsis,
  Droplets,
  Fuel,
  Gift,
  Hotel,
  Landmark,
  Lightbulb,
  PlaneTakeoff,
  Router,
  SatelliteDish,
  ShieldCheck,
  Smartphone,
  TrainFront,
  BusFront,
  Tv,
  Wallet,
  ScanLine,
  BadgeCheck,
  Coins,
  Repeat2,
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
        <ServiceInformation service={activeService} />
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
          <div className="mt-8 space-y-8">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
                finUnique Entertainment &amp; OTT
              </p>
              <h2 className="mt-1 text-xl font-bold text-[#0C3D4C] sm:text-2xl">
                Instant OTT Subscriptions &amp; Streaming Renewals
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#6B7280]">
                Subscribe to or renew your favorite video, music, and sports streaming platforms in seconds with instant activation and exclusive finUnique offers.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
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

            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-lg font-bold text-[#0C3D4C]">OTT Subscription FAQs</h3>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {[
                  { q: "How quickly is my OTT subscription activated?", a: "Most OTT plans and voucher codes are delivered and activated instantly after payment confirmation." },
                  { q: "Can I renew an existing OTT plan?", a: "Yes, enter your registered mobile number or email, choose your plan, and renew without losing your watchlist." },
                  { q: "What payment methods are accepted?", a: "You can pay using UPI, debit/credit cards, netbanking, or your finUnique wallet." },
                  { q: "Are there any cashback or bundle deals?", a: "Check the Offers & Deals section above for eligible first-time user discounts and bank promotions." },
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
                  { q: "How fast is an IMPS bank transfer?", a: "IMPS transfers are processed in real time and credited within seconds, 24x7." },
                  { q: "What details do I need to send money?", a: "You only need the recipient's bank account number, IFSC code, and account holder name." },
                  { q: "Can I save frequent recipients?", a: "Yes, use the finUnique Contact Book to save and verify recipients for one-tap repeat transfers." },
                  { q: "Where do I find my transfer reference?", a: "Every completed transfer generates a UTR number and digital receipt in your transaction history." },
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
          <div className="mt-8 space-y-8">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
                finUnique LPG Booking
              </p>
              <h2 className="mt-1 text-xl font-bold text-[#0C3D4C] sm:text-2xl">
                Book Your LPG Gas Cylinder Online in Seconds
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#6B7280]">
                Book Indane, Bharat Gas, or HP Gas cylinders anytime via Bharat Connect (BBPS) with instant booking confirmation and secure digital payments.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { title: "All Major LPG Providers", desc: "Supports Indane (IndianOil), Bharat Gas, and HP Gas across India." },
                  { title: "Quick Consumer Lookup", desc: "Enter your Consumer ID or registered mobile number to fetch booking details." },
                  { title: "24x7 Instant Booking", desc: "Book your refill cylinder anytime without waiting on IVRS calls." },
                  { title: "Digital Receipt & Tracking", desc: "Get instant booking reference and pay securely via UPI, cards, or wallet." },
                ].map((item) => (
                  <div key={item.title} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                    <h3 className="text-sm font-semibold text-[#0C3D4C]">{item.title}</h3>
                    <p className="mt-1.5 text-xs text-[#6B7280]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-lg font-bold text-[#0C3D4C]">LPG Cylinder Booking FAQs</h3>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {[
                  { q: "Which LPG gas providers are supported?", a: "You can book refills for Indane, Bharat Gas, and HP Gas on finUnique." },
                  { q: "What details do I need to book a cylinder?", a: "Select your LPG provider and enter your 10-digit registered mobile number or Consumer ID." },
                  { q: "Can I pay online for my LPG cylinder?", a: "Yes, pay securely using UPI, debit/credit cards, netbanking, or your finUnique wallet." },
                  { q: "How will I know my booking is confirmed?", a: "You receive an instant booking confirmation and digital receipt on finUnique and SMS." },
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
        {service === "piped-gas" && (
          <div className="mt-8 space-y-8">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
                finUnique Piped Gas Payments
              </p>
              <h2 className="mt-1 text-xl font-bold text-[#0C3D4C] sm:text-2xl">
                Pay Your Piped Gas (PNG) Bill Online in Seconds
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#6B7280]">
                Fetch and pay your monthly piped natural gas bill via Bharat Connect (BBPS) across leading city gas distributors in India.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { title: "All Major Gas Providers", desc: "Supports IGL, Mahanagar Gas (MGL), Adani Total Gas, Gujarat Gas, and more." },
                  { title: "Instant Bill Fetch", desc: "Enter your Consumer Number to view the exact due amount and due date." },
                  { title: "24x7 Safe Checkout", desc: "Pay anytime using UPI, debit/credit cards, netbanking, or finUnique wallet." },
                  { title: "Digital BBPS Receipt", desc: "Receive instant payment confirmation and downloadable receipts for your records." },
                ].map((item) => (
                  <div key={item.title} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                    <h3 className="text-sm font-semibold text-[#0C3D4C]">{item.title}</h3>
                    <p className="mt-1.5 text-xs text-[#6B7280]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-lg font-bold text-[#0C3D4C]">Piped Gas Bill FAQs</h3>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {[
                  { q: "Which piped gas providers are supported?", a: "You can pay bills for Indraprastha Gas (IGL), Mahanagar Gas (MGL), Adani Total Gas, Gujarat Gas, and other BBPS-listed distributors." },
                  { q: "How do I fetch my piped gas bill?", a: "Select your gas provider, enter your Consumer Number and mobile number, and click Fetch Bill." },
                  { q: "How long does it take for the payment to reflect?", a: "Payments via Bharat Connect (BBPS) are confirmed instantly and updated with your gas provider." },
                  { q: "Can I download a payment receipt?", a: "Yes, a digital receipt with transaction reference is generated immediately after payment." },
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
