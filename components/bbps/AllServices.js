"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const services = [
  {
    title: "Recharges",
    text: "finUnique BBPS makes supported mobile and DTH recharges quick and convenient, helping users maintain access to essential communication and entertainment services.",
    image: "/allservices/recharge.png",
    href: "/service-payment/mobile",
  },
  {
    title: "Utility Payments",
    text: "Access supported electricity, water, gas, broadband, and other recurring bill categories through a clear digital payment experience.",
    image: "/allservices/Banking.PNG",
    href: "/service-payment/electricity",
  },
  {
    title: "Booking",
    text: "Explore available travel and booking categories with simple navigation, relevant information, and access to the finUnique booking platform.",
    image: "/allservices/booking.png",
    href: "/booking",
  },
  {
    title: "Financial Payments",
    text: "Review supported financial payment categories and keep eligible obligations organized through available digital services.",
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
                <Image
                  src={service.image}
                  alt={`${service.title} service screen`}
                  width={500}
                  height={850}
                  quality={100}
                  className="h-[390px] w-full rounded-[32px] bg-white object-cover object-top sm:h-[460px]"
                />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
