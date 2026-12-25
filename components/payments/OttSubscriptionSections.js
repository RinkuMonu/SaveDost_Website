"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

export default function OttSubscriptionSections({ comparison, stepsTitle, steps }) {
  const [activeStep, setActiveStep] = useState(0);
  const tabRefs = useRef([]);

  function handleTabKeyDown(event, index) {
    let nextIndex = index;

    if (event.key === "ArrowRight") nextIndex = (index + 1) % steps.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + steps.length) % steps.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = steps.length - 1;
    else return;

    event.preventDefault();
    setActiveStep(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <>
      <section className="border-t border-[#dcebed] bg-[linear-gradient(135deg,#eaf7f9_0%,#f6fbfc_55%,#e5f4f6_100%)] px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-xl font-extrabold text-[#0C3D4C] sm:text-2xl">
              {comparison.heading}
            </h2>
            {comparison.subheading && (
              <p className="mt-2 text-sm leading-6 text-slate-600">{comparison.subheading}</p>
            )}
          </div>
          <p className="mt-8 text-xs font-extrabold uppercase tracking-[.12em] text-[#0289ad]">
            Feature
          </p>
          <div className="mt-3 grid items-stretch gap-4 md:grid-cols-3">
            {comparison.columns.map((column, columnIndex) => (
              <article
                key={column}
                className={`overflow-hidden rounded-2xl border bg-white/90 shadow-[0_12px_30px_rgba(12,61,76,.07)] transition hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(12,61,76,.11)] ${
                  columnIndex === 2 ? "border-[#91cbd3] ring-1 ring-[#b5e0e5]" : "border-[#d7e9ed]"
                }`}
              >
                <h3
                  className={`min-h-[4.5rem] px-5 py-5 text-center text-lg font-extrabold ${
                    columnIndex === 2 ? "bg-[#0c3d4c] text-white" : "bg-[#dff3f7] text-[#0C3D4C]"
                  }`}
                >
                  {column}
                </h3>
                <dl className="divide-y divide-[#e3f0f3] px-5">
                  {comparison.rows.map((row) => (
                    <div key={row.feature} className="py-4">
                      <dt className="text-sm font-bold text-[#0C3D4C]">{row.feature}</dt>
                      <dd className="mt-1.5 text-sm leading-6 text-slate-600">
                        {row.values[columnIndex]}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#dcebed] bg-[linear-gradient(145deg,#07566c_0%,#0c3d4c_100%)] px-6 py-12 text-white sm:px-10 lg:px-14 lg:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#9de4ef]">
              Step-by-Step Guide
            </p>
            <h2 className="mt-3 text-3xl font-extrabold">{stepsTitle}</h2>
          </div>
          <div
            className="mt-8 grid grid-cols-2 gap-2 rounded-2xl border border-white/15 bg-white/5 p-2 sm:grid-cols-4"
            role="tablist"
            aria-label={stepsTitle}
          >
            {steps.map((step, index) => (
              <button
                key={step.title}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                id={`ott-step-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={activeStep === index}
                aria-controls="ott-step-panel"
                tabIndex={activeStep === index ? 0 : -1}
                onClick={() => setActiveStep(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`rounded-xl px-3 py-3 text-sm font-extrabold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9de4ef] ${
                  activeStep === index
                    ? "bg-[#dff3f7] text-[#0C3D4C] shadow-[0_6px_18px_rgba(0,0,0,.14)]"
                    : "text-white/75 hover:bg-white/10 hover:text-white"
                }`}
              >
                Step 0{index + 1}
              </button>
            ))}
          </div>
          <div
            id="ott-step-panel"
            role="tabpanel"
            aria-labelledby={`ott-step-tab-${activeStep}`}
            tabIndex={0}
            className="mt-5 min-h-44 overflow-hidden rounded-2xl border border-white/15 bg-white/8 p-6 sm:p-8"
          >
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              <p className="text-xs font-black tracking-[.16em] text-[#91d05a]">
                STEP 0{activeStep + 1}
              </p>
              <h3 className="mt-3 text-xl font-extrabold text-white">{steps[activeStep].title}</h3>
              <p className="mt-2 max-w-3xl text-sm leading-7 text-white/75">
                {steps[activeStep].text}
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
