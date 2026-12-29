import Link from "next/link";
import {
  AlertTriangle,
  BadgeCheck,
  CheckCircle2,
  CircleHelp,
  Clock3,
  CreditCard,
  Headphones,
  Layers,
  ListChecks,
  LockKeyhole,
  ReceiptText,
  RefreshCw,
  SatelliteDish,
  Search,
  ShieldCheck,
  Sparkles,
  Tv,
  XCircle,
} from "lucide-react";

const DTH_PROVIDERS = [
  {
    name: "Airtel D2H",
    note: "Supports standard and HD viewing setups with mobile app account tracking and channel customization tools published by the operator.",
  },
  {
    name: "Videocon D2H",
    note: "Offers regional and family bouquet options; verify whether your connection uses a customer ID or viewing-card identifier before paying.",
  },
  {
    name: "TATA Sky",
    note: "Known for subscriber ID-based digital management, multi-TV connection options, and on-screen account info screens for renewal checks.",
  },
  {
    name: "Dish TV",
    note: "Provides SD/HD set-top box tiers and genre add-ons; always match the VC/subscriber number printed on your remote info screen or receipt.",
  },
  {
    name: "Sun TV",
    note: "Strong focus on South Indian regional language bouquets alongside national entertainment and news channels managed via operator portals.",
  },
];

const subscriptionTypes = [
  {
    title: "Network Capacity Fee (NCF) + Base Pack",
    detail:
      "The mandatory carriage foundation that activates your set-top box and unlocks free-to-air channels before paid broadcaster bouquets are added.",
  },
  {
    title: "Broadcaster Bouquets",
    detail:
      "Grouped channel bundles published by television networks (entertainment, cinema, sports, news, or kids) at a combined monthly rate.",
  },
  {
    title: "À-la-Carte Individual Channels",
    detail:
      "Single paid channels added individually—useful when a household only watches one or two specific channels outside a bundle.",
  },
  {
    title: "Monthly vs Long-Validity Plans",
    detail:
      "Short-cycle packs give flexibility to switch genres often; multi-month or annual packs cut down renewal reminders when offered by the operator.",
  },
  {
    title: "Regional & Language Packs",
    detail:
      "Curated bundles for Hindi, Tamil, Telugu, Malayalam, Kannada, Marathi, Bengali, Punjabi, Gujarati, and other regional audiences.",
  },
  {
    title: "Add-on & Event Packs",
    detail:
      "Temporary boosts for live cricket tournaments, movie premieres, or kids vacations—review auto-renewal settings so they do not keep billing.",
  },
];

const boxComparisonRows = [
  ["Resolution & Audio", "Standard-definition picture & stereo sound", "Full HD picture & enhanced audio on compatible TVs", "Ultra-HD / smart streaming + satellite TV"],
  ["Hardware Needed", "Any CRT, LED, or LCD television", "HD-ready or Full HD TV + HD set-top box", "4K / smart TV + compatible hybrid box"],
  ["Channel Selection", "SD channel variants only", "Both SD and available HD channel feeds", "HD/4K channels plus operator-linked apps"],
  ["Best Suited For", "Secondary bedroom / basic viewing", "Main living-room family television", "Households combining live TV & OTT"],
];

const lookupRows = [
  ["Subscriber / Customer ID", "Primary billing account number for most modern DTH connections", "Operator mobile app, registered SMS, or TV Account Info screen"],
  ["Viewing Card (VC) Number", "Smart-card identifier paired with certain DTH set-top boxes", "Smart-card tray label or Menu → Settings → System Info"],
  ["Registered Mobile Number", "Used to retrieve forgotten account IDs on operator portals", "Welcome email/SMS or operator login OTP lookup"],
  ["Set-Top Box Serial No.", "Hardware warranty identifier — usually NOT accepted for recharge", "Sticker underneath the box (keep for technician visits only)"],
];

const problemRows = [
  [
    "Payment succeeded, channels still locked",
    "Set-top box was switched off during payment, or entitlement refresh is still queued",
    "Keep the TV and box powered on, verify the subscriber ID on your receipt, and trigger a refresh via the operator's app/SMS.",
  ],
  [
    "Balance finished earlier than expected",
    "Daily pro-rata deduction of active add-ons, NCF, and GST—or a forgotten event pack",
    "Open the operator's statement/pack breakdown to drop unused à-la-carte or expired tournament channels.",
  ],
  [
    "\"No Signal\" / blank screen in heavy rain",
    "Temporary satellite dish signal loss (rain fade) or loose coaxial cable—unrelated to balance",
    "Check cable tightness, wait for clear weather, and only recharge if your operator app shows low balance.",
  ],
  [
    "Wrong Subscriber / VC ID entered",
    "Typo in digits or confusing a neighbour/family member's room ID",
    "Check transaction status immediately and contact both payment support and the DTH operator with your reference ID.",
  ],
  [
    "Multi-TV secondary box went blank",
    "Primary and secondary boxes sometimes track separate IDs or mirror-box billing cycles",
    "Verify whether your operator bills both boxes under one parent account or requires an individual top-up.",
  ],
  [
    "Account dormant after long travel",
    "Connection remained deactivated for an extended period",
    "Confirm active balance plus any reactivation/heavy-refresh step required by your operator before recharging.",
  ],
  [
    "Wrong operator selected in form",
    "Box brand differs from the operator dropdown choice",
    "Match the exact logo printed on your set-top box front panel or remote before initiating a fresh payment.",
  ],
];

const faqs = [
  {
    question: "What is NCF (Network Capacity Fee) on a DTH account?",
    answer:
      "NCF is the base monthly carriage fee charged by your DTH operator to maintain your set-top box connection and deliver baseline channels. Paid broadcaster packs and à-la-carte channels are billed on top of NCF, plus applicable taxes.",
  },
  {
    question: "Why does DTH balance drop a little every day instead of once a month?",
    answer:
      "Most Indian DTH operators use prepaid daily-burn billing—they divide your monthly NCF, channel packs, and GST by the billing days and deduct that amount daily. Keeping a small buffer prevents sudden mid-evening blackouts.",
  },
  {
    question: "Can I recharge a DTH box for family members living in another state?",
    answer:
      "Yes. Choose their exact DTH operator and enter their registered Subscriber ID or VC number. Always confirm the digits and operator brand with them before completing payment.",
  },
  {
    question: "Does an HD channel pack work automatically on a standard-definition TV?",
    answer:
      "No. To watch HD channels in high definition, both your set-top box and television must support HD input (such as HDMI). An SD box will not unlock HD feeds even if an HD pack is purchased.",
  },
  {
    question: "What is the difference between adding recharge balance and changing my channel pack?",
    answer:
      "A recharge tops up your prepaid wallet balance. Modifying which channels appear on screen (adding/dropping bouquets or à-la-carte channels) is managed inside your DTH operator's official app, portal, or customer care.",
  },
  {
    question: "How do I find out which channels and validity are currently active?",
    answer:
      "Log in to your operator's mobile app or website with your registered mobile number or subscriber ID. You can view active packs, daily burn rate, remaining balance, and expected switch-off date there.",
  },
  {
    question: "Should I retry immediately if a DTH recharge displays Pending?",
    answer:
      "No. A Pending status means the transaction is still awaiting confirmation from the payment network or operator. Recharging again too soon risks two separate debits or duplicate credits on the account.",
  },
  {
    question: "Why did my screen show an E-series error code even after my balance updated?",
    answer:
      "Error codes such as authorisation or smart-card errors usually mean the box missed the activation signal while powered off, or the card needs reseating. Keep the box switched on and request a heavy refresh from the operator.",
  },
  {
    question: "What happens if money is debited from my bank on a failed recharge?",
    answer:
      "Save the transaction reference ID and bank alert, and check Recharge History for the final status. Eligible reversals are returned to the original payment source per applicable bank and payment-network settlement processes.",
  },
  {
    question: "Can a completed recharge sent to the wrong subscriber ID be reversed?",
    answer:
      "Once a recharge is successfully credited to an active subscriber account, operators generally cannot transfer or reverse it automatically. Contact both payment support and the operator promptly with your reference ID to check available options.",
  },
];

export default function DthRechargeOverviewGuide() {
  return (
    <section className="mt-12 space-y-10 dthGuide" aria-labelledby="dth-intro-heading">
      {/* 1. Introduction to DTH Recharge Services */}
      <article
        id="dth-intro"
        className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-[linear-gradient(135deg,#eaf8fb_0%,#ffffff_70%,#f0f8ec_100%)] p-6 shadow-[0_14px_35px_rgba(12,61,76,0.06)] sm:p-10"
      >
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Complete DTH Recharge Guide
            </p>
            <h2
              id="dth-intro-heading"
              className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl"
            >
              Introduction to Online DTH Recharge Services
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Direct-to-Home (DTH) television delivers satellite broadcast channels directly to your
              home through a rooftop dish antenna and a set-top box—without relying on local cable
              wiring. Unlike monthly paper-bill utilities, most Indian DTH connections run on a{" "}
              <strong className="text-[#0C3D4C]">prepaid wallet model</strong>: you keep balance in
              your subscriber account, and your operator deducts daily charges for your active NCF
              and channel subscriptions.
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Understanding how account IDs, daily deductions, channel bouquets, and status
              confirmations fit together helps prevent sudden evening blackouts, accidental top-ups
              to the wrong television box, and confusion when a payment is still processing.
            </p>
          </div>
          <Link
            href="/service-payment/recharge-history"
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-[#cfe5eb] bg-white px-4 py-2.5 text-xs font-bold text-[#0C3D4C] shadow-sm transition hover:border-[#0289ad] hover:text-[#0289ad]"
          >
            <ReceiptText size={14} aria-hidden="true" />
            View Recharge History
          </Link>
        </div>
      </article>

      {/* 2. How DTH Recharge Works */}
      <section
        id="dth-how-it-works"
        className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-[#FAF8F2] p-6 shadow-[0_12px_30px_rgba(12,61,76,0.06)] sm:p-10"
      >
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
            <RefreshCw size={20} aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0289ad]">
              Behind the Scenes
            </p>
            <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
              How DTH Recharge Works
            </h2>
          </div>
        </div>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
          A digital DTH top-up moves through four distinct systems before channels reappear on your
          screen. Knowing this chain explains why a bank debit and TV reactivation do not always
          occur at the exact same second:
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Account Routing", "Your selected operator and Subscriber/VC ID route the request to the right DTH billing server."],
            ["Payment Authorisation", "Your bank, UPI app, or chosen payment method verifies and authorises the recharge amount."],
            ["Ledger Credit", "The DTH operator receives settlement confirmation and credits the rupee value to your prepaid balance."],
            ["Box Signal Refresh", "The satellite head-end transmits an updated entitlement key so your powered-on box unlocks channels."],
          ].map(([title, desc], i) => (
            <article key={title} className="rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-5">
              <span className="text-xs font-black tracking-[0.14em] text-[#0289ad]">
                STAGE 0{i + 1}
              </span>
              <h3 className="mt-2 text-base font-extrabold text-[#0C3D4C]">{title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-slate-600">{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Popular DTH Service Providers */}
      <section
        id="dth-operators"
        className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_30px_rgba(12,61,76,0.06)] sm:p-10"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
            Form Directory
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
            DTH Service Providers Listed on This Page
          </h2>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            The operators below reflect the exact list currently displayed inside the DTH recharge
            form above. Operator availability and pack catalogues are managed by each provider and
            can change over time.
          </p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DTH_PROVIDERS.map((provider) => (
            <article
              key={provider.name}
              className="group rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-5 transition-all duration-300 hover:scale-[1.02] hover:border-[#0289ad]/50 hover:bg-white hover:shadow-[0_14px_30px_rgba(2,137,173,0.12)]"
            >
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#dff3f7] text-[#026381] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <SatelliteDish size={18} aria-hidden="true" />
                </span>
                <h3 className="text-base font-extrabold text-[#0C3D4C]">{provider.name}</h3>
              </div>
              <p className="mt-2.5 text-sm leading-6 text-slate-600">{provider.note}</p>
            </article>
          ))}
        </div>
        <p className="mt-4 text-xs text-slate-500">
          Note: SaveDost does not publish live operator prices or imply exclusive partnerships; verify
          active channel plans and pricing directly inside your operator&apos;s official account.
        </p>
      </section>

      {/* 4. DTH Recharge Plans & Subscription Types */}
      <section
        id="dth-plans"
        className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_30px_rgba(12,61,76,0.06)] sm:p-10"
      >
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
            <Layers size={21} aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0289ad]">
              Subscription Building Blocks
            </p>
            <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
              DTH Recharge Plans &amp; Subscription Types
            </h2>
          </div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {subscriptionTypes.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-5 transition-all duration-300 hover:scale-[1.015] hover:border-[#0289ad]/50 hover:bg-white hover:ring-2 hover:ring-[#00a8e8]/15"
            >
              <h3 className="text-base font-extrabold text-[#0C3D4C]">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.detail}</p>
            </article>
          ))}
        </div>

        <div id="dth-channel-packages" className="scroll-mt-24 mt-8 overflow-hidden rounded-2xl border border-[#d7e9ed]">
          <div className="border-b border-[#d7e9ed] bg-[#f3f9fb] px-6 py-4">
            <h3 className="flex items-center gap-2 text-lg font-extrabold text-[#0C3D4C]">
              <Tv size={18} className="text-[#026381]" aria-hidden="true" />
              Comparing SD, HD &amp; Hybrid Smart Set-Top Boxes
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
              <thead className="bg-[#0c3d4c] text-white">
                <tr>
                  <th scope="col" className="px-6 py-3.5 font-semibold">Feature</th>
                  <th scope="col" className="px-6 py-3.5 font-semibold">Standard Definition (SD)</th>
                  <th scope="col" className="px-6 py-3.5 font-semibold">High Definition (HD)</th>
                  <th scope="col" className="px-6 py-3.5 font-semibold">4K / Hybrid + OTT Box</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e3f0f3]">
                {boxComparisonRows.map(([feature, sd, hd, hybrid]) => (
                  <tr key={feature} className="hover:bg-[#f7fbfc]">
                    <th scope="row" className="px-6 py-3.5 font-bold text-[#0C3D4C]">{feature}</th>
                    <td className="px-6 py-3.5 text-slate-600">{sd}</td>
                    <td className="px-6 py-3.5 text-slate-600">{hd}</td>
                    <td className="px-6 py-3.5 text-slate-600">{hybrid}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. How to Choose the Right Plan */}
      <section
        id="dth-choose-plan"
        className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-[#eaf7f9] p-6 sm:p-10"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
            Smart Selection Framework
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
            How to Choose the Right DTH Recharge Plan
          </h2>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            Rather than guessing an arbitrary rupee amount, base your recharge on what your family
            actually watches each month:
          </p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            ["List Must-Watch Channels", "Write down regular news, regional, movie, kids, and sports channels before comparing bundles."],
            ["Check Bundle Overlap", "Remove paid à-la-carte channels that are already included inside a broadcaster bouquet you pay for."],
            ["Match TV Hardware", "Avoid paying extra for HD/4K channels on a secondary TV or SD box that cannot display them."],
            ["Add a Small Buffer", "Illustrative example: if monthly packs plus tax total ₹300, keeping slightly above prevents a midnight cutoff."],
          ].map(([title, text]) => (
            <article key={title} className="rounded-2xl border border-[#cfe5eb] bg-white p-5">
              <Sparkles size={18} className="text-[#0289ad]" aria-hidden="true" />
              <h3 className="mt-2.5 text-sm font-extrabold text-[#0C3D4C]">{title}</h3>
              <p className="mt-1.5 text-xs leading-6 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 6. Step-by-Step Online DTH Recharge Process */}
      <section
        id="dth-process"
        className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-[#07566c] p-6 text-white sm:p-10"
      >
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9de4ef]">
          User Walkthrough
        </p>
        <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
          Step-by-Step Online DTH Recharge Process
        </h2>
        <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            ["01", "Locate Your ID", "Grab your Subscriber ID or VC number from the box screen, app, or previous receipt."],
            ["02", "Pick the Operator", "Select the matching provider inside the DTH recharge form at the top of this page."],
            ["03", "Enter Top-Up Amount", "Type the amount that matches your intended pack total and GST buffer."],
            ["04", "Verify Summary", "Pause for five seconds to verify every single digit before completing payment."],
            ["05", "Confirm & Power On", "Save the payment reference and keep the set-top box switched on to receive activation."],
          ].map(([num, title, text]) => (
            <li key={num} className="rounded-2xl border border-white/12 bg-white/7 p-5">
              <span className="text-xs font-black tracking-[0.14em] text-[#91d05a]">STEP {num}</span>
              <h3 className="mt-2 text-base font-extrabold text-white">{title}</h3>
              <p className="mt-1.5 text-xs leading-6 text-white/75">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 7. Account Number & Subscriber ID Guide */}
      <section
        id="dth-subscriber-id"
        className="scroll-mt-24 overflow-hidden rounded-[28px] border border-[#d7e9ed] bg-white shadow-[0_12px_30px_rgba(12,61,76,0.06)]"
      >
        <div className="flex items-start gap-3 border-b border-[#d7e9ed] bg-[#f3f9fb] px-6 py-5 sm:px-8">
          <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
            <Search size={19} aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0289ad]">
              Quick Identifier Lookup
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#0C3D4C]">
              DTH Account Number &amp; Subscriber ID Guide
            </h2>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[660px] text-left text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
            <thead className="bg-[#0c3d4c] text-white">
              <tr>
                <th scope="col" className="px-6 py-3.5 font-semibold">Identifier</th>
                <th scope="col" className="px-6 py-3.5 font-semibold">What It Represents</th>
                <th scope="col" className="px-6 py-3.5 font-semibold">Where to Find It</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e3f0f3]">
              {lookupRows.map(([id, means, where]) => (
                <tr key={id} className="hover:bg-[#f7fbfc]">
                  <th scope="row" className="px-6 py-3.5 font-bold text-[#0C3D4C]">{id}</th>
                  <td className="px-6 py-3.5 text-slate-600">{means}</td>
                  <td className="px-6 py-3.5 text-slate-600">{where}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="border-t border-[#e3f0f3] bg-[#f7fbfc] px-6 py-4 text-xs leading-6 text-slate-600 sm:px-8">
          <strong className="text-[#0C3D4C]">Multi-TV tip:</strong> Save each room&apos;s ID with a
          clear note (e.g., <em>Living Room HD</em> vs <em>Parents&apos; Room SD</em>) so you never
          recharge the wrong box.
        </div>
      </section>

      {/* 8. Payment Methods & 9. Confirmation Status */}
      <section className="grid gap-6 lg:grid-cols-2">
        <article
          id="dth-payment-methods"
          className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_30px_rgba(12,61,76,0.06)] sm:p-8"
        >
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
              <CreditCard size={20} aria-hidden="true" />
            </span>
            <h2 className="text-xl font-extrabold text-[#0C3D4C]">
              DTH Recharge Payment Methods
            </h2>
          </div>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Proceed through the official payment options presented when you continue with your
            recharge request in the finUnique app or checkout screen. Depending on active partner
            availability, supported digital methods may include UPI apps, debit/credit cards, net
            banking, or wallet balance.
          </p>
          <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600">
            {[
              "Check the final payable summary before authorising in your UPI/banking app.",
              "Do not close or refresh the payment window mid-authorisation.",
              "Available payment modes and any applicable charges are shown before confirmation.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="mt-1 shrink-0 text-[#65ae31]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>

        <article
          id="dth-status"
          className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_30px_rgba(12,61,76,0.06)] sm:p-8"
        >
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
              <ReceiptText size={20} aria-hidden="true" />
            </span>
            <h2 className="text-xl font-extrabold text-[#0C3D4C]">
              Recharge Confirmation &amp; Status
            </h2>
          </div>
          <div className="mt-4 space-y-3">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
              <p className="flex items-center gap-2 text-sm font-extrabold">
                <CheckCircle2 size={16} aria-hidden="true" /> Success
              </p>
              <p className="mt-1 text-xs leading-5 opacity-90">
                Payment confirmed—save the reference ID and check your operator SMS/app for credited
                balance.
              </p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
              <p className="flex items-center gap-2 text-sm font-extrabold">
                <Clock3 size={16} aria-hidden="true" /> Pending
              </p>
              <p className="mt-1 text-xs leading-5 opacity-90">
                Awaiting confirmation between bank and operator. Wait before retrying to avoid
                duplicate debits.
              </p>
            </div>
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-900">
              <p className="flex items-center gap-2 text-sm font-extrabold">
                <XCircle size={16} aria-hidden="true" /> Failed
              </p>
              <p className="mt-1 text-xs leading-5 opacity-90">
                Recharge did not go through. Keep the reference if money left your bank so reversal
                can be tracked.
              </p>
            </div>
          </div>
        </article>
      </section>

      {/* 10. What to Do When DTH Recharge Fails */}
      <section
        id="dth-failed"
        className="scroll-mt-24 rounded-[28px] border border-amber-200 bg-amber-50/60 p-6 sm:p-10"
      >
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-amber-100 text-amber-800">
            <AlertTriangle size={20} aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-amber-800">
              Stay Calm &amp; Follow Status
            </p>
            <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
              What to Do When a DTH Recharge Fails
            </h2>
          </div>
        </div>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Pause Before Retrying", "Do not instantly pay again if money left your account or the status still says Pending."],
            ["Save Every Reference", "Screenshot the order status, amount, date, operator name, and bank debit alert."],
            ["Check Recharge History", "Open your transaction history to see whether the attempt settled to Success or Failed."],
            ["Raise One Clear Query", "Contact support once with your single reference ID instead of submitting duplicate tickets."],
          ].map(([title, desc], idx) => (
            <li key={title} className="rounded-2xl border border-amber-200/80 bg-white p-4">
              <span className="text-xs font-black text-amber-700">ACTION 0{idx + 1}</span>
              <h3 className="mt-1.5 text-sm font-extrabold text-[#0C3D4C]">{title}</h3>
              <p className="mt-1 text-xs leading-5 text-slate-600">{desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 11. Common Problems & Solutions */}
      <section
        id="dth-problems"
        className="scroll-mt-24 overflow-hidden rounded-[28px] border border-[#d7e9ed] bg-white shadow-[0_12px_30px_rgba(12,61,76,0.06)]"
      >
        <div className="border-b border-[#d7e9ed] bg-[#f3f9fb] px-6 py-5 sm:px-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0289ad]">
            Diagnostic Matrix
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-[#0C3D4C]">
            Common DTH Recharge Problems &amp; Their Solutions
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
            <thead className="bg-[#0c3d4c] text-white">
              <tr>
                <th scope="col" className="px-6 py-3.5 font-semibold">Problem</th>
                <th scope="col" className="px-6 py-3.5 font-semibold">Likely Cause</th>
                <th scope="col" className="px-6 py-3.5 font-semibold">What to Do</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e3f0f3]">
              {problemRows.map(([problem, cause, fix]) => (
                <tr key={problem} className="transition-colors duration-200 hover:bg-[#eef8fb]">
                  <th scope="row" className="px-6 py-3.5 font-bold text-[#0C3D4C]">{problem}</th>
                  <td className="px-6 py-3.5 text-slate-600">{cause}</td>
                  <td className="px-6 py-3.5 text-slate-600">{fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 12. Refund & Reversal Information */}
      <section
        id="dth-refunds"
        className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_30px_rgba(12,61,76,0.06)] sm:p-10"
      >
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
            <ShieldCheck size={21} aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0289ad]">
              Reversal Clarity
            </p>
            <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
              DTH Recharge Refund &amp; Reversal Information
            </h2>
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <article className="rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-5">
            <h3 className="text-base font-extrabold text-[#0C3D4C]">Failed-Attempt Debit</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              If money leaves your bank or wallet for a recharge that ends as Failed, any eligible
              reversal is processed back to your original payment source following applicable bank
              and payment-network settlement cycles.
            </p>
          </article>
          <article className="rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-5">
            <h3 className="text-base font-extrabold text-[#0C3D4C]">Pending Resolution</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Pending requests cannot be manually reversed while awaiting operator confirmation.
              Once settled to Failed, eligible reversals initiate automatically; if settled to
              Success, the credit goes to the entered ID.
            </p>
          </article>
          <article className="rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-5">
            <h3 className="text-base font-extrabold text-[#0C3D4C]">Wrong Subscriber ID</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Recharges already credited to a valid subscriber account are generally non-reversible.
              Contact both payment support and the operator immediately with your reference—never
              share OTPs, PINs, or passwords.
            </p>
          </article>
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#d7e9ed] bg-[#f3f9fb] px-5 py-4 text-xs text-slate-600">
          <span className="flex items-center gap-2">
            <LockKeyhole size={15} className="shrink-0 text-[#026381]" aria-hidden="true" />
            Keep your reference ID, date, amount, operator, and partial subscriber details ready for support.
          </span>
          <div className="flex gap-2.5">
            <Link
              href="/refund-policy"
              className="rounded-lg border border-[#cfe5eb] bg-white px-3.5 py-2 font-bold text-[#0C3D4C] hover:border-[#0289ad]"
            >
              Refund Policy
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#026381] px-3.5 py-2 font-bold text-white hover:bg-[#0C3D4C]"
            >
              <Headphones size={13} aria-hidden="true" />
              Contact Support
            </Link>
          </div>
        </div>
      </section>

      {/* 13. Benefits & 14. Subscription Management Tips */}
      <section className="grid gap-6 lg:grid-cols-2">
        <article
          id="dth-benefits"
          className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_30px_rgba(12,61,76,0.06)] sm:p-8"
        >
          <div className="flex items-center gap-2.5">
            <BadgeCheck size={21} className="text-[#0289ad]" aria-hidden="true" />
            <h2 className="text-xl font-extrabold text-[#0C3D4C]">
              Benefits of Online DTH Recharge
            </h2>
          </div>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
            {[
              "24×7 self-service access—no waiting for a local shop to open during weekend matches.",
              "Permanent digital transaction records useful for rented homes or shared family expenses.",
              "Easy remote top-ups for parents' or relatives' television connections in another city.",
              "Clear review step before authorising helps reduce typing errors and retailer miscommunication.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#65ae31]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>

        <article
          id="dth-tips"
          className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_30px_rgba(12,61,76,0.06)] sm:p-8"
        >
          <div className="flex items-center gap-2.5">
            <ListChecks size={21} className="text-[#026381]" aria-hidden="true" />
            <h2 className="text-xl font-extrabold text-[#0C3D4C]">
              Tips for Managing DTH Subscriptions
            </h2>
          </div>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
            {[
              "Audit active à-la-carte and sports add-ons every quarter to remove channels nobody watches.",
              "Top up a couple of days before festivals or major tournaments when traffic can peak.",
              "Keep your set-top box on standby briefly after long trips so activation signals arrive smoothly.",
              "Check whether an operator offers a safe-custody pause before leaving a flat empty for months.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0289ad]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      {/* 15. Frequently Asked Questions */}
      <section
        id="dth-faqs"
        className="scroll-mt-24 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_30px_rgba(12,61,76,0.06)] sm:p-10"
      >
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
            <CircleHelp size={21} aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0289ad]">
              Quick Answers
            </p>
            <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
              DTH Recharge FAQs ({faqs.length})
            </h2>
          </div>
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="rounded-xl border border-[#d9edf2] bg-[#f8fbfc] px-5 py-4 transition-all duration-200 hover:border-[#0289ad]/50 open:border-[#0289ad]/60 open:bg-white open:shadow-sm"
            >
              <summary className="cursor-pointer text-sm font-bold leading-6 text-[#0C3D4C]">
                {faq.question}
              </summary>
              <p className="mt-2 text-sm leading-6 text-slate-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </section>
  );
}
