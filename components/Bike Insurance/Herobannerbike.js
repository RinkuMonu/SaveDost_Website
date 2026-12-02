import Link from "next/link";
import React from "react";

export default function Herobannerbike({ data }) {
  return (
    <section className="relative isolate overflow-x-hidden border-b border-[#0c3d4c]/10">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${data?.bgImage})` }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#026381]/72 via-[#026381]/40 to-[#026381]/20 md:bg-[linear-gradient(270deg,rgba(2,99,129,0.62)_0%,rgba(2,99,129,0.34)_46%,rgba(0,168,232,0.08)_78%)]" />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 sm:px-6 md:px-8">
        <div className="grid items-center gap-6 py-8 sm:py-10 md:grid-cols-2 md:gap-8 md:py-12 lg:gap-10 lg:py-16">
          <div className="hidden md:block" aria-hidden="true" />

          <div className="w-full">
            <div className="w-full rounded-2xl bg-[#026381]/28 px-6 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-10">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#8beaf2]">
                {data?.subheading}
              </p>

              <h1 className="mt-3 max-w-[22ch] text-balance font-bold leading-[1.12] tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,35,46,0.12)] [font-size:clamp(1.75rem,4.2vw,3.25rem)]">
                {data?.heading}
              </h1>

              <p className="mt-4 max-w-xl text-[15px] leading-7 text-white/90 sm:text-base lg:text-lg lg:leading-8">
                {data?.description}
              </p>

              {data?.paymentHref && (
                <Link
                  href={data.paymentHref}
                  className="pan-hero-button mt-6 inline-flex w-full items-center justify-center text-center sm:w-auto md:mt-7"
                >
                  {data.paymentLabel || "Pay Insurance Premium"}
                  <span className="ml-2 text-lg" aria-hidden="true">
                    →
                  </span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}