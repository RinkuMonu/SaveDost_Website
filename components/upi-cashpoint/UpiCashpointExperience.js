import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "../ScrollReveal";
import {
  Smartphone, ShieldCheck, Wallet, ListChecks,
  CheckCircle2, Clock3, XCircle, Landmark,
  BadgeIndianRupee, LockKeyhole
} from "lucide-react";

const steps = [
  [Smartphone, "Enter withdrawal details", "Provide your mobile number, withdrawal amount and UPI ID using the form above."],
  [ListChecks, "Review the request", "Confirm outlet eligibility, cash availability, applicable charges and limits."],
  [ShieldCheck, "Authorize payment", "Verify the payment details and approve through the supported UPI app."],
  [Wallet, "Collect your cash", "Collect cash after confirmation and retain your transaction reference."]
];

const faqs = [
  ["Can every UPI-enabled shop offer cash withdrawals?", "No. The outlet must be eligible for a supported cash withdrawal arrangement."],
  ["Is a physical debit card required?", "The UPI-based withdrawal flow uses a supported UPI application for payment authorization."],
  ["Are withdrawal limits and charges fixed?", "Applicable limits and charges depend on the supported arrangement and relevant rules."],
  ["How can retailers offer this service?", "Contact FinUnique to confirm availability, eligibility and onboarding requirements."]
];

export default function UpiCashpointExperience() {
  return (
    <div className="mt-12 space-y-8 text-[#0C3D4C]">

      <section className="grid items-center gap-8 rounded-[28px] border border-[#dcebed] bg-white p-6 sm:p-10 lg:grid-cols-2">

        <ScrollReveal direction="left">
          <BadgeIndianRupee size={38} className="mb-5 text-[#026381]" />

          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Understanding UPI Cashpoint
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            UPI Cashpoint is an assisted cash withdrawal arrangement
            that allows eligible customers to authorize a UPI transaction
            and receive physical cash at a supported outlet.
          </p>

          <p className="mt-3 leading-7 text-slate-600">
            Availability depends on the participating provider, bank,
            outlet and applicable withdrawal requirements.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-[#eef8fa] p-5">
              <Smartphone className="mb-3 text-[#026381]" />
              <h3 className="font-bold">For Customers</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                An alternative way to access cash at eligible locations.
              </p>
            </div>

            <div className="rounded-xl bg-[#f0f8ec] p-5">
              <Landmark className="mb-3 text-[#65ae31]" />
              <h3 className="font-bold">For Retailers</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Explore eligibility for offering assisted withdrawal services.
              </p>
            </div>
          </div>
        <div className="mt-6 rounded-2xl border border-[#dcebed] bg-[#f8fbfc] p-5">

            <h3 className="flex items-center gap-2 text-lg font-bold text-[#0C3D4C]">
              <Wallet size={22} className="text-[#026381]" />
              Retailer Cash Management
            </h3>

            <ul className="mt-4 space-y-4">

              <li className="flex items-start gap-3">
                <CheckCircle2 size={20} className="mt-1 shrink-0 text-[#65ae31]" />
                <div>
                  <h4 className="text-sm font-bold">
                    Maintain Withdrawal Records
                  </h4>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Record the transaction reference and actual cash amount handed to the customer.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle2 size={20} className="mt-1 shrink-0 text-[#65ae31]" />
                <div>
                  <h4 className="text-sm font-bold">
                    Reconcile Transactions
                  </h4>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Match confirmed payouts with cash balances and available settlement records.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle2 size={20} className="mt-1 shrink-0 text-[#65ae31]" />
                <div>
                  <h4 className="text-sm font-bold">
                    Manage Transaction Disputes
                  </h4>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Follow the supported provider process when a payment or cash payout is disputed.
                  </p>
                </div>
              </li>

            </ul>
          </div>

        </ScrollReveal>

        <ScrollReveal direction="right">
          <figure className="overflow-hidden rounded-2xl border border-[#dcebed] bg-white shadow-lg">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/upi-cashpoint/modern-shop-interior.jpg"
                alt="Modern retail shop interior with checkout counter and organized shelves"
                fill
                sizes="(max-width: 1024px) 90vw, 600px"
                className="object-cover object-center motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:scale-105"
              />
            </div>
            <figcaption className="border-t border-[#dcebed] px-4 py-3 text-xs text-slate-500">
              Illustrative retail setting. Photo:
              {" "}
              <a
                href="https://www.pexels.com/photo/shop-interior-3735185/"
                className="underline"
              >
                Polina Tankilevitch / Pexels
              </a>
            </figcaption>
          </figure>
        </ScrollReveal>
      </section>

      <section className="rounded-[28px] border border-[#dcebed] bg-white p-6 sm:p-10">

        <ScrollReveal>
          <h2 className="text-3xl font-extrabold">
            How UPI Cashpoint Works
          </h2>
          <p className="mt-3 text-sm text-slate-600">
            Submitting a request does not by itself confirm a cash withdrawal.
          </p>
        </ScrollReveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {steps.map(([Icon, title, description], index) => (
            <ScrollReveal key={title} delay={index * 0.08} className="h-full">
              <article className="h-full rounded-2xl border border-[#dcebed] bg-[#f8fbfc] p-6 motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#e2f3f6] text-[#026381]">
                    <Icon size={24} />
                  </span>
                  <span className="text-xl font-bold text-[#026381]">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {description}
                </p>
              </article>
            </ScrollReveal>
          ))}

        </div>

      </section>

      <section className="rounded-[28px] border border-[#dcebed] bg-white p-6 sm:p-10">

        <Heading>Compare Cash Withdrawal Methods</Heading>

        <div className="mt-6 grid gap-4 md:grid-cols-3">

          {[
            ["UPI Cashpoint", "Eligible assisted outlet", "Supported UPI application"],
            ["ATM / UPI-ATM", "Participating ATM", "Debit card and PIN or supported UPI withdrawal"],
            ["AePS", "Authorized AePS touchpoint", "Aadhaar-linked account and biometric authentication"]
          ].map(([title, location, method], index) => (
            <ScrollReveal key={title} delay={index * 0.08}>
              <article className="h-full rounded-2xl border border-[#dcebed] bg-[#f7fbfc] p-6">
                <h3 className="text-xl font-bold text-[#026381]">{title}</h3>
                <p className="mt-4 text-sm font-semibold">Location</p>
                <p className="mt-1 text-sm text-slate-600">{location}</p>
                <p className="mt-4 text-sm font-semibold">Authorization</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">{method}</p>
              </article>
            </ScrollReveal>
          ))}

        </div>
      </section>

      <section className="rounded-[28px] bg-[#0C3D4C] p-6 text-white sm:p-10">

        <ScrollReveal>
          <LockKeyhole size={32} className="mb-4 text-[#a6dc79]" />
          <h2 className="text-3xl font-extrabold">
            Secure Withdrawal Guidelines
          </h2>
        </ScrollReveal>

        <div className="mt-7 grid gap-4 sm:grid-cols-2">

          {[
            "Never share your UPI PIN, OTP or banking password.",
            "Verify the recipient and amount before approving payment.",
            "Avoid unexpected payment links and unverified QR codes.",
            "Contact your bank or UPI app support if transaction details appear incorrect."
          ].map((tip) => (
            <div key={tip} className="flex gap-3 rounded-xl border border-white/10 bg-white/5 p-5">
              <CheckCircle2 size={21} className="shrink-0 text-[#a6dc79]" />
              <p className="text-sm leading-6">{tip}</p>
            </div>
          ))}

        </div>

      </section>

      <section className="rounded-[28px] border border-[#dcebed] bg-white p-6 sm:p-10">

        <Heading>Understand Your Transaction Status</Heading>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {[
            [CheckCircle2, "Success", "Confirm the cash received and retain your transaction reference.", "bg-green-50 text-green-700"],
            [Clock3, "Pending", "Check the status in your UPI app before attempting another payment.", "bg-amber-50 text-amber-700"],
            [XCircle, "Failed", "Check whether your account was debited and report any unresolved debit to your bank.", "bg-red-50 text-red-700"]
          ].map(([Icon, title, description, color]) => (
            <article key={title} className={"rounded-2xl p-6 " + color}>
              <Icon size={27} />
              <h3 className="mt-4 text-xl font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-700">{description}</p>
            </article>
          ))}
        </div>

      </section>

      <section className="rounded-[28px] border border-[#dcebed] bg-white p-6 sm:p-10">

        <Heading>Frequently Asked Questions</Heading>

        <div className="mt-6 space-y-3">
          {faqs.map(([question, answer]) => (
            <details key={question} className="group rounded-xl border border-[#dcebed] bg-[#f8fbfc] p-5">
              <summary className="cursor-pointer font-bold">
                {question}
              </summary>
              <p className="mt-3 text-sm leading-7 text-slate-600">{answer}</p>
            </details>
          ))}
        </div>

        <Link
          href="/contact"
          className="mt-7 inline-block rounded-xl bg-[#026381] px-6 py-3 font-semibold text-white hover:bg-[#0C3D4C]"
        >
          Contact FinUnique
        </Link>

        <p className="mt-5 text-xs text-slate-500">
          Official guidance:{" "}
          <a className="underline" href="https://www.rbi.org.in/CommonPerson/English/scripts/FAQs.aspx?Id=3149">RBI</a>
          {" | "}
          <a className="underline" href="https://www.npci.org.in/product/upi">NPCI</a>
        </p>

      </section>

    </div>
  );
}

function Heading({ children }) {
  return <h2 className="text-2xl font-extrabold sm:text-3xl">{children}</h2>;
}
