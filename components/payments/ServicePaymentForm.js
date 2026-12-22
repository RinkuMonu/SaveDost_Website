"use client";

import Image from "next/image";
import PaymentAppModal from "./PaymentAppModal";
import { usePaymentQr } from "./usePaymentQr";

export default function ServicePaymentForm({
  slug,
  title,
  fields,
  action,
  modes,
  remainingServices,
  errors = {},
}) {
  const { qrOpen, qrService, openQr, closeQr } = usePaymentQr();

  const getPlaceholder = (field) => {
    const normalized = field.toLowerCase();
    if (normalized.includes("mobile")) return "Enter 10-digit mobile number";
    if (normalized.includes("amount")) return "Enter amount";
    if (normalized.includes("upi")) return "example@upi";
    return `Enter ${field.toLowerCase()}`;
  };

  return (
    <>
      <div className="w-full max-w-[450px] rounded-[22px] border border-[#d9edf2] bg-white p-5 shadow-[0_16px_38px_rgba(12,61,76,0.12)] sm:p-6 lg:max-w-none lg:p-7">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#026381]">
            finUnique Payments
          </p>
          <Image
            src="/image/bharat-logo.webp"
            alt="Bharat Connect"
            width={1280}
            height={512}
            className="h-auto w-20 shrink-0 object-contain sm:w-24"
          />
        </div>
        <h1 className="mt-2 text-xl font-extrabold tracking-tight text-[#0C3D4C]">{title}</h1>

        {modes && (
          <div className="mt-4 flex gap-5">
            {modes.map((item) => (
              <label
                key={item}
                htmlFor={`${slug}-mode-${item}`}
                className="native-choice-label flex items-center gap-2 text-sm text-slate-700"
              >
                <input
                  id={`${slug}-mode-${item}`}
                  type="radio"
                  name="payment-mode"
                  value={item}
                  defaultChecked={item === modes[0]}
                  className="native-choice"
                />
                <span>{item}</span>
              </label>
            ))}
          </div>
        )}

        <form
          className="mt-5 space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            openQr(title);
          }}
        >
          {fields.map((field, index) => {
            const isAmountField = field.toLowerCase().includes("amount");
            const inputId = `${slug}-field-${index}`;
            const fieldError = errors[field] || errors[inputId] || errors[`serviceField${index + 1}`];
            const errorClass = fieldError
              ? "border-red-400 bg-red-50/30 focus:border-red-400 focus:ring-red-100"
              : "border-[#cfe5eb] bg-[#f7fafb] focus:border-[#00a8e8] focus:ring-[#00a8e8]/15";
            const baseInputClass =
              `h-12 w-full rounded-xl border px-[14px] text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-2 disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400 ${errorClass}`;
            return (
              <label key={field} className="block">
                <span className="mb-1.5 block text-xs font-medium text-slate-500">{field}</span>
                {slug === "more" && field === "Select Service" ? (
                  <div className="native-select-wrap">
                    <select
                      id={`${slug}-service`}
                      name="service"
                      aria-label="Select Service"
                      defaultValue=""
                      className={`h-12 w-full rounded-xl border px-[14px] text-sm text-slate-700 outline-none transition focus:ring-2 disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400 ${errorClass}`}
                    >
                      <option value="" disabled>
                        Choose a service
                      </option>
                      {remainingServices.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : isAmountField ? (
                  <div className="relative">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-[14px] top-1/2 -translate-y-1/2 text-sm text-slate-500"
                    >
                      {"\u20B9"}
                    </span>
                    <input
                      id={inputId}
                      name={`serviceField${index + 1}`}
                      type="text"
                      inputMode="numeric"
                      placeholder={getPlaceholder(field)}
                      aria-label={field}
                      className={`${baseInputClass} pl-9`}
                    />
                  </div>
                ) : (
                  <input
                    id={inputId}
                    name={`serviceField${index + 1}`}
                    type="text"
                    placeholder={getPlaceholder(field)}
                    aria-label={field}
                    className={baseInputClass}
                  />
                )}
                {fieldError ? <p className="mt-1 text-[11px] text-red-600">{fieldError}</p> : null}
              </label>
            );
          })}

          <button
            type="submit"
            className="mt-1 w-full rounded-xl bg-gradient-to-r from-[#00a8e8] to-[#026381] px-5 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(2,99,129,0.24)] transition hover:-translate-y-0.5 hover:from-[#18b6ec] hover:to-[#0C3D4C]"
          >
            {action}
          </button>
        </form>

        <p className="mt-4 text-center text-[11px] leading-4 text-slate-400">
          Secure payments powered by FinUnique. Your details are protected.
        </p>
      </div>

      <PaymentAppModal open={qrOpen} onClose={closeQr} service={qrService} />
    </>
  );
}
