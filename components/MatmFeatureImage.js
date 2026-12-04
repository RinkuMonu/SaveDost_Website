 "use client";

import Image from "next/image";
import { Check } from "lucide-react";
import useTilt3d from "./useTilt3d";

export default function MatmFeatureImage() {
  const { wrapRef, tiltRef, glareRef, shadowRef, hovering, canHover, reduced, handlers } = useTilt3d({
    maxRotateX: 6,
    maxRotateY: 8,
    hoverScale: 1.03,
  });

  const showSway = !canHover && !reduced;
  const showIdle = canHover && !reduced && !hovering;

  return (
    <div
      ref={wrapRef}
      className="matm-3d-wrap mx-auto w-full max-w-[460px] lg:max-w-none"
      {...handlers}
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
        .matm-3d-wrap { perspective: 1000px; }
        .matm-3d-tilt { position: relative; transform-style: preserve-3d; }
        .matm-3d-shadow {
          position: absolute; inset: 8% 6% 2% 6%; border-radius: 24px;
          background: rgba(12, 61, 76, 0.28); filter: blur(24px); opacity: 0.18;
          transform: translate3d(0px, 8px, -30px); transition: transform 500ms ease-out, opacity 500ms ease-out;
          pointer-events: none; will-change: transform, opacity;
        }
        .matm-3d-tilt.is-idle { animation: matm-idle-float 6s ease-in-out infinite; }
        .matm-3d-tilt.is-sway .matm-3d-inner { animation: matm-sway 8s ease-in-out infinite; }
        .matm-3d-inner { transform-style: preserve-3d; will-change: transform; box-shadow: 0 20px 50px rgba(12, 61, 76, 0.14); }
        .matm-3d-glare { position: absolute; inset: 0; pointer-events: none; opacity: 0; transition: opacity 280ms ease-out; mix-blend-mode: screen; }
        .matm-3d-badge { position: absolute; left: 8%; bottom: 10%; width: 56px; height: 56px; transform-style: preserve-3d; transform: translateZ(60px); pointer-events: none; }
        .matm-3d-badge-float { position: absolute; inset: 0; display: grid; place-items: center; animation: matm-badge-float 3.2s ease-in-out infinite; }
        .matm-3d-badge-inner { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 9999px; background: rgba(255, 255, 255, 0.85); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); box-shadow: 0 10px 28px rgba(12, 61, 76, 0.18), 0 0 0 1px rgba(255, 255, 255, 0.7); }
        .matm-3d-ripple { position: absolute; inset: 0; border-radius: 9999px; border: 2px solid rgba(0, 168, 232, 0.45); animation: matm-ripple 2.4s ease-out infinite; }
        .matm-3d-ripple-delay { animation-delay: 1.2s; }
        @keyframes matm-idle-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        @keyframes matm-sway { 0%, 100% { transform: rotateY(-6deg) rotateX(0deg); } 50% { transform: rotateY(6deg) rotateX(1.5deg); } }
        @keyframes matm-badge-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
        @keyframes matm-ripple { 0% { transform: scale(1); opacity: 0.55; } 100% { transform: scale(1.8); opacity: 0; } }
        @media (prefers-reduced-motion: reduce) {
          .matm-3d-tilt.is-idle, .matm-3d-tilt.is-sway .matm-3d-inner, .matm-3d-badge-float, .matm-3d-ripple { animation: none !important; }
          .matm-3d-glare, .matm-3d-shadow { transition: none !important; }
        }
      `}</style>
    </div>
  );
}
