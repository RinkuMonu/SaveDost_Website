"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Plane } from "lucide-react";

export function FlightSectionReveal({
  children,
  className = "",
  delay = 0,
}) {
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(reduceMotion);
  const timer = useRef(null);

  const start = () => setRevealed(true);

  useEffect(() => {
    if (revealed) return undefined;
    const el = ref.current;
    let observer;

    if (el && !reduceMotion) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              if (observer) observer.disconnect();
              timer.current = setTimeout(start, Math.max(0, Number(delay) || 0) * 1000);
            }
          });
        },
        { threshold: 0.1 }
      );
      observer.observe(el);
    }

    const fallback = setTimeout(start, 1400 + (Number(delay) || 0) * 1000);
    return () => {
      if (observer) observer.disconnect();
      clearTimeout(fallback);
      if (timer.current) clearTimeout(timer.current);
    };
  }, [delay, reduceMotion, revealed]);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${className} ${
        revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      {children}
    </div>
  );
}

export function FlightIconFloat({ children, className = "" }) {
  const reduceMotion = useReducedMotion();
  return (
    <div
      className={`${className} ${reduceMotion ? "" : "flight-icon-float"}`}
    >
      {children}
    </div>
  );
}

export function FlightPathLine({ className = "", width = "64%" }) {
  const reduceMotion = useReducedMotion();
  const [drawn, setDrawn] = useState(reduceMotion);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const id = setTimeout(() => setDrawn(true), 250);
    return () => clearTimeout(id);
  }, [reduceMotion]);

  return (
    <>
      <style>{`
        @keyframes flight-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        .flight-icon-float {
          animation: flight-float 2.4s ease-in-out infinite;
        }
        @keyframes flight-path-move {
          0% { background-position: 0 0; }
          100% { background-position: 24px 0; }
        }
        .flight-path-move {
          animation: flight-path-move 1.6s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .flight-icon-float { animation: none; }
          .flight-path-move { animation: none; }
        }
      `}</style>
      <div className={`relative h-[2px] w-full overflow-hidden ${className}`} aria-hidden="true">
        <div
          className={`h-[2px] flight-path-move`}
          style={{
            background:
              "repeating-linear-gradient(to right, #0289ad 0 3px, transparent 3px 8px)",
            width: drawn ? width : "0%",
            transition: reduceMotion ? "none" : "width 900ms ease-out",
          }}
        />
        <Plane
          size={12}
          className="absolute top-[-5px] text-[#0289ad]"
          style={{
            left: drawn ? `calc(${width} - 12px)` : "0px",
            opacity: drawn ? 1 : 0,
            transition: reduceMotion
              ? "none"
              : "left 900ms ease-out, opacity 300ms ease-out",
          }}
          aria-hidden="true"
        />
      </div>
    </>
  );
}

export function FlightCheckmarkDraw({ className = "", size = 14 }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);
  const [drawn, setDrawn] = useState(reduceMotion);

  useEffect(() => {
    if (drawn) return undefined;
    const el = ref.current;
    let observer;
    if (el && !reduceMotion) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              if (observer) observer.disconnect();
              setTimeout(() => setDrawn(true), 120);
            }
          });
        },
        { threshold: 0.1 }
      );
      observer.observe(el);
    }
    const fallback = setTimeout(() => setDrawn(true), 1400);
    return () => {
      if (observer) observer.disconnect();
      clearTimeout(fallback);
    };
  }, [drawn, reduceMotion]);

  const circleLen = 44;
  const checkLen = 12;

  return (
    <span ref={ref} className={`inline-flex shrink-0 ${className}`} aria-hidden="true">
      <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
        <circle
          cx="10"
          cy="10"
          r="8"
          stroke="#026381"
          strokeWidth="2"
          strokeDasharray={circleLen}
          strokeDashoffset={drawn ? 0 : circleLen}
          style={{
            transition: reduceMotion ? "none" : "stroke-dashoffset 500ms ease-out",
          }}
        />
        <path
          d="M6 10.5 L9 13.5 L14 7.5"
          stroke="#65ae31"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={checkLen}
          strokeDashoffset={drawn ? 0 : checkLen}
          style={{
            transition: reduceMotion
              ? "none"
              : "stroke-dashoffset 400ms ease-out 200ms",
          }}
        />
      </svg>
    </span>
  );
}

export function FlightStepperLine({ className = "" }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);
  const [drawn, setDrawn] = useState(reduceMotion);

  useEffect(() => {
    if (drawn) return undefined;
    const el = ref.current;
    let observer;
    if (el && !reduceMotion) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              if (observer) observer.disconnect();
              setTimeout(() => setDrawn(true), 120);
            }
          });
        },
        { threshold: 0.1 }
      );
      observer.observe(el);
    }
    const fallback = setTimeout(() => setDrawn(true), 1400);
    return () => {
      if (observer) observer.disconnect();
      clearTimeout(fallback);
    };
  }, [drawn, reduceMotion]);

  return (
    <div ref={ref} className={`relative ${className}`} aria-hidden="true">
      <div
        className="absolute left-0 top-0 h-full w-[2px] bg-[#0289ad]/40"
        style={{
          height: drawn ? "100%" : "0%",
          transition: reduceMotion ? "none" : "height 900ms ease-out",
        }}
      />
    </div>
  );
}
