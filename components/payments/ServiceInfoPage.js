"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PaymentAppModal from "./PaymentAppModal";
import { usePaymentQr } from "./usePaymentQr";

export default function ServiceInfoPage({
  embedded = false,
  title,
  description,
  steps = [],
  benefits = [],
  buttonText = "Get Started",
  service = "Payment",
}) {
  const { qrOpen, openQr, closeQr } = usePaymentQr();

  const Container = embedded ? "section" : "main";
  const Heading = embedded ? "h2" : "h1";

  return (
    <Container className=" bg-[#f1f8fa] px-4 py-6 sm:px-6 lg:px-8">
      <PaymentAppModal open={qrOpen} onClose={closeQr} service={service} />

      <section className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-2xl border border-[#026381] bg-[#026381] px-4 py-10 sm:px-6 sm:py-14 text-white">
          <Heading className="text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">{title}</Heading>
          <p className="mt-4 text-sm text-white/85 sm:text-base max-w-2xl">{description}</p>
          <button
            type="button"
            onClick={() => openQr(service)}
            className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white bg-white px-5 py-3 text-sm font-semibold text-[#026381] transition hover:bg-[#0c3d4c] hover:text-white"
          >
            {buttonText} <ArrowRight size={16} />
          </button>
        </div>

        {steps.length > 0 && (
          <section className="mt-10">
            <div className="mx-auto max-w-2xl text-center sm:text-left">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                How it works
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
                Simple steps to get started
              </h2>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map(({ number, title, text }) => (
                <div key={title} className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#026381] text-white">
                    <span className="font-bold">{number}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#6B7280]">{text}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {benefits.length > 0 && (
          <section className="mt-12 border-y border-[#E2E8F0] py-10">
            <div className="mx-auto max-w-2xl text-center sm:text-left">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Why use it
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
                Built for everyday payments
              </h2>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map(({ title, text }) => (
                <div key={title} className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8 flex flex-col">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#026381]/10 text-[#026381] shrink-0">
                    <CheckCircle2 size={16} strokeWidth={2} />
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#6B7280]">{text}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="mt-12">
          <div className="mx-auto max-w-2xl text-center sm:text-left">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Ready to begin
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Start in the finUnique app
            </h2>
          </div>
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-sm text-[#6B7280] sm:order-2">
              No payment is initiated on this website. Open the QR screen to continue in the app.
            </p>
            <button
              type="button"
              onClick={() => openQr(service)}
              className="sm:order-1 inline-flex items-center gap-2 rounded-xl border border-[#026381] bg-[#026381] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0c3d4c]"
            >
              {buttonText} <ArrowRight size={16} />
            </button>
          </div>
        </section>
      </section>
    </Container>
  );
}
