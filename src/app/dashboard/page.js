import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";

const UTILITY_LOGIN_URL =
  process.env.NEXT_PUBLIC_UTILITY_LOGIN_URL ||
  "https://utility.finuniques.in/login";

export const metadata = {
  title: "Dashboard | finUnique",
  description: "finUnique dashboard.",
};

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  if (!token) redirect(UTILITY_LOGIN_URL);

  const base = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "");
  let user = null;

  if (base) {
    try {
      const response = await fetch(base + "/api/auth/me", {
        headers: {
          Accept: "application/json",
          cookie: "token=" + token
        },
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(5000)
      });

      if (response.ok) {
        const data = await response.json();
        const account = data.user || data.data;

        if (data.success !== false && (account?.id || account?._id)) {
          user = account;
        }
      }
    } catch {
      user = null;
    }
  }

  if (!user) redirect(UTILITY_LOGIN_URL);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,#eaf5f3,transparent_34%),radial-gradient(circle_at_bottom_right,#eef2fa,transparent_36%),#f8fafb] px-4 py-10">
      <div className="w-full max-w-xl rounded-[24px] border border-white bg-white p-8 text-center shadow-[0_20px_55px_rgba(15,42,68,0.14)] sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#0289ad]">finUnique</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0b1931]">Dashboard</h1>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          Welcome, {user.name || "finUnique User"}. Your account is securely connected.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-xl bg-[linear-gradient(90deg,#00a8e8,#026381)] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#026381]/20 transition hover:-translate-y-0.5 hover:shadow-xl"
        >
          Go to Home
        </Link>
        <Link
          href="/profile"
          className="mt-4 block text-sm font-bold text-[#026381]"
        >
          View My Profile
        </Link>
      </div>
    </main>
  );
}
