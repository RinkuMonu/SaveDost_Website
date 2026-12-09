import Link from "next/link";
import Image from "next/image";

export default function InsuranceCategoryPage({ slug, subheading, heading, description, heroImage }) {
  return (
    <main className="min-h-screen bg-[#f4f7fb]">
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#042f52_0%,#0a5f86_45%,#0ea5b7_100%)] px-4 pb-20 pt-8 text-white sm:px-6 sm:pb-24 sm:pt-10 lg:pt-14 lg:pb-28">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-cyan-300/10 blur-3xl" />
          <div className="absolute right-[10%] top-8 h-48 w-48 rounded-full bg-sky-200/10 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-6xl">
          <Link href="/" className="relative z-10 inline-flex items-center gap-2 rounded-lg px-1 py-1 text-sm font-medium text-white/85 transition hover:text-white focus:outline-none focus:ring-2 focus:ring-white/40">
            Back to Home
          </Link>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center lg:mt-8">
            <div className="shrink-0 self-center sm:self-start">
              {heroImage ? (
                <Image src={heroImage} alt={heading} width={400} height={200} className="rounded-xl shadow-[0_12px_34px_rgba(2,20,35,0.18)] object-cover w-24 h-24 sm:w-32 sm:h-32" />
              ) : (
                <div className="h-24 w-24 rounded-full bg-cyan-200/20 flex items-center justify-center sm:h-32 sm:w-32">
                  <span className="text-[#026381] font-extrabold">SD</span>
                </div>
              )}
            </div>
            <div className="min-w-0">
              <p className="inline-flex flex-col items-start text-xs font-bold uppercase tracking-[0.18em] text-cyan-100/85 sm:text-sm">
                <span>{subheading}</span>
                <span className="mt-2 h-[2px] w-20 rounded-full bg-[linear-gradient(90deg,#fb923c_0%,#fbbf24_45%,rgba(251,191,36,0)_100%)]" />
              </p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">{heading}</h1>
              <p className="mt-2 max-w-xl text-sm text-cyan-50/85 sm:text-base">{description}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-[#dceef2] bg-white p-6 shadow-sm">
            <h3 className="text-lg font-extrabold text-[#0C3D4C]">Overview</h3>
            <p className="mt-3 text-slate-600">{description}</p>
            <p className="mt-4 text-sm text-slate-500">Slug: <span className="font-mono text-[#026381]">{slug}</span></p>
          </div>
          <div className="rounded-2xl border border-[#dceef2] bg-[#fbfdfe] p-6 shadow-sm">
            <h3 className="text-lg font-extrabold text-[#0C3D4C]">Category Details</h3>
            <p className="mt-3 text-sm text-slate-600">Explore available plans and coverage options for this insurance category.</p>
            <Link href={`/service-payment/insurance?category=${slug}`} className="mt-4 inline-flex h-10 items-center justify-center rounded-xl border border-[#cfe5eb] px-4 text-sm font-semibold text-[#026381] transition hover:bg-[#f7fafb]">View Plans</Link>
          </div>
          <div className="rounded-2xl border border-[#dceef2] bg-white p-6 shadow-sm">
            <h3 className="text-lg font-extrabold text-[#0C3D4C]">How It Works</h3>
            <ol className="mt-4 space-y-3 text-sm text-slate-600">
              <li className="flex gap-3"><span className="shrink-0 rounded-full bg-[#026381] px-2 py-0.5 text-[10px] font-bold text-white">1</span><span>Select your insurance type</span></li>
              <li className="flex gap-3"><span className="shrink-0 rounded-full bg-[#026381] px-2 py-0.5 text-[10px] font-bold text-white">2</span><span>Enter your details and policy information</span></li>
              <li className="flex gap-3"><span className="shrink-0 rounded-full bg-[#026381] px-2 py-0.5 text-[10px] font-bold text-white">3</span><span>Complete payment securely</span></li>
            </ol>
          </div>
        </div>
      </section>
    </main>
  );
}
