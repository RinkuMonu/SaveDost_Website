import React from "react";
import Image from "next/image";

const HomeMap = () => {
  const highlights = [
    {
      number: "01",
      title: "One dependable platform",
      detail: "Access payments, recharges, bill services and financial solutions together.",
    },
    {
      number: "02",
      title: "Made for everyday life",
      detail: "Complete essential transactions with a clear, convenient digital experience.",
    },
    {
      number: "03",
      title: "Built to serve India",
      detail: "Reliable support for users and businesses across communities nationwide.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#eef7f8] py-16 sm:py-20 lg:py-24">
      <div className="absolute left-0 top-0 h-full w-[38%] bg-[#dff3f5]/70" />
      <div className="absolute -right-24 top-16 h-72 w-72 rounded-full border-[42px] border-white/45" />
      <div className="absolute bottom-10 left-[42%] h-px w-40 bg-[#0289ad]/30" />

      <div className="relative mx-auto grid max-w-[1280px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-20 lg:px-10">
        <div className="relative mx-auto w-full max-w-[590px] lg:mx-0">
          <div className="absolute -left-5 top-10 h-[86%] w-[88%] rounded-t-[180px] rounded-b-[28px] border border-[#0289ad]/35 bg-white/35 sm:-left-8" />
          <div className="absolute -bottom-5 right-5 h-[88%] w-[88%] rounded-[28px] bg-[#0C3D4C] shadow-[0_28px_70px_rgba(12,61,76,0.18)] sm:right-8" />
          <div className="relative ml-5 overflow-hidden rounded-t-[180px] rounded-b-[28px] border-[10px] border-white bg-white shadow-[0_24px_65px_rgba(12,61,76,0.16)] sm:ml-8">
            <div className="relative aspect-[1.18]">
              <Image
                src="/financial-payments-hero-v2.png"
                alt="SaveDost digital payments and financial services"
                fill
                sizes="(max-width: 1024px) 92vw, 46vw"
                className="object-cover"
                priority
              />
            </div>
          </div>

          <div className="absolute -bottom-8 left-0 flex items-center gap-4 rounded-r-full bg-[#0C3D4C] py-4 pl-5 pr-7 text-white shadow-[0_16px_40px_rgba(12,61,76,0.22)] sm:left-3">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-[#dff3f5]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M12 3 5 6v5c0 4.6 2.9 8.1 7 10 4.1-1.9 7-5.4 7-10V6l-7-3Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/60">
                Trusted digital access
              </p>
              <p className="mt-1 text-sm font-semibold">Secure. Simple. Essential.</p>
            </div>
          </div>
        </div>

        <div className="relative pt-8 lg:pt-0">
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-12 bg-[#0289ad]" />
            <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#0289ad]">
              Everyday services, thoughtfully connected
            </p>
          </div>

          <h2
            className="max-w-[590px] text-[2.65rem] leading-[1.08] font-normal tracking-[-0.035em] text-[#0C3D4C] sm:text-[3.35rem] lg:text-[3.75rem]"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            The easier way to
            <span className="block italic text-[#0289ad]">manage every day.</span>
          </h2>

          <p className="mt-7 max-w-[560px] text-base leading-7 text-[#53616b] sm:text-lg sm:leading-8">
            SaveDost brings essential digital payments and financial services into one
            refined experience, helping customers move through everyday tasks with confidence.
          </p>

          <div className="mt-9 border-t border-[#0289ad]/20">
            {highlights.map((highlight) => (
              <div
                key={highlight.number}
                className="grid grid-cols-[42px_1fr] gap-4 border-b border-[#0289ad]/20 py-5 sm:grid-cols-[52px_1fr]"
              >
                <span
                  className="pt-0.5 text-xs font-bold tracking-[0.18em] text-[#0289ad]"
                  aria-hidden="true"
                >
                  {highlight.number}
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#0C3D4C] sm:text-lg">
                    {highlight.title}
                  </h3>
                  <p className="mt-1 max-w-[470px] text-sm leading-6 text-[#53616b]">
                    {highlight.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 flex items-center gap-3 text-sm font-semibold text-[#0C3D4C]">
            <span className="h-2 w-2 rounded-full bg-[#0289ad]" />
            Designed for a simpler, more connected India
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeMap;
