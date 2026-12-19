import Image from "next/image";
import Link from "next/link";
import { Gauge, Mail, ShieldCheck } from "lucide-react";
import { FaFacebookF, FaInstagram, FaXTwitter, FaYoutube } from "react-icons/fa6";

const quickLinks = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Blog", "/blog"],
  ["Contact Us", "/contact"],
  ["Team Members", "/team"],
];

const navigationLinks = [
  {
    title: "Recharge & Bills",
    links: [
      ["Mobile Recharge", "/service-payment/mobile"],
      ["Bill Payments", "/service-payment/bill-payments"],
      ["DTH Recharge", "/service-payment/dth"],
      ["FASTag Recharge", "/service-payment/fastag"],
      ["Gift Cards", "/service-payment/gift-card"],
      ["Electricity Bill", "/service-payment/electricity"],
      ["BBPS Services", "/bbps"],
    ],
  },
  {
    title: "Bookings",
    links: [
      ["Booking Overview", "/booking"],
      ["Bus Booking", "/service-payment/bus-booking"],
      ["Train Booking", "/service-payment/train-booking"],
      ["Flight Booking", "/service-payment/flight-booking"],
      ["Hotel Booking", "/service-payment/hotel-booking"],
    ],
  },
  {
    title: "Financial Services",
    links: [
      ["Financial Payments", "/financial-payments"],
      ["Wallet", "/wallet"],
      ["Contact Book", "/contact-book"],
      ["Payouts", "/payouts"],
      ["Money Transfer", "/money-transfer"],
      ["AEPS Banking", "/aeps/portal"],
      ["Collections", "/collections"],
      ["Expense Cards", "/expense-cards"],
      ["Identity Checks", "/identity-checks"],
      ["Rewards", "/rewards"],
      ["Account", "/account"],
      ["Notifications", "/notifications"],
      ["Bill Payments", "/service-payment/bill-payments"],
      ["DMT / Money Transfer", "/dmt"],
      ["AePS", "/aeps"],
      ["Identity & KYC", "/identity-kyc"],
      ["Digital Gold & Silver", "/digital-gold-silver"],
    ],
  },
  {
    title: "Loans",
    links: [
      ["Loan Overview", "/loan"],
      ["Instant Loan", "/instant-loan"],
      ["Personal Loan", "/loan/personal-loan"],
      ["Home Loan", "/loan/home-loan"],
      ["Gold Loan", "/loan/gold-loan"],
      ["Business Loan", "/loan/business-loan"],
    ],
  },
  {
    title: "Insurance",
    links: [
      ["Insurance Overview", "/insurance"],
      ["Health Insurance", "/insurance/health-insurance"],
      ["Life Insurance", "/insurance/life-insurance"],
      ["Hospicash", "/insurance/hospicash"],
      ["Credit Life", "/insurance/credit-life"],
      ["Pay Insurance Premium", "/service-payment/insurance"],
    ],
  },
];

const legalLinks = [
  ["Privacy Policy", "/privacy-policy"],
  ["Terms of Use", "/terms-of-use"],
  ["Cancellation & Refund Policy", "/refund-policy"],
  ["Chargeback Policy", "/charge-back-policy"],
  ["KYC Policy", "/kyc-policy"],
];

const socialLinks = [
  [
    FaFacebookF,
    "https://www.facebook.com/share/19EmpVPPdL/",
    "Facebook",
    "bg-[#1877f2]",
  ],
  [FaYoutube, "https://www.youtube.com/@Save_Dost", "YouTube", "bg-[#ff0000]"],
  [
    FaInstagram,
    "https://www.instagram.com/savedost_?igsh=MTVmYWRmZWFxOG03eQ==",
    "Instagram",
    "bg-gradient-to-br from-[#feda75] via-[#d62976] to-[#4f5bd5]",
  ],
  [FaXTwitter, "https://x.com/SaveDost_", "X", "bg-black"],
];

function FooterHeading({ children, centered = false }) {
  return (
    <h3
      className={`mb-5 text-xs font-bold uppercase tracking-wide text-[#0C3D4C] ${centered ? "text-center" : ""}`}
    >
      {children}
      <span className={`mt-2 block h-0.5 w-8 rounded-full bg-[#018EDE] ${centered ? "mx-auto" : ""}`} />
    </h3>
  );
}

export default function SiteFooter() {
  return (
    <footer
      id="site-footer"
      className="border-t-2 border-[#018EDE]/30 bg-gradient-to-b from-[#eaf6f9] via-[#f0f9fb] to-[#e3f3f7] text-[#0C3D4C]"
    >
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-10 sm:px-6 lg:pt-12 lg:pb-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1fr_1.15fr_1.15fr] lg:gap-0">
          <section className="lg:pr-8 pt-0">
            <Link href="/" className="inline-flex flex-col items-start gap-1" aria-label="finUnique home">
              <span className="flex items-center gap-2.5">
              <Image
                src="/image/finunique logo without text.png"
                width={48}
                height={48}
                alt=""
                className="h-[48px] w-[48px] object-contain"
              />
              <span className="text-2xl font-bold tracking-tight text-[#125d8a]">
                fin<span className="text-[#0096d6]">Unique</span>
              </span>
            </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#315f6d]">
                Powered by FinUnique
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-xs leading-5 text-[#456b76]">
              Making everyday digital payments and financial services simple, secure and accessible
              for users across India.
            </p>
            <div className="mt-5 space-y-3 text-xs text-[#315f6d]">
              <a
                href="mailto:support@finuniques.in"
                className="flex items-center gap-2 transition hover:text-[#00a8e8]"
              >
                <Mail size={14} /> support@finuniques.in
              </a>
            </div>
          </section>

          <section className="border-[#c7e3ea] lg:border-l lg:px-8">
            <FooterHeading>Quick Links</FooterHeading>
            <ul className="space-y-3 text-xs">
              {quickLinks.map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-[#315f6d] transition hover:text-[#00a8e8]">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="border-[#c7e3ea] lg:border-l lg:px-8">
            <FooterHeading>Tools</FooterHeading>
            <ul className="space-y-4 text-xs">
              <li>
                <Link
                  href="/free-credit-score"
                  className="flex items-center gap-2 text-[#315f6d] transition hover:text-[#00a8e8]"
                >
                  Free Credit Score
                </Link>
              </li>
              <li>
                <Link
                  href="/loan-emi"
                  className="flex items-center gap-2 whitespace-nowrap text-[#315f6d] transition hover:text-[#00a8e8]"
                >
                  Loan EMI Calculator
                </Link>
              </li>
            </ul>
          </section>

          <section className="border-[#c7e3ea] lg:border-l lg:px-8">
            <FooterHeading>Company</FooterHeading>
            <p className="text-xs leading-5 text-[#456b76]">
              finUnique, powered by FinUnique, is a trusted digital services platform that helps
              users across India access recharges, bill payments, travel bookings and essential
              financial services securely and conveniently.
            </p>
            <div className="mt-5 flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-[#c7e3ea]">
              <ShieldCheck size={30} className="shrink-0 text-[#00a8e8]" />
              <p className="text-xs font-medium leading-5">
                Trusted by 3,50,000+ customers across India
              </p>
            </div>
          </section>

          <section className="space-y-4 lg:pl-8">
            <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-[#c7e3ea]">
              <FooterHeading centered>Verified &amp; Secure</FooterHeading>
              <div className="flex items-center justify-center gap-4">
                <Image
                  src="/home/pci-logo.png"
                  width={82}
                  height={52}
                  alt="PCI DSS compliant"
                  className="h-12 w-auto rounded bg-white p-1 object-contain"
                />
                <Image
                  src="/home/iso-logo.png"
                  width={82}
                  height={52}
                  alt="ISO certified"
                  className="h-12 w-auto rounded bg-white p-1 object-contain"
                />
              </div>
            </div>

            <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-[#c7e3ea]">
              <FooterHeading centered>Follow Us</FooterHeading>
              <div className="flex flex-nowrap items-center justify-center gap-2.5">
                {socialLinks.map(([Icon, href, label, color]) => (
                  <Link
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-sm text-white transition hover:-translate-y-0.5 ${color}`}
                  >
                    <Icon />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </div>

        <nav
          className="mt-10 grid gap-7 border-t border-[#c7e3ea] pt-9 sm:grid-cols-2 lg:grid-cols-5"
          aria-label="Footer services navigation"
        >
          {navigationLinks.map((group) => (
            <section key={group.title}>
              <FooterHeading>{group.title}</FooterHeading>
              <ul className="grid grid-cols-2 gap-x-5 gap-y-3 text-xs">
                {group.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="text-[#315f6d] transition hover:text-[#00a8e8]">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </nav>
      </div>

      <div className="border-t border-[#c7e3ea] bg-white/45">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-5 text-center text-[11px] text-[#456b76] sm:px-6 lg:flex-row lg:text-left">
          <p>
            &copy; {new Date().getFullYear()} finUnique. All rights reserved.
          </p>
          <nav className="flex flex-wrap justify-center gap-x-3 gap-y-2">
            {legalLinks.map(([label, href], index) => (
              <Link
                key={href}
                href={href}
                className={`transition hover:text-[#00a8e8] ${index < legalLinks.length - 1 ? "after:ml-3 after:text-[#9bb9c2] after:content-['|']" : ""}`}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
