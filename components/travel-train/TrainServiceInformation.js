import Image from "next/image";
import { TrainSectionReveal, TrainTrackDash, TrainCheckmarkDraw } from "./TrainReveal";
import {
  CalendarClock,
  CheckCircle2,
  FileCheck2,
  Headphones,
  LockKeyhole,
  MapPin,
  ShieldCheck,
  Smartphone,
  TicketCheck,
  TrainFront,
} from "lucide-react";

const actions = [
  [
    "Search rail journeys",
    "Enter departure station, destination station, and travel date to explore eligible trains.",
  ],
  [
    "Choose class & compare fares",
    "Review Sleeper, 3AC, 2AC, 1AC, and Chair Car options with schedule and fare details.",
  ],
  [
    "Add traveller details",
    "Provide passenger information requested for the journey, matching government photo ID.",
  ],
  [
    "Review PNR & refund terms",
    "Check PNR status, chart preparation timing, and cancellation rules before confirming.",
  ],
];

const processSteps = [
  [
    Smartphone,
    "Enter journey details",
    "Provide departure station, destination station, and travel date as requested.",
  ],
  [
    FileCheck2,
    "Review carefully",
    "Confirm the train, class, passenger details, and payable amount before proceeding.",
  ],
  [
    CheckCircle2,
    "Complete securely",
    "Continue through Finunique and retain the transaction reference for your records.",
  ],
];

const advantages = [
  [
    TrainFront,
    "Search by station",
    "Compare trains by departure station, destination station, and travel date in one place.",
  ],
  [
    TicketCheck,
    "Coach class choice",
    "Pick Sleeper, 3AC, 2AC, 1AC, or Chair Car from available options.",
  ],
  [
    ShieldCheck,
    "PNR & ticket PDF",
    "Track PNR status and save your Ticket PDF handy for the journey.",
  ],
  [
    Headphones,
    "Helpful support",
    "Reach Finunique support when you need guidance about a booking.",
  ],
];

const checklistItems = [
  "Select the correct route",
  "Keep station & platform details ready",
  "Verify passenger and class details",
  "Save the PNR and ticket reference",
];
const checklistText = {
  "Select the correct route": "Verify departure station, destination station, and travel date before continuing.",
  "Keep station & platform details ready": "Note the station codes and platform numbers for your chosen train.",
  "Verify passenger and class details": "Check names, age, gender, coach class, and payable amount before payment.",
  "Save the PNR and ticket reference": "Keep the PNR and downloaded Ticket PDF handy for chart preparation.",
};

const additionalGuidance = [
  [
    "What details will I need?",
    "Keep departure station, destination station, travel date, and passenger details available before you begin.",
  ],
  [
    "When is a booking complete?",
    "Treat the booking as complete only after you receive a successful status and PNR reference.",
  ],
  [
    "What if the status is pending?",
    "Avoid paying again immediately. Keep the reference and contact Finunique support if the status does not update.",
  ],
  [
    "How are cancellations and refunds handled?",
    "Cancellation terms and refund amounts depend on the class selected and how close to departure you cancel—check before confirming.",
  ],
  [
    "What is the difference between AC 3 Tier (3A) and AC 2 Tier (2A)?",
    "3A has eight berths per bay including a middle berth, while 2A has six berths per bay with more headroom and privacy.",
  ],
  [
    "What if my payment went through but booking status shows Pending?",
    "Avoid booking the same ticket twice immediately. Wait for confirmation inside My bookings or contact support.",
  ],
];

export default function TrainServiceInformation({ service }) {
  const description =
    "Train ticket booking lets you search rail journeys by departure station, destination station, and travel date before choosing an available train and coach class. Reviewing departure timings, station and platform details, coach classes (Sleeper, 3AC, 2AC, 1AC, Chair Car), PNR status, chart preparation, ID proof requirements, and cancellation terms before payment helps you plan the right journey.";

  return (
    <div className="mt-16 overflow-hidden rounded-[28px] border border-[#d9e9ec] bg-white shadow-[0_18px_45px_rgba(12,61,76,.07)]">
      {/* About this service */}
      <section className="grid items-center gap-10 bg-[#eef8fa] px-6 py-12 sm:px-10 lg:grid-cols-[1fr_.8fr] lg:px-14 lg:py-16">
        <TrainSectionReveal direction="left">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
            About train travel
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
            Understanding Train Ticket Booking
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600">{description}</p>
          <TrainTrackDash className="mt-4 w-[60%]" />
        </TrainSectionReveal>
        <TrainSectionReveal direction="right" delay={0.1} className="mx-auto w-full max-w-md">
          <div className="relative h-64 overflow-hidden sm:h-72">
            <Image
              src="/booking/train1.png"
              alt={`Train ticket booking with Finunique`}
              fill
              sizes="(max-width: 1024px) 90vw, 420px"
              className="object-contain mix-blend-multiply"
            />
          </div>
        </TrainSectionReveal>
      </section>

      {/* What you can do */}
      <section className="border-t border-[#dcebed] bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <TrainSectionReveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
            Travel possibilities
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#0C3D4C] sm:text-4xl">
            What you can do with train booking
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Explore the main actions available for train travel through supported providers.
          </p>
          <TrainTrackDash className="mt-4 mx-auto w-[60%]" />
        </TrainSectionReveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {actions.map(([title, text], index) => (
            <TrainSectionReveal key={title} delay={index * 0.06} className="h-full">
              <article className="group relative h-full overflow-hidden rounded-xl border border-[#dcebed] border-t-2 border-[#0289ad] bg-[#f8fbfc] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#9bd3de] hover:shadow-[0_16px_34px_rgba(12,61,76,.09)]">
                <span className="absolute right-4 top-3 text-5xl font-black text-[#e3f1f4]">
                  0{index + 1}
                </span>
                <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-[#e5f5f8] text-[#026381]">
                  <CheckCircle2 size={20} />
                </span>
                <h3 className="relative mt-5 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="relative mt-3 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            </TrainSectionReveal>
          ))}
        </div>
      </section>

      {/* How to continue */}
      <section className="px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <TrainSectionReveal className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
            Simple process
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#0C3D4C]">
            How to continue with Finunique
          </h2>
          <TrainTrackDash className="mt-4 w-[60%]" />
        </TrainSectionReveal>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {processSteps.map(([StepIcon, title, text], index) => (
            <TrainSectionReveal key={title} delay={index * 0.08} className="h-full">
              <article className="h-full rounded-xl border border-[#dcebed] border-t-2 border-[#0289ad] bg-[#fbfdfe] p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#e5f5f8] text-[#026381]">
                  <StepIcon size={21} />
                </span>
                <p className="mt-5 text-xs font-black text-[#82b956]">0{index + 1}</p>
                <h3 className="mt-2 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            </TrainSectionReveal>
          ))}
        </div>
      </section>

      {/* The Finunique advantage */}
      <section className="border-t border-[#e1edef] bg-[#0C3D4C] px-6 py-14 text-white sm:px-10 lg:px-14 lg:py-18">
        <TrainSectionReveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#9de4ef]">
            The Finunique advantage
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            A clearer way to manage your train journey
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/65">
            Useful tools, supported services and helpful guidance come together in one convenient
            digital experience.
          </p>
          <TrainTrackDash className="mt-4 mx-auto w-[60%]" />
        </TrainSectionReveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map(([BenefitIcon, title, text], index) => (
            <TrainSectionReveal key={title} delay={index * 0.07} className="h-full">
              <article className="h-full rounded-xl border border-white/10 border-t-2 border-[#0289ad]/60 bg-white/7 p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-[#91d05a]">
                  <BenefitIcon size={22} />
                </span>
                <h3 className="mt-5 text-lg font-extrabold">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/65">{text}</p>
              </article>
            </TrainSectionReveal>
          ))}
        </div>
      </section>

      {/* Quick checklist */}
      <section className="grid gap-10 border-t border-[#e1edef] px-6 py-14 sm:px-10 lg:grid-cols-[.9fr_1.1fr] lg:px-14 lg:py-16">
        <TrainSectionReveal direction="left">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
            Before you continue
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#0C3D4C]">A quick train-travel checklist</h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            A minute spent checking the information can help prevent issues with your journey.
          </p>
          <TrainTrackDash className="mt-4 w-[60%]" />
        </TrainSectionReveal>
        <div className="grid gap-3 sm:grid-cols-2">
          {checklistItems.map((text, index) => (
            <TrainSectionReveal key={text} delay={index * 0.06}>
              <div className="flex h-full items-start gap-3 rounded-xl border border-[#dcebed] border-t-2 border-[#0289ad] bg-[#f8fbfc] p-4 text-sm font-semibold leading-6 text-[#315a67]">
                <TrainCheckmarkDraw size={19} className="mt-0.5" /> {checklistText[text]}
              </div>
            </TrainSectionReveal>
          ))}
        </div>
      </section>

      {/* Additional guidance */}
      <section className="border-t border-[#e1edef] bg-[#f6fafb] px-6 py-14 sm:px-10 lg:px-14 lg:py-16">
        <TrainSectionReveal className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
            Helpful guidance
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#0C3D4C]">
            Additional Train Ticket Booking Guidance
          </h2>
          <TrainTrackDash className="mt-4 w-[60%]" />
        </TrainSectionReveal>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {additionalGuidance.map(([question, answer], index) => (
            <TrainSectionReveal key={question} delay={index * 0.07} className="h-full">
              <article className="h-full rounded-xl border border-[#dcebed] border-t-2 border-[#0289ad] bg-white p-6">
                <h3 className="font-extrabold text-[#0C3D4C]">{question}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{answer}</p>
              </article>
            </TrainSectionReveal>
          ))}
        </div>
        <TrainSectionReveal className="mt-8">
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
        </TrainSectionReveal>
      </section>
    </div>
  );
}
