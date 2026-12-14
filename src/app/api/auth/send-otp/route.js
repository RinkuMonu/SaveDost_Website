import { NextResponse } from "next/server";

// const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5005";
const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "");

export async function POST(request) {
  try {
    const body = await request.json();
    const mobileNumber = String(body?.mobileNumber || "").trim();

    if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
      return NextResponse.json(
        { success: false, message: "Enter a valid 10-digit Indian mobile number." },
        { status: 400 }
      );
    }
   if (!API_BASE) {
  return NextResponse.json(
    { success: false, message: "Backend API is not configured." },
    { status: 503 }
  );
}
    const response = await fetch(`${API_BASE}/api/v1/auth/send-otp`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      // body: JSON.stringify({ mobileNumber }),
      body: JSON.stringify({
  mobileNumber,
  purpose: body?.purpose === "verification" ? "REGISTER" : "LOGIN",
  ifLogin: body?.purpose === "login",
}),
      cache: "no-store",
    });

    const responseText = await response.text();
    let data;

    try {
      data = responseText ? JSON.parse(responseText) : {};
    } catch {
      data = { message: responseText || "The OTP provider returned an invalid response." };
    }

    return NextResponse.json(data, { status: response.status });
  } catch {
    return NextResponse.json(
      { success: false, message: "Server is not reachable. Please try again in a moment." },
      { status: 502 }
    );
  }
}
