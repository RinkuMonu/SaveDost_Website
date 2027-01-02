import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import BusBookingExtraGuide from "./BusBookingExtraGuide";
import {
  AlertTriangle,
  BadgeCheck,
  BusFront,
  CalendarClock,
  CheckCircle2,
  Clock3,
  CreditCard,
  Headphones,
  Hotel,
  Info,
  Luggage,
  MapPin,
  Plane,
  RefreshCcw,
  ShieldCheck,
  TicketCheck,
  TrainFront,
  XCircle,
} from "lucide-react";

const iconMap = {
  alert: AlertTriangle,
  badge: BadgeCheck,
  bus: BusFront,
  calendar: CalendarClock,
  check: CheckCircle2,
  clock: Clock3,
  card: CreditCard,
  headset: Headphones,
  hotel: Hotel,
  info: Info,
  luggage: Luggage,
  pin: MapPin,
  plane: Plane,
  refresh: RefreshCcw,
  shield: ShieldCheck,
  ticket: TicketCheck,
  train: TrainFront,
};

const guides = {
  "bus-booking": {
    label: "Bus Booking",
    eyebrow: "Intercity Road Travel Guide",
    title: "Plan a smooth, comfortable intercity bus journey",
    description:
      "Bus booking connects you with private and regional operators across AC Sleeper, AC Seater, Volvo, and Non-AC routes. Compare departure timings, boarding landmarks, seat layouts, duration, and cancellation slabs before confirming your seat.",
    howItWorks:
      "When you search a city pair and date, available bus operators display departure/arrival windows, live seat layouts (lower/upper sleepers or reclining seats), pickup points, and total fares. After passenger entry and secure payment, your booking confirmation generates an m-ticket reference to show while boarding.",
    image: "/booking/real-banners/buses.jpg",
    accentImage: "/booking/bus1.png",
    alt: "Real photograph of an intercity luxury bus journey",
    categories: ["AC Sleeper", "AC Seater", "Non-AC Seater", "Volvo / Luxury", "Overnight Routes"],
    benefitsHeading: "Key features & benefits of booking buses online",
    benefits: [
      {
        icon: "bus",
        title: "Seat-map visibility",
        text: "Pick preferred lower/upper sleeper berths, window seats, or front rows before entering passenger details.",
      },
      {
        icon: "pin",
        title: "Clear pickup & drop points",
        text: "Check exact boarding landmarks, departure times, and drop-off points inside both cities.",
      },
      {
        icon: "luggage",
        title: "Amenity transparency",
        text: "Review operator listings for AC, blankets, charging points, rest stops, and luggage policies.",
      },
      {
        icon: "ticket",
        title: "Paperless m-ticket access",
        text: "Keep your booking reference and downloaded ticket PDF handy—no counter queues needed.",
      },
    ],
    stepsHeading: "Step-by-step bus booking guide",
    steps: [
      {
        title: "Enter route & travel date",
        text: "Choose your departure city, destination city, and preferred journey date to view available services.",
      },
      {
        title: "Filter buses & compare timings",
        text: "Review departure/arrival times, journey duration, coach type (AC Sleeper/Seater), and total fare.",
      },
      {
        title: "Select seats & pickup point",
        text: "Choose available seats on the layout, pick the nearest boarding point, and confirm the drop location.",
      },
      {
        title: "Enter passenger details",
        text: "Type passenger name(s), age, gender, and active mobile number/email for boarding alerts.",
      },
      {
        title: "Pay & save m-ticket",
        text: "Review the final fare summary and cancellation policy, complete payment, and save your ticket reference.",
      },
    ],
    comparison: {
      heading: "Compare bus seat & coach types",
      subheading: "Pick the coach style that matches your trip length, comfort need, and budget.",
      columns: ["AC Sleeper", "AC Seater / Volvo", "Non-AC Seater"],
      rows: [
        { feature: "Best journey duration", values: ["Overnight / 6+ hours", "Intercity 3–8 hours", "Short regional hops"] },
        { feature: "Sleeping comfort", values: ["Full flat berth (upper/lower)", "Reclining push-back seat", "Standard fixed/semi-recline seat"] },
        { feature: "Climate control", values: ["Air-conditioned", "Air-conditioned", "Ventilation / windows"] },
        { feature: "Typical luggage space", values: ["Under-carriage hold + small bag", "Under-carriage hold + overhead rack", "Overhead rack / personal bag"] },
      ],
    },
    tipsTitle: "Boarding, luggage & overnight bus travel tips",
    tips: [
      "Reach your exact boarding landmark 15–30 minutes before scheduled departure—intercity operators rarely wait for late arrivals.",
      "Lower sleeper berths suit senior citizens and passengers carrying heavier bags; upper berths offer quieter airflow away from aisle foot traffic.",
      "Carry a light jacket or shawl on overnight AC buses, as cabin temperatures can drop significantly after midnight.",
      "Keep valuables, chargers, medicines, and ID proofs in a small daypack near your seat rather than inside under-bus cargo holds.",
      "Save the operator's boarding SMS/helpline number so you can track pickup-point adjustments during city traffic.",
      "Inspect cancellation refund slabs carefully—deductions rise sharply within the final 6–12 hours prior to departure.",
    ],
    importantTitle: "Important bus booking & status information",
    importantNotes: [
      "Carry an original valid government photo ID (Aadhaar, Driving Licence, Voter ID, or Passport) matching the primary passenger name.",
      "If payment completes but your ticket status shows Pending, avoid rebooking immediately—wait for confirmation or check booking records.",
      "Operator delays, highway diversions, rest-stop durations, and vehicle substitutions are managed directly by the bus operator.",
    ],
    faqsTitle: "Bus booking FAQs",
    faqs: [
      ["Do I need a printed bus ticket to board?", "Most operators accept an m-ticket (SMS/app/PDF) alongside a valid original government photo ID, though saving an offline PDF copy helps in weak-signal areas."],
      ["Can I change my boarding point after booking?", "Some operators permit pickup-point changes within the same city well before departure through support—always verify before assuming a change."],
      ["What is the difference between Upper and Lower sleeper berths?", "Lower berths sit closer to the floor with easier step access (preferred by seniors), while upper berths require climbing a short ladder but stay quieter overnight."],
      ["How much luggage can I carry on an intercity bus?", "Reasonable personal suitcases and backpacks are normally included; oversized commercial parcels may be declined or charged extra by the operator."],
      ["Are ladies-only seats protected when choosing seats?", "Seat-gender restrictions depend on the operator's live seat map; seats adjacent to a reserved female seat may be restricted to female passengers."],
      ["Do overnight buses stop for dinner and washroom breaks?", "Most long-distance operators schedule designated highway rest stops, though stop frequency and duration vary by route and operator."],
      ["What happens if a bus is delayed or cancelled by the operator?", "Keep your booking reference and contact support/the operator immediately. Eligible refunds or re-accommodations follow operator policy."],
      ["How are bus cancellation refunds calculated?", "Refund percentages depend on the operator's slab relative to hours remaining before departure—earlier cancellations retain a larger refund."],
      ["What if my bus payment succeeded but no ticket arrived?", "Avoid paying a second time right away. Save the transaction reference ID, check your bookings/email/SMS spam folder, and contact support if unresolved."],
    ],
  },

  "train-booking": {
    label: "Train Booking",
    eyebrow: "Indian Rail Journey Guide",
    title: "Prepare for a clear, stress-free train booking",
    description:
      "Search available rail routes by station and travel date, compare Sleeper and AC coach classes, add up to 6 passengers, download Ticket PDFs, and check PNR status from a single workflow.",
    howItWorks:
      "Enter origin and destination stations with your journey date to review running trains and available coach classes. After selecting a class and completing passenger details (name, age, gender), confirm the displayed fare breakdown including any applicable service charges. Manage active trips, download PDFs, check PNR status, or submit cancellations inside My bookings.",
    image: "/booking/real-banners/trains.jpg",
    accentImage: "/booking/train1.png",
    alt: "Real photograph of Indian rail train travel",
    categories: ["Sleeper (SL)", "AC 3 Tier (3A)", "AC 2 Tier (2A)", "AC First (1A)", "Chair Car (CC)"],
    benefitsHeading: "Key features & benefits of online train booking",
    benefits: [
      {
        icon: "train",
        title: "Class & fare comparison",
        text: "Review availability and fares across Sleeper, 3A, 2A, 1A, and Chair Car options before choosing.",
      },
      {
        icon: "badge",
        title: "Up to 6 passengers",
        text: "Add family or group travellers cleanly on a single reservation with name, age, and gender fields.",
      },
      {
        icon: "ticket",
        title: "PNR lookup & Ticket PDF",
        text: "Track live PNR confirmation status and download offline Ticket PDFs inside My bookings.",
      },
      {
        icon: "refresh",
        title: "Transparent cancellation preview",
        text: "Review estimated refund slabs based on hours left before departure prior to confirming cancellation.",
      },
    ],
    stepsHeading: "Step-by-step train booking guide",
    steps: [
      {
        title: "Pick stations & travel date",
        text: "Choose different departure and arrival station codes (for example, NDLS vs NZM) and select your journey date.",
      },
      {
        title: "Select train & coach class",
        text: "Review train schedule, route, and compare fares/availability across available coach classes.",
      },
      {
        title: "Add passenger details",
        text: "Enter each traveller's name, age, and gender matching their government photo ID (up to 6 passengers).",
      },
      {
        title: "Review fare & complete payment",
        text: "Verify route, travel date, class, and payable total (fare + applicable service fee) before checkout.",
      },
      {
        title: "Save PNR & Ticket PDF",
        text: "Open My bookings to download your Ticket PDF and re-check PNR status after final chart preparation.",
      },
    ],
    tipsTitle: "PNR status, RAC/WL & station preparation tips",
    tips: [
      "Double-check station codes in major cities (e.g. NDLS, NZM, DLI, ANVT in Delhi or CSMT, LTT, BDTS in Mumbai) so you reach the correct terminal.",
      "Carry an original valid government photo ID (Aadhaar, PAN, Voter ID, Passport, or DL) for all reserved train journeys.",
      "Watch your PNR after final chart preparation—RAC (shared sitting berth) and waitlisted bookings frequently shift before departure.",
      "Arrive at the station at least 20–30 minutes early to verify platform numbers and walk calmly to your coach position.",
      "Keep your Ticket PDF downloaded offline on your phone to avoid scrambling on slow station mobile networks.",
      "Review cancellation windows well ahead of travel—refund percentages drop sharply inside 48 hours and 24 hours before departure.",
    ],
    importantTitle: "Important rail booking & refund notes",
    importantNotes: [
      "CNF means confirmed berth/seat; RAC lets you board with a shared seat; WL means waitlisted pending cancellations.",
      "Do not submit another booking immediately if confirmation shows Pending—check My bookings and your transaction status first.",
      "Refund percentages shown during cancellation depend on hours remaining before scheduled departure and active service rules.",
      "Keep payment credentials private: never share an OTP, password or payment credential with another person.",
    ],
    faqsTitle: "Train booking FAQs",
    faqs: [
      ["How do I check my PNR status after booking?", "Switch to the My bookings tab above and enter your PNR or booking reference inside Check PNR status."],
      ["What is the difference between CNF, RAC, and WL?", "CNF confirms a full berth/seat. RAC (Reservation Against Cancellation) permits boarding with a shared seat and may upgrade to a full berth. WL (Waitlist) awaits cancellations to confirm."],
      ["Can I download my train ticket as a PDF?", "Yes. Open My bookings and click Ticket PDF next to any recorded booking to save an offline copy."],
      ["How many passengers can I add on one booking?", "You can add up to 6 passengers on a single reservation inside the Passenger details section."],
      ["How are train cancellation refunds calculated?", "Refund percentages depend on hours remaining before scheduled departure (greater than 48 hrs, 24–48 hrs, or under 24 hrs) under active service rules—always check the estimate shown before confirming."],
      ["What ID proof should passengers carry on the train?", "Carry an original valid government photo ID such as Aadhaar, PAN, Driving Licence, Voter ID, or Passport matching the booked passenger name."],
      ["Should I check platform numbers again after reaching the station?", "Yes. Platform assignments can change closer to arrival—always confirm on electronic display boards or station announcements."],
      ["What is the difference between AC 3 Tier (3A) and AC 2 Tier (2A)?", "3A has 8 berths per bay (including a middle berth), while 2A has 6 berths per bay with curtains and noticeably more headroom and privacy."],
      ["What if my payment went through but booking status shows Pending?", "Avoid booking the same ticket twice immediately. Wait for confirmation inside My bookings or contact support with your transaction reference ID."],
    ],
  },

  "flight-booking": {
    label: "Flight Booking",
    eyebrow: "Domestic & International Air Travel Guide",
    title: "Check every fare, baggage & ID detail before take-off",
    description:
      "Compare domestic and international flight options by airline, departure window, duration, stops, fare class, and baggage limits. Reviewing passport/ID name spelling and fare flexibility before payment prevents costly airport surprises.",
    howItWorks:
      "Enter your origin and destination airports, departure/return dates, and passenger count to view available itineraries. Compare direct versus connecting flights, check cabin and check-in baggage rules by fare type, enter passenger names strictly matching official IDs, and complete secure checkout to receive your PNR and e-ticket.",
    image: "/booking/real-banners/flights.jpg",
    accentImage: "/booking/air1.png",
    alt: "Real photograph of an airplane flight journey",
    categories: ["Economy", "Premium Economy", "Business Class", "Domestic", "International"],
    benefitsHeading: "Key features & benefits of comparing flights online",
    benefits: [
      {
        icon: "plane",
        title: "Non-stop & connecting clarity",
        text: "Compare total travel time, layover airports, and airline schedules side by side before choosing.",
      },
      {
        icon: "luggage",
        title: "Fare & baggage visibility",
        text: "Inspect cabin weight, check-in baggage allowance, seat charges, and meal inclusions upfront.",
      },
      {
        icon: "shield",
        title: "Change-rule awareness",
        text: "Review Saver vs Flexi cancellation and rescheduling penalties before locking non-refundable tickets.",
      },
      {
        icon: "ticket",
        title: "Digital e-ticket & PNR",
        text: "Receive confirmation details to use for airline web check-in and mobile boarding passes.",
      },
    ],
    stepsHeading: "Step-by-step flight booking guide",
    steps: [
      {
        title: "Choose airports, dates & travellers",
        text: "Verify city airport codes (e.g. DEL, BOM, BLR, HYD), one-way or round-trip dates, and adult/child/infant counts.",
      },
      {
        title: "Compare itineraries & layovers",
        text: "Review departure/arrival times, stops, total duration, and terminal details if booking connections.",
      },
      {
        title: "Inspect fare rules & baggage",
        text: "Check cabin/check-in baggage weight, meal inclusion, and date-change/cancellation fees for that fare.",
      },
      {
        title: "Enter exact ID-matched names",
        text: "Type First and Last Name strictly matching Aadhaar (domestic) or Passport (international) without nicknames.",
      },
      {
        title: "Confirm payment & web check-in",
        text: "Review the total fare and taxes, complete payment, save your PNR, and complete web check-in 24–48 hrs before departure.",
      },
    ],
    comparison: {
      heading: "Compare common airline fare types",
      subheading: "Ultra-low headline fares often charge extra for check-in bags, seats, and date changes.",
      columns: ["Saver / Basic Fare", "Flexi / Standard", "Business Class"],
      rows: [
        { feature: "Cabin baggage", values: ["Standard (often 7 kg)", "Standard (often 7 kg)", "Higher allowance"] },
        { feature: "Check-in baggage", values: ["Limited or paid add-on", "Included (per airline)", "Generous allowance"] },
        { feature: "Date-change / cancel fee", values: ["Highest penalty", "Lower / discounted fee", "Most flexible"] },
        { feature: "Seat & meal selection", values: ["Usually paid extra", "Often partially bundled", "Priority seat + meals"] },
      ],
    },
    tipsTitle: "Web check-in, baggage & airport travel tips",
    tips: [
      "Keep power banks, laptops, loose lithium batteries, and fragile electronics strictly inside cabin baggage—never in checked suitcases.",
      "Arrive roughly 2 hours before domestic departures and 3 hours before international flights for bag drop, security, and immigration.",
      "Complete airline web check-in 24–48 hours before departure to generate your digital boarding pass and confirm seats.",
      "On separate-ticket self-transfers, keep generous layover buffer for delays, baggage re-check, and terminal transfers.",
      "Check international passport validity—most countries require at least 6 months remaining beyond your return date plus any required visa.",
      "Liquids, gels, and aerosols in cabin baggage on international/strict checkpoints must stay within 100 ml per container in a clear resealable bag.",
    ],
    importantTitle: "Important flight booking & fare notices",
    importantNotes: [
      "Dynamic airline fares can shift quickly as lower fare buckets sell out—always check the final total before confirming payment.",
      "Full ticket transfers to another person are generally prohibited; even minor name-spelling fixes may carry airline fees.",
      "If payment completes with a Pending ticket status, wait for airline/PNR confirmation before purchasing a duplicate ticket.",
    ],
    faqsTitle: "Flight booking FAQs",
    faqs: [
      ["What ID is required for domestic vs international flights?", "Domestic flights require an original valid government photo ID matching the ticket name; international flights require a valid passport (typically 6+ months validity) plus applicable visas."],
      ["Are cabin and check-in baggage weights the same on every airline?", "No. Allowances vary by airline, route, and fare bucket—always inspect the baggage details shown for your selected itinerary before paying."],
      ["What if I accidentally misspelled a passenger's name?", "Contact support or the airline immediately with your PNR. Minor spelling corrections may be allowed for a fee, whereas changing the passenger completely is normally not permitted."],
      ["Why do flight fares change between searches?", "Airlines use dynamic inventory pricing; as lower-priced seat buckets fill up or travel demand rises, live fares update automatically."],
      ["Can I carry liquids or power banks in cabin baggage?", "Power banks and lithium batteries must go ONLY in cabin bags. Liquids on international/strict checkpoints are limited to 100 ml containers inside a transparent resealable bag."],
      ["When does airline web check-in open?", "Most airlines open web check-in 24 to 48 hours before scheduled departure—complete it early to obtain your boarding pass and review seat options."],
      ["What is the difference between a Direct flight and a Non-Stop flight?", "A non-stop flight travels straight to your destination without landing, whereas a direct flight keeps one flight number but may stop briefly en route."],
      ["What if my flight is delayed or rescheduled by the airline?", "Watch SMS/email updates from the airline, keep your PNR ready, and contact support or the airline desk for eligible rebooking or refund options."],
      ["What if payment is debited but my flight status shows Pending?", "Do not book a duplicate ticket right away. Wait for confirmation or check booking history—unresolved failed debits follow provider refund timelines."],
    ],
  },

  "hotel-booking": {
    label: "Hotel Booking",
    eyebrow: "Stays & Accommodation Guide",
    title: "Choose a verified stay that fits your trip & policy",
    description:
      "Search hotels, business stays, family rooms, and resorts by city and stay dates. Comparing neighbourhood location, meal plans (EP/CP/MAP/AP), taxes, check-in ID rules, and free-cancellation deadlines helps you book with zero reception surprises.",
    howItWorks:
      "Enter your destination city, check-in and check-out dates, rooms, and guest counts (adults/children) to browse available properties. Compare room categories, meal inclusions, cancellation deadlines, and final tax-inclusive rates before entering the primary guest's name and confirming payment to receive your hotel booking voucher.",
    image: "/booking/real-banners/hotel-exterior.jpg",
    accentImage: "/booking/hotel1.png",
    alt: "Real photograph of comfortable hotel accommodation",
    categories: ["Budget Room", "Deluxe Room", "Family Suite", "Business Hotel", "Resort / Leisure"],
    benefitsHeading: "Key features & benefits of booking hotels online",
    benefits: [
      {
        icon: "hotel",
        title: "Room & amenity clarity",
        text: "Compare bed types, AC, Wi-Fi, parking, lift access, and family occupancy rules before selecting.",
      },
      {
        icon: "pin",
        title: "Location & landmark checks",
        text: "Pick properties near airports, railway stations, business hubs, or sightseeing zones to save commute time.",
      },
      {
        icon: "card",
        title: "Tax & meal-plan visibility",
        text: "Understand EP/CP/MAP/AP meal inclusions plus GST or property charges shown at checkout.",
      },
      {
        icon: "calendar",
        title: "Cancellation-cutoff clarity",
        text: "Verify whether your chosen room offers free cancellation or carries a non-refundable discount.",
      },
    ],
    stepsHeading: "Step-by-step hotel booking guide",
    steps: [
      {
        title: "Enter city, dates & guests",
        text: "Verify exact check-in and check-out dates, number of rooms, adults, and children's ages.",
      },
      {
        title: "Compare location & room photos",
        text: "Review distance from transit hubs, guest amenities, bed configuration, and meal plan code (EP/CP/MAP/AP).",
      },
      {
        title: "Read stay & cancellation rules",
        text: "Check check-in/out hours, local ID / couple policy, pet rules, and exact free-cancellation deadline.",
      },
      {
        title: "Enter primary guest details",
        text: "Provide the main guest's full name matching their photo ID along with active phone number and email.",
      },
      {
        title: "Confirm & save hotel voucher",
        text: "Review the tax-inclusive total, complete payment, and keep the voucher PDF & property phone number handy.",
      },
    ],
    tipsTitle: "Check-in, taxes & smooth stay-policy tips",
    tips: [
      "Standard check-in is commonly 12:00 PM–2:00 PM and check-out 10:00 AM–12:00 PM; notify the property in advance for late-night arrivals.",
      "Every adult guest must carry original valid government photo ID (Aadhaar, Driving Licence, Voter ID, or Passport); verify local-ID rules before booking.",
      "Review GST, resort fees, security deposits, and extra-bed/child charges upfront so check-in settlement matches your expectations.",
      "Save your hotel voucher PDF and front-desk phone number offline—essential when arriving late or navigating unfamiliar streets.",
      "Compare refundable vs non-refundable rates carefully; saving slightly on a strict rate can cost more if plans shift.",
      "For business trips, check whether the property issues GST invoices and share your company GSTIN at check-in or during booking where supported.",
    ],
    importantTitle: "Important hotel booking & cancellation notices",
    importantNotes: [
      "Most properties charge extra for early check-in, late check-out, or additional adult/extra-mattress occupancy.",
      "Always verify the exact free-cancellation date and cutoff time (IST) shown on your chosen room before confirming.",
      "If payment succeeded while voucher confirmation shows Pending, avoid booking the room twice—contact support with your reference ID.",
    ],
    faqsTitle: "Hotel booking FAQs",
    faqs: [
      ["What ID proof is required at hotel check-in?", "Properties require original valid government photo ID (Aadhaar, Driving Licence, Voter ID, or Passport) for every adult guest checking in."],
      ["Are meals automatically included in hotel room rates?", "Not always—check the meal-plan code: EP (Room Only), CP (Breakfast), MAP (Breakfast + Dinner), or AP (All Meals)."],
      ["Can I request early check-in or late check-out?", "Yes, call the property after receiving your voucher—approval depends on live room occupancy and may carry an extra fee."],
      ["What does 'Free Cancellation' mean on a room?", "It allows cancelling without penalty up to the stated cutoff date and time; cancellations after that deadline may forfeit one night or the full stay amount."],
      ["Are local IDs and unmarried couples accepted at every hotel?", "No—policies vary by property and city regulations. Always review the property's guest/house rules before confirming."],
      ["Can I get a GST invoice for my business hotel stay?", "Check whether the selected property supports GST billing and provide your company GSTIN details as requested during booking or at check-in."],
      ["Do hotels charge extra for children or an extra bed?", "Child-stay age limits and extra-mattress charges vary by hotel and room category—enter accurate guest ages when searching."],
      ["What if I reach the hotel late at night?", "Share your estimated arrival time with the front desk using the phone number on your booking voucher so the room is held properly."],
      ["What if payment went through but my hotel voucher shows Pending?", "Do not book a second room immediately. Save your transaction reference, check your bookings/email, and contact support if confirmation delays."],
    ],
  },
};

export default function TravelBookingGuide({ service }) {
  const guide = guides[service];
  const [activeFlightStep, setActiveFlightStep] = useState(0);
  if (!guide) return null;
  const isBusBooking = service === "bus-booking";
  const isTrainBooking = service === "train-booking";
  const isFlightBooking = service === "flight-booking";
  const isHotelBooking = service === "hotel-booking";

  return (
    <section className="mt-6 overflow-hidden rounded-[26px] border border-[#d7e9ed] bg-white shadow-[0_14px_34px_rgba(12,61,76,0.06)]">
      {/* Intro & How It Works */}
      <div className="grid items-center gap-8 bg-[linear-gradient(135deg,#eaf8fb_0%,#f8fcfd_70%,#eff8ec_100%)] p-5 sm:p-8 lg:grid-cols-[0.78fr_1.22fr] lg:p-10">
        <div className="relative min-h-[240px] overflow-hidden rounded-2xl border border-white bg-white/85 p-5 shadow-[0_10px_28px_rgba(12,61,76,0.08)]">
          <span className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full bg-[#0C3D4C] px-3 py-1.5 text-xs font-bold text-white shadow-sm">
            <MapPin size={14} aria-hidden="true" />
            {guide.label}
          </span>
          <Image
            src={guide.image}
            alt={guide.alt}
            width={420}
            height={300}
            className="h-full min-h-[220px] w-full object-contain pt-6"
          />
        </div>
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
            {guide.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">{guide.title}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">{guide.description}</p>
          <div className="mt-4 rounded-xl border border-[#d4e8ee] bg-white/90 p-4">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#026381]">
              How it works
            </p>
            <p className="mt-1.5 text-xs leading-6 text-slate-600">{guide.howItWorks}</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {guide.categories.map((category) => (
              <span
                key={category}
                className="rounded-full border border-[#d0e5ec] bg-white px-3 py-1.5 text-xs font-bold text-[#28515e]"
              >
                {category}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Unique Service Features & Benefits */}
      <div className="border-t border-[#e5eff2] bg-white px-5 py-8 sm:px-8 lg:px-10">
        <h3 className="text-xl font-extrabold text-[#0C3D4C]">{guide.benefitsHeading}</h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {guide.benefits.map(({ icon, title, text }) => {
            const Icon = iconMap[icon] || BadgeCheck;
            return (
              <article
                key={title}
                className="rounded-2xl border border-[#dcebed] bg-[#f7fbfc] p-5 transition hover:-translate-y-0.5 hover:border-[#8bcbd6] hover:bg-white hover:shadow-[0_10px_24px_rgba(12,61,76,0.06)]"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <h4 className="mt-3.5 text-sm font-extrabold text-[#0C3D4C]">{title}</h4>
                <p className="mt-1.5 text-xs leading-5 text-slate-600">{text}</p>
              </article>
            );
          })}
        </div>
      </div>

      {/* Step-by-Step Booking Instructions */}
      <div
        className={
          isBusBooking
            ? "relative overflow-hidden border-t border-[#dce7ed] bg-[linear-gradient(135deg,#FAF8F2_0%,#EEF4F8_100%)] px-5 py-10 text-[#10263f] sm:px-8 lg:px-10 lg:py-12"
            : isTrainBooking
            ? "relative overflow-hidden border-t border-[#d9cee9] bg-[#F1ECF8] px-5 py-9 text-[#35284f] sm:px-8 lg:px-10 lg:py-11"
            : isFlightBooking
            ? "relative overflow-hidden border-t border-[#b5d4ea] bg-[#EAF4FC] px-5 py-10 text-[#10263f] sm:px-8 lg:px-10 lg:py-12"
            : isHotelBooking
            ? "relative overflow-hidden border-t border-[#bdcbbb] bg-[#E9F0E8] px-5 py-10 text-[#26372d] sm:px-8 lg:px-10 lg:py-12"
            : "border-t border-[#e5eff2] bg-[#0C3D4C] px-5 py-8 text-white sm:px-8 lg:px-10"
        }
      >
        {isBusBooking && (
          <>
            <span aria-hidden="true" className="absolute -right-24 -top-28 h-72 w-72 rounded-full border-[48px] border-[#b39355]/10" />
            <span aria-hidden="true" className="absolute -bottom-28 -left-20 h-64 w-64 rounded-full border-[40px] border-[#10263f]/5" />
          </>
        )}
        {isTrainBooking && (
          <span aria-hidden="true" className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#7c5ca8]/10 blur-3xl" />
        )}
        {isFlightBooking && (
          <>
            <span aria-hidden="true" className="absolute -right-28 -top-32 h-80 w-80 rounded-full border-[52px] border-[#5f9fc7]/10" />
            <span aria-hidden="true" className="absolute -bottom-36 left-1/3 h-72 w-72 rounded-full bg-[#7ab8df]/10 blur-3xl" />
          </>
        )}
        {isHotelBooking && (
          <>
            <span aria-hidden="true" className="absolute right-8 top-10 h-16 w-16 rounded-full border border-[#668066]/20" />
            <span aria-hidden="true" className="absolute right-14 top-16 h-4 w-4 rounded-full bg-[#668066]/15" />
          </>
        )}
        <p className={
          isBusBooking
            ? "relative text-xs font-extrabold uppercase tracking-[0.24em] text-[#9a7637]"
            : isTrainBooking
            ? "relative text-xs font-extrabold uppercase tracking-[0.22em] text-[#7657a6]"
            : isFlightBooking
            ? "relative text-xs font-extrabold uppercase tracking-[0.24em] text-[#28678f]"
            : isHotelBooking
            ? "relative text-xs font-extrabold uppercase tracking-[0.24em] text-[#668066]"
            : "text-xs font-extrabold uppercase tracking-[0.18em] text-[#9de4ef]"
        }>
          Step-by-Step Instructions
        </p>
        <h3 className={
          isBusBooking
            ? "relative mt-2 max-w-xl text-xl font-extrabold tracking-tight text-[#10263f] sm:text-2xl"
            : isTrainBooking
            ? "relative mt-2 max-w-xl text-xl font-extrabold text-[#35284f] sm:text-2xl"
            : isFlightBooking
            ? "relative mt-2 max-w-xl text-xl font-extrabold tracking-tight text-[#10263f] sm:text-2xl"
            : isHotelBooking
            ? "relative mt-2 max-w-xl text-xl font-extrabold tracking-tight text-[#26372d] sm:text-2xl"
            : "mt-1.5 text-xl font-extrabold sm:text-2xl"
        }>
          {guide.stepsHeading}
        </h3>
        <div className={
          isBusBooking
            ? "relative mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-5"
            : isTrainBooking
            ? "relative mt-8 grid gap-5 md:grid-cols-5"
            : isFlightBooking
            ? "relative mt-10 grid gap-6 lg:grid-cols-5"
            : isHotelBooking
            ? "relative mt-10 divide-y divide-[#aebdaf]"
            : "mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
        }>
          {isTrainBooking && (
            <>
              <span aria-hidden="true" className="absolute bottom-7 left-7 top-7 w-px bg-gradient-to-b from-[#7657a6] via-[#a78bc8] to-[#7657a6] md:left-[10%] md:right-[10%] md:top-7 md:h-px md:w-auto md:bg-gradient-to-r" />
              <span aria-hidden="true" className="absolute bottom-7 left-7 top-7 w-px bg-gradient-to-b from-transparent via-white/70 to-transparent md:hidden" />
            </>
          )}
          {isFlightBooking && (
            <span aria-hidden="true" className="absolute left-8 top-7 h-[calc(100%-3.5rem)] w-px bg-gradient-to-b from-[#28678f]/65 to-[#28678f]/15 lg:left-[10%] lg:right-[10%] lg:top-7 lg:h-px lg:w-auto lg:bg-gradient-to-r" />
          )}
          {guide.steps.map((step, index) => (
            <article
              key={step.title}
              className={
                isBusBooking
                  ? "group relative overflow-hidden border border-[#cdbd9a] bg-[#fffdf8] px-5 pb-6 pt-16 shadow-[0_14px_34px_rgba(16,38,63,0.09)] transition duration-300 before:absolute before:left-0 before:top-0 before:h-1 before:w-full before:bg-[#b39355] hover:-translate-y-1 hover:border-[#9a7637] hover:shadow-[0_20px_42px_rgba(16,38,63,0.14)]"
                  : isTrainBooking
                  ? "relative pl-16 pt-1 md:pl-0 md:pt-[76px]"
                  : isFlightBooking
                  ? "relative pl-16 pt-1 lg:pl-0 lg:pt-[76px]"
                  : isHotelBooking
                  ? "relative grid gap-5 py-8 sm:grid-cols-[110px_1fr] sm:gap-8 lg:grid-cols-[140px_1fr]"
                  : "rounded-2xl border border-white/12 bg-white/7 p-4"
              }
            >
              {isBusBooking && (
                <span
                  aria-hidden="true"
                  className="absolute left-5 top-5 grid h-9 w-9 place-items-center border border-[#b39355] bg-[#10263f] text-xs font-black tracking-[0.08em] text-[#f5e7c7] shadow-[0_5px_12px_rgba(16,38,63,0.18)]"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              )}
              {isTrainBooking && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1 z-10 grid h-14 w-14 place-items-center rounded-full border-[5px] border-[#F1ECF8] bg-[#7657a6] text-sm font-black tracking-[0.08em] text-white shadow-[0_8px_20px_rgba(118,87,166,0.28)] md:left-1/2 md:top-0 md:-translate-x-1/2"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              )}
              {isFlightBooking && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 z-10 grid h-12 w-12 place-items-center rounded-full border-[4px] border-[#EAF4FC] bg-[#10263f] text-xs font-black tracking-[0.08em] text-white shadow-[0_8px_20px_rgba(16,38,63,0.22)] lg:left-1/2 lg:-translate-x-1/2"
                >
                  {String(index + 1).padStart(2, "0")}
                  <span className="absolute -right-1 top-1 h-2.5 w-2.5 rounded-full bg-[#67add5]" />
                </span>
              )}
              {isHotelBooking && (
                <span
                  aria-hidden="true"
                  className="text-5xl font-serif font-semibold leading-none tracking-[-0.08em] text-[#668066]/45 sm:text-6xl lg:text-7xl"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              )}
              <span
                className={
                  isBusBooking
                    ? "sr-only"
                    : isTrainBooking
                    ? "sr-only"
                    : isFlightBooking
                    ? "sr-only"
                    : isHotelBooking
                    ? "sr-only"
                    : "text-[11px] font-black tracking-[0.14em] text-[#91d05a]"
                }
              >
                STEP 0{index + 1}
              </span>
              <div className={
                isBusBooking
                  ? "relative"
                  : isTrainBooking
                  ? "relative overflow-hidden rounded-2xl border border-[#d8cee7] bg-white/90 p-5 shadow-[0_12px_30px_rgba(74,49,110,0.09)] transition duration-300 hover:-translate-y-1 hover:border-[#7657a6]/45 hover:shadow-[0_18px_36px_rgba(74,49,110,0.14)]"
                  : isFlightBooking
                  ? "relative overflow-hidden rounded-[18px] border border-[#91bcd8] bg-white p-5 shadow-[0_12px_28px_rgba(16,38,63,0.10)] transition duration-300 before:absolute before:left-0 before:top-0 before:h-full before:w-1 before:bg-[#28678f] hover:-translate-y-1 hover:border-[#28678f]/60 hover:shadow-[0_18px_36px_rgba(16,38,63,0.16)]"
                  : isHotelBooking
                  ? "relative max-w-3xl"
                  : undefined
              }>
                <h4 className={
                  isBusBooking
                    ? "border-b border-[#ded3bd] pb-3 text-sm font-extrabold leading-5 tracking-tight text-[#10263f]"
                    : isTrainBooking
                    ? "text-sm font-extrabold leading-5 text-[#35284f]"
                    : isFlightBooking
                    ? "border-b border-[#d6e6f1] pb-3 text-sm font-extrabold leading-5 tracking-tight text-[#10263f]"
                    : isHotelBooking
                    ? "text-lg font-extrabold leading-6 tracking-tight text-[#26372d]"
                    : "mt-2 text-sm font-extrabold text-white"
                }>
                  {step.title}
                </h4>
                <p className={
                  isBusBooking
                    ? "mt-3 text-xs leading-5 text-[#5f6670]"
                    : isTrainBooking
                    ? "mt-2.5 text-xs leading-5 text-[#685d78]"
                    : isFlightBooking
                    ? "mt-3 text-xs leading-5 text-[#52697d]"
                    : isHotelBooking
                    ? "mt-2.5 max-w-2xl text-sm leading-7 text-[#59685d]"
                    : "mt-1.5 text-xs leading-5 text-white/75"
                }>
                  {step.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Service-Specific Comparison */}
      {guide.comparison && (
        <div
          className={
            isBusBooking
                ? "border-t border-[#dce7ed] bg-[linear-gradient(135deg,#FAF8F2_0%,#EEF4F8_100%)] px-5 py-9 text-[#243746] sm:px-8 lg:px-10 lg:py-11"
                : isFlightBooking
                ? "border-t border-[#cbdfea] bg-[#EEF5FA] px-5 py-10 text-[#10263f] sm:px-8 lg:px-10 lg:py-12"
              : "border-t border-[#e5eff2] bg-[#f7fbfc] px-5 py-8 sm:px-8 lg:px-10"
          }
        >
          <div className={
            isBusBooking
                ? "mx-auto max-w-6xl"
                : isFlightBooking
                  ? "mx-auto max-w-6xl"
                  : "overflow-hidden rounded-2xl border border-[#d7e9ed] bg-white shadow-[0_6px_18px_rgba(12,61,76,0.04)]"
          }>
            {isBusBooking ? (
              <>
                <div className="max-w-2xl">
                  <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#4f7185]">Coach comparison</p>
                  <h3 className="mt-2 font-serif text-2xl font-bold tracking-tight text-[#243746] sm:text-3xl">{guide.comparison.heading}</h3>
                  {guide.comparison.subheading && (
                    <p className="mt-3 text-sm leading-6 text-[#5f6670]">{guide.comparison.subheading}</p>
                  )}
                </div>
                <div className="mt-8 border-t border-[#d6e2e8]">
                  {guide.comparison.rows.map((row) => (
                    <div key={row.feature} className="grid gap-4 border-b border-[#d6e2e8] py-6 even:bg-[#eef4f8]/55 sm:grid-cols-[180px_1fr] lg:grid-cols-[220px_repeat(3,minmax(0,1fr))]">
                      <h4 className="font-serif text-base font-bold text-[#243746]">{row.feature}</h4>
                      {row.values.map((value, index) => (
                        <div key={`${row.feature}-${index}`} className="border-l-0 sm:border-l sm:border-[#d6e2e8] sm:pl-4">
                          <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#5f7f92]">{guide.comparison.columns[index]}</p>
                          <p className="mt-1.5 text-sm leading-6 text-[#536570]">{value}</p>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </>
            ) : isFlightBooking ? (
              <>
                <div className="grid gap-5 border-b border-[#bfd5e4] pb-7 lg:grid-cols-[.72fr_1.28fr] lg:items-end">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#28678f]">Fare comparison</p>
                    <h3 className="mt-2 font-serif text-2xl font-bold tracking-tight text-[#10263f] sm:text-3xl">{guide.comparison.heading}</h3>
                  </div>
                  {guide.comparison.subheading && (
                    <p className="max-w-2xl text-sm leading-7 text-[#52697d] lg:justify-self-end">{guide.comparison.subheading}</p>
                  )}
                </div>
                <div className="mt-7 grid gap-4 md:grid-cols-3">
                  {guide.comparison.columns.map((column, columnIndex) => (
                    <section key={column} className="relative overflow-hidden border border-[#bfd5e4] bg-white px-5 py-6 shadow-[0_10px_26px_rgba(16,38,63,0.08)]">
                      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-[#28678f]" />
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#28678f]">Fare type</p>
                      <h4 className="mt-2 font-serif text-xl font-bold text-[#10263f]">{column}</h4>
                      <div className="mt-5 divide-y divide-[#dce9f1]">
                        {guide.comparison.rows.map((row) => (
                          <div key={row.feature} className="py-4 first:pt-0">
                            <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#52697d]">{row.feature}</p>
                            <p className="mt-1.5 text-sm leading-6 text-[#52697d]">{row.values[columnIndex]}</p>
                          </div>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="border-b border-[#d7e9ed] bg-[#f3f9fb] px-5 py-3.5">
                  <h3 className="text-lg font-extrabold text-[#0C3D4C]">{guide.comparison.heading}</h3>
                  {guide.comparison.subheading && (
                    <p className="mt-0.5 text-xs text-slate-600">{guide.comparison.subheading}</p>
                  )}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px] text-left text-sm">
                    <thead className="bg-[#0c3d4c] text-white">
                      <tr>
                        <th scope="col" className="px-5 py-3 font-semibold">Feature</th>
                        {guide.comparison.columns.map((col) => (
                          <th key={col} scope="col" className="px-5 py-3 font-semibold">{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e3f0f3]">
                      {guide.comparison.rows.map((row) => (
                        <tr key={row.feature} className="hover:bg-[#f7fbfc]">
                          <th scope="row" className="px-5 py-3.5 font-bold text-[#0C3D4C]">{row.feature}</th>
                          {row.values.map((v, i) => (
                            <td key={`${row.feature}-${i}`} className="px-5 py-3.5 text-slate-600">{v}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Service-Specific Travel Tips */}
      {guide.tips && (
        <div className="border-t border-[#e5eff2] bg-white px-5 py-8 sm:px-8 lg:px-10">
          <div className="grid items-center gap-6 lg:grid-cols-[1fr_240px]">
            <div>
              <h3 className="text-xl font-extrabold text-[#0C3D4C]">{guide.tipsTitle}</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {guide.tips.map((tip) => (
                  <li
                    key={tip}
                    className="flex items-start gap-2.5 rounded-xl border border-[#e1edf0] bg-[#f8fbfc] p-3.5 text-xs leading-5 text-slate-600"
                  >
                    <CheckCircle2
                      size={16}
                      className="mt-0.5 shrink-0 text-[#65ae31]"
                      aria-hidden="true"
                    />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
            {guide.accentImage && (
              <div className="relative mx-auto hidden h-48 w-full max-w-[230px] overflow-hidden rounded-2xl border border-[#e1edf0] bg-[#f3f9fb] p-3 lg:block">
                <Image
                  src={guide.accentImage}
                  alt={guide.alt}
                  fill
                  sizes="230px"
                  className="object-contain p-3"
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Important Booking Info & Support */}
      <div className="border-t border-[#e5eff2] bg-[#f3f9fb] px-5 py-7 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <h3 className="flex items-center gap-2 text-lg font-extrabold text-[#0C3D4C]">
              <Info size={19} className="text-[#0289ad]" aria-hidden="true" />
              {guide.importantTitle}
            </h3>
            <ul className="mt-3 space-y-2 text-xs leading-6 text-slate-600">
              {guide.importantNotes.map((note) => (
                <li key={note} className="flex items-start gap-2">
                  <ShieldCheck
                    size={15}
                    className="mt-1 shrink-0 text-[#026381]"
                    aria-hidden="true"
                  />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5 sm:flex-col">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#026381] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#0C3D4C]"
            >
              <Headphones size={14} aria-hidden="true" />
              Contact Support
            </Link>
            <Link
              href="/booking"
              className="inline-flex items-center justify-center rounded-xl border border-[#cfe5eb] bg-white px-4 py-2.5 text-xs font-bold text-[#0C3D4C] transition hover:border-[#0289ad]"
            >
              All Travel Options
            </Link>
          </div>
        </div>
      </div>

      {service === "bus-booking" && <BusBookingExtraGuide />}

      <div className="grid gap-3 border-t border-[#e5eff2] bg-[#f7fbfc] p-5 sm:grid-cols-3 sm:p-7 lg:px-10">
        <div className="flex items-start gap-3">
          <Clock3 size={18} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
          <p className="text-xs leading-5 text-slate-600">
            {isTrainBooking
              ? "Fares and seat inventory change dynamically based on date and provider rules."
              : "Fares, room rates, and seat inventory change dynamically based on date and provider rules."}
          </p>
        </div>
        <div className="flex items-start gap-3">
          <XCircle size={18} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
          <p className="text-xs leading-5 text-slate-600">
            Always verify cancellation cutoffs and refund deductions prior to completing payment.
          </p>
        </div>
        <div className="flex items-start gap-3">
          <Headphones size={18} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
          <p className="text-xs leading-5 text-slate-600">
            Share your booking ID or PNR with support (Mon–Sat, 9:30 AM – 6:30 PM) for faster help.
          </p>
        </div>
      </div>

      {/* Service-Specific FAQs */}
      {guide.faqs && (
        <div
          className={
            isTrainBooking
              ? "border-t border-[#d7e9ed] bg-[linear-gradient(135deg,#eef8fa_0%,#f8fcfd_70%,#eff8ec_100%)] px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16"
              : "border-t border-[#d8cdb8] bg-[#EEF4F8] px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16"
          }
        >
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.68fr_1.32fr] lg:gap-16">
            <div>
              <p
                className={
                  isTrainBooking
                    ? "text-xs font-extrabold uppercase tracking-[0.22em] text-[#0289ad]"
                    : "text-xs font-extrabold uppercase tracking-[0.22em] text-[#75612f]"
                }
              >
                Frequently Asked Questions ({guide.faqs.slice(0, 7).length})
              </p>
              <h3
                className={
                  isTrainBooking
                    ? "mt-4 text-2xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-3xl"
                    : "mt-4 font-serif text-2xl font-bold tracking-tight text-[#102b3f] sm:text-3xl"
                }
              >
                {guide.faqsTitle}
              </h3>
              <div
                className={
                  isTrainBooking
                    ? "mt-5 h-px w-16 bg-[#0289ad]"
                    : "mt-5 h-px w-16 bg-[#b69858]"
                }
              />
            </div>
            <div
              className={
                isTrainBooking
                  ? "border-y border-[#cfe6eb]"
                  : "border-y border-[#d8cdb8]"
              }
            >
              {guide.faqs.slice(0, 7).map(([q, a]) => (
                <details
                  key={q}
                  className={
                    isTrainBooking
                      ? "group border-b border-[#cfe6eb] bg-transparent px-1 last:border-b-0 open:bg-white"
                      : "group border-b border-[#d8cdb8] bg-transparent px-1 last:border-b-0 open:bg-[#fffdf8]"
                  }
                >
                  <summary
                    className={
                      isTrainBooking
                        ? "flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-left text-sm font-bold text-[#0C3D4C] transition hover:text-[#0289ad] sm:py-6 sm:text-base"
                        : "flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-left text-sm font-bold text-[#102b3f] transition hover:text-[#75612f] sm:py-6 sm:text-base"
                    }
                  >
                    <span>{q}</span>
                    <span
                      className={
                        isTrainBooking
                          ? "grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#b9dce5] bg-white text-lg text-[#026381] transition group-open:border-[#0289ad] group-open:bg-[#0289ad] group-open:text-white"
                          : "grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#c9b88d] bg-[#fffdf8] text-lg text-[#75612f] transition group-open:border-[#75612f] group-open:bg-[#75612f] group-open:text-white"
                      }
                    >
                      +
                    </span>
                  </summary>
                  <p
                    className={
                      isTrainBooking
                        ? "pb-6 pl-1 pr-10 text-sm leading-7 text-slate-600"
                        : "pb-6 pr-10 pl-1 text-sm leading-7 text-[#53616b]"
                    }
                  >
                    {a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
