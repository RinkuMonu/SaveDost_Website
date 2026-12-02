"use client";

import { GoogleOAuthProvider } from "@react-oauth/google";

export const googleClientId = (process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "").trim();
export const hasGoogleClientId = Boolean(googleClientId);

export default function GoogleAuthProvider({ children }) {
  if (!hasGoogleClientId) {
    if (typeof window !== "undefined") {
      console.error("NEXT_PUBLIC_GOOGLE_CLIENT_ID is missing");
    }
    return children;
  }
  return <GoogleOAuthProvider clientId={googleClientId}>{children}</GoogleOAuthProvider>;
}
