"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

function getBurstClass(burst) {
  return burst === false ? "" : "card-motion-burst";
}

function getImagePositionClass(imagePosition) {
  if (!imagePosition) return "";
  const map = {
    "center left": "card-motion-img-left",
    "center center": "card-motion-img-center",
    "center right": "card-motion-img-right",
    "top center": "card-motion-img-top",
    "bottom center": "card-motion-img-bottom",
  };
  return map[imagePosition] || "card-motion-img-custom";
}

export default function CardMotion({ children, className = "", as, href, burst = true, image, imagePosition, style, ...rest }) {
  const Tag = as || "div";
  const classes = ["card-motion", getBurstClass(burst), getImagePositionClass(imagePosition), className].filter(Boolean).join(" ");

  const linkProps = Tag === Link ? { href, ...rest } : {};
  const divProps = Tag !== Link ? { ...rest } : {};

  if (image) {
    return (
      <Tag
        {...linkProps}
        {...divProps}
        className={classes}
        style={style}
      >
        <div className="relative overflow-hidden rounded-xl" style={{ ...style, ...(imagePosition ? { backgroundPosition: imagePosition } : {}) }}>
          <Image src={image} alt="" fill sizes="(max-width: 768px) 100vw, 256px" className="object-cover w-full h-full" priority={false} />
          <div className="absolute inset-0 bg-black/10" />
          <div className="relative z-10 h-full flex flex-col justify-center p-4">{children}</div>
        </div>
      </Tag>
    );
  }

  return (
    <Tag {...linkProps} {...divProps} className={classes} style={style}>
      <div>{children}</div>
    </Tag>
  );
}
