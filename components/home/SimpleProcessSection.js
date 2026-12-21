"use client";

import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Fragment, useEffect, useRef, useState } from "react";

const CARD_BORDER = "#d9e1e5";
const CARD_HOVER_BORDER = "border-[#a9d4dc]";
const SHADOW_HOVER = "hover:shadow-[0_18px_40px_rgba(12,61,76,.10)]";

const STEPS = [
  {
    number: 1,
    title: "Create Your Account",
    description: "Sign up and complete your KYC.",
    image: "/home/Create%20Your%20Account.jpg",
    imageAlt: "Create Your Account illustration",
  },
  {
    number: 2,
    title: "Add Money to Wallet",
    description: "Use your preferred payment method.",
    image: "/home/Add%20Money%20to%20Wallet.jpg",
    imageAlt: "Add Money to Wallet illustration",
  },
  {
    number: 3,
    title: "Start Using Finunique",
    description: "Recharge, pay bills and book services.",
    image: "/home/Start%20Using%20Finunique.jpg",
    imageAlt: "Start Using Finunique illustration",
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

export default function SimpleProcessSection() {
  const { ref, visible } = useScrollFadeIn();
  const baseCard =
    "group flex flex-col h-full items-center gap-4 rounded-2xl border border-[#d9e1e5] bg-white p-5 sm:p-6 shadow-sm transition duration-300 hover:-translate-y-1 " +
    CARD_HOVER_BORDER +
    " " +
    SHADOW_HOVER +
    " focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00a8e8]";
  return (
    <section ref={ref} className={`overflow-hidden ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"} transition-all duration-700 ease-out bg-white py-10 sm:py-14`} aria-label="Simple process">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0289ad]">
            Simple Process
          </p>
          <h2 className="mx-auto mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
            Get started in <span className="text-[#00a8e8]">3 easy steps</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            Join Finunique and enjoy seamless digital services in just a few clicks.
          </p>
        </div>
        <div className="mt-10 relative flex items-center justify-center gap-4 sm:gap-8 md:flex-row flex-col">
          {STEPS.map((step, index) => {
            const isLast = index === STEPS.length - 1;
            return (
              <Fragment key={step.number}>
                <div className="flex flex-col items-center gap-4 h-full">
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#00a8e8] bg-white text-[#00a8e8] font-extrabold text-sm shadow-sm">
                    {step.number}
                  </div>
                  <div className={baseCard} aria-label={`Step ${step.number}: ${step.title}`}>
                    <div className="flex min-h-[110px] h-[110px] sm:h-[120px] flex-1 items-center justify-center px-4">
                      <Image
                        src={step.image}
                        alt={step.imageAlt}
                        width={240}
                        height={120}
                        className="max-w-full max-h-full object-contain"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="border-t border-[#dfe5e8] pt-4 mt-2 text-center">
                      <h3 className="text-base font-extrabold tracking-tight text-[#111827] sm:text-lg">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{step.description}</p>
                    </div>
                  </div>
                </div>
                {!isLast && (
                  <div key={`arrow-${step.number}`} className="hidden md:block flex-shrink-0 mt-2">
                    <ArrowRight size={20} strokeWidth={2.2} className="text-[#00a8e8]" />
                  </div>
                )}
              </Fragment>
            );
          })}
        </div>
        <div className="mt-8 flex items-center justify-center gap-1 text-sm text-slate-600 md:hidden">
          <span className="flex items-center gap-1">Swipe for more</span>
          <ArrowDown size={16} strokeWidth={2} className="text-[#00a8e8]" />
        </div>
      </div>
    </section>
  );
}
