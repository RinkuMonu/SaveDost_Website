"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function HotelSectionReveal({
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
        revealed ? "opacity-100 scale-100" : "opacity-0 scale-[0.97]"
      }`}
    >
      {children}
    </div>
  );
}

export function HotelImageZoom({ children, className = "" }) {
  const reduceMotion = useReducedMotion();
  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className={`transition-transform duration-700 ease-out ${
          reduceMotion ? "" : "group-hover:scale-105"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

export function HotelStepLine({ className = "" }) {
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
    <div ref={ref} className={`relative h-[2px] w-full overflow-hidden ${className}`} aria-hidden="true">
      <div
        className="h-[2px] bg-[#0289ad]"
        style={{
          width: drawn ? "100%" : "0%",
          transition: reduceMotion ? "none" : "width 1000ms ease-out",
        }}
      />
    </div>
  );
}

export function HotelShimmerLine({ className = "", width = "60%", color = "#0289ad" }) {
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
        @keyframes hotel-shimmer {
          0% { background-position: 0 0; }
          100% { background-position: 24px 0; }
        }
        .hotel-shimmer-move {
          animation: hotel-shimmer 1.6s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .hotel-shimmer-move { animation: none; }
        }
      `}</style>
      <div className={`h-[2px] overflow-hidden ${className}`} aria-hidden="true" style={{ width }}>
        <div
          className="h-[2px] hotel-shimmer-move"
          style={{
            background:
              `repeating-linear-gradient(to right, ${color} 0 4px, transparent 4px 8px)`,
            width: drawn ? "100%" : "0%",
            transition: reduceMotion ? "none" : "width 1000ms ease-out",
          }}
        />
      </div>
    </>
  );
}

export function HotelCheckmarkDraw({ className = "", size = 16 }) {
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

  const circleLen = 50.3;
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
