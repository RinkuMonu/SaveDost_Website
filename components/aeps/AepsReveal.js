"use client";
import { useEffect } from "react";

export default function AepsReveal() {
  useEffect(() => {
    document.querySelectorAll("[data-stagger]").forEach((container) => {
      container.querySelectorAll("[data-reveal]").forEach((child, index) => {
        child.style.setProperty("--aeps-i", String(index));
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.add("is-visible");
          if (el.dataset.iconPop) {
            el.classList.add("aeps-icon-pop");
          }
          observer.unobserve(el);
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return null;
}
