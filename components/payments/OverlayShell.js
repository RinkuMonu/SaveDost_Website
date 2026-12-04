"use client";

import { useEffect, useRef, useState } from "react";

const FOCUSABLE = 'button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])';

export default function OverlayShell({ open, onClose, labelledBy, label, children, variant = "drawer", panelClassName = "", returnFocusRef }) {
  const panelRef = useRef(null);
  const [render, setRender] = useState(open);
  const [shown, setShown] = useState(false);
  const reduced = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (open) {
      setRender(true);
      const t = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
      return () => cancelAnimationFrame(t);
    }
    setShown(false);
    const t = setTimeout(() => setRender(false), reduced ? 0 : 220);
    return () => clearTimeout(t);
  }, [open, reduced]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    if (!panel) return;
    const focusFirst = () => {
      const nodes = panel.querySelectorAll(FOCUSABLE);
      const target = Array.from(nodes).find((n) => !n.disabled && n.offsetParent !== null) || panel;
      target.focus?.();
    };
    const t = setTimeout(focusFirst, 30);
    const onKey = (e) => {
      if (e.key === "Escape") { e.stopPropagation(); onClose?.(); return; }
      if (e.key !== "Tab") return;
      const nodes = Array.from(panel.querySelectorAll(FOCUSABLE)).filter((n) => !n.disabled && n.offsetParent !== null);
      if (!nodes.length) { e.preventDefault(); panel.focus(); return; }
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { clearTimeout(t); document.removeEventListener("keydown", onKey); };
  }, [open, onClose]);

  const wasOpen = useRef(false);
  useEffect(() => {
    if (wasOpen.current && !open) {
      const el = returnFocusRef?.current;
      if (el && typeof el.focus === "function") setTimeout(() => el.focus(), 0);
    }
    wasOpen.current = open;
  }, [open, returnFocusRef]);

  if (!render) return null;

  const isDrawer = variant === "drawer";
  const overlayBase = "fixed inset-0 z-[1200] bg-[#132238]/55 transition-opacity duration-200";
  const overlayState = shown ? "opacity-100" : "opacity-0";
  const wrapBase = isDrawer
    ? "fixed inset-0 z-[1201] flex items-end justify-center sm:items-stretch sm:justify-end"
    : "fixed inset-0 z-[1201] flex items-center justify-center p-4";
  const panelBase = isDrawer
    ? "w-full max-h-[92vh] overflow-y-auto rounded-t-[24px] bg-white shadow-2xl transition-transform duration-200 sm:h-full sm:max-h-none sm:max-w-xl sm:rounded-none"
    : "w-full max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl transition-all duration-200";
  const panelState = isDrawer
    ? (shown ? "translate-y-0 sm:translate-x-0" : "translate-y-full sm:translate-y-0 sm:translate-x-full")
    : (shown ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-[0.98] translate-y-2");

  return (
    <>
      <div className={`${overlayBase} ${overlayState}`} aria-hidden="true" />
      <div className={wrapBase} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose?.(); }}>
        <div ref={panelRef} role="dialog" aria-modal="true" aria-label={label} aria-labelledby={labelledBy} tabIndex={-1} className={`${panelBase} ${panelState} ${panelClassName}`}>
          {children}
        </div>
      </div>
    </>
  );
}
