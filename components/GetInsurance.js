"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bike,
  Car,
  CarFront,
  HeartPulse,
  House,
  Landmark,
  Plane,
  ShieldCheck,
  Truck,
  Wallet,
} from "lucide-react";

const options = [
  { icon: Bike, title: "Bike Insurance", text: "Explore cover for eligible damage, theft, and third-party liability for your two-wheeler.", href: "/insurance/bike-insurance" },
  { icon: Car, title: "Car Insurance", text: "Compare policy options for private cars, including eligible own-damage and third-party cover.", href: "/insurance/car-insurance" },
  { icon: CarFront, title: "Taxi Insurance", text: "Explore insurance options for eligible taxis and passenger vehicles used commercially.", href: "/insurance/taxi-insurance" },
  { icon: Truck, title: "Commercial Vehicle", text: "Review cover options for eligible goods carriers and other commercial vehicles.", href: "/insurance/commercial-vehicle" },
  { icon: HeartPulse, title: "Health Insurance", text: "Learn about hospitalization cover, medical expenses, waiting periods, and family options.", href: "/insurance/health-insurance" },
  { icon: ShieldCheck, title: "Life Insurance", text: "Explore life cover and policy terms that may support long-term family protection.", href: "/insurance/life-insurance" },
  { icon: Wallet, title: "Hospicash", text: "Understand fixed daily cash benefits for eligible hospital stays and their policy limits.", href: "/insurance/hospicash" },
  { icon: Landmark, title: "Credit Life", text: "Learn how eligible credit-life cover may help with outstanding loan liabilities.", href: "/insurance/credit-life" },
  { icon: Plane, title: "Travel Insurance", text: "Ask about cover options for eligible trips, travel disruptions, or medical emergencies abroad.", href: "/contact", actionLabel: "Ask about options" },
  { icon: House, title: "General Insurance", text: "Ask about other general cover needs, such as home or personal-accident protection.", href: "/contact", actionLabel: "Ask about options" },
];

export default function GetInsurance() {
  return (
    <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
            Insurance Categories
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
            Explore cover for what matters
          </h2>
          <p className="mt-3 text-base leading-7 text-slate-600">
            Choose a category to review relevant guidance. Product availability, benefits, and
            eligibility are subject to insurer terms.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {options.map(({ icon: Icon, title, text, href, actionLabel }) => (
            <article
              key={title}
              className="flex flex-col rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-[0_10px_25px_rgba(12,61,76,0.06)] transition hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(12,61,76,0.11)]"
            >
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#dff3f7] text-[#027f9f]">
                <Icon size={27} />
              </span>
              <h3 className="mt-5 text-xl font-extrabold text-[#0C3D4C]">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{text}</p>
              <Link
                href={href}
                className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#0289ad]"
              >
                {actionLabel || "View Details"}{" "}
                <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
