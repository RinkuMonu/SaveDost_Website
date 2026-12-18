import ServiceBanner from "../../../components/ServiceBanner";
import ContactBanner from "../../../components/ContactBanner";
import FAQ from "../../../components/Bike Insurance/FAQ";
import Link from "next/link";
import { Coins, TrendingUp, ShieldCheck, Gift, Truck, Repeat2 } from "lucide-react";

export const metadata = {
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
  { question: "Can I buy digital gold and silver on finUnique?", answer: "finUnique can surface supported digital gold and silver journeys through partner integrations. This frontend shows sample service information where live APIs are unavailable." },
  { question: "Is physical delivery available?", answer: "Physical gold/silver delivery may be available subject to partner, product, location, and applicable charges." },
  { question: "Are returns guaranteed?", answer: "No. Digital gold/silver prices are market-linked and can fluctuate. finUnique does not guarantee investment returns." },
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
      <FAQ faqs={faqs} subheading="Common questions about digital gold, silver, and rewards." />
      <ContactBanner />
    </main>
  );
}
