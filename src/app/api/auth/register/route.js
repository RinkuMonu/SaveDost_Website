import { NextResponse } from "next/server";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "");

export async function POST(request) {
  try {
    const body = await request.json();
    const signupProof =
      request.cookies.get("signup_proof")?.value;

    if (!signupProof) {
      return NextResponse.json(
        { success: false, message: "Verify mobile number first." },
        { status: 401 }
      );
    }

    if (!API_BASE) {
      return NextResponse.json(
        { success: false, message: "Backend not configured." },
        { status: 503 }
      );
    }

    const response = await fetch(
      API_BASE + "/api/v1/auth/register",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          signupDraft: true,
          signupProof,
          mobileNumber: body.mobileNumber,
          name: body.name,
          email: body.email,
          password: body.password,
          confirmPassword: body.confirmPassword,
          dateOfBirth: body.dateOfBirth,
          gender: body.gender,
          occupation: body.occupation,
          pinCode: body.pinCode,
          address: body.address
        }),
        cache: "no-store",
        redirect: "error"
      }
    );

    const data = await response.json();

    if (!response.ok || data.success !== true || !data.userId) {
      const backendMessage =
        typeof data?.message === "string" && data.message.trim()
          ? data.message
          : null;

      return NextResponse.json(
        {
          success: false,
          message:
            backendMessage ||
            (response.status >= 500
              ? "Registration service unavailable."
              : "Registration failed.")
        },
        { status: response.ok ? 502 : response.status }
      );
    }

    const result = NextResponse.json({
      success: true,
      userId: data.userId,
      message: "Account details saved."
    }, { status: 201 });

    if (typeof data.signupSession !== "string" ||
        !data.signupSession) {
      return NextResponse.json(
        { success: false, message: "Signup session missing." },
        { status: 502 }
      );
    }

    result.cookies.set("signup_session", data.signupSession, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/api/kyc",
      maxAge: 1800
    });

    result.cookies.set("signup_proof", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/api/auth/register",
      maxAge: 0
    });

    return result;
  } catch {
    return NextResponse.json(
      { success: false, message: "Registration service unavailable." },
      { status: 502 }
    );
  }
}
