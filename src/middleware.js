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

const SERVICE_PREFIXES = [
  "/service-payment",
  "/gift-cards",
  "/digital-gold-silver",
  "/bbps",
  "/wallet",
  "/payouts",
  "/money-transfer",
  "/loans",
  "/loan",
  "/insurance",
  "/booking",
  "/financial-payments",
  "/instant-loan",
  "/banking-services",
  "/credit-card",
  "/pan-card",
  "/dmt",
  "/aeps",
  "/matm",
  "/payment-solutions",
  "/collections",
  "/expense-cards",
  "/digi-kendra",
  "/my-applications",
  "/recharge",
];

const PUBLIC_PATHS = ["/", "/about", "/contact", "/blog"];

const UTILITY_LOGIN_URL =
  process.env.NEXT_PUBLIC_UTILITY_LOGIN_URL ||
  "https://utility.finuniques.in/login";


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

const isService = SERVICE_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(p + "/")
  );

  const isProtected = PROTECTED_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(p + "/")
  );

  const isPublic = PUBLIC_PATHS.includes(pathname);

  // Public pages and non-protected routes: never redirect
  if (isPublic || (!isService && !isProtected)) {
    return NextResponse.next();
  }

  // Service routes: redirect to external utility login if not authenticated
  if (isService) {
    if (!token) {
      return NextResponse.redirect(UTILITY_LOGIN_URL);
    }
    const user = await verifySession(token);
    if (!user) {
      return NextResponse.redirect(UTILITY_LOGIN_URL);
    }
    return NextResponse.next();
  }

  // Existing protected routes: redirect to external utility login if not authenticated
  const user = await verifySession(token);

  if (!user) {
    return NextResponse.redirect(UTILITY_LOGIN_URL);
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
    // Service routes requiring login
    "/service-payment/:path*",
    "/gift-cards",
    "/digital-gold-silver",
    "/bbps",
    "/wallet",
    "/payouts",
    "/money-transfer",
    "/loans/:path*",
    "/loan/:path*",
    "/insurance/:path*",
    "/booking",
    "/financial-payments",
    "/instant-loan",
    "/banking-services",
    "/credit-card",
    "/pan-card/:path*",
    "/dmt",
    "/aeps/:path*",
    "/matm",
    "/payment-solutions",
    "/collections",
    "/expense-cards",
    "/digi-kendra",
    "/my-applications",
    "/recharge",
  ],
};
