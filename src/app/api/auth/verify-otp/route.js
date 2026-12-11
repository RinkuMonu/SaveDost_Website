import { NextResponse } from "next/server";

// const VERIFY_OTP_URL = "https://server.finuniques.in/api/v1/auth/verify-otp";
const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "");

const VERIFY_OTP_URL = API_BASE
  ? `${API_BASE}/api/v1/auth/verify-otp`
  : null;

export async function POST(request) {
  try {
    const body = await request.json();
    const mobileNumber = String(body?.mobileNumber || "").trim();
    const otp = String(body?.otp || "").trim();
    const purpose = body?.purpose === "login" ? "login" : "verification";

    if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
      return NextResponse.json(
        {
          success: false,
          message: "Enter a valid 10-digit Indian mobile number.",
        },
        { status: 400 }
      );
    }

    if (!/^\d{6}$/.test(otp)) {
      return NextResponse.json(
        { success: false, message: "Enter the valid 6-digit OTP." },
        { status: 400 }
      );
    }

    if (!VERIFY_OTP_URL) {
      return NextResponse.json(
        { success: false, message: "Backend API is not configured." },
        { status: 503 }
      );
    }

    const endpoint = purpose === "login"
      ? `${API_BASE}/api/v1/auth/login`
      : VERIFY_OTP_URL;

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        mobileNumber,
        otp,
        purpose: purpose === "login" ? "LOGIN" : "REGISTER",
        webResume: purpose === "verification",
      }),
      cache: "no-store",
    });

    const responseText = await response.text();
    let data;

    try {
      data = responseText ? JSON.parse(responseText) : {};
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "The OTP provider returned an invalid response.",
        },
        { status: 502 }
      );
    }

    if (purpose === "verification" && response.ok) {
      if (data.resumeSignup === true) {
        if (
          data.success !== true ||
          typeof data.userId !== "string" ||
          !data.userId ||
          typeof data.signupSession !== "string" ||
          !data.signupSession
        ) {
          return NextResponse.json(
            { success: false, message: "Unable to resume registration." },
            { status: 502 }
          );
        }

        const result = NextResponse.json({
          success: true,
          resumeSignup: true,
          userId: data.userId,
          fullName: typeof data.fullName === "string" ? data.fullName : "",
          email: typeof data.email === "string" ? data.email : ""
        });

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
      }

      if (
        data?.success !== true ||
        !/^[a-f0-9]{64}$/.test(data?.signupProof || "")
      ) {
        return NextResponse.json(
          { success: false, message: "Mobile verification failed." },
          { status: 400 }
        );
      }

      const result = NextResponse.json({
        success: true,
        message: "Mobile verified successfully."
      });

      result.cookies.set("signup_proof", data.signupProof, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/api/auth/register",
        maxAge: 900
      });

      return result;
    }

    const nextResponse = NextResponse.json(data, {
      status: response.status,
    });

    const accessToken =
      data?.accessToken ||
      data?.token ||
      data?.data?.accessToken ||
      data?.data?.token;

    if (response.ok && purpose === "login") {
      if (data?.success !== true) {
        return NextResponse.json(
          {
            success: false,
            message: "Login could not be verified.",
          },
          { status: 502 }
        );
      }

      if (typeof accessToken !== "string" || !accessToken) {
        return NextResponse.json(
          {
            success: false,
            message: "Login token was not received.",
          },
          { status: 502 }
        );
      }

      nextResponse.cookies.set("token", accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24,
      });
    }

    return nextResponse;
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to verify OTP. Please try again.",
      },
      { status: 502 }
    );
  }
}
