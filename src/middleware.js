import { NextResponse } from "next/server";

const PROTECTED_PREFIXES = [
  "/dashboard",
  "/profile",
  "/contact-book",
  "/send-money",
  "/money-transfer",
  "/aeps/portal",
  "/identity-checks",
  "/rewards",
  "/account",
  "/admin",
  "/notifications",
  "/service-payment/gift-card",
  "/service-payment/train-booking",
];


const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL
  ?.replace(/\/+$/, "")
  .replace(/\/api\/v1$/, "");

async function verifySession(token) {
  if (!token || !API_BASE) return null;

  try {
    const response = await fetch(API_BASE + "/api/auth/me", {
      method: "GET",
      headers: {
        Accept: "application/json",
        cookie: "token=" + token,
      },
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) return null;

    const data = await response.json();
    const user = data?.user || data?.data;

    if (data?.success === false || !(user?.id || user?._id)) {
      return null;
    }

    return user;
  } catch {
    return null;
  }
}

export async function middleware(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("token")?.value;

  const publicTransferPages = [
    "/send-money",
    "/send-money/mobile",
    "/send-money/upi",
    "/send-money/scan",
    "/service-payment/gift-card",
    "/service-payment/train-booking",
  ];

  const isProtected =
    !publicTransferPages.includes(pathname) &&
    PROTECTED_PREFIXES.some(
      (p) => pathname === p || pathname.startsWith(p + "/")
    );

  const isAuthPage =
    pathname === "/login" || pathname === "/signup";

  if (!isProtected && !isAuthPage) {
    return NextResponse.next();
  }

  const user = await verifySession(token);

  if (isProtected && !user) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = "";
    url.searchParams.set("returnTo", pathname);
    return NextResponse.redirect(url);
  }

  if (
    (pathname === "/admin" || pathname.startsWith("/admin/")) &&
    String(user?.role || "").toUpperCase() !== "ADMIN"
  ) {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    url.search = "";
    return NextResponse.redirect(url);
  }

  if (isAuthPage && user) {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/profile/:path*",
    "/contact-book/:path*",
    "/send-money/:path*",
    "/money-transfer/:path*",
    "/aeps/portal/:path*",
    "/identity-checks/:path*",
    "/rewards/:path*",
    "/account/:path*",
    "/admin/:path*",
    "/notifications/:path*",
    "/service-payment/gift-card/:path*",
    "/service-payment/train-booking/:path*",
    "/login",
    "/signup",
  ],
};
