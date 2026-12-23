import MergedServiceAppCTA from "../../../components/payments/MergedServiceAppCTA";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeIndianRupee,
  Banknote,
  Building2,
  CalendarDays,
  CalendarClock,
  CalendarCheck2,
  CheckCircle2,
  CircleDollarSign,
  CreditCard,
  FileCheck2,
  Landmark,
  LockKeyhole,
  Repeat,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  UsersRound,
  Wallet,
} from "lucide-react";
import ContactBanner from "../../../components/ContactBanner";
import FAQ from "../../../components/Bike Insurance/FAQ";
import ScrollReveal from "../../../components/ScrollReveal";

export const metadata = {
  title: "Financial Payments | finUnique",
  description:
    "Explore supported financial payment categories including loan EMI, credit-card bills, insurance premiums, NPS contributions, recurring deposits and rent.",
};

const paymentCategories = [
  {
    icon: BadgeIndianRupee,
    title: "Loan EMI",
    eyebrow: "Loan repayment",
    text: "Review and pay an eligible loan instalment using the lender and loan-account details linked to your borrowing.",
    href: "/service-payment/loan-emi",
    image: "/financial-payments/loan-emi.png",
    points: [
      "Select the supported lender",
      "Enter loan-account details",
      "Review the fetched instalment",
      "Continue through the payment flow",
    ],
    tone: "bg-[#e9f7fb]",
  },
  {
    icon: CreditCard,
    title: "Credit Card Bill",
    eyebrow: "Card payment",
    text: "Pay an eligible credit-card bill through a guided flow using the details requested by the selected card issuer.",
    href: "/service-payment/credit-card-bill",
    image: "/financial-payments/credit-card-bill.png",
    points: [
      "Choose the card issuer",
      "Provide the requested card details",
      "Confirm bill information",
      "Complete the available payment method",
    ],
    tone: "bg-[#f2efff]",
  },
  {
    icon: ShieldCheck,
    title: "Insurance Premium",
    eyebrow: "Policy payment",
    text: "Fetch and pay a supported insurance or LIC premium with the policy and customer information requested by the insurer.",
    href: "/service-payment/insurance",
    image: "/financial-payments/insurance-premium.png",
    points: [
      "Select an available insurer",
      "Enter policy information",
      "Check policyholder and premium details",
      "Save the payment confirmation",
    ],
    tone: "bg-[#eef8ed]",
  },
  {
    icon: Landmark,
    title: "NPS Contribution",
    eyebrow: "Retirement planning",
    text: "Make an eligible National Pension System contribution using your PRAN and the verification details required in the form.",
    href: "/service-payment/nps",
    image: "/financial-payments/nps-contribution.png",
    points: [
      "Keep your PRAN ready",
      "Enter contributor details carefully",
      "Choose the contribution amount",
      "Verify before authorising payment",
    ],
    tone: "bg-[#fff6e6]",
  },
  {
    icon: CalendarCheck2,
    title: "Recurring Deposit",
    eyebrow: "Scheduled savings",
    text: "Pay a supported recurring-deposit instalment using the account information associated with your deposit.",
    href: "/service-payment/recurring-deposit",
    image: "/financial-payments/recurring-deposit.png",
    points: [
      "Select the supported institution",
      "Provide deposit-account details",
      "Review the due instalment",
      "Keep the transaction reference",
    ],
    tone: "bg-[#eaf6f7]",
  },
  {
    icon: Building2,
    title: "Rental Payment",
    eyebrow: "Monthly rent",
    text: "Complete an eligible rental payment after entering the required tenant, property and recipient information.",
    href: "/service-payment/rental-payment",
    image: "/financial-payments/rental-payment.png",
    points: [
      "Add tenant information",
      "Provide property and recipient details",
      "Confirm the payment amount",
      "Review everything before proceeding",
    ],
    tone: "bg-[#fff0f2]",
  },
];

const benefits = [
  {
    icon: LockKeyhole,
    title: "Guided and secure",
    text: "Each category requests only the details needed to identify and process the selected payment.",
  },
  {
    icon: FileCheck2,
    title: "Review before paying",
    text: "Check the fetched account, policy, bill or instalment information before you authorise payment.",
  },
  {
    icon: ReceiptText,
    title: "Clear payment record",
    text: "Retain the confirmation and transaction reference displayed after a successful payment.",
  },
];

const paymentFeatures = [
  {
    icon: CreditCard,
    title: "All payment modes",
    text: "Choose IMPS, NEFT, RTGS, UPI or wallets to suit each payment.",
  },
  {
    icon: Building2,
    title: "Bulk transfers",
    text: "Process multiple payments efficiently through one streamlined workflow.",
  },
  {
    icon: ReceiptText,
    title: "Track and reconcile",
    text: "Follow transaction status and payment history for easier reconciliation.",
  },
  {
    icon: FileCheck2,
    title: "Real-time insights",
    text: "Review financial reports, transaction activity and cash-flow visibility.",
  },
];

const verificationFeatures = [
  {
    icon: ShieldCheck,
    text: "Streamlined verification process, ensuring secure and reliable transactions.",
  },
  { icon: Landmark, text: "Verify bank accounts or UPI VPA with ease." },
  { icon: UsersRound, text: "Add beneficiaries and make immediate payouts." },
  {
    icon: Building2,
    text: "Reduce failed or reversed transfers with bulk account verification.",
  },
];

const scheduledPayoutFeatures = [
  {
    icon: CalendarCheck2,
    text: "Schedule or cancel payouts via Dashboard, Excel, or API.",
  },
  { icon: Repeat, text: "Create daily, weekly, or monthly recurring payments." },
  {
    icon: Wallet,
    text: "Debit is made at the time of actual payout to keep your cash flow healthy.",
  },
  { icon: Banknote, text: "Payouts can be set up for IMPS, NEFT, UPI and Wallet." },
];

const steps = [
  { title: "Choose a category", text: "Select the financial obligation you want to manage." },
  {
    title: "Enter your details",
    text: "Provide the requested account, policy, PRAN or recipient information.",
  },
  {
    title: "Verify the information",
    text: "Check the fetched name, amount and other important details carefully.",
  },
  {
    title: "Complete the payment",
    text: "Continue with an available method and retain your transaction reference.",
  },
];

const faqs = [
  {
    question: "Which financial payments are available?",
    answer:
      "The page provides entry points for supported loan EMI, credit-card bill, insurance premium, NPS, recurring-deposit and rental-payment services.",
  },
  {
    question: "What details should I keep ready?",
    answer:
      "Requirements vary by category. You may need a loan account number, card details, policy number, PRAN, deposit account information or rental-payment details.",
  },
  {
    question: "Can I review the amount before paying?",
    answer:
      "Where bill fetching is supported, review the displayed customer and amount information before continuing. For manually entered amounts, check the value carefully.",
  },
  {
    question: "What should I do after a successful payment?",
    answer:
      "Save the payment confirmation and transaction reference. These details are useful if you later need help with the transaction.",
  },
  {
    question: "What if my institution or biller is unavailable?",
    answer:
      "Availability depends on the category and participating provider. Try the relevant form to view supported options or contact the finUnique support team.",
  },
  {
    question: "What if a payment is pending or unsuccessful?",
    answer:
      "Avoid immediately repeating a pending transaction. Check its status first and contact support with the transaction reference if you need assistance.",
  },
  {
    question: "How do businesses reconcile financial payments efficiently?",
    answer:
      "Use transaction references, bank UTRs, status filters, and downloadable statements to match outbound payouts and inbound collections cleanly against monthly invoices.",
  },
  {
    question: "Can I manage both single transfers and bulk business workflows?",
    answer:
      "Depending on active account eligibility, supported tools cover individual utility/bank payments as well as batch Payouts, Collections, and recurring mandates.",
  },
  {
    question: "Are transfer limits and fees fixed across every payment service?",
    answer:
      "No. Applicable limits, processing charges, and settlement timings depend on the chosen rail (IMPS, NEFT, RTGS, UPI), KYC status, and active partner configuration.",
  },
];

function FinancialPaymentsPage() {
  return (
    <main className="overflow-hidden bg-white">
      <section className="relative isolate overflow-hidden bg-linear-to-br from-[#eaf8fa] via-white to-[#dff3f7] px-5 py-16 sm:px-8 lg:py-24">
        <div className="pointer-events-none absolute -top-36 -right-28 -z-10 h-96 w-96 rounded-full border border-[#00a8e8]/15" />
        <div className="pointer-events-none absolute -bottom-40 left-1/4 -z-10 h-80 w-80 rounded-full bg-[#00a8e8]/8 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <ScrollReveal direction="left">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#bfe3e9] bg-white/85 px-4 py-2 text-xs font-extrabold tracking-widest text-[#0289ad] uppercase">
              <Sparkles size={14} /> Financial Payment Services
            </p>
            <h1 className="mt-6 max-w-3xl text-4xl leading-tight font-extrabold tracking-tight text-[#0c3d4c] sm:text-5xl lg:text-6xl">
              Business payments, with clarity and control.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              Simplify financial operations with flexible payment modes, efficient bulk transfers
              and a clear view of every transaction.
            </p>
            <div className="mt-7 grid max-w-2xl gap-3 sm:grid-cols-2">
              {paymentFeatures.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="flex items-start gap-3 rounded-2xl border border-[#d7e9ed] bg-white/80 p-4 shadow-sm"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#e9f7fb] text-[#027f9f]">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <div>
                    <h2 className="text-sm font-extrabold text-[#0c3d4c]">{title}</h2>
                    <p className="mt-1 text-xs leading-5 text-slate-600">{text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#payment-categories" className="pan-hero-button group gap-2">
                Explore Payments{" "}
                <ArrowRight size={17} className="transition group-hover:translate-x-1" />
              </Link>
              <Link href="#how-it-works" className="pan-hero-button">
                How it works
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.12} className="relative mx-auto w-full max-w-xl">
            <div className="absolute inset-8 rounded-full bg-[#bdebf2]/55 blur-3xl" />
            <div className="relative overflow-hidden rounded-4xl border border-white/80 bg-white/65 p-3 shadow-2xl backdrop-blur">
              <Image
                src="/financial-payments-hero-v2.png"
                alt="Financial payment dashboard with a receipt and payment card"
                width={1536}
                height={1024}
                priority
                className="aspect-3/2 w-full rounded-3xl object-cover mix-blend-multiply"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="border-y border-[#dcebed] bg-white px-5 py-7 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 text-center sm:grid-cols-3">
          {[
            ["6", "Payment categories"],
            ["4", "Simple steps"],
            ["1", "Convenient overview"],
          ].map(([value, label], index) => (
            <ScrollReveal
              key={label}
              delay={index * 0.07}
              className="rounded-2xl bg-[#f6fafb] px-5 py-4"
            >
              <p className="text-2xl font-extrabold text-[#026381]">{value}</p>
              <p className="mt-1 text-xs font-bold tracking-wide text-slate-500 uppercase">
                {label}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section
        id="payment-categories"
        className="scroll-mt-24 bg-[#f4f9fa] px-5 py-16 sm:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-extrabold tracking-widest text-[#0289ad] uppercase">
              Payment Categories
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0c3d4c] sm:text-4xl">
              Choose the payment you need
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Each option takes you to a focused form with details relevant to that financial
              payment.
            </p>
          </ScrollReveal>

          <div className="mt-12 space-y-6">
            {paymentCategories.map(
              ({ icon: Icon, title, eyebrow, text, href, image, points, tone }, index) => (
                <ScrollReveal
                  key={title}
                  direction={index % 2 ? "right" : "left"}
                  className="overflow-hidden rounded-4xl border border-[#d7e9ed] bg-white p-6 shadow-sm sm:p-8 lg:p-10"
                >
                  <div className="grid items-center gap-9 md:grid-cols-2 lg:gap-16">
                    <div className={index % 2 ? "md:order-2" : ""}>
                      <div
                        className={`group/image relative aspect-3/2 overflow-hidden rounded-3xl ${tone}`}
                      >
                        <Image
                          src={image}
                          alt={`${title} payment illustration`}
                          fill
                          sizes="(max-width: 767px) 100vw, 50vw"
                          className="object-cover transition duration-500 group-hover/image:scale-[1.025]"
                        />
                        <span className="absolute bottom-4 left-4 grid h-12 w-12 place-items-center rounded-2xl border border-white/80 bg-white/90 text-[#027f9f] shadow-lg backdrop-blur">
                          <Icon size={23} strokeWidth={1.8} />
                        </span>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-extrabold tracking-widest text-[#0289ad] uppercase">
                        {eyebrow}
                      </p>
                      <h3 className="mt-2 text-3xl font-extrabold text-[#0c3d4c]">{title}</h3>
                      <p className="mt-4 text-base leading-7 text-slate-600">{text}</p>
                      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                        {points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm leading-6 text-slate-700"
                          >
                            <CheckCircle2 size={17} className="mt-1 shrink-0 text-[#0297bd]" />{" "}
                            {point}
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={href}
                        className="group mt-7 inline-flex items-center gap-2 rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0c3d4c]"
                      >
                        Continue to {title}{" "}
                        <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </ScrollReveal>
              )
            )}
          </div>
        </div>
      </section>

      <section className="bg-[#0c3d4c] px-5 py-16 text-white sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="max-w-3xl">
            <p className="text-xs font-extrabold tracking-widest text-[#63d4e8] uppercase">
              Designed for clarity
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              A more confident way to complete financial payments
            </h2>
          </ScrollReveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {benefits.map(({ icon: Icon, title, text }, index) => (
              <ScrollReveal
                key={title}
                delay={index * 0.08}
                className="rounded-3xl border border-white/15 bg-white/7 p-6"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#63d4e8]/15 text-[#63d4e8]">
                  <Icon size={23} />
                </span>
                <h3 className="mt-5 text-lg font-extrabold">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-white/70">{text}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-24 bg-white px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <ScrollReveal direction="left" className="lg:sticky lg:top-28">
            <p className="text-xs font-extrabold tracking-widest text-[#0289ad] uppercase">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0c3d4c] sm:text-4xl">
              From selection to confirmation in four clear steps
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              The fields differ by category, but the overall process stays easy to follow.
            </p>
          </ScrollReveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {steps.map(({ title, text }, index) => (
              <ScrollReveal
                key={title}
                delay={(index % 2) * 0.08}
                className="rounded-3xl border border-[#d7e9ed] bg-[#f8fcfd] p-6"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#026381] text-sm font-extrabold text-white">
                  0{index + 1}
                </span>
                <h3 className="mt-5 text-lg font-extrabold text-[#0c3d4c]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f4f9fa] px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal direction="left">
            <p className="text-xs font-extrabold tracking-widest text-[#0289ad] uppercase">
              Secure payments
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0c3d4c] sm:text-4xl">
              Pay Right Every Time
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
              Experience the ease today with payments just a link away. Send and receive money
              effortlessly with us.
            </p>
            <ul className="mt-7 grid gap-4 sm:grid-cols-2">
              {verificationFeatures.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3 text-sm leading-6 text-slate-700">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-[#027f9f] shadow-sm ring-1 ring-[#d7e9ed]">
                    <Icon size={18} strokeWidth={1.8} />
                  </span>
                  <span className="pt-1">{text}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.1}>
            <div
              role="img"
              aria-label="Illustration of secure bank and UPI verification before a money transfer"
              className="relative mx-auto flex aspect-[4/3] w-full max-w-xl items-center justify-center overflow-hidden rounded-4xl bg-linear-to-br from-[#dff4f7] via-[#f2fbfc] to-[#e9f2ff] p-6 sm:p-10"
            >
              <div
                aria-hidden="true"
                className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[#70d2df]/25 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-16 -left-8 h-48 w-48 rounded-full bg-[#a7c7f5]/30 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="relative w-full max-w-sm rounded-3xl border border-white bg-white/90 p-5 shadow-xl shadow-[#0c3d4c]/10 sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold tracking-wide text-slate-500 uppercase">
                      Transfer security
                    </p>
                    <p className="mt-1 text-lg font-extrabold text-[#0c3d4c]">
                      Verification complete
                    </p>
                  </div>
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#e8f7ef] text-emerald-600">
                    <ShieldCheck size={23} />
                  </span>
                </div>
                <div className="mt-5 space-y-3">
                  <div className="flex items-center gap-3 rounded-2xl border border-[#e4eff1] bg-[#f8fcfd] p-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#e6f4f7] text-[#027f9f]">
                      <Landmark size={19} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-[#0c3d4c]">Bank account</p>
                      <p className="mt-0.5 text-xs text-slate-500">Account details verified</p>
                    </div>
                    <CheckCircle2 size={19} className="text-emerald-500" />
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl border border-[#e4eff1] bg-[#f8fcfd] p-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#eef0ff] text-[#6258bd]">
                      <BadgeIndianRupee size={19} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-[#0c3d4c]">UPI VPA</p>
                      <p className="mt-0.5 text-xs text-slate-500">Recipient confirmed</p>
                    </div>
                    <CheckCircle2 size={19} className="text-emerald-500" />
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between rounded-2xl bg-[#0c3d4c] px-4 py-3 text-white">
                  <div className="flex items-center gap-2">
                    <CircleDollarSign size={19} className="text-[#63d4e8]" />
                    <span className="text-xs font-bold">Ready to transfer</span>
                  </div>
                  <ArrowRight size={18} className="text-[#63d4e8]" />
                </div>
              </div>
              <span
                aria-hidden="true"
                className="absolute right-5 top-6 grid h-12 w-12 place-items-center rounded-2xl border border-white bg-white/90 text-[#027f9f] shadow-lg sm:right-8 sm:top-10"
              >
                <LockKeyhole size={21} />
              </span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-white px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal direction="left" className="order-2 lg:order-1">
            <div
              role="img"
              aria-label="Illustration of a payment calendar with recurring transactions and automated payouts"
              className="relative mx-auto flex aspect-[4/3] w-full max-w-xl items-center justify-center overflow-hidden rounded-4xl bg-linear-to-br from-[#e7f2ff] via-[#f3f8ff] to-[#e8f8f6] p-6 sm:p-10"
            >
              <div
                aria-hidden="true"
                className="absolute -left-12 -top-12 h-48 w-48 rounded-full bg-[#9fc5f5]/25 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-14 -right-12 h-48 w-48 rounded-full bg-[#70d2df]/25 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="relative grid w-full max-w-sm gap-3 sm:grid-cols-[1.2fr_0.8fr]"
              >
                <div className="rounded-3xl border border-white bg-white/95 p-4 shadow-xl shadow-[#0c3d4c]/10 sm:p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold tracking-wide text-slate-500 uppercase">
                        Payment calendar
                      </p>
                      <p className="mt-1 text-base font-extrabold text-[#0c3d4c]">
                        Upcoming payouts
                      </p>
                    </div>
                    <CalendarDays size={20} className="text-[#0289ad]" />
                  </div>
                  <div className="mt-4 grid grid-cols-7 gap-y-2 text-center text-[10px] font-semibold text-slate-400">
                    {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
                      <span key={`${day}-${index}`}>{day}</span>
                    ))}
                    {Array.from({ length: 28 }, (_, index) => (
                      <span
                        key={index}
                        className={`mx-auto grid h-7 w-7 place-items-center rounded-full ${
                          [7, 14, 21].includes(index + 1)
                            ? "bg-[#026381] font-extrabold text-white"
                            : "text-slate-600"
                        }`}
                      >
                        {index + 1}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#eff8fa] px-3 py-2">
                    <span className="h-2 w-2 rounded-full bg-[#08a6bf]" />
                    <span className="text-[11px] font-bold text-[#0c3d4c]">
                      3 scheduled this month
                    </span>
                  </div>
                </div>
                <div className="flex flex-col justify-center gap-3">
                  <div className="rounded-2xl border border-white bg-white/95 p-4 shadow-lg shadow-[#0c3d4c]/8">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#e8f7ef] text-emerald-600">
                      <Repeat size={18} />
                    </span>
                    <p className="mt-3 text-xs font-extrabold text-[#0c3d4c]">Recurring payout</p>
                    <p className="mt-1 text-[11px] text-slate-500">Monthly · Automated</p>
                  </div>
                  <div className="rounded-2xl bg-[#0c3d4c] p-4 text-white shadow-lg shadow-[#0c3d4c]/15">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">Payout ready</span>
                      <CalendarClock size={18} className="text-[#63d4e8]" />
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-[11px] text-white/75">
                      <Wallet size={16} className="text-[#63d4e8]" />
                      Scheduled in advance
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.1} className="order-1 lg:order-2">
            <p className="text-xs font-extrabold tracking-widest text-[#0289ad] uppercase">
              Payment automation
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0c3d4c] sm:text-4xl">
              Never Miss a Payment with Scheduled Payouts
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
              Get a hassle-free way to make payments on time. Scheduled Payouts enable you to set up
              payments in advance.
            </p>
            <ul className="mt-7 grid gap-4 sm:grid-cols-2">
              {scheduledPayoutFeatures.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3 text-sm leading-6 text-slate-700">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#f0f8fa] text-[#027f9f]">
                    <Icon size={18} strokeWidth={1.8} />
                  </span>
                  <span className="pt-1">{text}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      <ScrollReveal>
        <section className="bg-[#f4f9fa] px-5 py-16 sm:px-8 lg:py-20">
          <div className="mx-auto max-w-7xl space-y-10">
            <div className="overflow-hidden rounded-3xl border border-[#d7e9ed] bg-white shadow-[0_12px_30px_rgba(12,61,76,0.06)]">
              <div className="border-b border-[#d7e9ed] bg-[#f3f9fb] px-6 py-5 sm:px-8">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                  Payment Modes Compared
                </p>
                <h2 className="mt-1 text-2xl font-extrabold text-[#0c3d4c] sm:text-3xl">
                  IMPS vs NEFT vs RTGS vs UPI
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Choose the settlement rail that matches each payment&apos;s urgency, size, and
                  recipient identifier.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead className="bg-[#0c3d4c] text-white">
                    <tr>
                      <th scope="col" className="px-6 py-3.5 font-semibold">Feature</th>
                      <th scope="col" className="px-6 py-3.5 font-semibold">IMPS</th>
                      <th scope="col" className="px-6 py-3.5 font-semibold">NEFT</th>
                      <th scope="col" className="px-6 py-3.5 font-semibold">RTGS</th>
                      <th scope="col" className="px-6 py-3.5 font-semibold">UPI</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e3f0f3]">
                    {[
                      ["Settlement speed", "Near-instant", "Half-hourly batches", "Real-time", "Instant"],
                      ["Availability", "24x7 digitally", "24x7 digitally", "24x7 digitally", "24x7 digitally"],
                      ["Minimum / typical cap", "No min / up to ₹5L", "No min / high limits", "High-value (₹2L+)", "Small / up to ₹1L*"],
                      ["Identifier needed", "Acct No. + IFSC", "Acct No. + IFSC", "Acct No. + IFSC", "UPI VPA / QR"],
                      ["Common business use", "Urgent vendor payouts", "Batch salary/bills", "Large supplier settlements", "Everyday quick payments"],
                    ].map(([feature, imps, neft, rtgs, upi]) => (
                      <tr key={feature} className="hover:bg-[#f7fbfc]">
                        <th scope="row" className="px-6 py-4 font-bold text-[#0c3d4c]">{feature}</th>
                        <td className="px-6 py-4 text-slate-600">{imps}</td>
                        <td className="px-6 py-4 text-slate-600">{neft}</td>
                        <td className="px-6 py-4 text-slate-600">{rtgs}</td>
                        <td className="px-6 py-4 text-slate-600">{upi}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="border-t border-[#e3f0f3] bg-[#f9fcfd] px-6 py-3 text-xs text-slate-500">
                *Actual per-transaction limits depend on the issuing bank, NPCI guidelines, KYC
                status, and active partner configuration.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {[
                {
                  icon: ReceiptText,
                  title: "Transaction Reconciliation",
                  text: "Match every outgoing EMI, vendor payout, or recurring bill against its unique UTR/reference ID and timestamped status inside your history.",
                },
                {
                  icon: FileCheck2,
                  title: "Financial Reporting Ready",
                  text: "Keep structured categories—loans, insurance, rent, credit cards, and bulk transfers—organised so monthly accounting closes faster.",
                },
                {
                  icon: ShieldCheck,
                  title: "Status & Exception Clarity",
                  text: "Quickly separate confirmed payments from Pending or Reversed attempts before re-initiating transfers to prevent duplicate debits.",
                },
              ].map(({ icon: Icon, title, text }) => (
                <article
                  key={title}
                  className="rounded-3xl border border-[#d7e9ed] bg-white p-6 shadow-sm"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold text-[#0c3d4c]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <FAQ
          faqs={faqs}
          label="Payment Help"
          title="Financial payment questions"
          subheading="Helpful answers before you begin a financial payment."
        />
      </ScrollReveal>
      <ContactBanner />
    </main>
  );
}


export default function MergedServicePage(props) {
  return (
    <>
      <FinancialPaymentsPage {...props} />
      <MergedServiceAppCTA
        service={"Financial Payments"}
        buttonText={"Get Started"}
      />
    </>
  );
}
