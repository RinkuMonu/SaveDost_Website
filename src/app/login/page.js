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
  
  // If token exists, verify it's valid by calling the profile API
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
      // Token is invalid - clear it and stay on login
      const store = await cookies();
      store.delete("token");
      store.delete("finunique_session");
    } catch {
      // API error - clear token and stay on login
      const store = await cookies();
      store.delete("token");
      store.delete("finunique_session");
    }
  }
  
  return <MultiStepAuthForm mode="login" />;
}
