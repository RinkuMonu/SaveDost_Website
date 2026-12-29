"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function BusSectionReveal({
  children,
  className = "",
  delay = 0,
  direction = "left",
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

  const hiddenClass =
    direction === "up" ? "opacity-0 translate-y-6" : "opacity-0 -translate-x-10";
  const shownClass = "opacity-100 translate-x-0 translate-y-0";

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${className} ${
        revealed ? shownClass : hiddenClass
      }`}
    >
      {children}
    </div>
  );
}

export function BusRoadDash({ className = "", width = "64%" }) {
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
        @keyframes bus-road-move {
          0% { background-position: 0 0; }
          100% { background-position: 24px 0; }
        }
        .bus-road-move {
          animation: bus-road-move 1.4s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .bus-road-move { animation: none; }
        }
      `}</style>
      <div className={`h-[2px] w-full overflow-hidden ${className}`} aria-hidden="true">
        <div
          className={`h-[2px] bus-road-move ${reduceMotion ? "" : ""}`}
          style={{
            background:
              "repeating-linear-gradient(to right, #0289ad 0 6px, transparent 6px 12px)",
            width: drawn ? width : "0%",
            transition: reduceMotion ? "none" : "width 1000ms ease-out",
          }}
        />
      </div>
    </>
  );
}

export function BusCheckmarkDraw({ className = "", size = 16 }) {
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

  const circleLen = 62.8;
  const checkLen = 16;

  return (
    <span ref={ref} className={`inline-flex shrink-0 ${className}`} aria-hidden="true">
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <circle
          cx="12"
          cy="12"
          r="10"
          stroke="#026381"
          strokeWidth="2"
          strokeDasharray={circleLen}
          strokeDashoffset={drawn ? 0 : circleLen}
          style={{
            transition: reduceMotion ? "none" : "stroke-dashoffset 500ms ease-out",
          }}
        />
        <path
          d="M7 12.5 L10.5 16 L17 9"
          stroke="#65ae31"
          strokeWidth="2.5"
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

export function BusStepperLine({ className = "" }) {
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
        className="absolute left-2.5 top-0 w-[2px] bg-[#0289ad]/40"
        style={{
          height: drawn ? "100%" : "0%",
          transition: reduceMotion ? "none" : "height 900ms ease-out",
        }}
      />
    </div>
  );
}
