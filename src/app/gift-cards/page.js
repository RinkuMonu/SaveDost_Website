export const metadata = {
  title: "Gift Cards | finUnique",
  description: "Browse, purchase, and manage gift cards and brand vouchers on finUnique.",
};

const BRANDS = [
  "Amazon Pay",
  "Flipkart",
  "Myntra",
  "Swiggy",
  "Zomato",
  "BookMyShow",
  "MakeMyTrip",
  "Nykaa",
];

export default function Page() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
            finUnique Gift Cards &amp; Vouchers
          </p>
          <h1 className="mt-1 text-2xl font-bold text-[#0C3D4C] sm:text-3xl">
            Instant Brand Vouchers for Every Occasion
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#6B7280]">
            Send digital gift cards from top shopping, dining, travel, and entertainment brands in seconds—ideal for birthdays, festivals, and corporate rewards.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {BRANDS.map((brand) => (
              <div
                key={brand}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm font-semibold text-[#0C3D4C]"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-lg font-bold text-[#0C3D4C]">Gift Card FAQs</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {[
              { q: "How will I receive my gift card?", a: "Your digital voucher code and PIN are delivered instantly to your finUnique account and registered email/SMS." },
              { q: "Can I use gift cards for corporate gifting?", a: "Yes, finUnique supports bulk and individual brand vouchers for employee rewards, partner incentives, and festive gifting." },
              { q: "What payment methods are supported?", a: "You can purchase gift cards using UPI, debit/credit cards, netbanking, or your finUnique wallet." },
              { q: "Are there any extra charges?", a: "No hidden fees—you pay the voucher value (minus any applicable brand discount)." },
            ].map((faq) => (
              <div key={faq.q} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <h3 className="text-sm font-semibold text-[#0C3D4C]">{faq.q}</h3>
                <p className="mt-1 text-xs text-[#6B7280]">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
