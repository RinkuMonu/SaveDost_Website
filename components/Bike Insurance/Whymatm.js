"use client";
import React from "react";
import { ShieldCheck, IndianRupee, Headphones, Zap, Users, LineChart } from "lucide-react";
import CardMotion from "../CardMotion";

const reasons = [
  { icon: ShieldCheck, title: "RBI & NPCI Compliant", desc: "SaveDost Micro ATM services follow strict RBI and NPCI regulations, guaranteeing safe, secure, and fully compliant transactions." },
  { icon: IndianRupee, title: "Attractive Commission Structure", desc: "Earn generous commissions on every cash withdrawal, balance check, and mini statement transaction." },
  { icon: Zap, title: "Fast & Reliable Transactions", desc: "Experience instant transactions with high success rates and minimal downtime across all banks." },
  { icon: Headphones, title: "24\u00D77 Technical Support", desc: "Our dedicated team is available around the clock to assist with any transaction or device-related issues." },
  { icon: Users, title: "Wide Bank Coverage", desc: "Serve customers from multiple banks using a single Micro ATM device with secure Aadhaar-based authentication." },
  { icon: LineChart, title: "Business Growth Opportunity", desc: "Boost footfall and expand your retail business by providing essential banking services in your area." },
];

export default function WhyMicroATM() {
  return (
    <section className="bg-[#F5FAFB] py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0C3D4C]">
            Why Choose SaveDost for Micro ATM?
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            Empower your retail business with secure, profitable, and reliable Micro ATM services
            backed by SaveDost.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((item, index) => (
            <CardMotion
              key={index}
              className="card-motion-card bg-white rounded-2xl p-6 shadow-md group"
            >
              <div className="card-motion-icon w-12 h-12 flex items-center justify-center rounded-xl bg-[#EAF4F6] text-[#0C3D4C]">
                <item.icon size={26} />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-gray-800">{item.title}</h3>
              <p className="mt-3 text-gray-600 leading-relaxed">{item.desc}</p>
            </CardMotion>
          ))}
        </div>
      </div>

      <style jsx>{`
        :global(.card-motion-card) {
          position: relative;
          overflow: visible;
          transition: transform 250ms ease-out, box-shadow 250ms ease-out, border-color 250ms ease-out;
          border: 1px solid transparent;
          will-change: transform;
        }
        :global(.card-motion-card .card-motion-clip) {
          position: absolute;
          inset: 0;
          border-radius: 1rem;
          overflow: hidden;
          pointer-events: none;
          z-index: 1;
        }
        :global(.card-motion-card .card-motion-ripple-host),
        :global(.card-motion-card .card-motion-sweep) {
          position: absolute;
          inset: 0;
        }
        :global(.card-motion-card .card-motion-sweep) {
          background: linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.45) 45%, rgba(255,255,255,0.08) 55%, transparent 75%);
          transform: translateX(-130%);
          opacity: 0;
        }
        :global(.card-motion-card .card-motion-burst) {
          position: absolute;
          left: calc(1.5rem + 24px);
          top: calc(1.5rem + 24px);
          width: 0;
          height: 0;
          z-index: 5;
          pointer-events: none;
        }
        :global(.card-motion-card .card-motion-dot) {
          position: absolute;
          width: 6px;
          height: 6px;
          margin-left: -3px;
          margin-top: -3px;
          border-radius: 9999px;
          opacity: 0;
          animation: card-dot 800ms ease-out var(--dot-delay, 0ms) forwards;
        }
        :global(.card-motion-card .card-motion-ripple) {
          position: absolute;
          border-radius: 9999px;
          background: rgba(0, 168, 232, 0.18);
          transform: scale(0);
          animation: card-ripple 600ms ease-out forwards;
        }
        :global(.card-motion-card .card-motion-icon) {
          transition: transform 250ms cubic-bezier(.34,1.56,.64,1), background-color 250ms ease, color 250ms ease;
          transform-origin: center;
          position: relative;
          z-index: 2;
        }
        :global(.card-motion-card h3),
        :global(.card-motion-card p) {
          position: relative;
          z-index: 2;
        }
        @media (hover: hover) and (pointer: fine) {
          :global(.card-motion-card:hover) {
            transform: translateY(-6px);
            box-shadow: 0 18px 36px rgba(12, 61, 76, 0.12);
            border-color: rgba(0, 168, 232, 0.45);
          }
          :global(.card-motion-card:hover .card-motion-icon) {
            background-color: #0C3D4C;
            color: #ffffff;
            transform: scale(1.1) rotate(8deg);
          }
          :global(.card-motion-card:hover .card-motion-sweep) {
            opacity: 1;
            animation: card-sweep 700ms ease-out 1;
          }
        }
        :global(.card-motion-card.is-tap-active) {
          transform: translateY(-6px);
          box-shadow: 0 18px 36px rgba(12, 61, 76, 0.12);
          border-color: rgba(0, 168, 232, 0.45);
        }
        :global(.card-motion-card.is-tap-active .card-motion-icon) {
          background-color: #0C3D4C;
          color: #ffffff;
          transform: scale(1.1) rotate(8deg);
        }
        :global(.card-motion-card.is-tap-active .card-motion-sweep) {
          opacity: 1;
          animation: card-sweep 700ms ease-out 1;
        }
        :global(.card-motion-card.is-pressed) {
          transform: scale(0.98) !important;
          transition-duration: 100ms;
        }
        @keyframes card-sweep {
          from { transform: translateX(-130%); opacity: 0; }
          20% { opacity: 1; }
          to { transform: translateX(130%); opacity: 0; }
        }
        @keyframes card-ripple {
          to { transform: scale(1); opacity: 0; }
        }
        @keyframes card-dot {
          0% { transform: translate3d(0,0,0) scale(0.5); opacity: 0; }
          12% { opacity: 1; }
          55% { transform: translate3d(var(--mx), var(--my), 0) scale(0.9); opacity: 0.9; }
          100% { transform: translate3d(var(--ex), var(--ey), 0) scale(0.3); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          :global(.card-motion-card),
          :global(.card-motion-card .card-motion-icon),
          :global(.card-motion-card .card-motion-sweep),
          :global(.card-motion-card .card-motion-ripple),
          :global(.card-motion-card .card-motion-dot) {
            transition: color 150ms ease, background-color 150ms ease, border-color 150ms ease !important;
            animation: none !important;
            transform: none !important;
          }
          :global(.card-motion-card:hover),
          :global(.card-motion-card.is-tap-active) {
            border-color: rgba(0, 168, 232, 0.45);
            box-shadow: 0 8px 20px rgba(12, 61, 76, 0.08);
          }
        }
      `}</style>
    </section>
  );
}
