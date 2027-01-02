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
    <section className="relative overflow-hidden bg-[#0C3D4C] px-3 py-5 sm:px-6 sm:py-8 lg:px-8">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,.22) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="relative mx-auto max-w-[1760px] overflow-hidden rounded-[28px] bg-[#edf8fa] shadow-[0_24px_70px_rgba(2,40,55,.28)] sm:rounded-[36px]">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
            <div className="absolute -left-24 top-10 h-64 w-64 rounded-full border-[42px] border-[#0289ad]/10" />
            <div className="relative">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-[#0289ad]" />
                <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#0289ad]">
                  Everyday services, thoughtfully connected
                </p>
              </div>

              <h2
                className="max-w-[650px] text-[2.65rem] leading-[1.06] font-normal tracking-[-0.04em] text-[#0C3D4C] sm:text-[3.4rem] lg:text-[4.1rem]"
                style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
              >
                The easier way to
                <span className="block italic text-[#0289ad]">manage every day.</span>
              </h2>

              <p className="mt-7 max-w-[610px] text-base leading-7 text-[#53616b] sm:text-lg sm:leading-8">
                SaveDost brings essential digital payments and financial services into one
                refined experience, helping customers move through everyday tasks with confidence.
              </p>

              <div className="mt-8 flex items-center gap-3 text-sm font-semibold text-[#0C3D4C]">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#0C3D4C] text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M12 3 5 6v5c0 4.6 2.9 8.1 7 10 4.1-1.9 7-5.4 7-10V6l-7-3Z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </span>
                Designed for a simpler, more connected India
              </div>
            </div>
          </div>

          <div className="relative min-h-[420px] overflow-hidden lg:min-h-full">
            <Image
              src="/financial-payments-hero-v2.png"
              alt="SaveDost digital payments and financial services"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#edf8fa]/25 via-transparent to-[#0C3D4C]/20" />
            <div className="absolute bottom-6 left-6 right-6 rounded-[20px] border border-white/30 bg-[#0C3D4C]/88 px-5 py-4 text-white backdrop-blur-md sm:left-8 sm:right-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#91d5e3]">
                Trusted digital access
              </p>
              <p className="mt-1 text-sm font-semibold">Secure. Simple. Essential.</p>
            </div>
          </div>
        </div>

        <div className="grid border-t border-[#0289ad]/15 bg-white sm:grid-cols-3">
          {highlights.map((highlight) => (
            <div
              key={highlight.number}
              className="relative border-b border-[#0289ad]/15 px-6 py-7 last:border-b-0 sm:border-b-0 sm:border-r sm:px-8 sm:last:border-r-0"
            >
              <span
                className="text-xs font-extrabold tracking-[0.18em] text-[#0289ad]"
                aria-hidden="true"
              >
                {highlight.number}
              </span>
              <h3 className="mt-3 text-base font-bold text-[#0C3D4C]">{highlight.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#53616b]">{highlight.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeMap;
