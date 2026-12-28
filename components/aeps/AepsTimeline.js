"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./AepsTimeline.module.css";

export default function AepsTimeline({ steps }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sectionProgress, setSectionProgress] = useState(0);

  useEffect(() => {
    const stepObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.stepIndex);
            if (!isNaN(idx)) setActiveIndex(idx);
          }
        });
      },
      { threshold: 0.2, rootMargin: "-10% 0px -10% 0px" }
    );

    const progressObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setSectionProgress(Math.min(1, Math.max(0, entry.intersectionRatio)));
        });
      },
      { threshold: 0 }
    );

    document.querySelectorAll("[data-step-index]").forEach((el) => {
      stepObserver.observe(el);
    });
    const container = document.querySelector("[data-timeline-container]");
    if (container) {
      progressObserver.observe(container);
    }
    return () => {
      stepObserver.disconnect();
      progressObserver.disconnect();
    };
  }, []);

  return (
    <section className="relative w-full bg-[#eaf7f9] px-6 py-12 sm:px-10 lg:px-14" data-timeline-container>
      <div className="mx-auto max-w-[1200px]">
        <div className="max-w-2xl mx-auto text-center mb-12 data-reveal">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
            SIMPLE, CONNECTED PROCESS
          </p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-5xl lg:text-6xl">
            How It Works
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">
            A clear, guided journey from initial setup to a fully connected AEPS experience.
          </p>
        </div>

        <div className={styles.timeline}>
          <div
            className={styles.timelineProgress}
            aria-hidden="true"
            style={{
              transform: `scaleY(${sectionProgress})`,
              transformOrigin: "top",
              transition: "transform 600ms ease-out",
            }}
          />

          {steps.map((step, index) => {
            const isOdd = index % 2 === 0;
            const isActive = index === activeIndex;
            const badgeStyle = {
              borderColor: isActive ? "#0289ad" : "#9de4ef",
              background: isActive ? "#0289ad" : "white",
              boxShadow: isActive ? "0 0 0 8px rgba(2,137,173,0.15)" : "none",
            };
            const cardStyle = { borderColor: isActive ? "#0289ad" : "#cfe5eb" };
            const badgeClasses = `relative z-20 w-12 h-12 rounded-xl flex items-center justify-center border border-[#9de4ef]/60 bg-white shadow-sm transition-all duration-300 ${isActive ? styles.stepBadgeActive : ""}`;
            const cardClasses = `relative rounded-[20px] border p-6 shadow-sm ${styles.stepCard} ${isActive ? styles.stepCardActive : ""}`;

            return (
              <div
                key={step.number}
                data-step-index={index}
                className={`${styles.row} ${isOdd ? styles.odd : styles.even}`}
              >
                <div className={styles.media}>
                  <Image
                    src={step.image}
                    alt={step.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 90vw, 560px"
                  />
                </div>
                <div className={styles.badge}>
                  <div className={badgeClasses} style={badgeStyle} data-reveal data-icon-pop>
                    <span
                      className={`font-bold text-sm ${isActive ? "text-white" : "text-[#026381]"}`}
                    >
                      {step.number}
                    </span>
                  </div>
                </div>
                <div className={styles.card}>
                  <article className={cardClasses} style={cardStyle}>
                    <p className={styles.stepLabel}>STEP {step.number}</p>
                    <h3 className={styles.stepTitle}>{step.title}</h3>
                    <p className={styles.stepText}>{step.text}</p>
                  </article>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
