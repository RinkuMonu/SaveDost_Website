import { NextResponse } from "next/server";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5005";

async function handler(request, { params }) {
  const { path } = await params;
  const segments = Array.isArray(path) ? path.join("/") : String(path || "");
  const url = `${API_BASE}/api/recharge/${segments}${request.nextUrl.search}`;

  const headers = {
    Accept: request.headers.get("accept") || "application/json, */*",
  };
  const contentType = request.headers.get("content-type");
  if (contentType) headers["Content-Type"] = contentType;
  const cookie = request.headers.get("cookie");
  if (cookie) headers.cookie = cookie;
  const auth = request.headers.get("authorization");
  if (auth) headers.authorization = auth;

  let body;
  if (!["GET", "HEAD"].includes(request.method)) {
    const text = await request.text();
    body = text || undefined;
  }

  try {
    const backendRes = await fetch(url, {
      method: request.method,
      headers,
      body,
      cache: "no-store",
    });

    const responseContentType = String(backendRes.headers.get("content-type") || "").toLowerCase();
    const isBinary = responseContentType.includes("application/pdf")
      || responseContentType.startsWith("application/octet-stream")
      || responseContentType.startsWith("image/")
      || responseContentType.startsWith("audio/")
      || responseContentType.startsWith("video/");

    const passthroughHeaders = new Headers();
    const setCookies = backendRes.headers.getSetCookie?.() || [];
    for (const c of setCookies) passthroughHeaders.append("set-cookie", c);
    const contentDisposition = backendRes.headers.get("content-disposition");
    if (contentDisposition) passthroughHeaders.set("content-disposition", contentDisposition);
    const contentLength = backendRes.headers.get("content-length");
    if (contentLength) passthroughHeaders.set("content-length", contentLength);
    const cacheControl = backendRes.headers.get("cache-control");
    if (cacheControl) passthroughHeaders.set("cache-control", cacheControl);
    const xContentTypeOptions = backendRes.headers.get("x-content-type-options");
    if (xContentTypeOptions) passthroughHeaders.set("x-content-type-options", xContentTypeOptions);

    if (isBinary) {
      const buffer = await backendRes.arrayBuffer();
      passthroughHeaders.set("content-type", backendRes.headers.get("content-type") || "application/octet-stream");
      return new NextResponse(buffer, { status: backendRes.status, headers: passthroughHeaders });
    }

    const text = await backendRes.text();
    let data;
    try { data = text ? JSON.parse(text) : {}; } catch { data = { message: text || "Request failed" }; }

    if (!backendRes.ok) {
      const rawMsg = typeof data === "object" && data?.message ? String(data.message) : "";
      const msg = /<[a-z][\s>]/i.test(rawMsg) || rawMsg.includes("<!DOCTYPE") || rawMsg.includes("<html")
        ? "Unable to fetch plans. Please try again."
        : (rawMsg || "Unable to fetch plans. Please try again.");
      return NextResponse.json({ success: false, message: msg }, { status: backendRes.status, headers: passthroughHeaders });
    }

    const res = NextResponse.json(data, { status: backendRes.status, headers: passthroughHeaders });
    return res;
  } catch {
    return NextResponse.json({ success: false, message: "Unable to reach server. Please try again." }, { status: 502 });
  }
}

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const DELETE = handler;