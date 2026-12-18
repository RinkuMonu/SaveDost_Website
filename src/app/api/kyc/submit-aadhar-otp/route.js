
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const token = request.cookies.get("signup_session")?.value;
    const base = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "");

    if (!token || !base) {
      return NextResponse.json(
        { success: false, message: "Signup session required." },
        { status: 401 }
      );
    }

    const body = await request.json();

    delete body.userId;

    const response = await fetch(
      base + "/api/kyc/web/aadhaar/verify",
      {
        method: "POST",
        headers: {
          Authorization: "Bearer " + token,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(body),
        cache: "no-store",
        redirect: "error"
      }
    );

    const data = await response.json();

    return NextResponse.json(data, { status: response.status });
  } catch {
    return NextResponse.json(
      { success: false, message: "Verification service unavailable." },
      { status: 502 }
    );
  }
}
