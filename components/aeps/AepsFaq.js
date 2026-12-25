"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

function AepsFaqItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-[#d9edf2] bg-white data-reveal">
      <button
        onClick={() => setOpen((current) => !current)}
        className="flex w-full items-center justify-between gap-2 px-5 py-4 text-left text-sm font-extrabold text-[#0C3D4C] transition"
        aria-expanded={open}
      >
        {question}
        <ChevronDown
          size={16}
          className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      <div
        className="overflow-hidden px-5 pb-4 transition-[max-height,opacity] duration-300 ease-out"
        style={{ maxHeight: open ? 1000 : 0, opacity: open ? 1 : 0 }}
      >
        <p className="mt-2 text-sm leading-6 text-slate-600">{answer}</p>
      </div>
    </div>
  );
}

export default function AepsFaqs({ faqs }) {
  return (
    <div className="mt-6 grid gap-3 data-reveal" data-stagger>
      {faqs.slice(0, 7).map((faq) => (
        <AepsFaqItem key={faq.question} question={faq.question} answer={faq.answer} />
      ))}
    </div>
  );
}
