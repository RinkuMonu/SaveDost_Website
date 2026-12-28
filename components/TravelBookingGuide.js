import Image from "next/image";
import {
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
  CreditCard,
  Headphones,
  Luggage,
  MapPin,
  RefreshCcw,
  TicketCheck,
} from "lucide-react";

const guides = {
  "bus-booking": {
    label: "Bus journey",
    title: "Plan a comfortable bus trip",
    description:
      "Compare routes, operators, boarding points, seat types, and timings before you confirm a bus ticket.",
    image: "/aeps/bus.png",
    alt: "Illustration of a bus journey",
    categories: ["AC Sleeper", "AC Seater", "Non-AC Seater", "Volvo / Luxury"],
    steps: [
      "Search by departure city, destination, and journey date.",
      "Compare timings, operator details, seat availability, and fare.",
      "Choose seats and enter passenger information accurately.",
      "Review the total and complete secure payment.",
    ],
    comparison: {
      heading: "Compare bus seat & coach types",
      subheading: "Pick the coach style that fits your trip duration and comfort preference.",
      columns: ["AC Sleeper", "AC Seater / Volvo", "Non-AC Seater"],
      rows: [
        { feature: "Best journey duration", values: ["Overnight / 6+ hours", "Intercity 3-8 hours", "Short regional hops"] },
        { feature: "Full flat berth to sleep", values: ["Yes (upper / lower)", "Reclining push-back seat", "Standard seat"] },
        { feature: "Climate control", values: ["AC", "AC", "Non-AC / window ventilation"] },
        { feature: "Fare range", values: ["Moderate to higher", "Moderate", "Budget-friendly"] },
      ],
    },
    tipsTitle: "Boarding, luggage & bus travel tips",
    tips: [
      "Arrive at the exact pickup landmark 15-30 minutes before departure - many operators leave sharply on schedule.",
      "Lower berths are generally easier for senior passengers, while single travellers often prefer aisle/side sleeper layouts.",
      "Confirm amenities like blankets, charging points, water bottles, or washroom halts on the operator listing.",
      "Save the operator's live contact/pickup SMS so you can coordinate quickly during traffic delays.",
      "Check cancellation deduction slabs - refund percentages drop sharply in the last 6-12 hours before departure.",
    ],
    faqs: [
      ["Do I need a printed bus ticket?", "Most operators accept an m-ticket (SMS/app/PDF) along with valid original government photo ID, though carrying a downloaded PDF helps in low-network areas."],
      ["Can I change my boarding point after booking?", "Some operators allow pickup-point updates inside the same city via support well before departure; verify before assuming a pickup change."],
      ["How much luggage can I carry on an intercity bus?", "Reasonable personal bags and standard suitcases are usually included, while bulky commercial cargo may be restricted or charged extra by the operator."],
      ["What happens if a bus is delayed or cancelled by the operator?", "Keep your booking reference and contact support/the operator promptlyÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Âfull or eligible refunds for operator cancellations follow provider rules."],
      ["When do bus cancellation refunds credit back?", "Once a cancellation is processed, eligible refunds are issued per the operator's policy and payment-channel timelines."],
    ],
  },
  "train-booking": {
    label: "Train journey",
    title: "Prepare for an easy train booking",
    description:
      "Check train availability, coach class, passenger details, and the ticket status before completing payment.",
    image: "/aeps/train-booking.png",
    alt: "Illustration of train travel",
    categories: ["Sleeper", "AC 3 Tier", "AC 2 Tier", "AC First / Chair"],
    steps: [
      "Enter stations and journey date.",
      "Select a train and available coach class.",
      "Review quota, passenger names, age, and berth preferences.",
      "Pay the shown fare and save the PNR or ticket confirmation.",
    ],
    comparison: {
      heading: "Indian rail coach classes compared",
      subheading: "Understand seating, AC, privacy, and bedding differences before picking a class.",
      columns: ["Sleeper (SL)", "AC 3 Tier (3A)", "AC 2 Tier (2A)", "AC First / Chair"],
      rows: [
        { feature: "Air conditioning", values: ["No", "Yes", "Yes", "Yes"] },
        { feature: "Berths per bay", values: ["8 berths (open)", "8 berths (open)", "6 berths + curtains", "2ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã¢â‚¬Å“4 cabin / push-back seats"] },
        { feature: "Bedroll included", values: ["No", "Usually yes", "Usually yes", "Yes (1A) / No (CC)"] },
        { feature: "Typical budget tier", values: ["Economy", "Value AC", "Comfort AC", "Premium / Day travel"] },
      ],
    },
    tipsTitle: "PNR status, RAC/WL & station tips",
    tips: [
      "CNF means a confirmed berth, RAC lets you board with a shared seat (often upgraded later), and WL means waitlisted pending cancellations.",
      "Carry an original valid government photo ID (Aadhaar, PAN, Voter ID, Passport, or DL) for all reserved rail travel.",
      "Check station codes carefully (e.g. NDLS vs NZM vs DLI in Delhi) so you arrive at the right terminal.",
      "Download your Ticket PDF after booking and check PNR status again after final chart preparation.",
      "Review cancellation refund slabs earlyÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Âdeductions increase significantly inside 48 hours and 24 hours before departure.",
    ],
    faqs: [
      ["How do I check my PNR status after booking?", "Switch to the My bookings tab above and enter your PNR or booking reference inside Check PNR status."],
      ["What is the difference between CNF, RAC, and WL?", "CNF confirms a full berth/seat. RAC (Reservation Against Cancellation) grants boarding with a shared seat and may upgrade to a full berth. WL (Waitlist) awaits cancellations to confirm."],
      ["Can I download my train ticket as a PDF?", "Yes. Open My bookings and click Ticket PDF next to any recorded booking to save an offline copy."],
      ["How are train cancellation refunds calculated?", "Refund percentages depend on how many hours remain before scheduled departure and the active booking service's cancellation rulesÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Âalways review the estimated refund shown in the dialog."],
      ["How many passengers can I add on one booking?", "You can add up to 6 passengers on a single reservation inside the Passenger details section."],
    ],
  },
  "flight-booking": {
    label: "Flight journey",
    title: "Check every detail before take-off",
    description:
      "Compare available flights and review names, baggage, timing, fare type, and change rules before payment.",
    image: "/aeps/flight-booking.png",
    alt: "Illustration of a flight journey",
    categories: ["Economy", "Premium Economy", "Business", "Domestic / International"],
    steps: [
      "Choose the route, travel date, and passenger count.",
      "Compare airline, timing, duration, fare, and baggage.",
      "Enter names exactly as required for the ticket.",
      "Review the final fare and receive confirmation.",
    ],
    comparison: {
      heading: "Compare common airline fare types",
      subheading: "Low-cost headline fares often restrict baggage, seats, and date changes.",
      columns: ["Saver / Basic Fare", "Flexi / Standard", "Business Class"],
      rows: [
        { feature: "Cabin baggage", values: ["Standard (often 7 kg)", "Standard (often 7 kg)", "Higher allowance"] },
        { feature: "Check-in baggage", values: ["Limited or paid add-on", "Included (per airline)", "Generous allowance"] },
        { feature: "Date-change / cancel fee", values: ["Highest penalty", "Lower / discounted fee", "Most flexible"] },
        { feature: "Seat & meal selection", values: ["Usually paid extra", "Often partially bundled", "Priority seat + meals"] },
      ],
    },
    tipsTitle: "Web check-in, baggage & airport tips",
    tips: [
      "Enter First & Last Name EXACTLY as printed on your Aadhaar (domestic) or Passport (international)ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Âeven small spelling errors can deny boarding.",
      "Complete airline web check-in 24ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã¢â‚¬Å“48 hours before departure to lock seats and generate your boarding pass.",
      "Keep power banks, laptops, and lithium batteries ONLY in cabin baggageÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Ânever inside checked-in suitcases.",
      "For domestic flights reach the airport ~2 hours early; for international flights arrive ~3 hours early.",
      "On self-transfer or separate-ticket connections, leave generous layover buffer for baggage re-check and delays.",
    ],
    faqs: [
      ["What ID is required for domestic vs international flights?", "Domestic flights require an original valid government photo ID matching the ticket name; international flights require a valid passport (usually 6+ months validity) plus any applicable visa."],
      ["Are cabin and check-in baggage weights the same on every airline?", "No. Allowances vary by airline, route, and fare classÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Âalways check the baggage column before completing payment."],
      ["What if I accidentally misspelled a passenger's name?", "Contact support or the airline immediately with your PNR; minor typo corrections may incur fees, while full name transfers are generally not permitted."],
      ["Why do flight fares change between searches?", "Airlines use dynamic seat-bucket pricing; as lower fare buckets sell out or demand rises, live prices adjust automatically."],
      ["Can I carry liquids in cabin baggage?", "International and strict security checkpoints cap liquids at 100 ml per container inside a transparent resealable bag."],
    ],
  },
  "hotel-booking": {
    label: "Hotel stay",
    title: "Choose a stay that suits your trip",
    description:
      "Compare hotel location, room category, guest count, stay dates, and cancellation terms before booking.",
    image: "/aeps/hotel-booking.png",
    alt: "Illustration of hotel accommodation",
    categories: ["Budget Room", "Deluxe Room", "Family Room", "Premium / Suite"],
    steps: [
      "Search by destination and check-in or check-out date.",
      "Compare hotel location, rating, room, and included amenities.",
      "Select the room and enter the main guest details.",
      "Review taxes and cancellation terms before payment.",
    ],
    comparison: {
      heading: "Hotel meal plans explained (EP ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â· CP ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â· MAP ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â· AP)",
      subheading: "Know what food is included in the room rate before comparing prices.",
      columns: ["EP (Room Only)", "CP (Bed & Breakfast)", "MAP (Half Board)", "AP (Full Board)"],
      rows: [
        { feature: "Breakfast included", values: ["No", "Yes", "Yes", "Yes"] },
        { feature: "Lunch included", values: ["No", "No", "No", "Yes"] },
        { feature: "Dinner included", values: ["No", "No", "Yes", "Yes"] },
        { feature: "Best suited for", values: ["Explorers & city stays", "Business & short trips", "Resort / hill-station stays", "Family leisure packages"] },
      ],
    },
    tipsTitle: "Check-in, taxes & stay-policy tips",
    tips: [
      "Check standard check-in (often 12:00 PMÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã¢â‚¬Å“2:00 PM) and check-out (10:00 AMÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã¢â‚¬Å“12:00 PM) timesÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Âearly check-in depends on room availability and may cost extra.",
      "Every adult guest must carry original valid photo ID (Aadhaar, Passport, DL, or Voter ID) matching local hotel rules; check couple/local-ID policies before booking.",
      "Review GST, city taxes, resort fees, and extra-bed/child charges shown at checkout so there are no surprises at reception.",
      "Save your hotel booking voucher PDF and property phone numberÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Âhandy when navigating late-night arrivals.",
      "Check the exact free-cancellation date and time in IST before picking non-refundable discounted rates.",
    ],
    faqs: [
      ["What ID proof is needed at hotel check-in?", "Properties require original valid government photo ID (Aadhaar, Driving Licence, Voter ID, or Passport) for every adult guest at check-in."],
      ["Can I request early check-in or late check-out?", "You can request it with the hotel directly after receiving your voucher, though approval depends on occupancy and may involve additional charges."],
      ["Are meals automatically included in room rates?", "Not alwaysÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Âcheck the meal-plan code: EP (Room Only), CP (Breakfast), MAP (Breakfast + Dinner), or AP (All Meals)."],
      ["What does 'Free Cancellation' mean?", "It lets you cancel without penalty up to the stated cutoff date and time; cancellations after that deadline may forfeit the first night or full booking amount."],
      ["Can I get a GST invoice for a business stay?", "Check whether the property offers GST billing and share your company GSTIN details at check-in or during booking where supported."],
    ],
  },
};

export default function TravelBookingGuide({ service }) {
  const guide = guides[service];
  if (!guide) return null;

  const benefits = [
    {
      icon: BadgeCheck,
      title: "Clear booking summary",
      text: "Review the selected option, travellers or guests, dates, and total before confirming.",
    },
    {
      icon: CreditCard,
      title: "Secure payment",
      text: "Complete payment through the supported checkout and retain the transaction reference.",
    },
    {
      icon: RefreshCcw,
      title: "Change or cancellation",
      text: "Review provider rules for refunds, rescheduling, or cancellation before and after booking.",
    },
    {
      icon: TicketCheck,
      title: "Confirmation details",
      text: "Keep the booking ID, PNR, e-ticket, hotel voucher, or receipt available for your trip.",
    },
  ];

  return (
    <section className="mt-5 overflow-hidden rounded-[24px] border border-[#d7e9ed] bg-white">
      <div className="grid items-center gap-8 p-5 sm:p-8 lg:grid-cols-[0.72fr_1.28fr] lg:p-10">
        <div className="relative min-h-[220px] overflow-hidden rounded-2xl bg-gradient-to-br from-[#e6f5f8] to-[#f7fbfc] p-5">
          <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#026381] shadow-sm">
            <MapPin size={14} />
            {guide.label}
          </span>
          <Image
            src={guide.image}
            alt={guide.alt}
            width={420}
            height={300}
            className="h-full min-h-[220px] w-full object-contain"
          />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
            Booking guide
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">{guide.title}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">{guide.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {guide.categories.map((category) => (
              <span
                key={category}
                className="rounded-full border border-[#d7e9ed] bg-[#f7fbfc] px-3 py-1.5 text-xs font-bold text-[#28515e]"
              >
                {category}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-[#e5eff2] px-5 py-6 sm:px-8 lg:px-10">
        <h3 className="text-lg font-extrabold text-[#0C3D4C]">How to complete your booking</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {guide.steps.map((step, index) => (
            <article key={step} className="rounded-2xl border border-[#e1edf0] bg-[#fbfdfe] p-4">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#0C3D4C] text-xs font-bold text-white">
                {index + 1}
              </span>
              <p className="mt-3 text-sm leading-6 text-slate-600">{step}</p>
            </article>
          ))}
        </div>
      </div>

      {/* Service-Specific Comparison Table */}
      {guide.comparison && (
        <div className="border-t border-[#e5eff2] bg-[#f7fbfc] px-5 py-6 sm:px-8 lg:px-10">
          <div className="overflow-hidden rounded-2xl border border-[#d7e9ed] bg-white shadow-[0_6px_18px_rgba(12,61,76,0.04)]">
            <div className="border-b border-[#d7e9ed] bg-[#f3f9fb] px-5 py-3.5">
              <h3 className="text-lg font-extrabold text-[#0C3D4C]">{guide.comparison.heading}</h3>
              {guide.comparison.subheading && (
                <p className="mt-0.5 text-xs text-slate-600">{guide.comparison.subheading}</p>
              )}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-[#026381] text-white">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-semibold">Feature</th>
                    {guide.comparison.columns.map((col) => (
                      <th key={col} scope="col" className="px-5 py-3 font-semibold">{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3f0f3]">
                  {guide.comparison.rows.map((row) => (
                    <tr className="transition-colors even:bg-[#f8fbfe] hover:bg-[#eef8ff]/60" key={row.feature} className="hover:bg-[#f7fbfc]">
                      <th scope="row" className="px-5 py-3.5 font-bold text-[#0C3D4C]">{row.feature}</th>
                      {row.values.map((v, i) => (
                        <td key={`${row.feature}-${i}`} className="px-5 py-3.5 text-slate-600">{v}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Service-Specific Tips */}
      {guide.tips && (
        <div className="border-t border-[#e5eff2] px-5 py-6 sm:px-8 lg:px-10">
          <h3 className="text-lg font-extrabold text-[#0C3D4C]">{guide.tipsTitle}</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {guide.tips.map((tip) => (
              <li
                key={tip}
                className="flex items-start gap-2.5 rounded-xl border border-[#e1edf0] bg-[#fbfdfe] p-4 text-xs leading-5 text-slate-600"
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
      )}

      <div className="grid gap-3 border-t border-[#e5eff2] bg-[#f7fbfc] p-5 sm:grid-cols-2 sm:p-8 lg:grid-cols-4 lg:px-10">
        {benefits.map(({ icon: Icon, title, text }) => (
          <article
            key={title}
            className="flex gap-3 rounded-2xl bg-white p-4 shadow-[0_6px_18px_rgba(12,61,76,0.05)]"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#e3f3f6] text-[#026381]">
              <Icon size={18} />
            </span>
            <div>
              <h4 className="text-sm font-extrabold text-[#0C3D4C]">{title}</h4>
              <p className="mt-1 text-xs leading-5 text-slate-600">{text}</p>
            </div>
          </article>
        ))}
      </div>

      {/* Service-Specific FAQs */}
      {guide.faqs && (
        <div className="border-t border-[#e5eff2] px-5 py-6 sm:px-8 lg:px-10">
          <h3 className="text-lg font-extrabold text-[#0C3D4C]">Frequently asked questions</h3>
          <div className="mt-4 grid gap-2.5">
            {guide.faqs.map(([q, a]) => (
              <details
                key={q}
                className="rounded-xl border border-[#dcebed] bg-[#f8fbfc] px-4 py-3 open:bg-white"
              >
                <summary className="cursor-pointer text-sm font-bold text-[#0C3D4C]">{q}</summary>
                <p className="mt-2 text-xs leading-6 text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      )}

      <div className="grid gap-3 border-t border-[#e5eff2] p-5 sm:grid-cols-3 sm:p-8 lg:px-10">
        <div className="flex items-start gap-3">
          <CalendarClock size={20} className="mt-0.5 shrink-0 text-[#0289ad]" />
          <p className="text-xs leading-5 text-slate-600">
            Availability and fares can change with date, inventory, demand, and provider rules.
          </p>
        </div>
        <div className="flex items-start gap-3">
          <Luggage size={20} className="mt-0.5 shrink-0 text-[#0289ad]" />
          <p className="text-xs leading-5 text-slate-600">
            Check baggage, boarding, identification, check-in, or stay requirements shown for the
            booking.
          </p>
        </div>
        <div className="flex items-start gap-3">
          <Headphones size={20} className="mt-0.5 shrink-0 text-[#0289ad]" />
          <p className="text-xs leading-5 text-slate-600">
            Keep your booking reference and contact support with it for faster assistance.
          </p>
        </div>
      </div>
    </section>
  );
}
