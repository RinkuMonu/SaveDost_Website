"use client";

import { getClientSession } from "../auth/sessionClient";

export function mapPaymentError(error) {
  const status = Number(error?.status || error?.response?.status);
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
  if (typeof window === "undefined") return;
  const returnTo = `${window.location.pathname}${window.location.search}`;
  window.location.assign(`/login?returnTo=${encodeURIComponent(returnTo)}`);
}

async function sendRequest(path, options) {
  const response = await fetch(`/api/backend/${path}`, {
    credentials: "include",
    cache: "no-store",
    ...options,
    headers: {
      Accept: "application/json",
      ...(options?.body ? { "Content-Type": "application/json" } : {}),
      ...(options?.headers || {}),
    },
    body: options?.body ? JSON.stringify(options.body) : undefined,
  });
  const text = await response.text();
  let data = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = {};
  }
  if (!response.ok) {
    const error = new Error(mapPaymentError({ status: response.status }));
    error.status = response.status;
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
      try {
        return await sendRequest(path, options);
      } catch (retryError) {
        if (retryError.status === 401) redirectToLogin();
        throw retryError;
      }
    }

    redirectToLogin();
    throw error;
  }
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

export function makeIdempotencyKey() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return `sd-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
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
