"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Bus,
  CheckCircle2,
  CreditCard,
  Droplets,
  Flame,
  Landmark,
  Lightbulb,
  PhoneCall,
  Plane,
  ShieldCheck,
  Train,
  Wifi,
  Zap,
} from "lucide-react";

const services = [
  {
    title: "Recharges",
    text: "finUnique BBPS makes supported mobile and DTH recharges quick and convenient, helping users maintain access to essential communication and entertainment services.",
    highlights: [
      "Prepaid & Postpaid mobile recharges across major telecom operators",
      "DTH, Data Card, and FASTag top-ups with instant confirmation",
      "24x7 availability with digital transaction receipts",
    ],
    image: "/allservices/recharge.png",
    href: "/service-payment/mobile",
  },
  {
    title: "Utility Payments",
    text: "Access supported electricity, water, gas, broadband, and other recurring bill categories through a clear digital payment experience.",
    highlights: [
      "Fetch exact bill amount and due date before paying",
      "Covers electricity, water, piped gas, and broadband",
      "Verified BBPS reference ID for every payment",
    ],
    image: "/allservices/Banking.PNG",
    href: "/service-payment/electricity",
  },
  {
    title: "Booking",
    text: "Explore available travel and booking categories with simple navigation, relevant information, and access to the finUnique booking platform.",
    highlights: [
      "Flights, trains, buses, and hotel stays in one place",
      "Transparent fare details and quick e-ticket confirmation",
      "Assisted booking support for local customers",
    ],
    image: "/allservices/booking.png",
    href: "/booking",
  },
  {
    title: "Financial Payments",
    text: "Review supported financial payment categories and keep eligible obligations organized through available digital services.",
    highlights: [
      "Loan EMI, credit card bills, and insurance premiums",
      "Timely settlement to help avoid late-payment charges",
      "Easy record-keeping with downloadable receipts",
    ],
    image: "/allservices/finance.png",
    href: "/financial-payments",
  },
];

export default function AllServices() {
  return (
    <section className="bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
            Available Categories
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
            Services available through finUnique
          </h2>
        </div>

        {services.map((service, index) => (
          <article
            key={service.title}
            className={`grid items-center gap-8 border-b border-[#e0eef1] py-12 last:border-b-0 lg:grid-cols-2 lg:gap-14 ${index % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0289ad]">
                BBPS Service
              </p>
              <h3 className="mt-3 text-3xl font-extrabold text-[#0C3D4C] sm:text-4xl">
                {service.title}
              </h3>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">{service.text}</p>
              {service.highlights && (
                <ul className="mt-5 space-y-2.5">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-[#0289ad]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              <Link
                href={service.href}
                className="group mt-6 inline-flex items-center gap-2 rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0C3D4C]"
              >
                Explore Service{" "}
                <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden rounded-[26px] border border-[#d7e9ed] bg-gradient-to-br from-[#eaf6f9] via-[#f4fafb] to-[#dff3f7] p-6 shadow-[0_12px_32px_rgba(12,61,76,0.06)] sm:min-h-[430px]">
              {/* Soft ambient glow behind the phone */}
              <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#0289ad]/15 blur-3xl" />

              {/* Sleek Mobile Mockup Frame */}
              <div className="relative z-10 w-[250px] rounded-[42px] border-[8px] border-[#0a2f3b] bg-[#0a2f3b] p-[3px] shadow-[0_32px_70px_rgba(12,61,76,0.32)] ring-1 ring-white/40 transition duration-300 hover:-translate-y-1.5 sm:w-[290px]">
                {/* Side hardware buttons */}
                <span className="absolute -left-[10px] top-24 h-8 w-[3px] rounded-l bg-[#0a2f3b]" />
                <span className="absolute -left-[10px] top-36 h-12 w-[3px] rounded-l bg-[#0a2f3b]" />
                <span className="absolute -right-[10px] top-28 h-14 w-[3px] rounded-r bg-[#0a2f3b]" />

                {/* Finunique Logo replacing the circular app icon next to Balance on Recharges screen */}
                {index === 0 && (
                  <div className="absolute left-[14px] top-[33px] z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white p-1.5 shadow-sm sm:left-[16px] sm:top-[37px] sm:h-10 sm:w-10">
                    <Image
                      src="/bbps/finunique-logo.png"
                      alt="Finunique"
                      width={32}
                      height={32}
                      className="h-full w-full object-contain"
                    />
                  </div>
                )}
                {index === 1 ? (
                  <div className="flex h-[390px] w-full flex-col justify-between overflow-hidden rounded-[32px] bg-[#f4fafb] p-3.5 sm:h-[460px] sm:p-4">
                    <div>
                      {/* App Header */}
                      <div className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#0C3D4C] to-[#026381] px-3.5 py-3 text-white shadow-sm">
                        <div className="flex items-center gap-2">
                          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white p-1">
                            <Image
                              src="/bbps/finunique-logo.png"
                              alt="Finunique"
                              width={24}
                              height={24}
                              className="h-full w-full object-contain"
                            />
                          </div>
                          <div>
                            <p className="text-[10px] font-medium text-white/80">BBPS Utility</p>
                            <p className="text-xs font-extrabold">Pay Utility Bills</p>
                          </div>
                        </div>
                        <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold">
                          24x7
                        </span>
                      </div>

                      {/* Utility Categories Grid */}
                      <div className="mt-3 rounded-2xl border border-[#d7e9ed] bg-white p-3 shadow-sm">
                        <p className="text-[11px] font-extrabold text-[#0C3D4C]">
                          Select Utility Category
                        </p>
                        <div className="mt-2.5 grid grid-cols-3 gap-2">
                          {[
                            { label: "Electricity", Icon: Zap, color: "bg-amber-50 text-amber-600" },
                            { label: "Water", Icon: Droplets, color: "bg-sky-50 text-sky-600" },
                            { label: "Piped Gas", Icon: Flame, color: "bg-orange-50 text-orange-600" },
                            { label: "Broadband", Icon: Wifi, color: "bg-indigo-50 text-indigo-600" },
                            { label: "Landline", Icon: PhoneCall, color: "bg-teal-50 text-teal-600" },
                            { label: "Prepaid", Icon: Lightbulb, color: "bg-emerald-50 text-emerald-600" },
                          ].map(({ label, Icon, color }) => (
                            <div
                              key={label}
                              className="flex flex-col items-center rounded-xl border border-[#eaf3f5] bg-[#f9fcfd] p-2 text-center"
                            >
                              <span
                                className={`grid h-7 w-7 place-items-center rounded-lg ${color}`}
                              >
                                <Icon size={14} />
                              </span>
                              <span className="mt-1 text-[10px] font-semibold text-[#0C3D4C]">
                                {label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Sample Fetched Bill Card */}
                      <div className="mt-3 rounded-2xl border border-[#d7e9ed] bg-white p-3 shadow-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#0289ad]">
                            Fetched Bill
                          </span>
                          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-bold text-emerald-700">
                            Verified
                          </span>
                        </div>
                        <p className="mt-1 text-xs font-extrabold text-[#0C3D4C]">
                          State Electricity Board
                        </p>
                        <div className="mt-2 flex items-center justify-between border-t border-[#eaf3f5] pt-2">
                          <div>
                            <p className="text-[10px] text-slate-500">Due Amount</p>
                            <p className="text-sm font-extrabold text-[#0C3D4C]">₹1,480.00</p>
                          </div>
                          <span className="rounded-lg bg-[#026381] px-3 py-1.5 text-[10px] font-bold text-white">
                            Pay Now
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-center text-[10px] font-semibold text-slate-400">
                      Instant BBPS Digital Receipt
                    </p>
                  </div>
                ) : index === 2 ? (
                  <div className="flex h-[390px] w-full flex-col justify-between overflow-hidden rounded-[32px] bg-[#f4fafb] p-3.5 sm:h-[460px] sm:p-4">
                    <div>
                      {/* App Header */}
                      <div className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#0C3D4C] to-[#026381] px-3.5 py-3 text-white shadow-sm">
                        <div className="flex items-center gap-2">
                          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white p-1">
                            <Image
                              src="/bbps/finunique-logo.png"
                              alt="Finunique"
                              width={24}
                              height={24}
                              className="h-full w-full object-contain"
                            />
                          </div>
                          <div>
                            <p className="text-[10px] font-medium text-white/80">finUnique Travel</p>
                            <p className="text-xs font-extrabold">Tickets &amp; Stays</p>
                          </div>
                        </div>
                        <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold">
                          Easy Book
                        </span>
                      </div>

                      {/* Travel Modes */}
                      <div className="mt-3 grid grid-cols-4 gap-2 rounded-2xl border border-[#d7e9ed] bg-white p-2.5 shadow-sm">
                        {[
                          { label: "Flight", Icon: Plane, active: true },
                          { label: "Train", Icon: Train, active: false },
                          { label: "Bus", Icon: Bus, active: false },
                          { label: "Hotel", Icon: Building2, active: false },
                        ].map(({ label, Icon, active }) => (
                          <div
                            key={label}
                            className={`flex flex-col items-center rounded-xl p-2 text-center ${
                              active
                                ? "bg-[#026381] text-white"
                                : "bg-[#f4fafb] text-[#0C3D4C]"
                            }`}
                          >
                            <Icon size={14} />
                            <span className="mt-1 text-[10px] font-bold">{label}</span>
                          </div>
                        ))}
                      </div>

                      {/* Search Route Card */}
                      <div className="mt-3 rounded-2xl border border-[#d7e9ed] bg-white p-3 shadow-sm">
                        <div className="flex items-center justify-between text-[10px] text-slate-500">
                          <span>From</span>
                          <span>To</span>
                        </div>
                        <div className="mt-1 flex items-center justify-between text-xs font-extrabold text-[#0C3D4C]">
                          <span>Jaipur (JAI)</span>
                          <span className="text-[#0289ad]">→</span>
                          <span>Delhi (DEL)</span>
                        </div>
                        <div className="mt-2.5 flex items-center justify-between rounded-xl bg-[#f4fafb] px-2.5 py-2 text-[10px]">
                          <span className="font-semibold text-slate-600">Departure: Tomorrow</span>
                          <span className="font-bold text-[#026381]">1 Traveller</span>
                        </div>
                        <div className="mt-2.5 rounded-xl bg-[#026381] py-2 text-center text-[11px] font-bold text-white">
                          Search Available Options
                        </div>
                      </div>
                    </div>

                    <p className="text-center text-[10px] font-semibold text-slate-400">
                      Instant E-Ticket &amp; Booking Confirmation
                    </p>
                  </div>
                ) : index === 3 ? (
                  <div className="flex h-[390px] w-full flex-col justify-between overflow-hidden rounded-[32px] bg-[#f4fafb] p-3.5 sm:h-[460px] sm:p-4">
                    <div>
                      {/* App Header */}
                      <div className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#0C3D4C] to-[#026381] px-3.5 py-3 text-white shadow-sm">
                        <div className="flex items-center gap-2">
                          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white p-1">
                            <Image
                              src="/bbps/finunique-logo.png"
                              alt="Finunique"
                              width={24}
                              height={24}
                              className="h-full w-full object-contain"
                            />
                          </div>
                          <div>
                            <p className="text-[10px] font-medium text-white/80">BBPS Finance</p>
                            <p className="text-xs font-extrabold">Financial Payments</p>
                          </div>
                        </div>
                        <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold">
                          Secure
                        </span>
                      </div>

                      {/* Financial Categories */}
                      <div className="mt-3 rounded-2xl border border-[#d7e9ed] bg-white p-3 shadow-sm">
                        <p className="text-[11px] font-extrabold text-[#0C3D4C]">
                          Supported Obligations
                        </p>
                        <div className="mt-2.5 grid grid-cols-3 gap-2">
                          {[
                            { label: "Loan EMI", Icon: Landmark, color: "bg-sky-50 text-sky-600" },
                            {
                              label: "Credit Card",
                              Icon: CreditCard,
                              color: "bg-indigo-50 text-indigo-600",
                            },
                            {
                              label: "Insurance",
                              Icon: ShieldCheck,
                              color: "bg-emerald-50 text-emerald-600",
                            },
                          ].map(({ label, Icon, color }) => (
                            <div
                              key={label}
                              className="flex flex-col items-center rounded-xl border border-[#eaf3f5] bg-[#f9fcfd] p-2 text-center"
                            >
                              <span
                                className={`grid h-7 w-7 place-items-center rounded-lg ${color}`}
                              >
                                <Icon size={14} />
                              </span>
                              <span className="mt-1 text-[10px] font-semibold text-[#0C3D4C]">
                                {label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Sample EMI Due Card */}
                      <div className="mt-3 rounded-2xl border border-[#d7e9ed] bg-white p-3 shadow-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#0289ad]">
                            Upcoming EMI
                          </span>
                          <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[9px] font-bold text-amber-700">
                            Due in 3 days
                          </span>
                        </div>
                        <p className="mt-1 text-xs font-extrabold text-[#0C3D4C]">
                          NBFC / Bank Loan Account
                        </p>
                        <div className="mt-2 flex items-center justify-between border-t border-[#eaf3f5] pt-2">
                          <div>
                            <p className="text-[10px] text-slate-500">Installment</p>
                            <p className="text-sm font-extrabold text-[#0C3D4C]">₹4,250.00</p>
                          </div>
                          <span className="rounded-lg bg-[#026381] px-3 py-1.5 text-[10px] font-bold text-white">
                            Pay EMI
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-center text-[10px] font-semibold text-slate-400">
                      Instant BBPS Reference &amp; Receipt
                    </p>
                  </div>
                ) : (
                  <Image
                    src={service.image}
                    alt={`${service.title} service screen`}
                    width={500}
                    height={850}
                    quality={100}
                    className="h-[390px] w-full rounded-[32px] bg-white object-cover object-top sm:h-[460px]"
                  />
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
