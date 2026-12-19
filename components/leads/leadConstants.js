export const STEPS = ["Your details", "Address", "Service details", "Review & submit"];

export const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
  "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands", "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry",
];

export const STATUS_CONFIG = {
  SUBMITTED: { label: "Submitted", colour: "#0C3D4C" },
  VERIFIED: { label: "Verified", colour: "#15803d" },
  SENT_TO_PARTNER: { label: "Sent to Partner", colour: "#2563eb" },
  IN_PROGRESS: { label: "In Progress", colour: "#0C3D4C" },
  SCHEDULED: { label: "Scheduled", colour: "#7c3aed" },
  COMPLETED: { label: "Completed", colour: "#15803d" },
  REJECTED: { label: "Rejected", colour: "#dc2626" },
  CANCELLED: { label: "Cancelled", colour: "#6b7280" },
};

export function statusLabel(key) {
  return STATUS_CONFIG[String(key || "").toUpperCase()]?.label || String(key || "—");
}

export function statusColour(key) {
  return STATUS_CONFIG[String(key || "").toUpperCase()]?.colour || "#6b7280";
}

export function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(Number(amount) || 0);
}

export function maskPhone(value) {
  const s = String(value || "");
  return s.length <= 4 ? s : `XXXXXX${s.slice(-4)}`;
}

export const PRIMARY = "#0C3D4C";
export const PRIMARY_HOVER = "#0A3044";
export const CARD_BG = "#ffffff";
export const MUTED_TEXT = "#6B7280";
export const BORDER_COLOR = "#E2E8F0";

const SUBTYPE_LABEL_MAP = {
  AIRTEL: "Airtel",
  JIO: "Jio",
  QR: "QR",
  POS: "POS",
  ROOFTOP_HOME: "Home rooftop",
  SAVINGS_ACCOUNT: "Savings account",
  DEMAT_ACCOUNT: "Demat account",
  FIXED_DEPOSIT: "Fixed deposit",
  PAYMENT_LINK: "Payment link",
  PAYMENT_GATEWAY: "Payment gateway",
};

export function normalizeSubType(item) {
  if (typeof item === "string" || typeof item === "number") {
    const raw = String(item).trim();
    if (!raw) return null;
    const upper = raw.toUpperCase();
    const known = SUBTYPE_LABEL_MAP[upper];
    if (known) return { value: raw, label: known, description: "" };
    const parts = upper.split("_").map((p) => p.toLowerCase());
    const label = parts.map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(" ");
    return { value: raw, label, description: "" };
  }
  if (item && typeof item === "object") {
    const value = item.code ?? item.value ?? item.key ?? item.id ?? item.name;
    const label = item.label ?? item.title ?? item.name ?? (value ? normalizeSubType(String(value)).label : "");
    const description = item.description ?? "";
    if (!value && !label) return null;
    return { value: String(value || ""), label: String(label || ""), description };
  }
  return null;
}

export function normalizeSubTypes(items) {
  if (!Array.isArray(items)) return [];
  return items.map(normalizeSubType).filter(Boolean);
}

export function normalizeBenefit(item) {
  if (typeof item === "string") return { title: item, description: "" };
  if (item && typeof item === "object") {
    return { title: item.title ?? item.name ?? item.label ?? "Benefit", description: item.description ?? item.text ?? "" };
  }
  return { title: "Benefit", description: "" };
}

export function normalizeFaq(item) {
  if (typeof item === "string") return { question: item, answer: "" };
  if (item && typeof item === "object") {
    return { question: item.question ?? item.q ?? "Question", answer: item.answer ?? item.a ?? item.answerText ?? "" };
  }
  return { question: "Question", answer: "" };
}

export function normalizeFaqs(items) {
  if (!Array.isArray(items)) return [];
  return items.map(normalizeFaq).filter((f) => f.question);
}

export function toArray(value) {
  if (Array.isArray(value)) return value;
  if (value === null || value === undefined) return [];
  if (typeof value === "string") return [value];
  if (typeof value === "object") return Object.values(value);
  return [value];
}
