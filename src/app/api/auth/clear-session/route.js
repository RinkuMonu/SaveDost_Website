import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET(request) {
  const store = await cookies();
  store.delete("token");
  store.delete("finunique_session");
  return NextResponse.redirect(new URL("/login", request.url));
}
