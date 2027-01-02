import React from "react";
import Image from "next/image";

const CheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="h-5 w-5"
    aria-hidden="true"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="m5 12 4 4L19 6" />
  </svg>
);

const HomeMap = () => {
  const highlights = [
    "Access essential digital services in one place",
    "Manage payments and bill services conveniently",
    "Explore financial services designed for users across India",
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#eef7f8] via-white to-[#f4f8fb] py-14 sm:py-18 lg:py-22">
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#dff3f5] blur-3xl" />
      <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#d8eaf3] blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.08fr] lg:gap-16 lg:px-8">
        <div className="overflow-hidden rounded-[28px] border border-white/80 bg-white p-3 shadow-[0_24px_70px_rgba(12,61,76,0.16)]">
          <div className="relative aspect-[16/11] overflow-hidden rounded-[22px] sm:aspect-[16/10]">
            <Image
              src="/financial-payments-hero-v2.png"
              alt="Digital payments and financial services on a mobile device"
              fill
              sizes="(max-width: 1024px) 100vw, 52vw"
              className="object-cover"
              priority
            />
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#0289ad]">
            Built for everyday convenience
          </p>
          <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-tight text-[#0C3D4C] sm:text-4xl lg:text-5xl">
            Essential services, made simpler across India
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#53616b] sm:text-lg">
            finUnique brings digital payments, bill services, recharges, and financial solutions
            together in one practical platform designed for convenient everyday use.
          </p>

          <div className="mt-8 space-y-4">
            {highlights.map((highlight) => (
              <div
                key={highlight}
                className="flex items-start gap-3 rounded-2xl border border-[#d7e9ed] bg-white/90 p-4 shadow-[0_8px_24px_rgba(12,61,76,0.06)]"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#e3f3f6] text-[#026381]">
                  <CheckIcon />
                </span>
                <p className="pt-1.5 text-sm font-semibold leading-6 text-[#0C3D4C] sm:text-base">
                  {highlight}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeMap;
