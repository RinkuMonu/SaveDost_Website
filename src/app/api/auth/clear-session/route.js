import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const UTILITY_LOGIN_URL =
  process.env.NEXT_PUBLIC_UTILITY_LOGIN_URL ||
  "https://utility.finuniques.in/login";

export async function GET(request) {
  const store = await cookies();
  store.delete("token");
  store.delete("finunique_session");
  return NextResponse.redirect(new URL(UTILITY_LOGIN_URL));
}
