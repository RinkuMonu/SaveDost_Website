import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
import ServiceBanner from "../../../components/ServiceBanner";
import ContactBanner from "../../../components/ContactBanner";
import FAQ from "../../../components/Bike Insurance/FAQ";
import { GoldSilverSipEstimator } from "../../../components/payments/RechargeInteractiveTools";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Coins,
  Compass,
  Gift,
  Info,
  Lightbulb,
  LockKeyhole,
  Repeat2,
  ShieldCheck,
  TrendingUp,
  Truck,
} from "lucide-react";

const originalPageMetadata = {
  title: "Digital Gold & Silver | finUnique",
  description: "Buy, sell, and save in digital gold and silver with finUnique. Explore SIP, delivery, and rewards options.",
};

const services = [
  { icon: Coins, title: "Digital Gold Buy & Sell", text: "Buy or sell eligible digital gold through supported partners with transparent pricing display.", href: "/service-payment/digital-gold" },
  { icon: Coins, title: "Digital Silver Buy & Sell", text: "Buy or sell eligible digital silver digitally with simple amount-based journeys.", href: "/service-payment/digital-silver" },
  { icon: Repeat2, title: "Gold & Silver SIP", text: "Start periodic savings with sample SIP plan options for disciplined digital investing.", href: "#plans" },
  { icon: Truck, title: "Physical Delivery", text: "Physical gold/silver delivery where available, subject to partner and product availability.", href: "#plans" },
  { icon: Gift, title: "Gift Cards & Vouchers", text: "Explore brand gift cards, e-gift vouchers, and rewards for everyday gifting.", href: "/service-payment/gift-card" },
  { icon: ShieldCheck, title: "Secure Partner Flow", text: "Product availability, charges, and delivery depend on partner terms and applicable regulations.", href: "/contact" },
];

const plans = [
  { name: "Digital Gold Starter", price: "₹100+", detail: "Buy digital gold from small amounts", points: ["Live price display (sample)", "Buy/Sell flow", "Secure partner handling"] },
  { name: "Digital Silver Saver", price: "₹100+", detail: "Buy digital silver digitally", points: ["Flexible amount", "Track holdings (sample)", "Simple redemption info"] },
  { name: "Gold SIP Plan", price: "₹500/mo*", detail: "Periodic gold savings plan", points: ["Monthly SIP (sample)", "Auto-pay ready", "Long-term savings habit"] },
];

const faqs = [
  {
    question: "Can I buy digital gold and silver on finUnique?",
    answer:
      "finUnique surfaces supported digital gold and silver journeys through partner integrations. Availability, live quotes, taxes, and charges depend on the active partner.",
  },
  {
    question: "What purity is typical for digital gold and silver?",
    answer:
      "Partner-backed digital gold typically represents 24K (99.9% or 99.99% fine) gold, while digital silver typically represents 99.9% fine silver—always confirm the exact specification in the partner's product disclosure before buying.",
  },
  {
    question: "How is digital gold and silver stored?",
    answer:
      "Purchased holdings are generally recorded in your digital account and backed by equivalent physical bullion held in insured third-party vaults appointed by the partner provider.",
  },
  {
    question: "Why is the sell price slightly lower than the buy price?",
    answer:
      "Buy and sell quotes differ due to the partner's buy-sell spread and applicable taxes (such as GST on purchase). Review both live rates and any applicable charges before placing an order.",
  },
  {
    question: "Is physical delivery available?",
    answer:
      "Physical coin or bar delivery may be available through supported partners once you meet minimum gram thresholds—minting, packaging, and delivery charges typically apply.",
  },
  {
    question: "How long does selling digital gold or silver take?",
    answer:
      "Eligible sell requests are processed according to partner settlement timelines, with proceeds typically credited to the verified bank account or UPI ID linked to your account.",
  },
  {
    question: "Are returns guaranteed?",
    answer:
      "No. Digital gold and silver prices are market-linked and can rise or fall. finUnique does not guarantee investment returns.",
  },
  {
    question: "Is GST applicable when buying digital gold or silver?",
    answer:
      "Yes, applicable GST is charged on digital precious-metal purchases as per prevailing Indian tax laws. Always review the tax breakdown before confirming your order.",
  },
  {
    question: "How are digital gold and silver gains taxed on sale?",
    answer:
      "Taxation follows prevailing Indian income-tax rules for precious metals based on holding period and applicable tax slabs. Retain all purchase and sale invoices or consult a qualified tax advisor.",
  },
];

export default function Page() {
  const data = {
    id: 1, subheading: "DIGITAL GOLD & SILVER", heading: "Save, buy, and gift in gold & silver",
    description: "Explore digital gold, digital silver, SIP options, gift cards, and rewards through finUnique's partner-enabled services.",
    bgImage: "/financial-payments-hero-v2.png", centerImage: "/about/Money3d.png", buttonText: "Explore Options", buttonHref: "#plans",
  };
  return (
    <main>
      <ServiceBanner data={data} />
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">Available Services</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">Digital assets & rewards</h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon: Icon, title, text, href }) => (
              <article key={title} className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6 shadow-sm">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]"><Icon size={23} /></span>
                <h3 className="mt-5 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                <Link href={href} className="mt-4 inline-flex text-sm font-bold text-[#0289ad] hover:underline">Explore →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="plans" className="scroll-mt-24 bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">Sample Plans</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">Illustrative gold & silver options</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {plans.map((plan) => (
              <article key={plan.name} className="rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_30px_rgba(12,61,76,0.07)]">
                <p className="text-sm font-bold text-[#0289ad]">{plan.detail}</p>
                <h3 className="mt-2 text-xl font-extrabold text-[#0C3D4C]">{plan.name}</h3>
                <p className="mt-3 text-2xl font-black text-[#026381]">{plan.price}</p>
                <ul className="mt-5 space-y-2 text-sm text-slate-600">{plan.points.map((pt) => <li key={pt} className="flex gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#0289ad]" />{pt}</li>)}</ul>
                <button type="button" className="mt-6 w-full rounded-xl bg-[#026381] px-4 py-3 text-sm font-bold text-white hover:bg-[#0C3D4C]">Explore</button>
              </article>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-slate-500">*Sample display only. Market-linked prices, partner availability, taxes, charges, and delivery terms apply.</p>
        </div>
      </section>

      {/* Interactive SIP Estimator */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="mx-auto max-w-5xl">
          <GoldSilverSipEstimator />
        </div>
      </section>

      {/* How It Works + Comparison Table */}
      <section className="bg-[#eaf7f9] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-12">
          <div>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
                How It Works
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
                From ₹100 purchase to sell or physical delivery
              </h2>
            </div>
            <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["STEP 01", "Choose Metal & Amount", "Select digital gold or silver and enter an amount in rupees or grams."],
                ["STEP 02", "Review Live Rate & GST", "Check the displayed buy price, applicable GST, and estimated grams before paying."],
                ["STEP 03", "Vault-Backed Storage", "Holdings are stored digitally against partner-managed vault inventory without locker hassle."],
                ["STEP 04", "Sell or Redeem Coins", "Sell back at live buyback quotes or opt for eligible physical coin/bar delivery where supported."],
              ].map(([step, title, text]) => (
                <article key={title} className="rounded-2xl border border-[#d7e9ed] bg-white p-6">
                  <span className="text-xs font-black tracking-[0.14em] text-[#0289ad]">{step}</span>
                  <h3 className="mt-3 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#d7e9ed] bg-white shadow-[0_8px_22px_rgba(12,61,76,0.05)]">
            <div className="border-b border-[#d7e9ed] bg-[#f3f9fb] px-6 py-4">
              <h2 className="text-xl font-extrabold text-[#0C3D4C]">
                Digital gold vs digital silver vs physical jewellery
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Compare convenience, purity, making charges, and storage before deciding.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
                <thead className="bg-[#0c3d4c] text-white">
                  <tr>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Feature</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Digital Gold</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Digital Silver</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Physical Jewellery</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3f0f3]">
                  {[
                    ["Typical purity", "24K (99.9% / 99.99% fine)*", "99.9% fine silver*", "Usually 22K / 18K (alloyed)"],
                    ["Starting purchase size", "Small amounts (e.g. ₹100+)", "Small amounts (e.g. ₹100+)", "Higher upfront ticket size"],
                    ["Storage & locker need", "Partner vault-backed", "Partner vault-backed", "Home safe / bank locker"],
                    ["Jewellery making charges", "None while held digitally", "None while held digitally", "Often 8%–25%+ extra"],
                    ["Buy/sell spread & GST", "Applicable on partner quotes", "Applicable on partner quotes", "GST + making deduction on resale"],
                    ["Physical delivery option", "Coins/bars (extra minting fee)", "Coins/bars (extra minting fee)", "Immediate in-hand ownership"],
                  ].map(([feature, g, s, p]) => (
                    <tr key={feature} className="hover:bg-[#f7fbfc]">
                      <th scope="row" className="px-6 py-4 font-bold text-[#0C3D4C]">{feature}</th>
                      <td className="px-6 py-4 text-slate-600">{g}</td>
                      <td className="px-6 py-4 text-slate-600">{s}</td>
                      <td className="px-6 py-4 text-slate-600">{p}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: "Purity & Vaulting",
                text: "Verify the partner's stated karat/fineness standard, custodian vault arrangements, and holding statements inside the product terms.",
              },
              {
                icon: TrendingUp,
                title: "Pricing & Spread",
                text: "Digital precious-metal quotes reflect live market movements plus applicable GST and buy/sell spread—review both prices before transacting.",
              },
              {
                icon: LockKeyhole,
                title: "Taxes & Redemption",
                text: "Capital-gains taxation, delivery fees, and minimum redemption grams depend on prevailing laws and the partner provider's terms.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-[#d7e9ed] bg-white p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                  <Icon size={21} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>

          <div className="rounded-2xl border border-[#d7e9ed] bg-white p-6">
            <h3 className="text-lg font-extrabold text-[#0C3D4C]">
              Key checks before buying or selling digital bullion
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "Check both live buy and sell prices to understand the spread before ordering.",
                "Review minimum sell/delivery gram limits and shipping charges upfront.",
                "Store digital purchase invoices for cost-basis tracking and tax filing.",
                "Check whether any partner vault custody fee applies after extended holding periods.",
              ].map((tip) => (
                <p
                  key={tip}
                  className="flex items-start gap-2 rounded-xl border border-[#e3f0f3] bg-[#f7fbfc] p-3.5 text-xs leading-5 text-slate-600"
                >
                  <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#65ae31]" aria-hidden="true" />
                  <span>{tip}</span>
                </p>
              ))}
            </div>
          </div>

          <p className="flex items-start gap-2 rounded-xl border border-[#d7e9ed] bg-white px-4 py-3 text-xs leading-5 text-slate-600">
            <Info size={16} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
            <span>
              *Exact purity, GST, spread, vault provider, settlement timelines, and delivery charges
              are governed by the participating digital-gold/silver partner. Precious-metal prices
              fluctuate with market conditions.
            </span>
          </p>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Explore More
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Guides &amp; resources for digital bullion
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
              Dive deeper into how digital gold and silver work, plan your savings journey, explore
              gifting options, and make informed buying decisions.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: BookOpen,
                title: "Gold & Silver Learning Centre",
                description:
                  "Understand 24K & 999 purity standards, vaulting, spreads, and key bullion concepts.",
                href: "/digital-gold-silver/learning-centre",
                badge: "Learn",
              },
              {
                icon: Compass,
                title: "Your Gold & Silver Journey",
                description:
                  "Follow the step-by-step path from your first ₹100 purchase to SIPs and redemption.",
                href: "/digital-gold-silver/your-journey",
                badge: "Journey",
              },
              {
                icon: Gift,
                title: "Gold & Silver Gifting Guide",
                description:
                  "Discover festive, wedding, and corporate gifting ideas with digital & physical options.",
                href: "/digital-gold-silver/gifting-guide",
                badge: "Gifting",
              },
              {
                icon: Lightbulb,
                title: "Smart Buying Guide",
                description:
                  "Compare SIP vs lump-sum strategies, GST & tax tracking, and smart buying checklists.",
                href: "/digital-gold-silver/smart-buying-guide",
                badge: "Strategy",
              },
            ].map(({ icon: Icon, title, description, href, badge }) => (
              <Link
                key={href}
                href={href}
                className="group flex flex-col justify-between rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6 transition hover:-translate-y-1 hover:border-[#0289ad] hover:bg-white hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381] transition group-hover:bg-[#0289ad] group-hover:text-white">
                      <Icon size={21} aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#026381] border border-[#d7e9ed]">
                      {badge}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold text-[#0C3D4C] group-hover:text-[#026381]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                </div>
                <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#0289ad] group-hover:text-[#026381]">
                  <span>Read guide</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FAQ faqs={faqs} subheading="Common questions about digital gold, silver, purity, pricing, vault storage, and delivery." />
      <ContactBanner />
    </main>
  );
}

export const metadata = buildApprovedPageMetadata("/digital-gold-silver", originalPageMetadata);
