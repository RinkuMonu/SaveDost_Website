"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const CARD_BORDER = "#d9e1e5";
const CARD_HOVER_BORDER = "border-[#a9d4dc]";
const SHADOW_HOVER = "hover:shadow-[0_18px_40px_rgba(12,61,76,.10)]";

const SERVICES = [
  {
    key: "recharge-bills",
    label: "Recharge & Bills",
    description: "Mobile, DTH, Electricity and more.",
    href: "/service-payment/mobile",
    image: "/images/home/recharge.png",
    imageAlt: "Recharge and Bills illustration",
    popular: false,
  },
  {
    key: "ticket-booking",
    label: "Ticket Booking",
    description: "Book Flights, Trains and Buses.",
    href: "/booking",
    image: "/images/home/ticket.png",
    imageAlt: "Ticket Booking illustration",
    popular: false,
  },
  {
    key: "payment-services",
    label: "Payment Services",
    description: "Send Money, Pay Bills and more.",
    href: "/financial-payments",
    image: "/images/home/payment.png",
    imageAlt: "Payment Services illustration",
    popular: true,
  },
  {
    key: "loans",
    label: "Loans",
    description: "Financial solutions for your needs.",
    href: "/instant-loan",
    image: "/images/home/loans.png",
    imageAlt: "Loans illustration",
    popular: false,
  },
  {
    key: "insurance",
    label: "Insurance",
    description: "Secure your future with trusted plans.",
    href: "/insurance",
    image: "/images/home/insurance.png",
    imageAlt: "Insurance illustration",
    popular: false,
  },
];

function useScrollFadeIn() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = ref.current;
    if (!el) return;
    if (prefersReduced) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}

export default function OurServicesSection() {
  const { ref, visible } = useScrollFadeIn();
  const baseCard =
    "group block h-full rounded-2xl border border-[#d9e1e5] bg-white p-5 sm:p-6 shadow-sm transition duration-300 hover:-translate-y-1 " +
    CARD_HOVER_BORDER +
    " " +
    SHADOW_HOVER +
    " focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00a8e8]";
  return (
    <section ref={ref} className={`overflow-hidden ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"} transition-all duration-700 ease-out bg-[#f4f9fa] py-10 sm:py-14`} aria-label="Our services">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0289ad]">
            Our Services
          </p>
          <h2 className="mx-auto mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
            Everything you need, <span className="text-[#00a8e8]">in one place</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            From everyday payments to essential services — Finunique has it all.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {SERVICES.map((service) => {
            const cardClass =
              baseCard + (service.popular ? " border-[#00a8e8] bg-[#e8f7ff]" : "");
            return (
              <Link
                key={service.key}
                href={service.href}
                className={cardClass}
                aria-label={`Explore ${service.label}`}
              >
                <div className="flex min-h-[110px] h-[110px] sm:h-[120px] flex-1 items-center justify-center px-4">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    width={240}
                    height={120}
                    className="max-w-full max-h-full object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="border-t border-[#dfe5e8] pt-4 mt-2">
                  <div className={`flex items-center justify-between gap-2 ${service.popular ? "mb-1" : ""}`}>
                    <h3 className="text-base font-extrabold tracking-tight text-[#111827] sm:text-lg">
                      {service.label}
                    </h3>
                    {service.popular && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#026381] px-2 py-0.5 text-[10px] font-bold text-white uppercase tracking-tighter">
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{service.description}</p>
                  <p className="mt-2 flex items-center gap-1 text-sm font-semibold text-[#00a8e8]">
                    Explore <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
