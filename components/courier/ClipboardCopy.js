"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export function ClipboardCopy({ value }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(String(value || ""));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-lg border border-[#CBD5E1] text-[#0C3D4C]"
      aria-label="Copy reference"
      title="Copy reference"
    >
      {copied ? <Check size={15} /> : <Copy size={15} />}
    </button>
  );
}

export default ClipboardCopy;
