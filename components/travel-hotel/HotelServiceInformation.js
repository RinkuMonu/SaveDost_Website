import Image from "next/image";
import { HotelSectionReveal, HotelCheckmarkDraw } from "./HotelReveal";
import {
  CheckCircle2,
  FileCheck2,
  Headphones,
  Hotel,
  LockKeyhole,
  ShieldCheck,
  Smartphone,
  TicketCheck,
} from "lucide-react";

const actions = [
  [
    "Search destinations",
    "Enter the city and check-in/check-out dates for the stay.",
  ],
  [
    "Compare properties",
    "Review available hotels, room types, and displayed prices.",
  ],
  [
    "Choose a room",
    "Select an eligible room option that suits the trip.",
  ],
  [
    "Review & confirm",
    "Check guest details, property conditions, and cancellation before confirming.",
  ],
];

const processSteps = [
  [
    Smartphone,
    "Enter stay details",
    "Provide destination city, check-in/check-out dates, rooms, and guests as requested.",
  ],
  [
    FileCheck2,
    "Review carefully",
    "Confirm the property, room, guest details, and payable amount before proceeding.",
  ],
  [
    CheckCircle2,
    "Complete securely",
    "Continue through Finunique and retain the transaction reference for your records.",
  ],
];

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

const faqs = [
  [
    "What details will I need?",
    "Keep destination city, check-in/check-out dates, and guest details available before you begin.",
  ],
  [
    "When is a booking complete?",
    "Treat the booking as complete only after you receive a successful status and booking reference.",
  ],
  [
    "What if the status is pending?",
    "Avoid paying again immediately. Keep the reference and contact Finunique support if the status does not update.",
  ],
  [
    "How are cancellations handled?",
    "Cancellation terms and refund amounts depend on the room selected and how close to the stay you cancel—check before confirming.",
  ],
];

export default function HotelServiceInformation({ service }) {
  const description =
    "Hotel booking lets you search stays by destination city and check-in/check-out dates before choosing an available property and room. Reviewing location, room and bed types, meal plans (EP/CP/MAP/AP), guest and room counts, taxes, ID proof at check-in, and free-cancellation deadlines before payment helps you plan the right stay.";

  return (
    <div className="mt-16 overflow-hidden rounded-[28px] border border-[#d9e9ec] bg-white shadow-[0_18px_45px_rgba(12,61,76,.07)]">
      {/* About this service */}
      <section className="grid items-center gap-10 bg-[#eef8fa] px-6 py-12 sm:px-10 lg:grid-cols-[1fr_.8fr] lg:px-14 lg:py-16">
        <HotelSectionReveal direction="left">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
            About stays
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
            Understanding Hotel Booking
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600">{description}</p>
          <div className="mt-4 h-[2px] w-[60%] bg-[repeating-linear-gradient(to_right,#0289ad_0_4px,transparent_4px_8px)]" aria-hidden="true" />
        </HotelSectionReveal>
        <HotelSectionReveal direction="right" delay={0.1} className="mx-auto w-full max-w-md">
          <div className="relative h-64 overflow-hidden sm:h-72">
            <Image
              src="/booking/hotel1.png"
              alt={`Hotel booking with Finunique`}
              fill
              sizes="(max-width: 1024px) 90vw, 420px"
              className="object-contain mix-blend-multiply"
            />
          </div>
        </HotelSectionReveal>
      </section>

      {/* What you can do */}
      <section className="border-t border-[#dcebed] bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <HotelSectionReveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
            Travel possibilities
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#0C3D4C] sm:text-4xl">
            What you can do with hotel booking
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Explore the main actions available for stays through supported providers.
          </p>
          <div className="mt-4 h-[2px] w-[60%] mx-auto bg-[repeating-linear-gradient(to_right,#0289ad_0_4px,transparent_4px_8px)]" aria-hidden="true" />
        </HotelSectionReveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {actions.map(([title, text], index) => (
            <HotelSectionReveal key={title} delay={index * 0.06} className="h-full">
              <article className="group relative h-full overflow-hidden rounded-[24px] border border-[#dcebed] bg-[#f8fbfc] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#9bd3de] hover:shadow-[0_16px_34px_rgba(12,61,76,.09)]">
                <span className="absolute right-4 top-3 text-5xl font-black text-[#e3f1f4]">
                  0{index + 1}
                </span>
                <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-[#e5f5f8] text-[#026381]">
                  <CheckCircle2 size={20} />
                </span>
                <h3 className="relative mt-5 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="relative mt-3 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            </HotelSectionReveal>
          ))}
        </div>
      </section>

      {/* How to continue */}
      <section className="px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <HotelSectionReveal className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
            Simple process
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#0C3D4C]">
            How to continue with Finunique
          </h2>
          <div className="mt-4 h-[2px] w-[60%] bg-[repeating-linear-gradient(to_right,#0289ad_0_4px,transparent_4px_8px)]" aria-hidden="true" />
        </HotelSectionReveal>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {processSteps.map(([StepIcon, title, text], index) => (
            <HotelSectionReveal key={title} delay={index * 0.08} className="h-full">
              <article className="h-full rounded-[24px] border border-[#dcebed] bg-[#fbfdfe] p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#e5f5f8] text-[#026381]">
                  <StepIcon size={21} />
                </span>
                <p className="mt-5 text-xs font-black text-[#82b956]">0{index + 1}</p>
                <h3 className="mt-2 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            </HotelSectionReveal>
          ))}
        </div>
      </section>

      {/* The Finunique advantage */}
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

      {/* Quick checklist */}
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

      {/* Questions */}
      <section className="border-t border-[#e1edef] bg-[#f6fafb] px-6 py-14 sm:px-10 lg:px-14 lg:py-16">
        <HotelSectionReveal className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
            Helpful answers
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#0C3D4C]">
            Questions about Hotel Booking
          </h2>
          <div className="mt-4 h-[2px] w-[60%] bg-[repeating-linear-gradient(to_right,#0289ad_0_4px,transparent_4px_8px)]" aria-hidden="true" />
        </HotelSectionReveal>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {faqs.map(([question, answer], index) => (
            <HotelSectionReveal key={question} delay={index * 0.07} className="h-full">
              <article className="h-full rounded-[24px] border border-[#dcebed] bg-white p-6">
                <h3 className="font-extrabold text-[#0C3D4C]">{question}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{answer}</p>
              </article>
            </HotelSectionReveal>
          ))}
        </div>
        <HotelSectionReveal className="mt-8">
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
