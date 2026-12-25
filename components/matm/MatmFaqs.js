"use client";
import MatmFaqItem from "./MatmFaqItem";

export default function MatmFaqs({ faqs }) {
  return (
    <div className="mt-6 grid gap-3 data-reveal" data-stagger>
      {faqs.slice(0, 7).map((faq) => (
        <MatmFaqItem key={faq.question} question={faq.question} answer={faq.answer} />
      ))}
    </div>
  );
}
