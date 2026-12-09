"use client";

import Image from "next/image";

export default function MatmFeatureImage() {
  return (
    <div className="relative w-full h-[320px] sm:h-[400px] rounded-[24px] overflow-hidden border border-[#dce9ee] bg-white shadow-[0_12px_34px_rgba(2,20,35,0.10)]">
      <Image
        src="/image/matm22.png"
        alt="Micro ATM feature"
        width={600}
        height={400}
        className="w-full h-full object-cover"
        priority={false}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      <div className="absolute bottom-6 left-6 right-6 text-white">
        <h3 className="text-xl font-extrabold">Micro ATM</h3>
        <p className="text-sm text-slate-100">Instant banking at your location</p>
      </div>
    </div>
  );
}
