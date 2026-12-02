import { NextResponse } from "next/server";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5005";

async function handler(request, { params }) {
  const { path } = await params;
  const segments = Array.isArray(path) ? path.join("/") : String(path || "");
  const url = `${API_BASE}/api/v1/sprintverify/bus/${segments}${request.nextUrl.search}`;

  const headers = {
    Accept: "application/json",
    "Content-Type": request.headers.get("content-type") || "application/json",
  };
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
    const text = await backendRes.text();
    let data;
    try { data = text ? JSON.parse(text) : {}; } catch { data = { message: text }; }
    const res = NextResponse.json(data, { status: backendRes.status });
    const setCookies = backendRes.headers.getSetCookie?.() || [];
    for (const c of setCookies) res.headers.append("set-cookie", c);
    return res;
  } catch {
    return NextResponse.json({ success: false, message: "Unable to reach server. Please try again." }, { status: 502 });
  }
}

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const DELETE = handler;