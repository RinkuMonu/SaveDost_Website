import { NextResponse } from "next/server";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "");

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const name = String(body?.name || "").trim();
    const email = String(body?.email || "").trim();
    const phone = String(body?.phone || "").replace(/\D/g, "").slice(-10);
    const message = String(body?.message || "").trim();
    const service = String(body?.service || body?.product || "").trim();

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^[6-9]\d{9}$/.test(phone) || !message) {
      return NextResponse.json(
        { success: false, message: "Please enter valid name, email, mobile number and loan details." },
        { status: 400 }
      );
    }

    if (!API_BASE) {
      return NextResponse.json(
        { success: false, message: "Enquiry service is not configured." },
        { status: 503 }
      );
    }

    const response = await fetch(`${API_BASE}/api/v1/query/public`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        fullName: name,
        email,
        mobileNumber: phone,
        regarding: "Loan Enquiry",
        message,
        service,
      }),
      cache: "no-store",
    });

    const text = await response.text();
    let data = {};
    try { data = text ? JSON.parse(text) : {}; } catch { data = {}; }

    if (!response.ok || data?.success !== true) {
      return NextResponse.json(
        { success: false, message: data?.message || "Unable to submit enquiry. Please try again." },
        { status: response.ok ? 502 : response.status }
      );
    }

    return NextResponse.json({
      success: true,
      message: data?.message || "Enquiry submitted successfully.",
      enquiryId: data?.data?.enquiryId || null,
    }, { status: 201 });
  } catch (err) {
    console.error("[loan-enquiry] proxy failed:", err?.message);
    return NextResponse.json(
      { success: false, message: "Unable to submit enquiry. Please try again." },
      { status: 502 }
    );
  }
}
