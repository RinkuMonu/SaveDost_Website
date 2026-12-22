"use client";

export function OtpInput({
  value = "",
  onChange,
  length = 6,
  disabled = false,
  autoFocus = false,
}) {
  return (
    <input
      id="reset-otp"
      type="text"
      inputMode="numeric"
      autoComplete="one-time-code"
      aria-label="One-time password"
      value={value}
      maxLength={length}
      disabled={disabled}
      autoFocus={autoFocus}
      onChange={(e) =>
        onChange?.(e.target.value.replace(/[^0-9]/g, "").slice(0, length))
      }
      className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-center text-xl font-semibold tracking-[0.4em] text-[#0C3D4C] focus:outline-none focus:ring-2 focus:ring-[#0C3D4C] disabled:opacity-70"
    />
  );
}

export default OtpInput;
