"use client";

import React, { useState } from "react";

export default function CardMotion({
  as: Component = "div",
  className = "",
  children,
  burst = true,
  image,
  imagePosition,
  ...props
}) {
  const [active, setActive] = useState(false);

  return (
    <Component
      {...props}
      className={`card-motion ${active ? "is-tap-active" : ""} ${className}`}
      onPointerDown={(event) => {
        setActive(true);
        props.onPointerDown?.(event);
      }}
      onPointerUp={(event) => {
        setActive(false);
        props.onPointerUp?.(event);
      }}
      onPointerLeave={(event) => {
        setActive(false);
        props.onPointerLeave?.(event);
      }}
    >
      {burst && <span className="card-motion-sweep" aria-hidden="true" />}
      <span className="card-motion-content">{children}</span>
      <span className="card-motion-bottom-line" aria-hidden="true" />
    </Component>
  );
}
