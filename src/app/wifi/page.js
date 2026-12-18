import LeadServicePage from "../../../components/leads/LeadServicePage";

export const metadata = {
  title: "Wi-Fi Connection | finUnique",
  description: "Apply for Airtel/Jio broadband Wi-Fi connection online with expert partner support.",
};

const WIFI_BENEFITS = [
  {
    title: "High-Speed Fiber Broadband",
    tag: "Up to 1 Gbps",
    desc: "Enjoy ultra-fast, low-latency fiber internet from Airtel Xstream Fiber and JioFiber for home, WFH, and business.",
  },
  {
    title: "Unlimited Data & OTT Bundles",
    tag: "Entertainment + Work",
    desc: "Choose plans with unlimited data, free voice calling, and bundled OTT subscriptions.",
  },
  {
    title: "Quick Doorstep Installation",
    tag: "24–48 Hr Setup",
    desc: "Check feasibility at your pincode and get fast technician installation with Wi-Fi router setup.",
  },
  {
    title: "finUnique Partner Support",
    tag: "End-to-End Help",
    desc: "Compare plans, submit KYC digitally, and track your broadband connection status in one place.",
  },
];

export default function WifiPage() {
  return (
    <>
      <LeadServicePage productType="WIFI" />
      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-12 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
              finUnique Broadband Services
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#0C3D4C] sm:text-3xl">
              Reliable Wi-Fi &amp; Fiber Connection for Home and Business
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#6B7280]">
              Apply online for Airtel or Jio broadband connections with transparent plans, minimal KYC, and fast installation.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WIFI_BENEFITS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm"
              >
                <span className="inline-block rounded-full bg-[#0C3D4C]/10 px-2.5 py-0.5 text-xs font-semibold text-[#0C3D4C]">
                  {item.tag}
                </span>
                <h3 className="mt-3 text-base font-semibold text-[#0C3D4C]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#6B7280]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
