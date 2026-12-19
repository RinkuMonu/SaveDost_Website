"use client";

import React from "react";

export default function CardMotion({ children, className = "", imagePosition, ...props }) {
  return (
    <div
      className={`transition-transform duration-300 hover:-translate-y-1 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
