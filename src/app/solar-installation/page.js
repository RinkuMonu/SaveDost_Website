import {
  Building2,
  CheckCircle2,
  Home,
  Info,
  Minus,
  ShieldCheck,
  Sun,
  Wrench,
} from "lucide-react";
import LeadServicePage from "../../../components/leads/LeadServicePage";
import { SolarSystemEstimator } from "../../../components/payments/RechargeInteractiveTools";

export const metadata = {
  title: "Solar Installation | finUnique",
  description:
    "Explore residential, housing society, and commercial rooftop solar installation—compare on-grid, off-grid, and hybrid systems, estimate kW size, and review subsidy & maintenance notes.",
};

const solarSolutions = [
  {
    icon: Home,
    title: "Residential Rooftop Solar",
    tag: "Homes & Villas",
    text: "Ideal for independent houses looking to reduce monthly electricity bills using shadow-free terrace space and net metering.",
  },
  {
    icon: Building2,
    title: "Housing Society Solar",
    tag: "RWA & Apartments",
    text: "Offsets common-area electricity loads such as lifts, water pumps, corridor lighting, and clubhouse equipment.",
  },
  {
    icon: Wrench,
    title: "Commercial & Industrial",
    tag: "Shops & Factories",
    text: "Designed for higher daytime power consumption across warehouses, offices, schools, clinics, and manufacturing units.",
  },
];

const solarFaqs = [
  [
    "What is the difference between on-grid, off-grid, and hybrid solar?",
    "On-grid connects to your DISCOM meter without batteries and exports surplus power via net metering. Off-grid runs independently with batteries for power cuts. Hybrid combines grid connection + battery backup.",
  ],
  [
    "How much roof area does a rooftop solar system typically need?",
    "As a rough rule of thumb, 1 kW of solar panels requires around 80 to 100 sq. ft. of shadow-free roof area. Exact layout depends on panel wattage and roof orientation.",
  ],
  [
    "Will an on-grid solar system keep working during a power cut?",
    "Standard on-grid inverters shut down automatically during grid outages for lineman safety (anti-islanding). Choose a hybrid or off-grid system if battery backup during outages is essential.",
  ],
  [
    "How does rooftop solar subsidy eligibility work in India?",
    "Eligible residential grid-connected rooftop solar installations may qualify under applicable government schemes (such as PM Surya Ghar: Muft Bijli Yojana) subject to current portal rules, approved vendors, DCR panel criteria, and DISCOM inspection. Commercial systems follow different rules.",
  ],
  [
    "How much maintenance do solar panels need?",
    "Rooftop systems have no moving parts and generally need periodic gentle water cleaning (to clear dust and bird droppings) plus occasional inverter and wiring checks.",
  ],
  [
    "What warranties should I confirm before installation?",
    "Check three separate warranties: solar panel performance/output warranty, inverter warranty, and the installer's workmanship/structural mounting warranty.",
  ],
  [
    "Which documents are usually needed for a rooftop solar site survey and net-metering?",
    "Keep your latest electricity bill (showing sanctioned load and consumer number), ID proof, address/roof ownership proof, and a clear photo of your roof area ready for the partner team.",
  ],
  [
    "How does net metering lower monthly electricity bills?",
    "A bidirectional net meter records both power drawn from the grid and surplus solar energy exported back to the DISCOM during sunny hours—your bill reflects net units subject to state tariff regulations.",
  ],
  [
    "Does rooftop solar generate power during cloudy or monsoon days?",
    "Yes, panels still produce electricity from diffused daylight, though output is lower than on clear sunny afternoons. Annual sizing estimates account for seasonal variations.",
  ],
];

export default function SolarInstallationPage() {
  return (
    <>
      <LeadServicePage productType="SOLAR" />

      <div className="bg-[#f1f8fa] px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1120px] space-y-8">
          <section className="rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_14px_35px_rgba(12,61,76,0.06)] sm:p-10">
            <div className="max-w-3xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Solar Solutions Guide
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                Rooftop solar options for homes, societies &amp; businesses
              </h2>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Choosing the right system depends on your average monthly power consumption, roof
                sunlight, outage frequency, and local DISCOM net-metering policy.
              </p>
            </div>
            <div className="mt-7 grid gap-5 md:grid-cols-3">
              {solarSolutions.map(({ icon: Icon, title, tag, text }) => (
                <article
                  key={title}
                  className="rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                      <Icon size={21} aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-[#e7f4dd] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#4f8c25]">
                      {tag}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </article>
              ))}
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Lower Monthly Power Outflow", "Offsets daytime grid usage over the multi-decade service life of solar modules."],
                ["Clean Renewable Energy", "Cuts reliance on fossil-fuel grid power with quiet, low-moving-part generation."],
                ["Predictable Energy Planning", "Shields homes and businesses against gradual grid-tariff increases over time."],
                ["Flexible Sizing Options", "Scales from small 2–3 kW residential roofs to large society and commercial arrays."],
              ].map(([benefit, desc]) => (
                <div key={benefit} className="rounded-xl border border-[#d9edf2] bg-[#f3f9fb] p-4">
                  <p className="text-sm font-extrabold text-[#0C3D4C]">{benefit}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          <SolarSystemEstimator />

          <section className="overflow-hidden rounded-[28px] border border-[#d7e9ed] bg-white shadow-[0_14px_35px_rgba(12,61,76,0.06)]">
            <div className="border-b border-[#d7e9ed] bg-[#f3f9fb] px-6 py-4">
              <h2 className="text-xl font-extrabold text-[#0C3D4C]">
                On-Grid vs Off-Grid vs Hybrid Solar Systems
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Compare battery requirements, backup capability, and net-metering support.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
                <thead className="bg-[#0c3d4c] text-white">
                  <tr>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Feature</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">On-Grid (Grid-Tied)</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Off-Grid</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Hybrid</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3f0f3]">
                  {[
                    ["Battery bank required", false, true, true],
                    ["Net-metering bill credits", true, false, true],
                    ["Works during grid power cuts", false, true, true],
                    ["Relative upfront cost", "Lowest", "Moderate to higher", "Highest"],
                    ["Best suited for", "Reliable city grids", "Remote areas / frequent outages", "Bill savings + backup power"],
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
                              <Minus size={15} aria-hidden="true" /> No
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
              Typical steps from inquiry to solar commissioning
            </h2>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["01 · Site Survey", "Partner reviews roof shadow, tilt, sanctioned load, and recent electricity bills."],
                ["02 · Design & Approval", "Confirm kW sizing, panel/inverter quote, structural plan, and DISCOM feasibility."],
                ["03 · Mounting & Wiring", "Install elevated frames, solar modules, earthing, lightning arrestor, and inverter."],
                ["04 · Net Meter & Go-Live", "Complete DISCOM inspection, bidirectional meter setup, and monitoring app activation."],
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

          <section className="grid gap-6 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_14px_35px_rgba(12,61,76,0.06)] sm:p-10 lg:grid-cols-[.9fr_1.1fr]">
            <div className="space-y-4">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                <ShieldCheck size={21} aria-hidden="true" />
              </span>
              <h3 className="text-xl font-extrabold text-[#0C3D4C]">
                Maintenance &amp; subsidy notes
              </h3>
              <ul className="space-y-2.5 text-sm leading-6 text-slate-600">
                {[
                  "Clean dust-covered panels gently early morning or evening for better generation.",
                  "Check inverter status LEDs or monitoring app periodically for fault alerts.",
                  "Verify earthing, DC/AC junction boxes, and mounting bolts during annual servicing.",
                  "Keep latest electricity bill, roof ownership proof, and KYC ready for net-metering.",
                ].map((tip) => (
                  <li key={tip} className="flex items-start gap-2">
                    <CheckCircle2
                      size={16}
                      className="mt-1 shrink-0 text-[#65ae31]"
                      aria-hidden="true"
                    />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
              <p className="flex items-start gap-2 rounded-xl border border-[#d7e9ed] bg-[#f3f9fb] p-3.5 text-xs leading-5 text-slate-600">
                <Info size={16} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
                <span>
                  Any applicable central or state residential rooftop solar subsidy depends on
                  official scheme eligibility, approved vendors, panel specs, and government
                  disbursement rules. finUnique does not guarantee subsidy approval or amounts.
                </span>
              </p>
            </div>

            <div>
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                <Sun size={21} aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-xl font-extrabold text-[#0C3D4C]">
                Solar Installation FAQs ({Math.min(solarFaqs.length, 7)})
              </h3>
              <div className="mt-4 grid gap-2.5">
                {solarFaqs.slice(0, 7).map(([q, a]) => (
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

