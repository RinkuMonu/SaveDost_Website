"use client";

import { useCallback, useRef, useState } from "react";
import { Copy, Check } from "lucide-react";

export function ClipboardCopy({ value, onCopied, className }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);
  const handleCopy = useCallback(async () => {
    if (timer.current) clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(String(value || ""));
      setCopied(true);
      onCopied?.();
    } catch {
      setCopied(false);
    }
    timer.current = setTimeout(() => setCopied(false), 2000);
  }, [value, onCopied]);
  return (
    <button type="button" onClick={handleCopy} className={`text-xs font-semibold text-[#0C3D4C] hover:text-[#0A3044] underline underline-offset-4 transition-colors ${className || ""}`} aria-label="Copy to clipboard">
      {copied ? <Check className="w-3 h-3 mr-1" /> : <Copy className="w-3 h-3 mr-1" />} {copied ? "Copied!" : "Copy"}
    </button>
  );
}

export default ClipboardCopy;
