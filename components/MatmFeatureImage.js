"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";

export default function MatmFeatureImage() {
  const wrapRef = useRef(null);
  const tiltRef = useRef(null);
  const glareRef = useRef(null);
  const rafRef = useRef(null);
  const leaveTimerRef = useRef(null);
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

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
      if (glareTimerRef.current) clearTimeout(glareTimerRef.current);
    };
  }, []);

  const shadowRef = useRef(null);

  const applyFrame = () => {
    const el = tiltRef.current;
    if (!el) return;
    const t = targetRef.current;
    const c = currentRef.current;
    c.rx += (t.rx - c.rx) * 0.14;
    c.ry += (t.ry - c.ry) * 0.14;
    c.s += (t.s - c.s) * 0.14;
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
    const ry = (px - 0.5) * 16;
    const rx = (0.5 - py) * 12;
    targetRef.current = { rx, ry, s: 1.03 };
    if (glareRef.current) {
      glareRef.current.style.opacity = "1";
      glareRef.current.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.12) 22%, rgba(255,255,255,0) 58%)`;
    }
    if (shadowRef.current) shadowRef.current.style.transition = "transform 120ms ease-out, opacity 120ms ease-out";
    startRaf();
  };

  const onPointerEnter = () => {
    if (!canHover || reduced) return;
    if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    setHovering(true);
  };

  const onPointerLeave = () => {
    if (!canHover || reduced) return;
    setHovering(false);
    targetRef.current = { rx: 0, ry: 0, s: 1 };
    if (shadowRef.current) shadowRef.current.style.transition = "transform 500ms ease-out, opacity 500ms ease-out";
    if (glareRef.current) glareRef.current.style.opacity = "0";
    startRaf();
  };

  const onTap = () => {
    if (canHover || reduced) return;
    if (!glareRef.current) return;
    glareRef.current.style.background = "radial-gradient(circle at 50% 40%, rgba(255,255,255,0.38) 0%, rgba(255,255,255,0.1) 24%, rgba(255,255,255,0) 58%)";
    glareRef.current.style.opacity = "1";
    if (glareTimerRef.current) clearTimeout(glareTimerRef.current);
    glareTimerRef.current = setTimeout(() => {
      if (glareRef.current) glareRef.current.style.opacity = "0";
    }, 700);
  };

  const showSway = !canHover && !reduced;
  const showIdle = canHover && !reduced && !hovering;

  return (
    <div
      ref={wrapRef}
      className="matm-3d-wrap mx-auto w-full max-w-[460px] lg:max-w-none"
      onPointerMove={onPointerMove}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onClick={onTap}
    >
      <div className={`matm-3d-tilt ${showSway ? "is-sway" : ""} ${showIdle ? "is-idle" : ""}`}>
        <span ref={shadowRef} className="matm-3d-shadow" aria-hidden="true" />
        <div ref={tiltRef} className="matm-3d-inner relative aspect-[4/5] w-full max-h-[320px] overflow-hidden rounded-[24px] md:max-h-none">
          <Image
            src="/image/matmimg2.jpg"
            alt="High-performance sports car"
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 460px, 42vw"
            className="object-cover"
          />
          <span ref={glareRef} className="matm-3d-glare" aria-hidden="true" />
          <span className="matm-3d-badge" aria-hidden="true">
            <span className="matm-3d-ripple" />
            <span className="matm-3d-ripple matm-3d-ripple-delay" />
            <span className="matm-3d-badge-float">
              <span className="matm-3d-badge-inner">
                <Check size={28} strokeWidth={2.8} className="text-[#00a8e8]" />
              </span>
            </span>
          </span>
        </div>
      </div>

      <style jsx>{`
        .matm-3d-wrap {
          perspective: 1000px;
        }
        .matm-3d-tilt {
          position: relative;
          transform-style: preserve-3d;
        }
        .matm-3d-shadow {
          position: absolute;
          inset: 8% 6% 2% 6%;
          border-radius: 24px;
          background: rgba(12, 61, 76, 0.28);
          filter: blur(24px);
          opacity: 0.18;
          transform: translate3d(0px, 8px, -30px);
          transition: transform 500ms ease-out, opacity 500ms ease-out;
          pointer-events: none;
          will-change: transform, opacity;
        }
        .matm-3d-tilt.is-idle {
          animation: matm-idle-float 6s ease-in-out infinite;
        }
        .matm-3d-tilt.is-sway .matm-3d-inner {
          animation: matm-sway 8s ease-in-out infinite;
        }
        .matm-3d-inner {
          transform-style: preserve-3d;
          will-change: transform;
          box-shadow: 0 20px 50px rgba(12, 61, 76, 0.14);
        }
        .matm-3d-glare {
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: 0;
          transition: opacity 280ms ease-out;
          mix-blend-mode: screen;
        }
        .matm-3d-badge {
          position: absolute;
          left: 8%;
          bottom: 10%;
          width: 56px;
          height: 56px;
          transform-style: preserve-3d;
          transform: translateZ(60px);
          pointer-events: none;
        }
        .matm-3d-badge-float {
          position: absolute;
          inset: 0;
          display: grid;
          place-items: center;
          animation: matm-badge-float 3.2s ease-in-out infinite;
        }
        .matm-3d-badge-inner {
          display: grid;
          place-items: center;
          width: 56px;
          height: 56px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          box-shadow: 0 10px 28px rgba(12, 61, 76, 0.18), 0 0 0 1px rgba(255, 255, 255, 0.7);
        }
        .matm-3d-ripple {
          position: absolute;
          inset: 0;
          border-radius: 9999px;
          border: 2px solid rgba(0, 168, 232, 0.45);
          animation: matm-ripple 2.4s ease-out infinite;
        }
        .matm-3d-ripple-delay {
          animation-delay: 1.2s;
        }
        @keyframes matm-idle-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes matm-sway {
          0%, 100% { transform: rotateY(-6deg) rotateX(0deg); }
          50% { transform: rotateY(6deg) rotateX(1.5deg); }
        }
        @keyframes matm-badge-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes matm-ripple {
          0% { transform: scale(1); opacity: 0.55; }
          100% { transform: scale(1.8); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .matm-3d-tilt.is-idle,
          .matm-3d-tilt.is-sway .matm-3d-inner,
          .matm-3d-badge-float,
          .matm-3d-ripple {
            animation: none !important;
          }
          .matm-3d-glare,
          .matm-3d-shadow {
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
}
