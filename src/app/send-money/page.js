import Link from "next/link";
import {
  Smartphone,
  AtSign,
  Landmark,
  QrCode,
  Users,
  History,
  ShieldCheck,
  ArrowRight
} from "lucide-react";

export const metadata = {
  title: "Send Money | finUnique",
  description: "Manage secure money transfers."
};

const methods = [
  {
    title: "To Mobile Number",
    href: "/send-money/mobile",
    description: "Send money using a mobile number",
    icon: Smartphone
  },
  {
    title: "To UPI ID",
    href: "/send-money/upi",
    description: "Pay using a UPI ID",
    icon: AtSign
  },
  {
    title: "To Bank Account",
    description: "Transfer through IMPS or NEFT",
    icon: Landmark,
    href: "/money-transfer"
  },
  {
    title: "Scan & Pay",
    href: "/send-money/scan",
    description: "Pay using a UPI QR code",
    icon: QrCode
  }
];

export default function SendMoneyPage() {
  return (
    <main className="min-h-screen bg-[#f0f8fa] px-4 py-10">
      <div className="mx-auto max-w-6xl">

        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-[#102944]">
            Send Money
          </h1>
          <p className="mt-2 text-slate-600">
            Choose your preferred transfer method.
          </p>
        </div>

        <section className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-xl font-bold text-[#102944]">
            Money Transfer
          </h2>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {methods.map(({ title, description, icon: Icon, href }) => {
              const content = (
                <>
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#e3f6fa] text-[#00758b]">
                    <Icon size={30} />
                  </div>
                  <h3 className="font-bold text-[#102944]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-500">
                    {description}
                  </p>
                  {!href && (
                    <p className="mt-3 text-xs text-amber-700">
                      Integration pending
                    </p>
                  )}
                </>
              );

              const styles = "rounded-2xl border border-sky-100 p-5 text-center";

              return href ? (
                <Link
                  key={title}
                  href={href}
                  className={`${styles} transition hover:bg-sky-50 hover:shadow-md`}
                >
                  {content}
                </Link>
              ) : (
                <div key={title} className={`${styles} bg-slate-50`}>
                  {content}
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            { title: "Contact Book", href: "/contact-book", icon: Users },
            { title: "Transaction History", href: "/money-transfer?tab=history", icon: History }
          ].map(({ title, href, icon: Icon }) => (
            <Link
              key={title}
              href={href}
              className="flex items-center gap-3 rounded-2xl border border-sky-100 bg-white p-5 shadow-sm hover:bg-sky-50"
            >
              <Icon className="text-[#00758b]" />
              <span className="flex-1 font-semibold text-[#102944]">
                {title}
              </span>
              <ArrowRight size={18} />
            </Link>
          ))}
        </section>

        <div className="mt-6 flex items-center gap-3 rounded-2xl bg-[#e0f5f9] p-5 text-[#00677b]">
          <ShieldCheck className="shrink-0" size={28} />
          <div>
            <h3 className="font-bold">Secure Money Transfers</h3>
            <p className="text-sm">
              Authentication and KYC verification are required for transfers.
            </p>
          </div>
        </div>

      </div>
    </main>
  );
}
