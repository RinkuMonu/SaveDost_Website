import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";

export const metadata = {
  title: "Dashboard | SaveDost",
  description: "SaveDost dashboard.",
};

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value || cookieStore.get("finunique_session")?.value;
  if (!token) redirect("/login?returnTo=%2Fdashboard");

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,#eaf5f3,transparent_34%),radial-gradient(circle_at_bottom_right,#eef2fa,transparent_36%),#f8fafb] px-4 py-10">
      <div className="w-full max-w-xl rounded-[24px] border border-white bg-white p-8 text-center shadow-[0_20px_55px_rgba(15,42,68,0.14)] sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#0289ad]">SaveDost</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0b1931]">Dashboard</h1>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          You are signed in. Replace this placeholder with the real dashboard implementation when ready.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-xl bg-[linear-gradient(90deg,#00a8e8,#026381)] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#026381]/20 transition hover:-translate-y-0.5 hover:shadow-xl"
        >
          Go to Home
        </Link>
      </div>
    </main>
  );
}
