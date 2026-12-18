"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function OtpInput({
  value,
  onChange,
  length = 6,
  className,
  disabled = false,
}) {
  const inputsRef = useRef([]);
  const [values, setValues] = useState(Array.from({ length }, () => ""));

  useEffect(() => {
    const str = String(value || "");
    setValues(str.split("").slice(0, length));
  }, [value, length]);

  const handleInput = useCallback(
    (e, index) => {
      const char = e.target.value.replace(/\D/g, "");
      const next = [...values];
      if (char) {
        next[index] = char;
      } else {
        next[index] = "";
      }
      setValues(next);
      onChange(next.join(""));
      if (char && index < length - 1) {
        const nextInput = inputsRef.current[index + 1];
        if (nextInput) nextInput.focus();
      }
    },
    [values, length, onChange]
  );

  const handleKeyDown = useCallback(
    (e, index) => {
      if (e.key === "Backspace" && !e.target.value && index > 0) {
        const next = [...values];
        next[index - 1] = "";
        setValues(next);
        onChange(next.join(""));
        inputsRef.current[index - 1]?.focus();
      }
    },
    [values, onChange]
  );

  return (
    <div className="flex gap-2 justify-center" role="textbox" aria-label="OTP">
      {Array.from({ length }).map((_, i) => {
        const isFilled = !!values[i];
        return (
          <input
            key={i}
            ref={(el) => (inputsRef.current[i] = el)}
            type="text"
            maxLength={1}
            disabled={disabled}
            value={values[i]}
            onChange={(e) => handleInput(e, i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            className={`w-10 h-12 rounded-xl border text-center text-lg font-mono font-bold text-[#0C3D4C] focus:outline-none focus:ring-2 focus:ring-[#0C3D4C] disabled:bg-[#F9FAFB] ${className || ""} ${isFilled ? "border-[#0C3D4C] bg-[#EFF6FF]" : "border-[#CBD5E1]"}`}
            inputMode="numeric"
            autoComplete="one-time-code"
          />
        );
      })}
    </div>
  );
}

export default OtpInput;
