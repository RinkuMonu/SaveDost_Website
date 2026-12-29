"use client";
import {useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {CarFront, ReceiptText, ChevronDown, CheckCircle2, ShieldCheck, AlertTriangle, Clock3} from "lucide-react";

const base="/utility-bills/fastag/journey-real/";

const states=[
 ["Active","Your tag is ready when the issuer confirms it is active and the usable balance covers the applicable toll.","border-blue-200 bg-blue-50 text-[#123D5A]"],
 ["Low balance","Top up the linked account, then check that the credit has reached your available balance before travel.","border-amber-200 bg-amber-50 text-amber-900"],
 ["Blocked or inactive","Ask your issuer about the restriction, account verification or replacement. Recharging alone may not restore access.","border-rose-200 bg-rose-50 text-rose-900"],
];

const steps=[
 ["Read the tag","At equipped toll plazas, an RFID reader identifies the tag attached to the vehicle."],
 ["Validate the account","The toll system checks the tag information and applicable account status."],
 ["Apply the tariff","The charge follows the applicable plaza tariff and registered vehicle class."],
 ["Record the debit","For accepted transactions, the toll is charged to the linked account. Review the issuer's notification or statement."],
];

const checklist=[
 "Match the vehicle registration number with the issuer's record.",
 "Confirm your existing FASTag issuer and current tag status.",
 "Review the current toll estimates for your planned journey.",
 "Verify the usable balance after any recent recharge.",
 "Keep the tag securely attached according to issuer instructions.",
 "Save the recharge reference and issuer support details.",
];

const faqs=[
 ["Where can I find my FASTag account identifier?","Check the issuing bank's app, welcome message or account statement. Enter the registration number or other identifier requested by the recharge form."],
 ["Can I recharge a FASTag issued by another bank?","Choose the actual FASTag issuer in the supported provider list. The payment account and FASTag issuer do not necessarily have to be the same bank."],
 ["Is the security deposit available for toll payments?","Check your issuer's terms. A separate security deposit should not be counted as spendable toll balance unless the issuer explicitly shows it as available."],
 ["Are toll rates identical for cars and commercial vehicles?","No. Applicable charges depend on the plaza, registered vehicle category and tariff rules."],
 ["Does one FASTag work on two vehicles?","No. Keep the tag linked to its registered vehicle. Follow your issuer's process if the vehicle or tag needs replacement."],
 ["Can I buy a return journey or monthly pass?","Check the relevant toll operator or official highway portal for applicable pass eligibility, prices and validity. A normal recharge does not itself purchase a pass."],
 ["What if my recharge went to the wrong registration number?","Contact payment support promptly with the reference and submitted details. Recovery depends on the transaction and issuer; a reversal is not guaranteed."],
 ["What should I do if the tag sticker is damaged?","Contact your issuer for its replacement procedure. Do not transfer a sticker from another vehicle."],
 ["Can I check tolls after completing my journey?","Yes. Review the issuer statement for the recorded deductions, plaza details and references. Keep your own trip records for comparison."],
 ["Is the journey calculator an official toll quote?","No. It uses the amounts you enter for planning only. Actual tariffs, discounts, passes, account limits and issuer conditions can differ."],
];

function Photo({file,alt,style=""}){
 return <div className={"relative overflow-hidden "+style}>
  <Image src={base+file+".jpg"} alt={alt} fill sizes="(max-width:768px) 90vw, 55vw" className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:scale-[1.035]"/>
 </div>;
}

const money=n=>n.toLocaleString("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:2});

const inputClass="mt-2 w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3 py-3 text-base text-[#123D5A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#123D5A]";

export default function FastagRechargeSectionGuide(){
 const [oneWay,setOneWay]=useState("350");
 const [balance,setBalance]=useState("200");
 const [reserve,setReserve]=useState("100");
 const [returnTrip,setReturnTrip]=useState(false);
 const [status,setStatus]=useState(0);
 const [checked,setChecked]=useState([]);

 const values=[oneWay,balance,reserve];
 const valid=values.every(v=>v.trim()!==""&&Number.isFinite(Number(v))&&Number(v)>=0&&Number(v)<=10000000);
 const estimated=Number(oneWay)*(returnTrip?2:1);
 const needed=Math.max(0,estimated+Number(reserve)-Number(balance));
 const percentage=checked.length/checklist.length*100;

 return <div className="mt-10 space-y-9 sm:space-y-12">
  <section className="overflow-hidden rounded-[30px] bg-[#123D5A] text-white">
   <Photo file="expressway" alt="Vehicles travelling on an Indian highway" style="h-[230px] sm:h-[340px] lg:h-[400px]"/>

   <div className="grid gap-6 p-6 sm:p-9 lg:grid-cols-[1.6fr_1fr] lg:items-center">
    <div>
     <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B9E3F4]">
      <CarFront size={18}/> FASTag recharge &amp; toll payments
     </p>

     <h2 className="mt-3 text-3xl font-black leading-tight sm:text-5xl">
      Get road-ready before you leave.
     </h2>

     <p className="mt-4 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
      Recharge an existing FASTag with the correct vehicle and issuer details. Plan your toll expenses, verify the credited balance and prepare for your next highway journey.
     </p>
    </div>

    <div className="rounded-2xl bg-[#B9E3F4] p-5 text-[#0C3D4C]">
     <h3 className="text-lg font-extrabold">Plan your next drive</h3>
     <p className="mt-2 text-sm leading-6">Estimate how much to add to your available balance.</p>

     <a href="#fastag-planner" className="mt-4 block rounded-xl bg-[#123D5A] px-4 py-3 text-center text-sm font-bold text-white hover:bg-[#0C3D4C]">
      Open journey planner
     </a>

     <Link href="/service-payment/recharge-history" className="mt-3 flex items-center justify-center gap-2 text-sm font-bold underline">
      <ReceiptText size={16}/> View recharge history
     </Link>
    </div>
   </div>
  </section>

  <section id="fastag-planner" className="scroll-mt-24 rounded-[28px] border border-[#D7E9ED] bg-[#EAF5ED] p-5 sm:p-9">
   <h2 className="text-2xl font-black text-[#123D5A] sm:text-3xl">Journey budget &amp; top-up planner</h2>
   <p className="mt-2 text-sm leading-6 text-slate-600">Enter your own estimated toll expenses and usable balance. No payment is initiated here.</p>

   <div className="mt-6 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
    <div className="grid gap-4 sm:grid-cols-2">

     <label className="text-sm font-bold text-slate-700">
      Estimated one-way tolls (₹)
      <input type="number" min="0" max="10000000" step="0.01" value={oneWay} onChange={e=>setOneWay(e.target.value)} className={inputClass}/>
     </label>

     <label className="text-sm font-bold text-slate-700">
      Available FASTag balance (₹)
      <input type="number" min="0" max="10000000" step="0.01" value={balance} onChange={e=>setBalance(e.target.value)} className={inputClass}/>
     </label>

     <label className="text-sm font-bold text-slate-700">
      Extra amount to keep (₹)
      <input type="number" min="0" max="10000000" step="0.01" value={reserve} onChange={e=>setReserve(e.target.value)} className={inputClass}/>
     </label>

     <label className="flex items-center gap-3 text-sm font-bold text-slate-700">
      <input type="checkbox" checked={returnTrip} onChange={e=>setReturnTrip(e.target.checked)} className="h-5 w-5 accent-[#123D5A]"/>
      Include an estimated return trip
     </label>

     <p className="text-xs leading-5 text-slate-600 sm:col-span-2">
      Return-trip estimate assumes the same toll amount in both directions. Check current tariffs, vehicle class and applicable passes separately.
     </p>
    </div>

    <div aria-live="polite" className="rounded-2xl bg-[#123D5A] p-6 text-white">
     <p className="text-sm text-blue-100">Estimated additional recharge</p>
     <p className="mt-2 break-words text-3xl font-black text-[#B9E3F4] sm:text-4xl">{valid?money(needed):"—"}</p>

     {valid?<div className="mt-5 space-y-3 border-t border-white/20 pt-4 text-sm">
      <div className="flex justify-between gap-3"><span>Estimated tolls</span><strong>{money(estimated)}</strong></div>
      <div className="flex justify-between gap-3"><span>Extra reserve</span><strong>{money(Number(reserve))}</strong></div>
      <div className="flex justify-between gap-3"><span>Available balance</span><strong>{money(Number(balance))}</strong></div>
     </div>:<p className="mt-4 text-sm">Enter valid non-negative amounts up to ₹1 crore.</p>}
    </div>
   </div>
  </section>

  <section className="grid gap-7 rounded-[28px] border border-slate-200 bg-white p-5 sm:p-9 lg:grid-cols-[0.9fr_1.1fr]">
   <Photo file="toll-process" alt="Highway toll plaza and entry lanes" style="min-h-[230px] rounded-2xl lg:min-h-full"/>

   <div>
    <h2 className="text-2xl font-black text-[#123D5A] sm:text-3xl">
     What happens at an electronic toll?
    </h2>

    <ol className="mt-6 space-y-0">
     {steps.map(([title,desc],i)=>
      <li key={title} className="relative flex gap-4 pb-5 last:pb-0">
       <div aria-hidden="true" className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#B9E3F4] font-black text-[#123D5A]">{i+1}</div>
       {i<steps.length-1&&<div aria-hidden="true" className="absolute left-[17px] top-9 h-full border-l-2 border-dashed border-slate-300"/>}

       <div className="pb-1">
        <h3 className="font-bold text-[#123D5A]">{title}</h3>
        <p className="mt-1 text-sm leading-6 text-slate-600">{desc}</p>
       </div>
      </li>
     )}
    </ol>
   </div>
  </section>

  <section id="fastag-status-check" className="scroll-mt-24 rounded-[28px] bg-[#EAF7F9] p-5 sm:p-9">
   <h2 className="text-2xl font-black text-[#123D5A]">Understand your tag status</h2>
   <p className="mt-2 text-sm leading-6 text-slate-600">Choose a status below for guidance. This is not a live account lookup.</p>

   <div className="mt-5 grid gap-4 md:grid-cols-[0.8fr_1.2fr]">
    <div className="space-y-2">
     {states.map(([label],i)=>
      <button type="button" key={label} aria-pressed={status===i} aria-controls="fastag-state" onClick={()=>setStatus(i)} className={"block w-full rounded-xl px-4 py-3 text-left text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#123D5A] "+(status===i?"bg-[#123D5A] text-white":"bg-white text-[#123D5A] hover:bg-blue-100")}>{label}</button>
     )}
    </div>

    <div id="fastag-state" aria-live="polite" className={"rounded-2xl border p-6 "+states[status][2]}>
     <h3 className="text-xl font-extrabold">{states[status][0]}</h3>
     <p className="mt-3 text-sm leading-7">{states[status][1]}</p>
     <p className="mt-4 text-xs font-bold">Confirm through your issuing bank before departure.</p>
    </div>
   </div>
  </section>
  <section className="overflow-hidden rounded-[28px] border border-slate-200 bg-white">

   <div className="grid gap-1 sm:grid-cols-[1.3fr_1fr]">
    <Photo file="vehicle" alt="SUV parked outdoors in India" style="h-[210px] sm:h-[280px]"/>
    <Photo file="windscreen" alt="Close-up of a car windscreen" style="h-[180px] sm:h-[280px]"/>
   </div>

   <div className="p-6 sm:p-9">
    <h2 className="text-2xl font-black text-[#123D5A]">Match the vehicle, issuer and tag</h2>

    <div className="mt-5 grid gap-5 md:grid-cols-3">
     {[
      ["Registration","Use the registration number recorded for the existing FASTag; check letters and digits against your registration certificate."],
      ["Issuer","Identify the actual issuing bank from its app, statement or original tag information. Select that issuer in the recharge form."],
      ["Windscreen","Keep one active tag for the registered vehicle and follow the issuer's fitting instructions. Do not peel and reuse another vehicle's sticker."],
     ].map(([t,d])=>
      <article key={t} className="border-t-4 border-[#B9E3F4] pt-3">
       <h3 className="font-extrabold text-[#123D5A]">{t}</h3>
       <p className="mt-2 text-sm leading-6 text-slate-600">{d}</p>
      </article>
     )}
    </div>
   </div>
  </section>

  <section className="rounded-[28px] border border-slate-200 bg-[#FAF8F2] p-5 sm:p-9">
   <h2 className="text-2xl font-black text-[#123D5A]">Recharge and toll transaction support</h2>

   <div className="mt-5 divide-y divide-slate-200">
    {[
     [CheckCircle2,"Payment successful","Confirm that the issuer account reflects the credit. Save the recharge ID and compare it with your statement."],
     [Clock3,"Recharge pending or failed","Check the final status in recharge history. If money was debited, preserve the reference and contact support before retrying."],
     [AlertTriangle,"Unexpected or duplicate toll charge","Note the plaza, vehicle class, time, amount and transaction references. Raise a dispute with your issuer and retain the acknowledgement."],
    ].map(([Icon,t,d])=>
     <article key={t} className="flex gap-4 py-5">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF7F9] text-[#123D5A]">
       <Icon size={21}/>
      </span>
      <div>
       <h3 className="font-extrabold text-[#123D5A]">{t}</h3>
       <p className="mt-1 text-sm leading-6 text-slate-600">{d}</p>
      </div>
     </article>
    )}
   </div>

   <Link href="/contact" className="inline-block rounded-xl bg-[#123D5A] px-5 py-3 text-sm font-bold text-white hover:bg-[#0C3D4C]">
    Contact support
   </Link>
  </section>

  <section className="grid overflow-hidden rounded-[28px] bg-[#EAF5ED] sm:grid-cols-[0.75fr_1.25fr]">
   <Photo file="keys" alt="Hand holding vehicle keys" style="min-h-[210px]"/>

   <div className="p-6 sm:p-9">
    <h2 className="text-2xl font-black text-[#123D5A]">
     Selling or replacing your vehicle?
    </h2>

    <p className="mt-3 text-sm leading-7 text-slate-700">
     Contact your issuer to close the old FASTag before handing over the vehicle. Follow its process for remaining balance, deposit settlement and tag removal. For a replacement windscreen or damaged tag, request the issuer&apos;s instructions rather than transferring a sticker.
    </p>
   </div>
  </section>

  <section className="rounded-[28px] bg-[#123D5A] p-5 text-white sm:p-9">
   <div className="flex flex-wrap items-center justify-between gap-3">
    <h2 className="flex items-center gap-2 text-2xl font-black">
     <ShieldCheck className="shrink-0" size={25}/> Before you leave
    </h2>

    <button type="button" onClick={()=>setChecked([])} className="rounded-lg border border-white/40 px-4 py-2 text-sm font-bold hover:bg-white/10">
     Reset checklist
    </button>
   </div>

   <p aria-live="polite" className="mt-3 text-sm text-blue-100">
    {checked.length} of {checklist.length} checks completed
   </p>

   <div role="progressbar" aria-label="Travel checklist progress" aria-valuemin={0} aria-valuemax={checklist.length} aria-valuenow={checked.length} className="mt-2 h-2 overflow-hidden rounded-full bg-white/20">
    <div className="h-full rounded-full bg-[#B9E3F4] motion-safe:transition-all" style={{width:percentage+"%"}}/>
   </div>

   <div className="mt-5 grid gap-3 md:grid-cols-2">
    {checklist.map((item,i)=>
     <label key={item} className="flex cursor-pointer items-start gap-3 rounded-xl bg-white/10 p-4 text-sm leading-6">
      <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-[#B9E3F4]" checked={checked.includes(i)} onChange={e=>setChecked(old=>e.target.checked?[...old,i]:old.filter(n=>n!==i))}/>
      {item}
     </label>
    )}
   </div>

   <p className="mt-4 text-xs text-blue-100">
    Complete these checks while safely parked. Never operate the payment app while driving.
   </p>
  </section>

  <section className="rounded-[28px] border border-slate-200 bg-white p-5 sm:p-9">
   <h2 className="text-2xl font-black text-[#123D5A] sm:text-3xl">FASTag recharge FAQs</h2>

   <div className="mt-5 divide-y divide-slate-200">
    {faqs.map(([q,a])=>
     <details key={q} className="group py-4">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-bold text-[#123D5A]">
       <span>{q}</span>
       <ChevronDown size={18} className="shrink-0 motion-safe:transition-transform group-open:rotate-180"/>
      </summary>
      <p className="mt-3 text-sm leading-7 text-slate-600">{a}</p>
     </details>
    )}
   </div>

   <p className="mt-4 text-xs leading-6 text-slate-600">
    For issuer and account-specific rules, refer to the <a href="https://ihmcl.co.in/fastag-user" target="_blank" rel="noreferrer" className="font-bold text-[#123D5A] underline">official IHMCL FASTag guidance</a>.
   </p>
  </section>
 </div>;
}
