import Image from "next/image";
import { CheckCircle2, FileText, Minus, Router, ShieldCheck, Wifi } from "lucide-react";
import LeadServicePage from "../../../components/leads/LeadServicePage";
import { WifiSpeedFinder } from "../../../components/payments/RechargeInteractiveTools";

export const metadata = {
  title: "Wi-Fi Connection | finUnique",
  description:
    "Apply for Airtel or Jio broadband Wi-Fi connections online—compare Fiber vs AirFiber, estimate the right speed tier, and review installation requirements and FAQs.",
};

const connectionTypes = [
  {
    title: "Fiber Broadband (FTTH)",
    tag: "Best Stability",
    text: "Dedicated optical-fiber cable brought directly inside your home or office for consistent, low-latency symmetrical speeds.",
  },
  {
    title: "AirFiber / Fixed Wireless",
    tag: "No Cable Pull",
    text: "Uses 5G fixed-wireless outdoor receivers—great for areas or buildings where underground fiber wiring is unavailable.",
  },
  {
    title: "Mesh & Dual-Band Setup",
    tag: "Larger Homes",
    text: "Combines 2.4 GHz (wider range) and 5 GHz (faster speed) Wi-Fi routers or mesh nodes to eliminate dead zones across floors.",
  },
  {
    title: "Home Office & Business Plans",
    tag: "Higher Uptime",
    text: "Supports video calls, cloud backups, and multiple devices—ask the provider about priority support or static IP options.",
  },
];

const wifiFaqs = [
  [
    "What documents are needed for a new Wi-Fi connection?",
    "Providers typically request a valid government ID and address proof (such as Aadhaar, passport, or utility bill) for eKYC verification during booking and installation.",
  ],
  [
    "How long does broadband installation usually take?",
    "Once feasibility is confirmed for your pincode/building and KYC is complete, partner technicians commonly schedule installation within 24 to 72 hours depending on local slot availability.",
  ],
  [
    "Should I choose Fiber (FTTH) or AirFiber?",
    "Choose wired Fiber (FTTH) wherever available for the lowest latency and most consistent speeds. AirFiber is a strong alternative when building wiring or fiber availability is restricted.",
  ],
  [
    "Do I get a Wi-Fi router with the new connection?",
    "Many providers supply a dual-band ONT/router on free-to-use, refundable deposit, or bundled rental terms—confirm exact hardware charges and return conditions before installation.",
  ],
  [
    "What is the difference between 2.4 GHz and 5 GHz Wi-Fi bands?",
    "2.4 GHz travels farther through walls at moderate speeds, while 5 GHz delivers much higher speeds and lower interference when you are closer to the router.",
  ],
  [
    "Do I need society or landlord permission for fiber cabling?",
    "In gated apartments or rented homes, check with your society office or landlord before technicians drill entry points or route external cables.",
  ],
  [
    "Can I keep my existing Wi-Fi connection if I shift to a new house?",
    "Most providers offer connection relocation/shifting requests to a new pincode if their network is feasible at the new address—ask about shifting fees and notice periods upfront.",
  ],
  [
    "How can I eliminate dead Wi-Fi zones in a multi-room home?",
    "Place the main router centrally at waist-to-shoulder height away from metal cupboards, microwaves, or thick walls, and consider adding a dual-band mesh node or wired access point for distant rooms.",
  ],
  [
    "How do I pay my broadband bills once the connection is installed?",
    "Once your account activates and your first bill generates, pay monthly invoices directly through the Broadband / Landline bill-payment page under Recharge & Bills.",
  ],
];

export default function WifiPage() {
  return (
    <>
      <LeadServicePage productType="WIFI" />

      <div className="bg-[#f1f8fa] px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1120px] space-y-8">
          <section className="grid items-center gap-8 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_14px_35px_rgba(12,61,76,0.06)] sm:p-10 lg:grid-cols-[1.05fr_.95fr]">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Broadband Connection Guide
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                Choose the right Wi-Fi technology for your space
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Availability, monthly rental, OTT bundles, and router terms vary by pincode and
                service provider (such as Airtel or Jio). Compare options before booking a site
                visit.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {connectionTypes.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-4"
                  >
                    <span className="inline-block rounded-full bg-[#dff3f7] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#026381]">
                      {item.tag}
                    </span>
                    <h3 className="mt-2 text-sm font-extrabold text-[#0C3D4C]">{item.title}</h3>
                    <p className="mt-1 text-xs leading-5 text-slate-600">{item.text}</p>
                  </article>
                ))}
              </div>
            </div>
            <div className="relative h-64 overflow-hidden rounded-2xl bg-[#eef8fa] sm:h-80">
              <Image
                src="/image/broadband-vec.jpg"
                alt="High-speed home fiber Wi-Fi broadband setup"
                fill
                sizes="(max-width: 1024px) 90vw, 440px"
                className="object-contain p-4 mix-blend-multiply"
              />
            </div>
          </section>

          <WifiSpeedFinder title="Estimate the Wi-Fi speed your home or office needs" />

          <section className="overflow-hidden rounded-[28px] border border-[#d7e9ed] bg-white shadow-[0_14px_35px_rgba(12,61,76,0.06)]">
            <div className="border-b border-[#d7e9ed] bg-[#f3f9fb] px-6 py-4">
              <h2 className="text-xl font-extrabold text-[#0C3D4C]">
                Fiber (FTTH) vs AirFiber vs Mobile Hotspot
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
                <thead className="bg-[#0c3d4c] text-white">
                  <tr>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Feature</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Fiber (FTTH)</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">AirFiber (5G FWA)</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Mobile Hotspot</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3f0f3]">
                  {[
                    ["Speed stability", "Very high", "Good (signal-dependent)", "Fluctuates with network load"],
                    ["Always-on multi-device use", true, true, false],
                    ["Building cable required", "Yes (optical fiber)", "Minimal (outdoor unit)", "No"],
                    ["Latency for calls & gaming", "Lowest", "Low to moderate", "Higher"],
                    ["Best suited for", "WFH, heavy streaming & offices", "Areas without fiber cables", "Light travel/backup use"],
                  ].map(([f, a, b, c]) => (
                    <tr key={f} className="hover:bg-[#f7fbfc]">
                      <th scope="row" className="px-6 py-4 font-bold text-[#0C3D4C]">{f}</th>
                      {[a, b, c].map((v, i) => (
                        <td key={`${f}-${i}`} className="px-6 py-4 text-slate-600">
                          {v === true ? (
                            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                              <CheckCircle2 size={15} aria-hidden="true" /> Yes
                            </span>
                          ) : v === false ? (
                            <span className="inline-flex items-center gap-1 text-slate-400">
                              <Minus size={15} aria-hidden="true" /> Limited
                            </span>
                          ) : (
                            v
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-[28px] border border-[#d7e9ed] bg-[#0C3D4C] p-6 text-white sm:p-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9de4ef]">
              Installation Journey
            </p>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              From inquiry to active home or office Wi-Fi
            </h2>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["01 · Check Feasibility", "Submit your pincode and address so partner teams verify Fiber or AirFiber availability."],
                ["02 · Select Plan & eKYC", "Confirm speed tier, billing cycle, deposit/router terms, and complete digital ID verification."],
                ["03 · Wiring & Setup", "Technician routes the fiber cable or outdoor AirFiber unit, mounts the router, and checks speed."],
                ["04 · Password & Billing", "Set a strong WPA2/WPA3 Wi-Fi password and track future monthly bills digitally."],
              ].map(([title, text]) => (
                <article key={title} className="rounded-2xl border border-white/12 bg-white/7 p-5">
                  <p className="text-xs font-black uppercase tracking-[0.12em] text-[#91d05a]">
                    {title}
                  </p>
                  <p className="mt-2.5 text-sm leading-6 text-white/75">{text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="grid gap-5 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_14px_35px_rgba(12,61,76,0.06)] sm:p-10 lg:grid-cols-2">
            <div>
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                <FileText size={20} aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-xl font-extrabold text-[#0C3D4C]">
                Installation checklist &amp; requirements
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-600">
                {[
                  "Valid ID & address proof (for eKYC verification)",
                  "Active mobile number for installation OTP & alerts",
                  "Confirm preferred router placement near a power socket",
                  "Check society/landlord approval for cable routing if required",
                  "Confirm installation, security deposit, and billing-cycle charges",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      size={16}
                      className="mt-1 shrink-0 text-[#65ae31]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                <Wifi size={20} aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-xl font-extrabold text-[#0C3D4C]">
                Wi-Fi Connection FAQs ({Math.min(wifiFaqs.length, 7)})
              </h3>
              <div className="mt-4 grid gap-2.5">
                {wifiFaqs.slice(0, 7).map(([q, a]) => (
                  <details
                    key={q}
                    className="rounded-xl border border-[#d9edf2] bg-[#f8fbfc] px-4 py-3 open:bg-white"
                  >
                    <summary className="cursor-pointer text-sm font-bold text-[#0C3D4C]">{q}</summary>
                    <p className="mt-2 text-xs leading-6 text-slate-600">{a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

