"use client";

import { isPublicAppPath } from "../../lib/publicAppRoute";
import { getClientSession } from "../auth/sessionClient";

const IDEMPOTENCY_STORAGE_PREFIX = "savedost:idempotency:";
const IDEMPOTENCY_ERROR_MESSAGE = "We couldn't securely confirm this request. Please try again.";
const UTILITY_LOGIN_URL =
  process.env.NEXT_PUBLIC_UTILITY_LOGIN_URL ||
  "https://utility.finuniques.in/login";
const fallbackIdempotencyKeys = new Map();

function createIdempotencyValue() {
  const cryptoApi = globalThis.crypto;
  if (typeof cryptoApi?.randomUUID === "function") return cryptoApi.randomUUID();

  const bytes = new Uint8Array(16);
  try {
    if (typeof cryptoApi?.getRandomValues === "function") cryptoApi.getRandomValues(bytes);
    else for (let index = 0; index < bytes.length; index += 1) bytes[index] = Math.floor(Math.random() * 256);
  } catch {
    for (let index = 0; index < bytes.length; index += 1) bytes[index] = Math.floor(Math.random() * 256);
  }
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

function idempotencyStorageKey(scope) {
  return `${IDEMPOTENCY_STORAGE_PREFIX}${encodeURIComponent(String(scope || "default"))}`;
}

export function makeIdempotencyKey(scope = "default") {
  const keyName = idempotencyStorageKey(scope);
  if (typeof window === "undefined") return createIdempotencyValue();
  try {
    const existing = window.sessionStorage.getItem(keyName);
    if (existing) return existing;
    const key = createIdempotencyValue();
    window.sessionStorage.setItem(keyName, key);
    return key;
  } catch {
    if (!fallbackIdempotencyKeys.has(keyName)) fallbackIdempotencyKeys.set(keyName, createIdempotencyValue());
    return fallbackIdempotencyKeys.get(keyName);
  }
}

export function clearIdempotencyKey(scope = "default") {
  const keyName = idempotencyStorageKey(scope);
  fallbackIdempotencyKeys.delete(keyName);
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(keyName);
  } catch {
    return;
  }
}

export function isTerminalPaymentStatus(status) {
  return ["success", "failed", "refunded", "expired", "cancelled", "canceled", "complete", "completed", "paid", "declined"]
    .includes(String(status || "").toLowerCase());
}

export function isIdempotencyKeyError(data) {
  if (typeof data === "string") return /idempotency[\s_-]*key/i.test(data);
  const messageParts = [
    data?.message,
    typeof data?.error === "string" ? data.error : data?.error?.message,
    data?.code,
    data?.errorCode,
    ...(Array.isArray(data?.errors) ? data.errors.flatMap((item) => (
      typeof item === "string" ? [item] : [item?.message, item?.code]
    )) : []),
  ];
  return messageParts.some((message) => typeof message === "string" && /idempotency[\s_-]*key/i.test(message));
}

const DEFAULT_TIMEOUT_MS = 15000;

export function mapPaymentError(error) {
  if (error?.code === "TIMEOUT") return "The request took too long. Please try again.";
  if (error?.code === "IDEMPOTENCY_KEY") return IDEMPOTENCY_ERROR_MESSAGE;
  const data = error?.data || error?.response?.data || {};
  const code = String(data?.code || error?.code || "").toUpperCase();
  if (code === "SERVICE_NOT_CONFIGURED") return "Add money is being set up. Please try again later";
  if (code === "KYC_REQUIRED") return data?.message || "Complete identity verification to use this service.";
  if (code === "INSUFFICIENT_BALANCE") return data?.message || "Your wallet balance is not enough for this transaction.";
  if (code === "BENEFICIARY_NOT_VERIFIED") return data?.message || "Verify this beneficiary before continuing.";
  const validationMessage = Array.isArray(data?.errors)
    ? data.errors.map((item) => typeof item === "string" ? item : item?.message).filter(Boolean).join(" ")
    : "";
  if (validationMessage) return validationMessage;
  if (typeof data?.message === "string" && data.message.trim()) return data.message.trim();
  const status = Number(error?.status || error?.response?.status);
  if (!status && (error?.name === "TypeError" || /failed to fetch|networkerror|network request failed/i.test(String(error?.message || "")))) {
    return "We could not reach the service. Check your connection and try again.";
  }
  if (status === 401) return "Your session has expired. Please sign in again.";
  if (status === 403) return "This service is not available for your account right now.";
  if (status === 404) return "We could not find that information. Please refresh and try again.";
  if (status === 409) return "This request is already being processed. Please check the status.";
  if (status === 422) return "Please check the information you entered and try again.";
  if (status === 429) return "Too many requests. Please wait a moment and try again.";
  if (status >= 500) return "The service is temporarily unavailable. Please try again shortly.";
  return "We could not complete this request. Please check your details and try again.";
}

function redirectToLogin() {
  if (typeof window === "undefined" || isPublicAppPath(window.location.pathname)) return;
  const returnTo = `${window.location.pathname}${window.location.search}`;
  window.location.assign(`/login?returnTo=${encodeURIComponent(returnTo)}`);
}

async function sendRequest(path, options) {
  const { signal: callerSignal, ...rest } = options || {};
  const requestSignal = callerSignal && typeof callerSignal.aborted === "boolean" ? callerSignal : null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);
  const handleCallerAbort = () => controller.abort();
  if (requestSignal) {
    if (requestSignal.aborted) controller.abort();
    else requestSignal.addEventListener("abort", handleCallerAbort, { once: true });
  }

  let response;
  try {
    response = await fetch(`/api/backend/${path}`, {
      credentials: "include",
      cache: "no-store",
      ...rest,
      signal: controller.signal,
      headers: {
        Accept: "application/json",
        ...(rest?.body ? { "Content-Type": "application/json" } : {}),
        ...(rest?.headers || {}),
      },
      body: rest?.body ? JSON.stringify(rest.body) : undefined,
    });
  } catch (error) {
    if (controller.signal.aborted) {
      const timedOut = !requestSignal?.aborted;
      const err = new Error(timedOut ? "The request took too long. Please try again." : "Request cancelled.");
      err.status = 0;
      err.code = timedOut ? "TIMEOUT" : "ABORTED";
      throw err;
    }
    throw error;
  } finally {
    clearTimeout(timer);
    if (requestSignal) requestSignal.removeEventListener("abort", handleCallerAbort);
  }

  const text = await response.text();
  let data = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = {};
  }
  if (!response.ok) {
    const keyError = isIdempotencyKeyError(data);
    const error = new Error(keyError ? IDEMPOTENCY_ERROR_MESSAGE : mapPaymentError({ status: response.status }));
    error.status = response.status;
    error.data = data;
    if (keyError) error.code = "IDEMPOTENCY_KEY";
    throw error;
  }
  return data;
}

async function sendFileRequest(path) {
  const response = await fetch(`/api/backend/${path}`, {
    credentials: "include",
    cache: "no-store",
    headers: { Accept: "application/pdf, text/csv, application/octet-stream" },
  });
  if (!response.ok) {
    const error = new Error(mapPaymentError({ status: response.status }));
    error.status = response.status;
    throw error;
  }
  return response.blob();
}

export async function paymentApi(path, options = {}) {
  try {
    return await sendRequest(path, options);
  } catch (error) {
    if (error.status !== 401) throw error;

    const session = await getClientSession({ force: true });
    if (session?.authenticated) {
      const method = String(options.method || "GET").toUpperCase();

      if (method !== "GET" && method !== "HEAD") {
        throw error;
      }

      return await sendRequest(path, options);
    }

    redirectToLogin();
    throw error;
  }
}

export const MEMORY_CACHE_TTL_MS = 1000 * 60 * 30;

const memoryCache = new Map();

export function cachedPaymentGet(path, options = {}, ttlMs = MEMORY_CACHE_TTL_MS) {
  const key = `GET:${path}`;
  const now = Date.now();
  const hit = memoryCache.get(key);
  if (hit && !hit.promise && hit.expiresAt > now) return Promise.resolve(hit.value);
  if (hit && hit.promise && hit.expiresAt > now) return hit.promise;
  const promise = paymentApi(path, options)
    .then((data) => {
      memoryCache.set(key, { value: data, promise: undefined, expiresAt: Date.now() + ttlMs });
      return data;
    })
    .catch((err) => {
      memoryCache.delete(key);
      throw err;
    });
  memoryCache.set(key, { promise, expiresAt: Date.now() + ttlMs });
  return promise;
}

export async function verifyDrivingLicence({ dlNumber, dob }) {
  return paymentApi("kyc/driving-licence/verify", { method: "POST", body: { dlNumber, dob } });
}

export async function verifyVehicleRc({ rcNumber }) {
  return paymentApi("kyc/vehicle-rc/verify", { method: "POST", body: { rcNumber } });
}

export async function checkChallan({ vehicleNumber }) {
  return paymentApi("kyc/challan/check", { method: "POST", body: { vehicleNumber } });
}

export async function verifyGst({ gstin }) {
  return paymentApi("kyc/gst/verify", { method: "POST", body: { gstin } });
}

export async function verifyBankAccount({ accountNumber, ifsc }) {
  return paymentApi("kyc/bank-account/verify", { method: "POST", body: { accountNumber, ifsc } });
}

export async function initiateDigilocker() {
  return paymentApi("kyc/digilocker/initiate", { method: "POST", body: {} });
}

export async function getDigilockerStatus({ clientId }) {
  return paymentApi(`kyc/digilocker/status?clientId=${encodeURIComponent(clientId)}`);
}

export async function getDigilockerDocuments({ clientId }) {
  return paymentApi(`kyc/digilocker/documents?clientId=${encodeURIComponent(clientId)}`);
}

export async function downloadAuthenticatedFile(path, filename) {
  let blob;
  try {
    blob = await sendFileRequest(path);
  } catch (error) {
    if (error.status !== 401) throw error;
    const session = await getClientSession({ force: true });
    if (session?.authenticated) {
      try {
        blob = await sendFileRequest(path);
      } catch (retryError) {
        if (retryError.status === 401) redirectToLogin();
        throw retryError;
      }
    } else {
      redirectToLogin();
      throw error;
    }
  }
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function fetchAllPages(path, query = "") {
  const params = new URLSearchParams(query);
  params.delete("page");
  params.set("limit", "100");
  const rows = [];
  let page = 1;
  let pages = 1;

  do {
    params.set("page", String(page));
    const response = await paymentApi(`${path}?${params.toString()}`);
    rows.push(...(Array.isArray(response?.data) ? response.data : []));
    const pageCount = Number(response?.pages || Math.ceil(Number(response?.total || 0) / Number(response?.limit || 100)));
    pages = Number.isFinite(pageCount) ? Math.max(1, pageCount) : 1;
    page += 1;
  } while (page <= pages);

  return rows;
}

export function formatMoney(value) {
  const amount = Number(value);
  return `₹${(Number.isFinite(amount) ? amount : 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatPaymentDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}
