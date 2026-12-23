"use client";

import Image from "next/image";

export default function MatmFeatureImage({
  src = "/image/onboarding-retailer.jpg",
  alt = "finUnique Micro ATM",
  className = "",
}) {
  return (
    <div className={`overflow-hidden rounded-2xl shadow-md ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={520}
        height={400}
        className="h-auto w-full object-cover"
      />
    </div>
  );
}
