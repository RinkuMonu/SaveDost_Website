import { NextResponse } from "next/server";

const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5005")
  .replace(/\/+$/, "")
  .replace(/\/api\/v1$/, "");

async function handler(request, { params }) {
  const { path = [] } = await params;
  const segments = Array.isArray(path) ? path.join("/") : String(path || "");
  const url = `${API_BASE}/api/v1/${segments}${request.nextUrl.search}`;
  const headers = new Headers({ Accept: "application/json" });
  const cookie = request.headers.get("cookie");
  const authorization = request.headers.get("authorization");
  const contentType = request.headers.get("content-type");
  if (cookie) headers.set("cookie", cookie);
  if (authorization) headers.set("authorization", authorization);
  if (contentType) headers.set("content-type", contentType);

  const body = ["GET", "HEAD"].includes(request.method) ? undefined : await request.arrayBuffer();
  try {
    const backendResponse = await fetch(url, {
      method: request.method,
      headers,
      body: body && body.byteLength ? body : undefined,
      cache: "no-store",
    });
    const responseHeaders = new Headers();
    const responseType = backendResponse.headers.get("content-type");
    const disposition = backendResponse.headers.get("content-disposition");
    if (responseType) responseHeaders.set("content-type", responseType);
    if (disposition) responseHeaders.set("content-disposition", disposition);
    const response = new NextResponse(await backendResponse.arrayBuffer(), {
      status: backendResponse.status,
      headers: responseHeaders,
    });
    const cookies = backendResponse.headers.getSetCookie?.() || [];
    for (const value of cookies) response.headers.append("set-cookie", value);
    return response;
  } catch {
    return NextResponse.json(
      { success: false, message: "We could not reach the service. Please try again." },
      { status: 502 }
    );
  }
}

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
