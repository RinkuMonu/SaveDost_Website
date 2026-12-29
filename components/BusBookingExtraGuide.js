"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const topics = [
  [
    "Plan your intercity bus journey",
    "A well-planned bus journey begins with the purpose of your trip. A weekend visit, an office meeting and a family holiday may require different departure times and levels of comfort. Start by checking where you need to arrive rather than choosing the first bus from your city. A service that stops closer to your final destination may save additional local travel even if its scheduled journey is slightly longer. Consider the complete door-to-door journey, including time for reaching the pickup point, road traffic and your onward transport. Use the bus search above to explore options for your chosen travel date."
  ],
  [
    "Choose the right travel date",
    "Travel demand can change considerably during weekends, school holidays, festivals and long weekends. If your plans allow flexibility, compare neighbouring dates rather than assuming the same service will have the same fare and seat availability every day. Overnight journeys also need special attention because the arrival date may be different from the departure date. Always read the date shown next to both timings before confirming. When arranging a return journey, allow enough time for your programme or stay and remember that separate outbound and return reservations may have different cancellation conditions."
  ],
  [
    "Compare bus operators beyond the fare",
    "An affordable ticket is only one part of a good travel decision. Review the complete operator listing, coach category, departure location, scheduled duration and any available amenities before selecting a service. If two buses have similar fares, compare the practicality of their boarding and drop-off points. Pay attention to the conditions attached to the particular service rather than relying only on an operator name or a photograph of a vehicle. Buses and facilities can vary between routes. Use the details displayed for the selected journey and check with the operator if a requirement is particularly important."
  ],
  [
    "Understand your total travel cost",
    "Compare the final payable amount for each ticket rather than only the initial fare shown in search results. Depending on the booking channel and operator, the amount may include taxes, applicable fees or optional additions. Review the passenger count and price breakdown before you continue. Local transport to the boarding point and from the drop-off location can also affect the overall cost of a trip. A convenient pickup or arrival time may be worth more to you than a small difference in the advertised fare. Only rely on offers if their eligibility and final discount are displayed during the booking process."
  ],
  [
    "AC, non-AC and sleeper choices",
    "For shorter journeys, a standard seater may provide sufficient comfort, while a reclining seat could be preferable for a longer daytime trip. Sleeper coaches can be useful when travelling overnight because their berths are designed for resting. Air-conditioned options may be convenient during warm weather, but coach specifications and onboard facilities differ by operator. Do not assume that every AC bus includes charging sockets, blankets or a personal reading light. Review the actual amenities and seat layout available for your route. Balance comfort with journey length, personal preferences and the final price."
  ],
  [
    "Select seats for your travel needs",
    "Think about who is travelling before choosing a seat. Solo travellers may prefer a window or aisle seat, while companions may want neighbouring seats. Families can review the available layout to see whether children and adults can sit together. For sleeper services, check how upper and lower berths are accessed and whether a berth is intended for one or more passengers. Seat numbering and placement differ between coaches, so refer to the actual seat map rather than assuming a particular number corresponds to a window or berth. Any reserved seat rules will be shown according to the operator's booking conditions."
  ],
  [
    "Plan boarding and drop-off together",
    "Large cities often have multiple pickup locations, and choosing the wrong one can add a significant local journey. Compare the listed landmarks with your hotel, home, workplace or connecting station before booking. Check the exact address and departure time for the selected point because different pickup points may have different timings. Apply the same approach to the destination: a centrally located drop may be more useful than an earlier arrival at a distant highway stop. Keep the boarding details accessible on your phone and confirm any instructions sent by the operator before leaving for your pickup location."
  ],
  [
    "Business, family and weekend trips",
    "For a work trip, consider the gap between scheduled arrival and your first appointment rather than planning a tight connection. For family travel, compare daytime and overnight options based on the group's preferences, luggage needs and practical boarding arrangements. Weekend travellers should check how arrival times fit into hotel check-in, sightseeing or onward transport. A convenient journey is one that fits your complete itinerary, not just the time spent on the bus. If several people are travelling together, confirm the preferred service and passenger information with everyone before making the reservation."
  ],
  [
    "Travel with accessibility in mind",
    "Passengers who need easier boarding or additional assistance should review the vehicle layout and boarding arrangements before paying. Bus steps, aisle width, berth access and available facilities vary by vehicle, so a general coach label does not establish that a service suits every passenger. If you need a particular arrangement, contact the operator or support to understand what can be provided on that journey. Allow extra time at the pickup point when needed and consider whether the drop-off location offers convenient onward transport. Choose a service that matches individual needs rather than relying on an unverified facility claim."
  ],
  [
    "Keep luggage arrangements clear",
    "Read the selected operator's baggage conditions before preparing your bags. Luggage limits, storage arrangements and possible charges for additional items can differ between services. Distinguish between the main luggage you intend to store in the vehicle and the personal items you want to keep close during the journey. Label bags in a way that allows you to identify them without exposing unnecessary personal information. If you are carrying unusual or bulky items, confirm whether the operator accepts them before booking. When arriving at your destination, check that you have collected your belongings before continuing to the next part of your trip."
  ],
  [
    "Review confirmations and passenger details",
    "Before completing a reservation, review the spelling of all passenger names, the number of travellers, the selected seats, the route and the chosen travel date. Check that contact details are entered correctly so that booking updates can reach you. Once a reservation is confirmed, keep the ticket or booking reference and any instructions provided for that particular journey. A payment transaction reference alone may not establish that a seat has been confirmed. If the booking status is unclear, review the status information or contact support instead of assuming the payment has created a ticket. Never share passwords or one-time codes with someone offering booking assistance."
  ],
  [
    "Plan arrival and onward travel",
    "An overnight bus can arrive before regular hotel check-in hours or before some local transport services begin. Review the scheduled arrival time and the distance between the drop-off point and your final destination. If you are connecting to a train, flight or another bus, allow a practical buffer for road traffic and possible delays. Scheduled timings are estimates and do not guarantee arrival at an exact minute. When arranging a stay or a meeting, leave flexibility wherever possible. Saving the address of your destination and arranging suitable onward travel in advance can make the end of a long journey more convenient."
  ],
  [
    "Understand cancellation before you pay",
    "Review the exact cancellation and modification policy linked to your selected ticket. Some operators use time-based deductions, while others may have different conditions for specific categories or services. Check the applicable deadline and understand whether cancellation is permitted for the selected booking. If you are making separate reservations for different legs of a trip, each may have its own terms. Keep the booking reference handy if you need to request assistance. The applicable refund amount and processing time depend on the booking conditions and payment method, so only rely on the options provided for your particular reservation."
  ],
  [
    "Handle changes without duplicate bookings",
    "A schedule change, an updated pickup point or an uncertain payment status can be inconvenient when plans are already arranged. First read the latest booking information and any relevant communication from the operator. If you need help, keep the booking identifier, date and a brief description of the issue ready for support. Avoid making another reservation for the same passengers while the original transaction or ticket status is still unclear. If a replacement booking is required, understand the status and conditions of the previous booking before continuing. This helps you make an informed choice and avoid unnecessary duplicate payments."
  ]
];
const faqs = [
  [
    "Can I book separate onward and return bus tickets?",
    "You can explore both journeys separately using the relevant departure cities and travel dates. Check the timing, availability and booking conditions for each leg independently, especially if the return date is flexible."
  ],
  [
    "How should I choose a bus for a journey after midnight?",
    "Review the actual calendar date as well as the departure time. A bus leaving shortly after midnight belongs to a new calendar day, so check the date on your selected service carefully."
  ],
  [
    "Can a group travel together on the same bus?",
    "Review the available seat map and select suitable neighbouring seats where availability permits. Larger groups should check the permitted booking size and confirm that the selected service can accommodate all passengers."
  ],
  [
    "Can I compare bus and train options for my trip?",
    "Yes. Consider journey duration, boarding locations, travel dates and the total cost. Visit the booking overview to explore alternative travel modes when they are suitable for your destination."
  ]
];

const coachOptions = [
  {
    name: "Short Journey",
    heading: "Explore standard seater buses",
    text: "For shorter regional trips, compare standard seater and non-AC options with convenient boarding points and departure timings."
  },
  {
    name: "Long Daytime Trip",
    heading: "Consider AC or reclining seats",
    text: "For longer daytime travel, compare reclining seat arrangements, climate control, journey duration and operator facilities."
  },
  {
    name: "Overnight Journey",
    heading: "Explore sleeper coach options",
    text: "Compare available upper and lower berths, arrival times, baggage conditions and boarding arrangements before reserving a sleeper ticket."
  },
  {
    name: "Family Travel",
    heading: "Compare comfort and seating arrangements",
    text: "Review neighbouring seat availability, convenient pickup locations, journey duration and facilities suitable for every traveller."
  }
];

const checklist = [
  "Travel date and destination checked",
  "Bus type and seat preference reviewed",
  "Boarding and drop-off locations confirmed",
  "Passenger details and ID ready",
  "Final fare and cancellation policy reviewed",
  "Ticket and booking reference ready to save"
];

export default function BusBookingExtraGuide() {
  const [selected, setSelected] = useState(0);
  const [checked, setChecked] = useState([]);
  const pathname = usePathname();

  if (pathname?.replace(/\/+$/, "") !== "/service-payment/bus-booking") {
    return null;
  }

  function toggleItem(index) {
    setChecked(previous =>
      previous.includes(index)
        ? previous.filter(item => item !== index)
        : [...previous, index]
    );
  }

  function goToSearch() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="border-t border-[#d7e9ed]">

      <section className="bg-[#f3f9fb] px-5 py-10 sm:px-8 lg:px-10">
        <div className="mb-6">
          <h3 className="text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
            Find the Right Bus for Your Journey
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Select your trip type for practical coach selection guidance.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {coachOptions.map((option, index) => (
            <button
              key={option.name}
              type="button"
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
              className={
                "rounded-xl border px-4 py-4 text-sm font-bold transition " +
                (selected === index
                  ? "border-[#026381] bg-[#026381] text-white"
                  : "border-[#d7e9ed] bg-white text-[#0C3D4C] hover:border-[#0289ad]")
              }
            >
              {option.name}
            </button>
          ))}
        </div>

        <div aria-live="polite" className="mt-5 rounded-2xl border border-[#d7e9ed] bg-white p-6">
          <h4 className="text-lg font-bold text-[#0C3D4C]">
            {coachOptions[selected].heading}
          </h4>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            {coachOptions[selected].text}
          </p>
          <button
            type="button"
            onClick={goToSearch}
            className="mt-4 rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white hover:bg-[#0C3D4C]"
          >
            Back to Bus Search
          </button>
        </div>
      </section>

      <section className="bg-white px-5 py-10 sm:px-8 lg:px-10">
        <h3 className="text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
          Complete Guide to Online Bus Ticket Booking
        </h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Make informed travel decisions, compare journey options and prepare for your next intercity bus trip.
        </p>

        <div className="mt-7 grid gap-5 md:grid-cols-2">
          {topics.map(([title, text]) => (
            <article
              key={title}
              className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6 transition hover:border-[#8bcbd6]"
            >
              <h4 className="text-lg font-extrabold text-[#0C3D4C]">
                {title}
              </h4>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {text}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#0C3D4C] px-5 py-10 text-white sm:px-8 lg:px-10">
        <h3 className="text-2xl font-extrabold">
          Your Bus Travel Checklist
        </h3>
        <p className="mt-2 text-sm text-white/80">
          Tick each item as you prepare for your journey.
        </p>

        <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/20">
          <div
            className="h-full rounded-full bg-[#91d05a] transition-all"
            style={{ width: (checked.length / checklist.length * 100) + "%" }}
          />
        </div>

        <p aria-live="polite" className="mt-3 text-sm font-semibold text-[#9de4ef]">
          {checked.length} of {checklist.length} items completed
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {checklist.map((item, index) => (
            <label
              key={item}
              className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/15 bg-white/10 p-4 text-sm"
            >
              <input
                type="checkbox"
                checked={checked.includes(index)}
                onChange={() => toggleItem(index)}
                className="h-5 w-5 accent-[#91d05a]"
              />
              <span>{item}</span>
            </label>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setChecked([])}
          className="mt-5 rounded-xl border border-white/40 px-5 py-2.5 text-sm font-bold hover:bg-white/10"
        >
          Reset Checklist
        </button>
      </section>

      <section className="bg-[#f3f9fb] px-5 py-10 sm:px-8 lg:px-10">
        {/*
        <h3 className="text-2xl font-extrabold text-[#0C3D4C]">
          More Questions About Bus Travel
        </h3>

        <div className="mt-5 space-y-3">
          {faqs.map(([question, answer]) => (
            <details
              key={question}
              className="rounded-xl border border-[#d7e9ed] bg-white p-4"
            >
              <summary className="cursor-pointer text-sm font-bold text-[#0C3D4C]">
                {question}
              </summary>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {answer}
              </p>
            </details>
          ))}
        </div>
        */}

        <div className="mt-7 rounded-2xl border border-[#d7e9ed] bg-white p-6">
          <h4 className="text-xl font-extrabold text-[#0C3D4C]">
            Ready to Plan Your Next Bus Journey?
          </h4>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Explore available bus services or contact our support team for booking assistance.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={goToSearch}
              className="rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white hover:bg-[#0C3D4C]"
            >
              Search Buses
            </button>

            <Link
              href="/contact"
              className="rounded-xl border border-[#026381] px-5 py-3 text-sm font-bold text-[#026381]"
            >
              Contact Support
            </Link>

            <Link
              href="/refund-policy"
              className="rounded-xl border border-[#d7e9ed] px-5 py-3 text-sm font-bold text-[#0C3D4C]"
            >
              Refund Policy
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
