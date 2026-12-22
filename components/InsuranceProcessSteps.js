"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Choose a category",
    text: "Select the type of cover that fits your needs, such as health, life, motor, or travel.",
    image: "/aeps/onlineapply.svg",
  },
  {
    number: "02",
    title: "Share your details",
    text: "Provide accurate information and the documents requested for the selected policy.",
    image: "/aeps/document.svg",
  },
  {
    number: "03",
    title: "Review & pay",
    text: "Check the cover, exclusions, premium, payment schedule, and renewal terms before proceeding.",
    image: "/aeps/payment.svg",
  },
  {
    number: "04",
    title: "Keep policy details",
    text: "Save your policy and support details; contact the insurer early when a renewal is due.",
    image: "/insurance/i3.png",
  },
];

export default function InsuranceProcessSteps() {
  return (
    <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
            How It Works
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
            From choosing cover to renewal
          </h2>
          <p className="mt-3 text-base leading-7 text-slate-600">
            Understand the steps, compare policy terms, and keep renewal dates in view.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <article
              key={step.number}
              className="group relative rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0289ad]/50 hover:bg-white hover:shadow-xl"
            >
              <span className="absolute left-5 top-5 text-xs font-extrabold text-[#0289ad]">
                STEP {step.number}
              </span>
              <div className="relative mx-auto mt-5 h-36 w-36">
                <Image src={step.image} alt="" fill className="object-contain transition-transform duration-300 group-hover:scale-105" />
              </div>
              <h3 className="mt-4 text-xl font-extrabold text-[#0C3D4C]">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{step.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-[#026381] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#0C3D4C]"
          >
            Talk to Our Team <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
