import { NextResponse } from "next/server";

const PROTECTED_PREFIXES = [
  "/dashboard",
  "/profile",
  "/wallet",
  "/contact-book",
  "/payouts",
  "/money-transfer",
  "/aeps/portal",
  "/collections",
];

export function middleware(request) {
  const { pathname } = request.nextUrl;
  const token =
    request.cookies.get("token")?.value ||
    request.cookies.get("finunique_session")?.value;

  const isProtected = PROTECTED_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`)
  );

  if (isProtected && !token) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("returnTo", pathname);
    return NextResponse.redirect(url);
  }

  if ((pathname === "/login" || pathname === "/signup") && token) {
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
    "/wallet/:path*",
    "/contact-book/:path*",
    "/payouts/:path*",
    "/money-transfer/:path*",
    "/aeps/portal/:path*",
    "/collections/:path*",
    "/login",
    "/signup",
  ],
};
