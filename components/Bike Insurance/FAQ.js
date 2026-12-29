"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FAQ({
  faqs = [],
  subheading = "Clear answers to common questions about finUnique and supported services.",
  label = "Help Centre",
  title = "Frequently Asked Questions",
  backgroundClass = "bg-[#FAFAFA]",
}) {
  const [openIndex, setOpenIndex] = useState(0);
  const sectionId = useId().replace(/:/g, "");

  return (
    <section id="faq" className={`border-y border-[#e1e1df] ${backgroundClass} px-4 py-12 sm:px-8 sm:py-16 lg:py-20`}>
      <div className="mx-auto grid max-w-7xl gap-9 lg:grid-cols-[.68fr_1.32fr] lg:gap-16">
        <div className="max-w-xl lg:pt-4">
          <span className="inline-flex border border-[#c9b88d] bg-white px-4 py-1.5 text-xs font-extrabold uppercase tracking-[.22em] text-[#75612f]">
            {label}
          </span>
          <h2 className="mt-6 font-serif text-3xl font-bold leading-tight tracking-tight text-[#102b3f] sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          <div className="mt-5 h-px w-16 bg-[#b69858]" />
          <p className="mt-5 text-base leading-7 text-[#53616b]">{subheading}</p>
        </div>

        <div className="border-y border-[#dededb]">
          {faqs.map(({ question, answer }, index) => {
            const open = openIndex === index;
            const buttonId = `${sectionId}-faq-button-${index}`;
            const panelId = `${sectionId}-faq-panel-${index}`;

            return (
              <div
                key={question}
                className={`border-b border-[#dededb] last:border-b-0 ${open ? "bg-white" : "bg-transparent"}`}
              >
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? -1 : index)}
                    className="flex w-full items-center justify-between gap-5 px-1 py-5 text-left text-sm font-bold text-[#102b3f] transition hover:text-[#75612f] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#75612f] sm:py-6 sm:text-base"
                  >
                    <span>{question}</span>
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition duration-300 ${open ? "border-[#75612f] bg-[#75612f] text-white" : "border-[#c9b88d] bg-white text-[#75612f]"}`}
                    >
                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                      />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 pr-10 pl-1 text-sm leading-7 text-[#53616b]">{answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
