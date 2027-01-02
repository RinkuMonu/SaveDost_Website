import { HotelSectionReveal, HotelCheckmarkDraw } from "./HotelReveal";
import {
  Headphones,
  Hotel,
  LockKeyhole,
  ShieldCheck,
  TicketCheck,
} from "lucide-react";

const advantages = [
  [
    Hotel,
    "Search by city",
    "Compare stays by destination city and travel dates in one place.",
  ],
  [
    TicketCheck,
    "Room & bed types",
    "Pick single, double, twin, or family rooms from available options.",
  ],
  [
    ShieldCheck,
    "Voucher & ID proof",
    "Save your hotel voucher and carry original valid photo ID for check-in.",
  ],
  [
    Headphones,
    "Helpful support",
    "Reach Finunique support when you need guidance about a booking.",
  ],
];

const checklistItems = [
  "Select the correct stay",
  "Keep check-in & check-out details ready",
  "Verify guest and room details",
  "Save the voucher reference",
];

const checklistText = {
  "Select the correct stay": "Verify destination city, check-in, and check-out dates before continuing.",
  "Keep check-in & check-out details ready": "Note the property's check-in and check-out hours for your chosen room.",
  "Verify guest and room details": "Check guest names, room type, and payable amount before payment.",
  "Save the voucher reference": "Keep the booking reference and downloaded voucher PDF handy.",
};

export default function HotelServiceInformation() {
  return (
    <div className="mt-16 overflow-hidden rounded-[28px] border border-[#d9e9ec] bg-white shadow-[0_18px_45px_rgba(12,61,76,.07)]">
      <section className="border-t border-[#e1edef] bg-[#0C3D4C] px-6 py-14 text-white sm:px-10 lg:px-14 lg:py-18">
        <HotelSectionReveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#9de4ef]">
            The Finunique advantage
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            A clearer way to manage your stay
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/65">
            Useful tools, supported services and helpful guidance come together in one convenient
            digital experience.
          </p>
          <div className="mt-4 h-[2px] w-[60%] mx-auto bg-[repeating-linear-gradient(to_right,#9de4ef_0_4px,transparent_4px_8px)]" aria-hidden="true" />
        </HotelSectionReveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map(([BenefitIcon, title, text], index) => (
            <HotelSectionReveal key={title} delay={index * 0.07} className="h-full">
              <article className="h-full rounded-[24px] border border-white/10 bg-white/7 p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-[#91d05a]">
                  <BenefitIcon size={22} />
                </span>
                <h3 className="mt-5 text-lg font-extrabold">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/65">{text}</p>
              </article>
            </HotelSectionReveal>
          ))}
        </div>
      </section>

      <section className="grid gap-10 border-t border-[#e1edef] px-6 py-14 sm:px-10 lg:grid-cols-[.9fr_1.1fr] lg:px-14 lg:py-16">
        <HotelSectionReveal direction="left">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
            Before you continue
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#0C3D4C]">A quick stay checklist</h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            A minute spent checking the information can help prevent issues with your stay.
          </p>
          <div className="mt-4 h-[2px] w-[60%] bg-[repeating-linear-gradient(to_right,#0289ad_0_4px,transparent_4px_8px)]" aria-hidden="true" />
        </HotelSectionReveal>
        <div className="grid gap-3 sm:grid-cols-2">
          {checklistItems.map((text, index) => (
            <HotelSectionReveal key={text} delay={index * 0.06}>
              <div className="flex h-full items-start gap-3 rounded-[24px] border border-[#dcebed] bg-[#f8fbfc] p-4 text-sm font-semibold leading-6 text-[#315a67]">
                <HotelCheckmarkDraw size={19} className="mt-0.5" /> {checklistText[text]}
              </div>
            </HotelSectionReveal>
          ))}
        </div>
      </section>

      <section className="border-t border-[#e1edef] bg-[#f6fafb] px-6 py-14 sm:px-10 lg:px-14 lg:py-16">
        <HotelSectionReveal>
          <div className="flex flex-col gap-4 rounded-2xl bg-[#eaf7f9] p-6 sm:flex-row sm:items-center">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-[#026381]">
              <ShieldCheck size={24} />
            </span>
            <div>
              <h2 className="text-lg font-extrabold text-[#0C3D4C]">
                Protect your payment information
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Check every number before confirming, and never share an OTP, password or payment
                credential with another person.
              </p>
            </div>
            <p className="flex shrink-0 items-center gap-2 text-xs font-bold text-[#026381] sm:ml-auto">
              <LockKeyhole size={15} /> Stay secure
            </p>
          </div>
        </HotelSectionReveal>
      </section>
    </div>
  );
}
