import LeadServicePage from "../../../components/leads/LeadServicePage";

export const metadata = {
  title: "Payment Solutions | finUnique",
  description: "Accept payments everywhere with finUnique UPI QR, Soundbox, Smart POS, Payment Links, and Payment Gateway.",
};

const SOLUTIONS = [
  {
    title: "UPI QR & Voice Soundbox",
    tag: "0% MDR on UPI",
    desc: "Accept instant UPI payments from any app with a dynamic or static QR code and real-time voice confirmation alerts.",
  },
  {
    title: "Smart POS Machines",
    tag: "Cards, Tap & UPI",
    desc: "All-in-one Android POS terminals supporting RuPay, Visa, Mastercard, Tap & Pay, and digital receipts for retail counters.",
  },
  {
    title: "Instant Payment Links",
    tag: "Share via SMS / WhatsApp",
    desc: "Create and share secure payment links with customers in seconds—no website or coding required.",
  },
  {
    title: "Payment Gateway",
    tag: "100+ Payment Modes",
    desc: "Integrate finUnique's fast, PCI-DSS compliant checkout into your website or app with UPI, cards, netbanking, and wallets.",
  },
];

export default function PaymentSolutionsPage() {
  return (
    <>
      <LeadServicePage productType="PAYMENT_SOLUTIONS" />
      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-12 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
              finUnique Merchant Suite
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#0C3D4C] sm:text-3xl">
              Complete payment solutions for every business
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#6B7280]">
              Whether you run a kirana store, retail outlet, or online brand, collect payments seamlessly with instant settlement and unified reconciliation.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SOLUTIONS.map((item) => (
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
