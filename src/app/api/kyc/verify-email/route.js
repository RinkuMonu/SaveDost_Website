import { NextResponse } from "next/server";

const API_BASE = process.env.KYC_API_BASE_URL?.replace(/\/+$/, "");
const VERIFY_EMAIL_URL = API_BASE ? `${API_BASE}/api/kyc/verify-email` : null;

export async function POST(request) {
  if (process.env.KYC_TEST_ENABLED !== "true" || !API_BASE) {
    return NextResponse.json(
      { success: false, message: "KYC testing is not configured." },
      { status: 503 }
    );
  }
  try {
    const body = await request.json();
    const email = String(body?.email || "")
      .trim()
      .toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, message: "Enter a valid email address." },
        { status: 400 }
      );
    }

    const response = await fetch(VERIFY_EMAIL_URL, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
      cache: "no-store",
    });

    const responseText = await response.text();
    let data;

    try {
      data = responseText ? JSON.parse(responseText) : {};
    } catch {
      data = { message: responseText || "The email provider returned an invalid response." };
    }

    return NextResponse.json(data, { status: response.status });
  } catch {
    return NextResponse.json(
      { success: false, message: "Unable to verify email. Please try again." },
      { status: 502 }
    );
  }
}
