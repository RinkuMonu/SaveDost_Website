const EMAIL_PATTERN = /^[^\s@]+@[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?)*\.[A-Z0-9-]{2,}$/i;
const MOBILE_PATTERN = /^[6-9]\d{9}$/;
const PIN_CODE_PATTERN = /^[1-9]\d{5}$/;
const IFSC_PATTERN = /^[A-Z]{4}0[A-Z0-9]{6}$/i;
const ACCOUNT_NUMBER_PATTERN = /^\d{6,20}$/;
const PERSON_NAME_PATTERN = /^[\p{L}\p{M}][\p{L}\p{M} .'-]{0,79}$/u;

export function isValidEmail(value) {
  return EMAIL_PATTERN.test(String(value || "").trim());
}

export function isValidMobile(value) {
  return MOBILE_PATTERN.test(String(value || "").trim());
}

export function isValidIndianPinCode(value) {
  return PIN_CODE_PATTERN.test(String(value || "").trim());
}

export function isValidIfsc(value) {
  return IFSC_PATTERN.test(String(value || "").trim());
}

export function isValidAccountNumber(value) {
  return ACCOUNT_NUMBER_PATTERN.test(String(value || "").trim());
}

export function isValidOtp(value, length = 6) {
  const normalized = String(value || "").trim();
  return normalized.length === length && /^\d+$/.test(normalized);
}

export function isValidPersonName(value) {
  return PERSON_NAME_PATTERN.test(String(value || "").trim());
}

export function isValidPositiveAmount(value, { min, max } = {}) {
  const amount = Number(value);
  if (!Number.isFinite(amount) || amount <= 0) return false;
  if (min !== undefined && amount < min) return false;
  if (max !== undefined && amount > max) return false;
  return true;
}

export function isValidIndianCity(value, cityNames) {
  const normalized = String(value || "").trim().toLocaleLowerCase("en-IN");
  return Boolean(normalized && cityNames?.some(
    (city) => String(city).trim().toLocaleLowerCase("en-IN") === normalized,
  ));
}

function getFieldContext(field) {
  const label = Array.from(field.labels || [])
    .map((item) => item.textContent || "")
    .join(" ");
  return [
    field.name,
    field.id,
    field.getAttribute("aria-label"),
    field.getAttribute("placeholder"),
    field.getAttribute("autocomplete"),
    label,
  ].filter(Boolean).join(" ").replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase();
}

function getNumericLimit(field, attribute) {
  const value = Number(field.getAttribute(attribute));
  return Number.isFinite(value) ? value : undefined;
}

function getFieldKind(field, context = getFieldContext(field)) {
  const type = String(field.type || "").toLowerCase();

  if (type === "email" || /\bemail\b/.test(context)) return "email";
  if (type === "tel") return "mobile";
  if (/\b(mobile|phone|telephone|whatsapp)\b/.test(context)) return "mobile";
  if (/\b(pin|pincode|pin code|postal code|postcode)\b/.test(context)) return "pin";
  if (/\botp\b|one[- ]time[- ]code/.test(context)) return "otp";
  if (/\bifsc\b/.test(context)) return "ifsc";
  if (/\b(account number|account no\.?|bank account)\b/.test(context)) return "account";
  if (/\b(amount|transfer amount|top.?up amount|payment amount)\b/.test(context)) return "amount";
  if (
    /\b(name|full name|first name|last name|your name|customer name|beneficiary name|contact name)\b/.test(context)
    && !/\b(username|business|company|account)\b/.test(context)
  ) return "name";
  if (type === "number") return "number";

  return "";
}

export function sanitizeFieldValue(field) {
  const value = String(field?.value ?? "");
  const kind = getFieldKind(field);
  let sanitized = value;

  if (kind === "mobile" || kind === "pin" || kind === "otp" || kind === "account" || kind === "number") {
    sanitized = value.replace(/\D/g, "");
    if (kind === "mobile") sanitized = sanitized.slice(0, 10);
    if (kind === "pin") sanitized = sanitized.slice(0, 6);
    if (kind === "otp") {
      const length = Number(field.maxLength) > 0 ? Number(field.maxLength) : 6;
      sanitized = sanitized.slice(0, length);
    }
    if (kind === "account") sanitized = sanitized.slice(0, 20);
  } else if (kind === "amount") {
    const digitsAndDecimal = value.replace(/[^\d.]/g, "");
    const decimalIndex = digitsAndDecimal.indexOf(".");
    sanitized = decimalIndex === -1
      ? digitsAndDecimal
      : `${digitsAndDecimal.slice(0, decimalIndex + 1)}${digitsAndDecimal.slice(decimalIndex + 1).replace(/\./g, "")}`;
  } else if (kind === "email") {
    sanitized = value.replace(/[^A-Z0-9.!#$%&'*+/=?^_`{|}~@-]/gi, "");
  } else if (kind === "name") {
    sanitized = value.replace(/[^\p{L}\p{M} .'-]/gu, "");
  }

  if (sanitized !== value) {
    const start = field.selectionStart;
    const end = field.selectionEnd;
    const valueSetter = Object.getOwnPropertyDescriptor(
      Object.getPrototypeOf(field),
      "value",
    )?.set;
    valueSetter?.call(field, sanitized);
    if (typeof start === "number" && typeof end === "number") {
      const removedBeforeStart = value.slice(0, start).length - sanitized.slice(0, start).length;
      const removedBeforeEnd = value.slice(0, end).length - sanitized.slice(0, end).length;
      field.setSelectionRange(
        Math.max(0, start - removedBeforeStart),
        Math.max(0, end - removedBeforeEnd),
      );
    }
  }

  return sanitized;
}

export function getFieldValidationMessage(field) {
  if (!field || field.disabled || field.readOnly || field.type === "hidden") return "";
  const value = String(field.value ?? "");
  const trimmed = value.trim();
  const context = getFieldContext(field);
  const type = String(field.type || "").toLowerCase();
  const kind = getFieldKind(field, context);
  const required = field.required || field.getAttribute("aria-required") === "true";

  if (required && !trimmed) return "This field is required.";
  if (!trimmed) return "";

  if (kind === "email") {
    if (!isValidEmail(trimmed)) return "Enter a valid email address.";
  }

  if (kind === "mobile" || type === "tel") {
    if (!isValidMobile(trimmed)) return "Enter a valid 10-digit Indian mobile number.";
  }

  if (kind === "pin") {
    if (!isValidIndianPinCode(trimmed)) return "Enter a valid 6-digit Indian PIN code.";
  }

  if (kind === "ifsc") {
    if (!isValidIfsc(trimmed)) return "Enter a valid 11-character IFSC code (for example, SBIN0001234).";
  }

  if (kind === "account") {
    if (!isValidAccountNumber(trimmed)) return "Enter an account number containing 6 to 20 digits.";
  }

  if (kind === "otp") {
    const length = Number(field.maxLength) > 0 ? Number(field.maxLength) : 6;
    if (!isValidOtp(trimmed, length)) return `Enter the ${length}-digit OTP.`;
  }

  if (kind === "name") {
    if (!isValidPersonName(trimmed)) return "Enter a valid name using letters, spaces, apostrophes, or hyphens.";
  }

  if (kind === "amount") {
    const min = getNumericLimit(field, "min");
    const max = getNumericLimit(field, "max");
    if (!isValidPositiveAmount(trimmed, { min, max })) {
      if (max !== undefined && Number(trimmed) > max) return `Amount must not exceed ${max}.`;
      if (min !== undefined && Number(trimmed) < min) return `Amount must be at least ${min}.`;
      return "Enter a valid amount greater than zero.";
    }
  }

  if (kind === "number" && !/^\d+$/.test(trimmed)) {
    return "Enter numbers only.";
  }

  if (
    type === "password"
    && field.getAttribute("autocomplete") === "new-password"
    && trimmed.length < Math.max(8, field.minLength || 0)
  ) {
    return "Password must be at least 8 characters long.";
  }

  if (field.minLength > 0 && trimmed.length < field.minLength) {
    return `Enter at least ${field.minLength} characters.`;
  }
  if (field.maxLength > 0 && trimmed.length > field.maxLength) {
    return `Enter no more than ${field.maxLength} characters.`;
  }

  return "";
}
