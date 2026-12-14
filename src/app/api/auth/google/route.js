import { NextResponse } from "next/server";

// const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5005";
const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "");

export async function POST(request) {
  try {
    const body = await request.json();
    const code = typeof body?.code === "string" ? body.code.trim() : "";

    if (!code) {
      return NextResponse.json(
        { success: false, message: "Google login failed. Please try again." },
        { status: 400 }
      );
    }
       if (!API_BASE) {
      return NextResponse.json(
        { success: false, message: "Backend API is not configured." },
        { status: 503 }
      );
    }
    const backendRes = await fetch(`${API_BASE}/api/auth/google`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ code }),
      cache: "no-store",
    });

    const text = await backendRes.text();
    let data;
    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      data = { success: false, message: "Google login failed. Please try again." };
    }

    const res = NextResponse.json(data, { status: backendRes.status });
    const setCookies = backendRes.headers.getSetCookie?.() || [];
    for (const cookie of setCookies) {
      res.headers.append("set-cookie", cookie);
    }
    return res;
  } catch {
    return NextResponse.json(
      { success: false, message: "Google login failed. Please try again." },
      { status: 502 }
    );
  }
}
