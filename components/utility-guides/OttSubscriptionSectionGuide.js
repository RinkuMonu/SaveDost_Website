"use client";
import {useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {ChevronDown,Film,Music,Tv,ReceiptText} from "lucide-react";

const base="/utility-bills/ott/stream-real/";

const categories=[
 ["movies","Movies & web series","Choose a plan with the genres, languages and original programmes you actually want to watch.","Friends watching a movie on a laptop"],
 ["music","Music & podcasts","Check audio quality, offline listening, ads and family account rules before subscribing.","Woman relaxing with headphones"],
 ["sports","Live sports","Confirm that the selected plan includes your tournament or event, and check live streaming availability.","Friends watching a sports programme"],
];

const checks=[
 ["Screen compatibility","Confirm whether your plan supports a phone, tablet, laptop or smart TV. Device support and simultaneous stream limits can differ."],
 ["Picture and sound quality","Choose the resolution and audio features that your device and internet connection can support."],
 ["Downloads and advertisements","Check whether offline viewing, ad-free playback and downloads are included or restricted to certain titles."],
 ["Existing bundles","Review benefits in your mobile or broadband plan before buying another subscription to the same service."],
];

const steps=[
 ["Select your service","Use the available OTT provider in the payment form."],
 ["Check account and amount","Enter the registered identifier and review the selected plan details and validity."],
 ["Confirm and save","Use a displayed payment option and keep the transaction reference."],
 ["Verify access","Open your streaming account and confirm its validity, or follow the official voucher redemption instructions."],
];

const issues=[
 ["Payment pending","Check your transaction status and avoid repeating the payment before the first one is resolved."],
 ["Paid but access missing","Confirm that the correct streaming account was used, check the provider's subscription page and contact support with your reference if necessary."],
 ["Voucher not accepted","Check the supported region, expiry, plan eligibility and exact code. Use the official redemption process; never share codes publicly."],
];

const checklist=[
 "Check the upcoming renewal date in the streaming account.",
 "Review any existing automatic renewal or recurring mandate.",
 "Remove unused subscriptions from your future budget.",
 "Confirm that the plan includes the screens and content you need.",
 "Save the transaction receipt and verify activation.",
];

const faqs=[
 ["Which OTT subscriptions can I purchase on finUnique?","Choose from the providers currently available in the form. Platform and plan availability may change."],
 ["Do OTT plans work on every smart TV?","Not necessarily. Device compatibility and screen limits depend on the platform, plan and TV operating system."],
 ["Can I renew the same profile and keep my watchlist?","Use the same registered streaming account. Watchlist and profile retention depend on the provider's account rules."],
 ["Does an annual plan always cost less?","No. Compare the actual total including any applicable charges and divide it by the number of included months. Consider how long you intend to use the service."],
 ["Can I use a voucher with an existing subscription?","Check the voucher's terms, eligible plan, region and any restrictions on active accounts before purchase."],
 ["Will renewing my plan automatically upgrade it?","Not necessarily. Check the selected plan tier and its benefits. Renewal and upgrade rules depend on the provider."],
 ["Why can I still see advertisements after subscribing?","Some paid plans include ads or have exceptions for live events and certain content. Review the selected plan's terms."],
 ["Can I switch platforms or cancel after payment?","Cancellation and refund eligibility depend on the provider, payment status and purchase terms. Review those terms before paying."],
 ["What payment options can I use?","Use the payment methods shown during checkout. Available options may depend on the biller and transaction."],
 ["Where can I check the payment reference?","Review the receipt or transaction record in your finUnique account. Contact support if you cannot locate the required reference."],
];

function Photo({file,alt,style=""}){
 return <div className={"relative overflow-hidden "+style}>
  <Image src={base+file+".jpg"} alt={alt} fill sizes="(max-width:768px) 90vw, 50vw" className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:scale-[1.03]"/>
 </div>;
}

const field="mt-2 w-full min-w-0 rounded-xl border border-[#D7E9ED] bg-white px-3 py-3 text-base text-[#0C3D4C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#026381]";

const money=n=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:2}).format(n);

const validPrice=v=>v.trim()!==""&&Number.isFinite(Number(v))&&Number(v)>=0&&Number(v)<=1000000;

export default function OttSubscriptionSectionGuide(){
 const [prices,setPrices]=useState(["","",""]);
 const [checked,setChecked]=useState([]);
 const [issue,setIssue]=useState(0);
 const valid=prices.map(validPrice);
 const periods=[1,3,12];
 const monthly=prices.map((p,i)=>valid[i]?Number(p)/periods[i]:null);
 const comparable=monthly.filter(v=>v!==null);
 const best=comparable.length>=2?Math.min(...comparable):null;

 return <div className="mt-10 space-y-9 sm:space-y-12">

  <section className="relative isolate overflow-hidden rounded-[32px] bg-[#0C3D4C] text-white">
   <Image src={base+"hero.jpg"} alt="Cozy movie night at home" fill sizes="(max-width:768px) 100vw, 1200px" className="object-cover"/>
   <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,61,76,.97)_0%,rgba(12,61,76,.90)_42%,rgba(12,61,76,.35)_100%)]"/>
   <div className="relative flex min-h-[400px] max-w-2xl flex-col justify-center p-7 sm:p-12">
    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#DFF3F7]"><Film size={18}/> OTT subscriptions</p>
    <h2 className="mt-4 text-3xl font-black leading-tight sm:text-5xl">Your favourite stories. Your kind of entertainment.</h2>
    <p className="mt-5 max-w-xl text-sm leading-7 text-[#F3F9FB] sm:text-base">Manage eligible video, music and sports subscriptions with finUnique. Choose the right streaming service, check the account details and keep track of your renewal costs.</p>
    <div className="mt-7 flex flex-wrap gap-3">
     <a href="#ott-plan-budget" className="rounded-xl bg-[#DFF3F7] px-5 py-3 text-sm font-bold text-[#0C3D4C] hover:bg-white">Compare plan costs</a>
     <Link href="/service-payment/recharge-history" className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-[#0C3D4C]/60 px-5 py-3 text-sm font-bold text-white hover:bg-[#0C3D4C]"><ReceiptText size={16}/> Payment history</Link>
    </div>
   </div>
  </section>

  <section>
   <h2 className="text-2xl font-black text-[#0C3D4C] sm:text-3xl">Entertainment for every mood</h2>
   <p className="mt-2 text-sm leading-7 text-slate-600">Explore the type of streaming experience you want before choosing from the available providers.</p>
   <div className="mt-5 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
    {categories.map(([file,title,copy,alt],i)=>
     <article key={file} className={"overflow-hidden rounded-[24px] border border-[#D7E9ED] bg-white "+(i===0?"lg:row-span-2":"sm:grid sm:grid-cols-[.9fr_1.1fr]")}>
      <Photo file={file} alt={alt} style={i===0?"h-56 sm:h-72 lg:h-[330px]":"h-44 sm:h-full sm:min-h-[160px]"}/>
      <div className="p-5 sm:p-6">
       <h3 className="flex items-center gap-2 text-xl font-extrabold text-[#0C3D4C]">{i===0?<Film size={21}/>:i===1?<Music size={21}/>:<Tv size={21}/>} {title}</h3>
       <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
      </div>
     </article>
    )}
   </div>
  </section>

  <section className="overflow-hidden rounded-[28px] border border-[#D7E9ED] bg-[#F3F9FB]">
   <div className="grid gap-0 lg:grid-cols-[1.1fr_.9fr]">
    <div className="p-6 sm:p-9">
     <h2 className="text-2xl font-black text-[#0C3D4C] sm:text-3xl">Find a streaming plan that fits your devices</h2>
     <div className="mt-5 grid gap-4 sm:grid-cols-2">
      {checks.map(([title,copy])=><article key={title} className="border-l-2 border-[#0289AD] pl-3">
       <h3 className="font-extrabold text-[#0C3D4C]">{title}</h3>
       <p className="mt-1 text-sm leading-6 text-slate-600">{copy}</p>
      </article>)}
     </div>
    </div>
    <Photo file="devices" alt="Person watching video on a tablet" style="min-h-[260px] lg:min-h-[340px]"/>
   </div>
  </section>

  <section id="ott-plan-budget" className="scroll-mt-28 rounded-[28px] border border-[#D7E9ED] bg-white p-6 sm:p-9">
   <h2 className="text-2xl font-black text-[#0C3D4C] sm:text-3xl">Compare your OTT subscription budget</h2>
   <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">Enter the actual price of comparable plans for the same service and benefits. See each plan&apos;s effective monthly cost and estimated 12-month spending.</p>

   <div className="mt-5 grid gap-4 md:grid-cols-3">
    {["Monthly","Quarterly","Annual"].map((label,i)=>
     <div key={label} className="flex flex-col rounded-2xl border border-[#D7E9ED] bg-[#F3F9FB] p-5">
      <label className="font-bold text-[#0C3D4C]">{label} plan price (₹)
       <input type="number" min="0" max="1000000" step="0.01" inputMode="decimal" value={prices[i]} onChange={e=>setPrices(old=>old.map((v,j)=>j===i?e.target.value:v))} placeholder="Enter plan price" className={field}/>
      </label>
      <p className="mt-4 text-sm text-slate-600">Effective monthly cost</p>
      <p className="mt-1 break-words text-2xl font-black text-[#0C3D4C]">{valid[i]?money(monthly[i]):"—"}</p>
      <p className="mt-3 text-sm text-slate-600">Estimated 12-month spend</p>
      <p className="font-bold text-[#0C3D4C]">{valid[i]?money(monthly[i]*12):"—"}</p>
      {valid[i]&&best!==null&&monthly[i]===best&&<p className="mt-3 rounded-lg bg-[#D7E9ED] p-2 text-xs font-bold text-[#026381]">Lowest entered monthly equivalent</p>}
      {prices[i]!==""&&!valid[i]&&<p className="mt-2 text-xs text-[#026381]">Enter a valid non-negative price up to ₹10,00,000.</p>}
     </div>
    )}
   </div>

   <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
    <p className="max-w-3xl text-xs leading-6 text-slate-600">Planning estimate only, not a live price quote. Assumes continuous renewal at the same price, with no price changes. Compare actual validity, taxes and cancellation conditions separately.</p>
    <button type="button" onClick={()=>setPrices(["","",""])} className="rounded-xl border border-[#D7E9ED] px-4 py-2 text-sm font-bold text-[#026381] hover:bg-[#F3F9FB]">Reset</button>
   </div>
  </section>

  <section className="grid overflow-hidden rounded-[28px] border border-[#D7E9ED] lg:grid-cols-[.95fr_1.05fr]">
   <div className="bg-[#0C3D4C] p-6 text-white sm:p-9">
    <h2 className="text-2xl font-black">How to renew your OTT subscription</h2>
    <ol className="mt-6 space-y-5">
     {steps.map(([title,copy],i)=><li key={title} className="flex gap-4">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#DFF3F7] text-sm font-black text-[#0C3D4C]">{i+1}</span>
      <div>
       <h3 className="font-bold">{title}</h3>
       <p className="mt-1 text-sm leading-6 text-[#F3F9FB]">{copy}</p>
      </div>
     </li>)}
    </ol>
   </div>

   <div className="bg-[#F3F9FB] p-6 sm:p-9">
    <h2 className="text-2xl font-black text-[#0C3D4C]">Direct renewal or voucher?</h2>
    <div className="mt-5 space-y-4">
     <article className="rounded-2xl border border-[#D7E9ED] bg-white p-5">
      <h3 className="font-extrabold text-[#026381]">Direct account renewal</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">Where supported, the subscription is applied to an eligible registered account. Verify the account and renewal status with the provider.</p>
     </article>
     <article className="rounded-2xl border border-[#D7E9ED] bg-white p-5">
      <h3 className="font-extrabold text-[#026381]">Voucher redemption</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">Where a voucher is offered, redeem it through the provider&apos;s official instructions. Check region, expiration date and eligible plans before payment.</p>
     </article>
    </div>
   </div>
  </section>

  <section className="rounded-[28px] border border-[#D7E9ED] bg-[#F3F9FB] p-6 sm:p-9">
   <h2 className="text-2xl font-black text-[#0C3D4C]">Manage recurring subscriptions</h2>

   <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
    <p className="text-sm font-bold text-[#026381]" aria-live="polite">{checked.length} of {checklist.length} completed</p>
    <button type="button" onClick={()=>setChecked([])} className="text-sm font-bold text-[#026381] underline">Reset checklist</button>
   </div>

   <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#D7E9ED]" role="progressbar" aria-label="Checklist progress" aria-valuenow={checked.length} aria-valuemin={0} aria-valuemax={checklist.length}>
    <div className="h-full rounded-full bg-[#026381] motion-safe:transition-all" style={{width:(checked.length/checklist.length*100)+"%"}}/>
   </div>

   <div className="mt-5 grid gap-3 sm:grid-cols-2">
    {checklist.map((task,i)=>
     <label key={task} className="flex cursor-pointer items-start gap-3 rounded-xl bg-white p-4 text-sm leading-6 text-[#0C3D4C]">
      <input type="checkbox" checked={checked.includes(i)} onChange={e=>setChecked(old=>e.target.checked?[...old,i]:old.filter(v=>v!==i))} className="mt-1 h-4 w-4 shrink-0 accent-[#026381]"/>
      {task}
     </label>
    )}
   </div>
  </section>

  <section className="rounded-[28px] border border-[#D7E9ED] bg-[#F3F0F8] p-6 sm:p-9">
   <h2 className="text-2xl font-black text-[#0C3D4C]">Need help with your subscription?</h2>
   <p className="mt-2 text-sm text-slate-600">Choose the issue you are experiencing.</p>

   <div className="mt-5 flex flex-wrap gap-2">
    {issues.map(([title],i)=>
     <button key={title} type="button" aria-pressed={issue===i} onClick={()=>setIssue(i)} className={"rounded-xl px-4 py-3 text-sm font-bold "+(issue===i?"bg-[#0C3D4C] text-white":"bg-[#F3F9FB] text-[#026381] hover:bg-[#D7E9ED]")}>{title}</button>
    )}
   </div>

   <div className="mt-4 rounded-2xl border border-[#D7E9ED] bg-[#F3F9FB] p-5" aria-live="polite">
    <h3 className="font-extrabold text-[#0C3D4C]">{issues[issue][0]}</h3>
    <p className="mt-2 text-sm leading-7 text-slate-600">{issues[issue][1]}</p>
    <Link href="/contact" className="mt-3 inline-block text-sm font-bold text-[#026381] underline">Contact support</Link>
   </div>
  </section>

  <section className="rounded-[28px] border border-[#D7E9ED] bg-white p-6 sm:p-9">
   <h2 className="text-2xl font-black text-[#0C3D4C] sm:text-3xl">Frequently asked questions about OTT subscriptions</h2>

   <div className="mt-5 grid items-start gap-3 md:grid-cols-2">
    {faqs.map(([q,a])=>
     <details key={q} className="group rounded-2xl border border-[#D7E9ED] bg-[#F3F9FB] p-4 open:bg-white">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-[#0C3D4C]">
       <span>{q}</span>
       <ChevronDown size={18} className="shrink-0 text-[#026381] motion-safe:transition-transform group-open:rotate-180"/>
      </summary>
      <p className="mt-3 text-sm leading-7 text-slate-600">{a}</p>
     </details>
    )}
   </div>
  </section>

 </div>;
}
