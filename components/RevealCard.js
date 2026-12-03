"use client";

import { useEffect, useRef, useState } from "react";

export default function RevealCard({
  as: Tag = "article",
  image,
  imagePosition = "center",
  active = false,
  onToggle,
  className = "",
  children,
  ...props
}) {
  const ref = useRef(null);
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener ? mq.addEventListener("change", update) : mq.addListener(update);
    return () => {
      mq.removeEventListener ? mq.removeEventListener("change", update) : mq.removeListener(update);
    };
  }, []);

  useEffect(() => {
    if (!active || canHover) return undefined;
    const onDoc = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onToggle?.(false);
    };
    document.addEventListener("pointerdown", onDoc);
    return () => document.removeEventListener("pointerdown", onDoc);
  }, [active, canHover, onToggle]);

  const handleClick = (e) => {
    if (canHover) return;
    if (e.target.closest("a,button,input,select,textarea")) return;
    onToggle?.(!active);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onToggle?.(!active);
    }
  };

  return (
    <Tag
      ref={ref}
      className={`reveal-card ${active ? "is-active" : ""} ${className}`.trim()}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role={!canHover ? "button" : undefined}
      tabIndex={!canHover ? 0 : undefined}
      aria-pressed={!canHover ? active : undefined}
      {...props}
    >
      <span className="reveal-card-media" aria-hidden="true">
        <img src={image} alt="" loading="lazy" decoding="async" className="reveal-card-img" style={{ objectPosition: imagePosition }} />
        <span className="reveal-card-overlay" />
      </span>
      <span className="reveal-card-content">{children}</span>
    </Tag>
  );
}
