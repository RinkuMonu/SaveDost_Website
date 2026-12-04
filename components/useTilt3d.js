"use client";

import { useEffect, useRef, useState } from "react";

export default function useTilt3d({
  maxRotateX = 12,
  maxRotateY = 16,
  hoverScale = 1.03,
  smoothing = 0.14,
  glare = true,
} = {}) {
  const wrapRef = useRef(null);
  const tiltRef = useRef(null);
  const glareRef = useRef(null);
  const shadowRef = useRef(null);
  const rafRef = useRef(null);
  const glareTimerRef = useRef(null);
  const targetRef = useRef({ rx: 0, ry: 0, s: 1 });
  const currentRef = useRef({ rx: 0, ry: 0, s: 1 });
  const [hovering, setHovering] = useState(false);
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
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (glareTimerRef.current) clearTimeout(glareTimerRef.current);
  }, []);

  const applyFrame = () => {
    const el = tiltRef.current;
    if (!el) return;
    const t = targetRef.current;
    const c = currentRef.current;
    c.rx += (t.rx - c.rx) * smoothing;
    c.ry += (t.ry - c.ry) * smoothing;
    c.s += (t.s - c.s) * smoothing;
    el.style.transform = `rotateX(${c.rx.toFixed(3)}deg) rotateY(${c.ry.toFixed(3)}deg) scale3d(${c.s.toFixed(4)},${c.s.toFixed(4)},1)`;
    if (shadowRef.current) {
      const sx = -c.ry * 1.8;
      const sy = 8 + c.rx * 1.2;
      const so = 0.18 + (Math.abs(c.rx) + Math.abs(c.ry)) * 0.006;
      shadowRef.current.style.transform = `translate3d(${sx.toFixed(2)}px, ${sy.toFixed(2)}px, -30px) scale(${(1.02 + Math.abs(c.ry) * 0.003).toFixed(4)})`;
      shadowRef.current.style.opacity = String(Math.min(0.32, so).toFixed(3));
    }
    const dx = Math.abs(t.rx - c.rx) + Math.abs(t.ry - c.ry) + Math.abs(t.s - c.s);
    if (dx > 0.01) {
      rafRef.current = requestAnimationFrame(applyFrame);
    } else {
      el.style.transform = `rotateX(${t.rx}deg) rotateY(${t.ry}deg) scale3d(${t.s},${t.s},1)`;
      if (shadowRef.current) {
        const sx = -t.ry * 1.8;
        const sy = 8 + t.rx * 1.2;
        const so = 0.18 + (Math.abs(t.rx) + Math.abs(t.ry)) * 0.006;
        shadowRef.current.style.transform = `translate3d(${sx.toFixed(2)}px, ${sy.toFixed(2)}px, -30px) scale(${(1.02 + Math.abs(t.ry) * 0.003).toFixed(4)})`;
        shadowRef.current.style.opacity = String(Math.min(0.32, so).toFixed(3));
      }
      rafRef.current = null;
    }
  };

  const startRaf = () => {
    if (!rafRef.current) rafRef.current = requestAnimationFrame(applyFrame);
  };

  const onPointerMove = (e) => {
    if (!canHover || reduced) return;
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * maxRotateY * 2;
    const rx = (0.5 - py) * maxRotateX * 2;
    targetRef.current = { rx, ry, s: hoverScale };
    if (glare && glareRef.current) {
      glareRef.current.style.opacity = "1";
      glareRef.current.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.12) 22%, rgba(255,255,255,0) 58%)`;
    }
    if (shadowRef.current) shadowRef.current.style.transition = "transform 120ms ease-out, opacity 120ms ease-out";
    startRaf();
  };

  const onPointerEnter = () => {
    if (!canHover || reduced) return;
    setHovering(true);
  };

  const onPointerLeave = () => {
    if (!canHover || reduced) return;
    setHovering(false);
    targetRef.current = { rx: 0, ry: 0, s: 1 };
    if (shadowRef.current) shadowRef.current.style.transition = "transform 500ms ease-out, opacity 500ms ease-out";
    if (glare && glareRef.current) glareRef.current.style.opacity = "0";
    startRaf();
  };

  const onTapGlare = () => {
    if (canHover || reduced || !glare || !glareRef.current) return;
    glareRef.current.style.background = "radial-gradient(circle at 50% 40%, rgba(255,255,255,0.38) 0%, rgba(255,255,255,0.1) 24%, rgba(255,255,255,0) 58%)";
    glareRef.current.style.opacity = "1";
    if (glareTimerRef.current) clearTimeout(glareTimerRef.current);
    glareTimerRef.current = setTimeout(() => {
      if (glareRef.current) glareRef.current.style.opacity = "0";
    }, 700);
  };

  return {
    wrapRef, tiltRef, glareRef, shadowRef,
    hovering, canHover, reduced,
    handlers: { onPointerMove, onPointerEnter, onPointerLeave, onClick: onTapGlare },
  };
}
