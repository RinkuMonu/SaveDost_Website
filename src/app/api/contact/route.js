import { NextResponse } from "next/server";
import http from "node:http";
import https from "node:https";

const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:5005")
  .replace(/\/+$/, "")
  .replace("://localhost", "://127.0.0.1");

function postJson(urlString, payload, timeoutMs = 15000) {
  return new Promise((resolve, reject) => {
    const url = new URL(urlString);
    const body = JSON.stringify(payload);
    const lib = url.protocol === "https:" ? https : http;
    const req = lib.request(
      {
        protocol: url.protocol,
        hostname: url.hostname,
        port: url.port || (url.protocol === "https:" ? 443 : 80),
        path: url.pathname + url.search,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "Content-Length": Buffer.byteLength(body),
        },
      },
      (res) => {
        let text = "";
        res.setEncoding("utf8");
        res.on("data", (chunk) => { text += chunk; });
        res.on("end", () => {
          let data = {};
          try { data = text ? JSON.parse(text) : {}; } catch { data = {}; }
          resolve({ status: res.statusCode || 502, data });
        });
      }
    );
    req.on("error", reject);
    req.setTimeout(timeoutMs, () => req.destroy(new Error("Request timed out")));
    req.write(body);
    req.end();
  });
}

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const name = String(body?.name || "").trim();
    const email = String(body?.email || "").trim();
    const mobile = String(body?.mobile || body?.phone || "").replace(/\D/g, "").slice(-10);
    const subject = String(body?.subject || "Contact Query").trim();
    const message = String(body?.message || "").trim();

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^[6-9]\d{9}$/.test(mobile) || !message) {
      return NextResponse.json(
        { success: false, message: "Please enter valid name, email, mobile number and message." },
        { status: 400 }
      );
    }

    const response = await postJson(`${API_BASE}/api/contact`, {
      name, email, mobile, subject, message,
    }, 15000);

    if (response.status < 200 || response.status >= 300 || response.data?.success !== true) {
      return NextResponse.json(
        { success: false, message: response.data?.message || "Unable to send your message. Please try again." },
        { status: response.status >= 400 ? response.status : 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: response.data?.message || "Your message has been sent successfully.",
      id: response.data?.id || null,
    }, { status: 200 });
  } catch (err) {
    const isTimeout = err?.message === "Request timed out";
    console.error("[contact] proxy failed:", err?.message);
    return NextResponse.json(
      { success: false, message: isTimeout ? "The request took too long. Please try again." : "Unable to send your message. Please try again." },
      { status: isTimeout ? 504 : 502 }
    );
  }
}
