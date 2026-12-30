"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function TrainSectionReveal({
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

export function TrainStepperLine({ className = "" }) {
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
    <>
      <div ref={ref} className={`relative ${className}`} aria-hidden="true">
        {/* Desktop: horizontal line draws left to right */}
        <div
          className="hidden sm:block absolute left-0 top-0 h-[2px] bg-[#0289ad]"
          style={{
            width: drawn ? "100%" : "0%",
            transition: reduceMotion ? "none" : "width 900ms ease-out",
          }}
        />
        {/* Mobile: vertical line draws top to bottom */}
        <div
          className="sm:hidden absolute left-0 top-0 w-[2px] bg-[#0289ad]"
          style={{
            height: drawn ? "100%" : "0%",
            transition: reduceMotion ? "none" : "height 900ms ease-out",
          }}
        />
      </div>
    </>
  );
}

export function TrainTrackDash({ className = "", width = "64%" }) {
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
        @keyframes train-track-move {
          0% { background-position: 0 0; }
          100% { background-position: 15px 0; }
        }
        .train-track-move {
          animation: train-track-move 1.4s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .train-track-move { animation: none; }
        }
      `}</style>
      <div className={`h-[2px] w-full overflow-hidden ${className}`} aria-hidden="true">
        <div
          className="h-[2px] train-track-move"
          style={{
            background:
              "repeating-linear-gradient(to right, #0289ad 0 5px, transparent 5px 10px)",
            width: drawn ? width : "0%",
            transition: reduceMotion ? "none" : "width 900ms ease-out",
          }}
        />
      </div>
    </>
  );
}

export function TrainContainerLine({ className = "" }) {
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
    <div ref={ref} className={`absolute inset-0 ${className}`} aria-hidden="true">
      {/* Desktop: horizontal line draws left to right */}
      <div
        className="hidden sm:block absolute left-2 right-2 top-2.5 h-[2px] bg-[#0289ad]/30 origin-left"
        style={{
          transform: drawn ? "scaleX(1)" : "scaleX(0)",
          transition: reduceMotion ? "none" : "transform 900ms ease-out",
        }}
      />
      {/* Mobile: vertical line draws top to bottom */}
      <div
        className="sm:hidden absolute left-2 top-2.5 bottom-2.5 w-[2px] bg-[#0289ad]/30 origin-top"
        style={{
          transform: drawn ? "scaleY(1)" : "scaleY(0)",
          transition: reduceMotion ? "none" : "transform 900ms ease-out",
        }}
      />
    </div>
  );
}

export function TrainCheckmarkDraw({ className = "", size = 16 }) {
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
