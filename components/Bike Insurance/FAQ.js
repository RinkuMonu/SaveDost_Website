"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FAQ({
  faqs = [],
  subheading = "Clear answers to common questions about finUnique and supported services.",
  label = "Help Centre",
  title = "Frequently Asked Questions",
  backgroundClass = "bg-[#FAFAFA]",
  theme = {},
}) {
  const [openIndex, setOpenIndex] = useState(0);
  const sectionId = useId().replace(/:/g, "");
  const colors = {
    sectionBorder: "border-[#e1e1df]",
    labelBorder: "border-[#c9b88d]",
    labelBackground: "bg-white",
    labelText: "text-[#75612f]",
    titleText: "text-[#102b3f]",
    divider: "bg-[#b69858]",
    subheadingText: "text-[#53616b]",
    accordionBorder: "border-[#dededb]",
    expandedBackground: "bg-white",
    collapsedBackground: "bg-transparent",
    questionText: "text-[#102b3f]",
    questionHover: "hover:text-[#75612f]",
    iconBorder: "border-[#c9b88d]",
    iconBackground: "bg-white",
    iconText: "text-[#75612f]",
    expandedIconBorder: "border-[#75612f]",
    expandedIconBackground: "bg-[#75612f]",
    expandedIconText: "text-white",
    iconHover: "group-hover:border-[#75612f] group-hover:bg-[#75612f] group-hover:text-white",
    rowHover: "hover:bg-white",
    answerText: "text-[#53616b]",
    focusOutline: "focus-visible:outline-[#75612f]",
    ...theme,
  };

  return (
    <section id="faq" className={`border-y ${colors.sectionBorder} ${backgroundClass} px-4 py-12 sm:px-8 sm:py-16 lg:py-20`}>
      <div className="mx-auto grid max-w-7xl gap-9 lg:grid-cols-[.68fr_1.32fr] lg:gap-16">
        <div className="max-w-xl lg:pt-4">
          <span className={`inline-flex border ${colors.labelBorder} ${colors.labelBackground} px-4 py-1.5 text-xs font-extrabold uppercase tracking-[.22em] ${colors.labelText}`}>
            {label}
          </span>
          <h2 className={`mt-6 font-serif text-3xl font-bold leading-tight tracking-tight ${colors.titleText} sm:text-4xl lg:text-5xl`}>
            {title}
          </h2>
          <div className={`mt-5 h-px w-16 ${colors.divider}`} />
          <p className={`mt-5 text-base leading-7 ${colors.subheadingText}`}>{subheading}</p>
        </div>

        <div className={`border-y ${colors.accordionBorder}`}>
          {faqs.map(({ question, answer }, index) => {
            const open = openIndex === index;
            const buttonId = `${sectionId}-faq-button-${index}`;
            const panelId = `${sectionId}-faq-panel-${index}`;

            return (
              <div
                key={question}
                className={`border-b ${colors.accordionBorder} last:border-b-0 ${open ? colors.expandedBackground : colors.collapsedBackground} ${colors.rowHover}`}
              >
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? -1 : index)}
                    className={`group flex w-full items-center justify-between gap-5 px-1 py-5 text-left text-sm font-bold ${colors.questionText} transition ${colors.questionHover} focus-visible:outline-2 focus-visible:outline-offset-[-2px] ${colors.focusOutline} sm:py-6 sm:text-base`}
                  >
                    <span>{question}</span>
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition duration-300 ${open ? `${colors.expandedIconBorder} ${colors.expandedIconBackground} ${colors.expandedIconText}` : `${colors.iconBorder} ${colors.iconBackground} ${colors.iconText}`} ${colors.iconHover}`}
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
                    <p className={`pb-6 pr-10 pl-1 text-sm leading-7 ${colors.answerText}`}>{answer}</p>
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
