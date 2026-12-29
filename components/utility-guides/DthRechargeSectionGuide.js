"use client";

import {useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {
 Tv,
 ReceiptText,
 SatelliteDish,
 Search,
 ChevronDown,
 RefreshCw,
 ShieldCheck,
 Layers
} from "lucide-react";

const base="/utility-bills/dth/cinema-real/";

const packs=[
 [
  "equipment",
  "Base pack & NCF",
  "Understand your base subscription",
  "Review the network capacity fee and available free-to-air channels. Free-to-air programming can still be subject to an applicable network capacity fee.",
  "Example digital satellite set-top box"
 ],
 [
  "sports",
  "Broadcaster bouquets",
  "Choose a bundle around your viewing habits",
  "Compare the actual channel list in sports, entertainment, cinema, news, children's or regional bundles before subscribing.",
  "Friends watching sport on television"
 ],
 [
  "channels",
  "Individual channels",
  "Build your own channel selection",
  "Choose available pay channels individually or alongside bundles. Review the monthly price and whether your preferred channels are already included.",
  "Hand operating a television remote"
 ],
 [
  "home-tv",
  "Longer validity",
  "Plan the next renewal",
  "Where available, compare multi-month offers using the full payable amount, included services and expiry date. Check the terms before paying in advance.",
  "Home television and living room"
 ],
];

const faqs=[
 [
  "Where can I find my DTH Subscriber ID?",
  "Look in the operator app, registered account messages or the account-information menu on your set-top box. The exact location varies by provider."
 ],
 [
  "Is a Viewing Card number the same as a Subscriber ID?",
  "Operators use different account identifiers. Enter the identifier requested by the payment form and match it against your registered account."
 ],
 [
  "Can I select individual channels instead of a bundle?",
  "Available channels may be selected individually or in bouquets. Check your operator's current channel catalogue and charges."
 ],
 [
  "Are free-to-air channels always free of all charges?",
  "Free-to-air channels have no individual pay-channel charge, but the operator's applicable network capacity fee may still apply."
 ],
 [
  "What happens when my channel pack expires?",
  "Access depends on the subscribed pack and account balance. Check the operator's expiry and renewal details."
 ],
 [
  "Does a recharge automatically upgrade my pack to HD or 4K?",
  "No. Picture quality also depends on the channel feed, subscription, set-top box, television and compatibility."
 ],
 [
  "Can I recharge an additional TV connection?",
  "Verify whether it has an individual billing identifier or uses the primary account. Follow your operator's multi-TV payment instructions."
 ],
 [
  "Payment succeeded, but why are channels locked?",
  "First verify the credited amount, active pack and account status. Follow the operator's official refresh instructions before contacting its support team."
 ],
 [
  "Why does my television say No Signal?",
  "The issue may relate to weather, satellite reception, selected input or equipment. Follow the provider's troubleshooting guidance; do not climb onto roofs to adjust the dish yourself."
 ],
 [
  "What if I entered the wrong account number or a payment is pending?",
  "Keep the transaction reference and contact payment support promptly. Avoid duplicate payments while status is unclear; reversals are not guaranteed."
 ],
];

function Photo({file,alt,style="",contain=false}){

 return (
  <div className={"relative overflow-hidden "+style}>
   <Image
    src={base+file+".jpg"}
    alt={alt}
    fill
    sizes="(max-width:768px) 90vw, 50vw"
    className={contain?"object-contain bg-white":"object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:scale-[1.035]"}
   />
  </div>
 );
}


export default function DthRechargeSectionGuide(){

 const [selected,setSelected]=useState(0);
 const [monthly,setMonthly]=useState("300");
 const [additional,setAdditional]=useState("0");
 const [months,setMonths]=useState(3);

 const pack=packs[selected];

 const a=Number(monthly);
 const b=Number(additional);

 const valid=
  monthly.trim()!=="" &&
  additional.trim()!=="" &&
  Number.isFinite(a) &&
  Number.isFinite(b) &&
  a>=0 &&
  b>=0 &&
  Number.isFinite((a+b)*months);

 const money=(n)=>n.toLocaleString("en-IN",{
  style:"currency",
  currency:"INR",
  maximumFractionDigits:2
 });

 return <div className="mt-10 space-y-9 sm:space-y-12">

  {/* Cinematic full-width hero */}

  <section className="relative isolate overflow-hidden rounded-[30px] bg-[#123D5A] text-white">

   <Photo
    file="family"
    alt="Family watching television together in a living room"
    style="h-[260px] lg:absolute lg:inset-0 lg:h-full"
   />

   <div
    aria-hidden="true"
    className="absolute inset-0 hidden bg-gradient-to-r from-[#0C3D4C] via-[#123D5A]/80 to-transparent lg:block"
   />

   <div className="relative p-7 sm:p-11 lg:flex lg:min-h-[420px] lg:max-w-[58%] lg:flex-col lg:justify-center">

    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B9E3F4]">
     <Tv size={18}/> Direct-to-home television
    </p>

    <h2 className="mt-4 text-3xl font-black leading-tight sm:text-5xl">
     More of the entertainment you love.
    </h2>

    <p className="mt-5 text-sm leading-7 text-slate-200 sm:text-base">
     Renew your supported DTH connection using your billing identifier.
     Compare channel packs, understand subscription charges and keep your next TV night ready.
    </p>

    <div className="mt-6 flex flex-wrap gap-3">

     <a
      href="#dth-packs"
      className="rounded-xl bg-[#B9E3F4] px-5 py-3 text-sm font-bold text-[#123D5A] hover:bg-[#B9E3F4]"
     >
      Explore channel packs
     </a>

     <Link
      href="/service-payment/recharge-history"
      className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
     >
      <ReceiptText size={16}/> Recharge history
     </Link>

    </div>

   </div>

  </section>

  {/* Interactive photo-based channel pack explorer */}

  <section
   id="dth-packs"
   className="scroll-mt-24 rounded-[28px] border border-[#D7E9ED] bg-[#F3F9FB] p-5 sm:p-9"
  >

   <h2 className="text-2xl font-black text-[#123D5A] sm:text-3xl">
    Choose what belongs on your screen
   </h2>

   <p className="mt-2 text-sm leading-6 text-slate-600">
    Explore four common subscription categories. The exact channels,
    prices and availability depend on your operator.
   </p>

   <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">

    {packs.map((p,i)=>

     <button
      key={p[0]}
      type="button"
      aria-pressed={selected===i}
      aria-controls="dth-pack-panel"
      onClick={()=>setSelected(i)}
      className={"overflow-hidden rounded-2xl border-2 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#026381] "+(selected===i?"border-[#0289AD] bg-[#123D5A] text-white":"border-transparent bg-white text-[#123D5A] hover:border-[#0289AD]")}
     >

      <Photo
       file={p[0]}
       alt={p[4]}
       style="h-[120px] sm:h-[160px]"
       contain={p[0]==="equipment"}
      />

      <span className="block p-3 text-sm font-bold">
       {p[1]}
      </span>

     </button>

    )}

   </div>

   <div
    id="dth-pack-panel"
    aria-live="polite"
    className="mt-5 flex items-start gap-4 rounded-2xl border border-[#D7E9ED] bg-white p-5 sm:p-7"
   >

    <Layers size={24} className="mt-1 shrink-0 text-[#026381]"/>

    <div>

     <h3 className="text-xl font-black text-[#123D5A]">
      {pack[2]}
     </h3>

     <p className="mt-2 text-sm leading-7 text-slate-600">
      {pack[3]}
     </p>

    </div>
   </div>

   <p className="mt-4 text-xs leading-5 text-slate-600">

    Set-top box example: <a href="https://commons.wikimedia.org/wiki/File:Strong_SRT_7806-8531.jpg" target="_blank" rel="noopener noreferrer" className="underline">© Raimond Spekking, Wikimedia Commons</a> / <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer" className="underline">CC BY-SA 4.0</a>.

    Illustrative equipment, not an operator product recommendation.

   </p>

   <a
    href="https://trai.gov.in/sites/default/files/2025-04/FAQ_30042025.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className="mt-3 inline-block text-sm font-bold text-[#026381] underline"
   >
    Read TRAI&apos;s television subscription FAQs
   </a>

  </section>

  {/* Working subscription budget planner */}

  <section className="grid overflow-hidden rounded-[28px] border border-[#D7E9ED] bg-white lg:grid-cols-[1.1fr_0.9fr]">

   <div className="p-6 sm:p-9">

    <h2 className="text-2xl font-black text-[#28515E] sm:text-3xl">
     Plan your television subscription budget
    </h2>

    <p className="mt-3 text-sm leading-7 text-slate-600">
     Enter your own monthly pack amount and any separate recurring fees that are
     not already included. This planner is an estimate, not a current DTH price
     or a payment quotation.
    </p>

    <div className="mt-5 grid gap-4 sm:grid-cols-2">

     <label className="text-sm font-bold text-[#28515E]">
      Monthly pack (₹)

      <input
       type="number"
       min="0"
       step="0.01"
       value={monthly}
       onChange={e=>setMonthly(e.target.value)}
       className="mt-2 block w-full min-w-0 rounded-xl border border-[#C6E0E7] p-3 text-slate-900 font-normal"
      />

     </label>

     <label className="text-sm font-bold text-[#28515E]">
      Other monthly fees (₹)

      <input
       type="number"
       min="0"
       step="0.01"
       value={additional}
       onChange={e=>setAdditional(e.target.value)}
       className="mt-2 block w-full min-w-0 rounded-xl border border-[#C6E0E7] p-3 text-slate-900 font-normal"
      />

     </label>

     <label className="text-sm font-bold text-[#28515E] sm:col-span-2">

      Planning period

      <select
       value={months}
       onChange={e=>setMonths(Number(e.target.value))}
       className="mt-2 block w-full rounded-xl border border-[#C6E0E7] p-3 font-normal text-slate-900"
      >

       {[1,3,6,12].map(m=>
        <option key={m} value={m}>
         {m} {m===1?"month":"months"}
        </option>
       )}

      </select>

     </label>

    </div>

    <button
     type="button"
     onClick={()=>{setMonthly("300");setAdditional("0");setMonths(3);}}
     className="mt-5 text-sm font-bold text-[#28515E] underline"
    >
     Reset example
    </button>

   </div>

   <div
    className="flex flex-col justify-center bg-[#3C6271] p-7 text-white sm:p-10"
    aria-live="polite"
   >

    <p className="text-sm font-bold text-[#EAF7F9]">
     Estimated {months}-month budget
    </p>

    <p className="mt-3 break-words text-4xl font-black sm:text-5xl">
     {valid?money((a+b)*months):"—"}
    </p>

    <div className="mt-6 border-t border-white/30 pt-5 text-sm leading-7 text-[#EAF7F9]">

     {valid
      ? <><p>Monthly total: {money(a+b)}</p><p>Based only on your entered amounts.</p></>
      : "Enter valid non-negative monthly amounts."
     }

    </div>

   </div>

  </section>


  {/* SD, HD and 4K compatibility */}

  <section className="rounded-[28px] bg-[#123D5A] p-6 text-white sm:p-10">

   <h2 className="text-2xl font-black sm:text-3xl">
    Make the most of your television hardware
   </h2>

   <p className="mt-3 text-sm leading-6 text-slate-300">
    A recharge does not automatically change the picture format.
    Check your channel feed, receiver and screen compatibility.
   </p>

   <div className="mt-7 grid gap-4 md:grid-cols-3">

    {[
     [
      "SD",
      "Standard definition",
      "SD-supported television and receiver",
      "Select supported SD channels."
     ],
     [
      "HD",
      "High definition",
      "HD-capable television and compatible HD receiver",
      "Check whether the channel has an HD feed and your pack includes it."
     ],
     [
      "4K",
      "Ultra high definition",
      "Compatible 4K screen, receiver and available 4K programming",
      "Check actual 4K availability with the operator."
     ]
    ].map(([format,title,hardware,check])=>

     <article key={format} className="rounded-2xl border border-white/15 bg-white/[0.07] p-5">

      <p className="text-4xl font-black text-[#B9E3F4]">
       {format}
      </p>

      <h3 className="mt-3 text-lg font-bold">
       {title}
      </h3>

      <p className="mt-4 text-sm leading-6 text-slate-200">
       <strong>Equipment: </strong>{hardware}
      </p>

      <p className="mt-2 text-sm leading-6 text-slate-300">
       {check}
      </p>

     </article>

    )}

   </div>

  </section>

  {/* Account activation and signal troubleshooting */}

  <section className="grid overflow-hidden rounded-[28px] border border-[#C6E0E7] bg-[#EAF7F9] lg:grid-cols-[0.85fr_1.15fr]">

   <Photo
    file="satellite"
    alt="Satellite dish installed on a building"
    style="min-h-[250px]"
   />

   <div className="p-6 sm:p-9">

    <p className="flex items-center gap-2 text-sm font-bold text-[#28515E]">
     <SatelliteDish size={20}/> Account and reception guidance
    </p>

    <h2 className="mt-3 text-2xl font-black text-[#28515E]">
     Recharge completed but the TV is not working?
    </h2>

    <div className="mt-5 divide-y divide-[#C6E0E7]">

     {[
      [
       "Channels locked",
       "Verify the recharge credit, active pack and relevant channel subscription. Follow the operator's official refresh process."
      ],
      [
       "No Signal message",
       "Check the selected TV input and consult the provider if weather or reception issues persist. Never climb onto a roof to adjust equipment yourself."
      ],
      [
       "Payment pending or failed",
       "Review Recharge History, keep the reference number and contact support before retrying a debited transaction."
      ]
     ].map(([h,t])=>

      <div key={h} className="py-4">

       <h3 className="font-black text-[#28515E]">
        {h}
       </h3>

       <p className="mt-1 text-sm leading-6 text-slate-700">
        {t}
       </p>

      </div>

     )}

    </div>

    <Link
     href="/contact"
     className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#3C6271] px-5 py-3 text-sm font-bold text-white hover:bg-[#28515E]"
    >
     <ShieldCheck size={17}/> Contact Support
    </Link>

   </div>

  </section>

  {/* Vertical payment process */}

  <section className="rounded-[28px] border border-[#D7E9ED] bg-[#F3F9FB] p-6 sm:p-9">

   <h2 className="text-2xl font-black text-[#123D5A]">
    Your DTH recharge, step by step
   </h2>

   <ol className="mt-6 space-y-3">

    {[
     [
      SatelliteDish,
      "Select the operator",
      "Choose the currently active DTH provider from the form above."
     ],
     [
      Search,
      "Verify subscriber identifier",
      "Use the number requested by the operator, not a hardware serial number unless specifically requested."
     ],
     [
      Tv,
      "Review the amount",
      "Match the account, payable amount and selected subscription terms."
     ],
     [
      RefreshCw,
      "Confirm & retain the receipt",
      "Complete payment using an available method. Keep the transaction reference and check operator status."
     ]
    ].map(([Icon,h,t],i)=>

     <li key={h} className="flex flex-col gap-3 rounded-xl border border-[#D7E9ED] bg-white p-4 sm:flex-row sm:items-center">

      <div className="flex shrink-0 items-center gap-2 text-[#026381]">

       <span className="grid h-9 w-9 place-items-center rounded-full bg-[#DFF3F7] font-black">
        {i+1}
       </span>

       <Icon size={19}/>

      </div>

      <div>

       <h3 className="font-bold text-[#123D5A]">
        {h}
       </h3>

       <p className="mt-1 text-sm leading-6 text-slate-600">
        {t}
       </p>

      </div>

     </li>

    )}

   </ol>

  </section>

  {/* Footer-adjacent FAQ */}

  <section className="rounded-[28px] border border-[#D7E9ED] bg-[#EFF3ED] p-6 sm:p-10">

   <div className="grid gap-6 lg:grid-cols-[0.65fr_1.35fr]">

    <div>

     <h2 className="text-3xl font-black text-[#123D5A]">
      DTH questions, answered
     </h2>

     <p className="mt-3 text-sm leading-6 text-slate-600">
      Understand television packs, connection details and recharge status.
     </p>

     <Link
      href="/service-payment/recharge-history"
      className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#026381] underline"
     >
      <ReceiptText size={17}/> Check recharge history
     </Link>

    </div>

    <div className="space-y-3">

     {faqs.map(([q,a])=>

      <details
       key={q}
       className="group rounded-xl border border-[#D7E9ED] bg-[#F3F9FB] px-5 py-4 open:bg-white"
      >

       <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold leading-6 text-[#123D5A]">

        {q}

        <ChevronDown
         size={18}
         className="shrink-0 text-[#026381] transition-transform group-open:rotate-180"
        />

       </summary>

       <p className="mt-3 text-sm leading-7 text-slate-600">
        {a}
       </p>

      </details>

     )}

    </div>

   </div>

  </section>

 </div>;

}
