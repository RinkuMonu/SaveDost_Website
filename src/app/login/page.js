import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import MultiStepAuthForm from "../../../components/auth/MultiStepAuthForm";

export const metadata = {
  title: "Sign In | SaveDost",
  description: "Sign in to your SaveDost account.",
};

export default async function LoginPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value || cookieStore.get("finunique_session")?.value;

  let loadError = null;

  if (token) {
    try {
      const base = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "") || "";
      const response = await fetch(base + "/api/auth/me", {
        method: "GET",
        headers: {
          Accept: "application/json",
          cookie: "token=" + token,
        },
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      });

      if (response.ok) {
        // Token is valid, user is already logged in
        redirect("/dashboard");
      }
      // Token invalid or expired: clear the session via the route handler, then return to login.
      redirect("/api/auth/clear-session");
    } catch {
      // Provider/network error (503, backend down, timeout): do not clear the session or redirect.
      loadError = "We could not reach the sign-in service. Please check your connection and try again.";
    }
  }

  return (
    <>
      {loadError && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-950" role="alert">
          {loadError}
        </div>
      )}
      <MultiStepAuthForm mode="login" />
    </>
  );
}
