"use client";

import { useEffect, useRef, useState } from "react";

const DOTS = Array.from({ length: 10 }, (_, i) => {
  const angle = (Math.PI * 2 * i) / 10 - Math.PI / 2 + i * 0.13;
  const dist = 62 + (i % 5) * 11;
  const curve = (i % 2 === 0 ? 1 : -1) * (20 + (i % 3) * 10);
  const ex = Math.cos(angle) * dist;
  const ey = Math.sin(angle) * dist - 24;
  const mx = Math.cos(angle) * (dist * 0.52) + Math.cos(angle + Math.PI / 2) * curve;
  const my = Math.sin(angle) * (dist * 0.52) + Math.sin(angle + Math.PI / 2) * curve - 18;
  return { ex, ey, mx, my, color: i % 2 === 0 ? "#00a8e8" : "#7dd3fc", delay: i * 20 };
});

export default function CardMotion({
  children,
  className = "",
  as: Tag = "div",
  image,
  imagePosition = "center",
  burst = true,
  ...props
}) {
  const ref = useRef(null);
  const timers = useRef([]);
  const burstTimer = useRef(null);
  const [active, setActive] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [dots, setDots] = useState([]);
  const [canHover, setCanHover] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const hoverMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setCanHover(hoverMq.matches);
      setReduced(reducedMq.matches);
    };
    sync();
    hoverMq.addEventListener?.("change", sync);
    reducedMq.addEventListener?.("change", sync);
    if (!hoverMq.addEventListener) {
      hoverMq.addListener(sync);
      reducedMq.addListener(sync);
    }
    return () => {
      if (hoverMq.removeEventListener) {
        hoverMq.removeEventListener("change", sync);
        reducedMq.removeEventListener("change", sync);
      } else {
        hoverMq.removeListener(sync);
        reducedMq.removeListener(sync);
      }
    };
  }, []);

  useEffect(() => () => {
    timers.current.forEach(clearTimeout);
    if (burstTimer.current) clearTimeout(burstTimer.current);
  }, []);

  useEffect(() => {
    if (!active || canHover) return undefined;
    const onDoc = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setActive(false);
    };
    document.addEventListener("pointerdown", onDoc);
    return () => document.removeEventListener("pointerdown", onDoc);
  }, [active, canHover]);

  const clearTapActive = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    timers.current.push(setTimeout(() => setActive(false), 1200));
  };

  const onPointerDown = (e) => {
    if (reduced) return;
    const card = ref.current;
    if (!card) return;

    card.classList.remove("is-pressed");
    void card.offsetWidth;
    card.classList.add("is-pressed");
    timers.current.push(setTimeout(() => card.classList.remove("is-pressed"), 140));

    const rippleHost = card.querySelector(".card-motion-ripple-host");
    if (rippleHost) {
      const rect = rippleHost.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;
      const ripple = document.createElement("span");
      ripple.className = "card-motion-ripple";
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      rippleHost.appendChild(ripple);
      timers.current.push(setTimeout(() => ripple.remove(), 650));
    }

    if (burst) {
      if (burstTimer.current) clearTimeout(burstTimer.current);
      setDots(DOTS.map((d, i) => ({ ...d, id: `${Date.now()}-${i}` })));
      setBurstKey((k) => k + 1);
      burstTimer.current = setTimeout(() => setDots([]), 900);
    }

    if (!canHover) {
      setActive(true);
      clearTapActive();
    }
  };

  return (
    <Tag
      ref={ref}
      className={`card-motion ${active ? "is-tap-active" : ""} ${image ? "has-image" : ""} ${className}`.trim()}
      onPointerDown={onPointerDown}
      {...props}
    >
      <span className="card-motion-clip" aria-hidden="true">
        {image ? (
          <span className="card-motion-media">
            <img src={image} alt="" loading="lazy" decoding="async" className="card-motion-img" style={{ objectPosition: imagePosition }} />
            <span className="card-motion-media-overlay" />
          </span>
        ) : null}
        <span className="card-motion-ripple-host" />
        <span className="card-motion-sweep" />
        <span className="card-motion-bottom-line" />
      </span>
      <span className="card-motion-burst" aria-hidden="true" key={burstKey}>
        {dots.map((d) => (
          <span
            key={d.id}
            className="card-motion-dot"
            style={{
              "--ex": `${d.ex}px`,
              "--ey": `${d.ey}px`,
              "--mx": `${d.mx}px`,
              "--my": `${d.my}px`,
              "--dot-delay": `${d.delay}ms`,
              background: d.color,
            }}
          />
        ))}
      </span>
      <span className="card-motion-content">{children}</span>
    </Tag>
  );
}
