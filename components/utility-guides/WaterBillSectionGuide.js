"use client";
import {useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {Droplets, Gauge, Waves, ReceiptText, ChevronDown, ShieldCheck, CheckCircle2} from "lucide-react";

const base="/utility-bills/water/fresh-real/";

const charges=[
 ["Water supply","Consumption charges may follow metered usage, assessed usage or another tariff method applicable to the connection."],
 ["Service charges","Fixed or minimum charges may apply independently of the units consumed. Check the provider's current tariff."],
 ["Sewerage charges","The invoice may include collection and treatment of wastewater where applicable."],
 ["Other adjustments","Meter rent, arrears, rebates, credits or late fees may appear separately depending on your water board."],
];

const habits=[
 "Check visible taps, pipes and toilet cisterns for leaks.",
 "Turn off the tap while brushing and resume when rinsing.",
 "Use a suitable bucket for floor and vehicle cleaning.",
 "Run washing machines with an appropriate load and cycle.",
 "Water plants only as needed and avoid unnecessary runoff.",
 "Review water meter readings or billed consumption regularly.",
];

const faqs=[
 ["Where can I locate my water consumer number?","Look on your water bill or official provider account. It may be labelled Consumer ID, K.No., CAN or another account identifier. Use the one requested by the payment form."],
 ["Which water boards can I pay through this page?","Check the provider selector above. It lists available billers, which may include PHED Rajasthan, Delhi Jal Board and Hyderabad Water Board, depending on active availability."],
 ["Is a cubic metre the same as a kilolitre?","Yes. One cubic metre equals one kilolitre, or 1,000 litres. Confirm which unit your meter or invoice uses before comparing readings."],
 ["What if my property has no individual water meter?","Your provider may use an assessed or fixed billing method, or the property may have a shared connection. Check the official invoice and applicable billing arrangement."],
 ["Can an invoice contain an estimated meter reading?","Yes, a provider may use an estimate or assessment when an actual reading is unavailable. Ask the provider how it was calculated and how it will be reconciled."],
 ["Can I pay an overdue water bill online?","This depends on your water board and current bill availability. Check the retrieved amount and any applicable overdue charges before confirming."],
 ["What if no outstanding amount is displayed?","The bill may already have been settled or a new invoice may not yet be available. Cross-check the status with the official provider account."],
 ["Can I use the meter calculator to calculate my exact water bill?","No. It estimates volume and daily usage from your entries. Actual bills may include slabs, fixed fees, sewerage charges and other adjustments."],
 ["What do I do if I paid the wrong water account?","Contact payment support promptly with the transaction reference and submitted account details. Recovery depends on the provider and payment status; reversal is not guaranteed."],
 ["Where can I review a completed payment?","Open Bill History for available transaction details and keep the reference. Review the corresponding provider account if its balance has not been updated."],
];

function Photo({file,alt,style=""}){
 return <div className={"relative overflow-hidden "+style}>
  <Image src={base+file+".jpg"} alt={alt} fill sizes="(max-width:768px) 90vw, 50vw" className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:scale-[1.035]"/>
 </div>;
}

const fmt=n=>n.toLocaleString("en-IN",{maximumFractionDigits:2});

const validNum=(v,max,min=0)=>v.trim()!==""&&Number.isFinite(Number(v))&&Number(v)>=min&&Number(v)<=max;

const field="mt-2 w-full min-w-0 rounded-xl border border-[#D7E9ED] bg-white px-3 py-3 text-base text-[#0C3D4C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0C3D4C]";

export default function WaterBillSectionGuide(){
 const [start,setStart]=useState("120");
 const [end,setEnd]=useState("138");
 const [days,setDays]=useState("30");
 const [previousUsage,setPreviousUsage]=useState("16");
 const [previousDays,setPreviousDays]=useState("28");
 const [checked,setChecked]=useState([]);

 const valid=validNum(start,10000000)&&validNum(end,10000000)&&Number(end)>=Number(start)&&validNum(days,365,1)&&Number.isInteger(Number(days));

 const historicalValid=validNum(previousUsage,10000000)&&validNum(previousDays,365,1)&&Number.isInteger(Number(previousDays));

 const consumption=Number(end)-Number(start);
 const daily=consumption*1000/Number(days);
 const historicalDaily=Number(previousUsage)*1000/Number(previousDays);
 const delta=daily-historicalDaily;

 return <div className="mt-10 space-y-9 sm:space-y-12">
  <section className="overflow-hidden rounded-[30px] border border-[#D7E9ED] bg-[#EAF5ED]">

   <div className="grid gap-6 p-5 sm:p-9 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">

    <div>
     <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0C3D4C]">
      <Droplets size={18}/> Household water bill payments
     </p>

     <h2 className="mt-4 text-3xl font-black leading-tight text-[#0C3D4C] sm:text-5xl">
      Make every drop count.
     </h2>

     <p className="mt-4 text-sm leading-7 text-slate-700 sm:text-base">
      Manage your municipal water account, review billed consumption and pay the correct outstanding amount. Understand how household usage relates to the bill and build a more informed payment routine.
     </p>

     <div className="mt-6 flex flex-wrap gap-3">

      <Link href="/service-payment/bill-history" className="inline-flex items-center gap-2 rounded-xl bg-[#0C3D4C] px-5 py-3 text-sm font-bold text-white hover:bg-[#0C3D4C]">
       <ReceiptText size={16}/> View bill history
      </Link>

      <a href="#water-usage-planner" className="rounded-xl border border-[#0C3D4C] px-5 py-3 text-sm font-bold text-[#0C3D4C] hover:bg-white">
       Calculate water usage
      </a>
     </div>
    </div>

    <div className="relative">
     <Photo file="home-water" alt="Person filling a container with water at a kitchen faucet" style="h-[285px] rounded-[24px] sm:h-[380px] lg:rounded-tl-[80px]"/>

     <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white p-4 shadow-lg sm:right-auto sm:px-6">
      <p className="text-2xl font-black text-[#0C3D4C]">1 kL = 1,000 L</p>
      <p className="mt-1 text-xs text-slate-600">One kilolitre of water equals one cubic metre.</p>
     </div>
    </div>
   </div>

   <nav aria-label="Water bill guide sections" className="grid gap-2 border-t border-[#D7E9ED] bg-[#F3F9FB] p-4 text-center sm:grid-cols-3">

    {[
     ["#water-bill-breakdown","Understand bill charges"],
     ["#water-usage-planner","Monitor consumption"],
     ["#water-conservation","Conservation checklist"]
    ].map(([href,label])=>
     <a key={href} href={href} className="rounded-xl px-3 py-3 text-sm font-bold text-[#0C3D4C] hover:bg-[#EAF5ED]">
      {label}
     </a>
    )}
   </nav>
  </section>

  <section id="water-usage-planner" className="scroll-mt-28 rounded-[28px] border border-[#D7E9ED] bg-white p-5 sm:p-9">

   <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">

    <div>
     <Photo file="meter" alt="Water meters and connected supply pipes" style="h-[235px] rounded-2xl sm:h-[310px]"/>

     <div className="mt-4 rounded-2xl bg-[#EAF7F9] p-5 text-[#28515E]">
      <h3 className="font-extrabold">Reading your meter</h3>
      <p className="mt-2 text-sm leading-6">
       Use readings from the same meter and the same units. Note the reading dates. If the meter was replaced, rolled over or the bill is estimated, ask your water board how usage is calculated.
      </p>
     </div>
    </div>

    <div>
     <h2 className="text-2xl font-black text-[#0C3D4C] sm:text-3xl">
      Water meter consumption calculator
     </h2>

     <p className="mt-2 text-sm leading-6 text-slate-600">
      Enter example or actual readings in kilolitres (kL) or cubic metres (m³). If your readings are in litres, divide them by 1,000 first.
     </p>

     <div className="mt-5 grid gap-4 sm:grid-cols-2">

      <label className="text-sm font-bold text-slate-700">
       Previous reading (kL)
       <input type="number" min="0" max="10000000" step="0.001" value={start} onChange={e=>setStart(e.target.value)} className={field}/>
      </label>

      <label className="text-sm font-bold text-slate-700">
       Current reading (kL)
       <input type="number" min="0" max="10000000" step="0.001" value={end} onChange={e=>setEnd(e.target.value)} className={field}/>
      </label>

      <label className="text-sm font-bold text-slate-700">
       Days between readings
       <input type="number" min="1" max="365" step="1" value={days} onChange={e=>setDays(e.target.value)} className={field}/>
      </label>

      <button type="button" onClick={()=>{setStart("120");setEnd("138");setDays("30");}} className="self-end rounded-xl border border-[#0C3D4C] px-4 py-3 text-sm font-bold text-[#0C3D4C] hover:bg-[#EAF5ED]">
       Reset example
      </button>
     </div>

     <div aria-live="polite" className="mt-5 rounded-2xl bg-[#0C3D4C] p-5 text-white">
      <p className="text-sm text-emerald-100">Water consumed during the period</p>

      <p className="mt-2 break-words text-3xl font-black">
       {valid?fmt(consumption)+" kL":"—"}
      </p>

      <p className="mt-1 text-sm text-emerald-100">
       {valid?fmt(consumption*1000)+" litres":"Enter valid readings with current reading at least equal to previous reading, and 1–365 whole days."}
      </p>
     </div>
    </div>
   </div>

   <div aria-live="polite" className="mt-6 grid gap-3 sm:grid-cols-2">

    <div className="rounded-2xl bg-[#EAF5ED] p-5">
     <p className="text-sm font-bold text-[#0C3D4C]">Average daily consumption</p>
     <p className="mt-2 break-words text-2xl font-black text-[#0C3D4C]">
      {valid?fmt(daily)+" L/day":"—"}
     </p>
    </div>

    <div className="rounded-2xl bg-[#EAF7F9] p-5">
     <p className="text-sm font-bold text-[#28515E]">Projected 30-day usage</p>
     <p className="mt-2 break-words text-2xl font-black text-[#28515E]">
      {valid?fmt(daily*30/1000)+" kL":"—"}
     </p>
    </div>
   </div>

   <p className="mt-4 text-xs leading-6 text-slate-600">
    Planning estimate only: the 30-day projection assumes the same average daily use. Your actual bill and future consumption may differ.
   </p>
  </section>

  <section className="rounded-[28px] bg-[#EAF7F9] p-5 sm:p-9">

   <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-center">

    <div>
     <h2 className="text-2xl font-black text-[#0C3D4C] sm:text-3xl">
      Compare with your previous bill
     </h2>

     <p className="mt-2 text-sm leading-6 text-slate-700">
      Enter the consumption and billing days from your earlier invoice. We compare its daily average with the current readings above, rather than assuming both periods are the same length.
     </p>

     <div className="mt-5 grid gap-3 sm:grid-cols-2">

      <label className="text-sm font-bold text-slate-700">
       Earlier consumption (kL)
       <input type="number" min="0" max="10000000" step="0.001" value={previousUsage} onChange={e=>setPreviousUsage(e.target.value)} className={field}/>
      </label>

      <label className="text-sm font-bold text-slate-700">
       Earlier billing days
       <input type="number" min="1" max="365" step="1" value={previousDays} onChange={e=>setPreviousDays(e.target.value)} className={field}/>
      </label>
     </div>
    </div>

    <div aria-live="polite" className="rounded-2xl bg-white p-5 sm:p-7">

     <div className="grid grid-cols-2 gap-4">
      <div>
       <p className="text-xs font-bold text-slate-600">Previous period</p>
       <p className="mt-2 break-words text-2xl font-black text-[#28515E]">{historicalValid?fmt(historicalDaily):"—"}</p>
       <p className="mt-1 text-xs text-slate-600">litres/day</p>
      </div>

      <div className="border-l border-slate-200 pl-4">
       <p className="text-xs font-bold text-slate-600">Current period</p>
       <p className="mt-2 break-words text-2xl font-black text-[#0C3D4C]">{valid?fmt(daily):"—"}</p>
       <p className="mt-1 text-xs text-slate-600">litres/day</p>
      </div>
     </div>

     <p className="mt-5 rounded-xl bg-[#EAF5ED] p-4 text-sm font-bold leading-6 text-[#0C3D4C]">
      {valid&&historicalValid?(Math.abs(delta)<0.005?"Daily usage is approximately unchanged.":"Current daily consumption is "+fmt(Math.abs(delta))+" litres "+(delta>0?"higher":"lower")+" than the earlier period."):"Enter valid readings and billing periods to compare."}
     </p>
    </div>
   </div>
  </section>
  <section id="water-bill-breakdown" className="scroll-mt-28 overflow-hidden rounded-[28px] border border-[#D7E9ED] bg-[#F3F9FB]">

   <div className="grid lg:grid-cols-[1fr_1.2fr]">

    <div className="flex flex-col bg-[#0C3D4C] text-white">

     <Photo file="supply" alt="Elevated water storage tank" style="h-[240px] sm:h-[300px]"/>

     <div className="flex-1 p-6 sm:p-8">
      <Waves size={27} className="text-emerald-100"/>

      <h2 className="mt-3 text-2xl font-black">Water supply and service charges</h2>

      <p className="mt-3 text-sm leading-7 text-emerald-100">
       Your bill can include more than the water passing through the meter. Review each charge according to your provider and connection category.
      </p>
     </div>
    </div>

    <dl className="divide-y divide-[#D7E9ED] p-5 sm:p-8">

     {charges.map(([t,d])=>
      <div key={t} className="py-5 first:pt-0 last:pb-0">
       <dt className="text-lg font-extrabold text-[#0C3D4C]">{t}</dt>
       <dd className="mt-2 text-sm leading-7 text-slate-600">{d}</dd>
      </div>
     )}
    </dl>
   </div>
  </section>

  <section className="rounded-[28px] border border-slate-200 bg-white p-5 sm:p-9">

   <h2 className="text-2xl font-black text-[#0C3D4C] sm:text-3xl">
    Keep your water account organised
   </h2>

   <div className="mt-6 grid gap-4 sm:grid-cols-2">

    <article className="rounded-2xl border border-[#D7E9ED] bg-[#EAF5ED] p-5">
     <Gauge size={25} className="text-[#0C3D4C]"/>

     <h3 className="mt-3 text-lg font-extrabold text-[#0C3D4C]">Unexpected consumption</h3>

     <p className="mt-2 text-sm leading-7 text-slate-700">
      Review the billing period, actual or estimated meter reading, occupancy and visible leaks. Ask your provider or a qualified plumber about unusual changes instead of assuming the meter or tariff is incorrect.
     </p>
    </article>

    <article className="rounded-2xl border border-[#D7E9ED] bg-[#EAF7F9] p-5">
     <ReceiptText size={25} className="text-[#28515E]"/>

     <h3 className="mt-3 text-lg font-extrabold text-[#0C3D4C]">Multiple properties or connections</h3>

     <p className="mt-2 text-sm leading-7 text-slate-700">
      Maintain separate consumer identifiers and service addresses. Match the fetched bill with the correct property and keep each payment reference separately.
     </p>
    </article>
   </div>

   <div className="mt-6 border-t border-slate-200 pt-5">

    <h3 className="font-extrabold text-[#0C3D4C]">Before paying your water bill</h3>

    <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
     {[
      ["Choose water board","Use the provider for the registered connection."],
      ["Enter account number","Check the Consumer ID, CAN or K.No."],
      ["Review the invoice","Verify the account, outstanding amount and due date."],
      ["Complete and record","Save the available payment confirmation."],
     ].map(([t,d],i)=>
      <li key={t} className="rounded-xl bg-[#F3F9FB] p-4">

       <span className="text-sm font-black text-[#0C3D4C]">Step {i+1}</span>

       <h4 className="mt-2 font-bold text-[#0C3D4C]">{t}</h4>

       <p className="mt-1 text-sm leading-6 text-slate-600">{d}</p>
      </li>
     )}
    </ol>
   </div>
  </section>

  <section id="water-conservation" className="scroll-mt-28 overflow-hidden rounded-[28px] bg-[#0C3D4C] text-white">

   <div className="grid gap-1 sm:grid-cols-2">
    <Photo file="leak" alt="Water droplet falling from a tap" style="h-[190px] sm:h-[265px]"/>
    <Photo file="garden" alt="Watering can pouring water on garden plants" style="h-[190px] sm:h-[265px]"/>
   </div>

   <div className="p-5 sm:p-9">

    <div className="flex flex-wrap items-center justify-between gap-3">
     <h2 className="text-2xl font-black sm:text-3xl">
      Everyday water conservation
     </h2>

     <button type="button" onClick={()=>setChecked([])} className="rounded-xl border border-white/40 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/10">
      Reset checklist
     </button>
    </div>

    <p className="mt-2 text-sm leading-6 text-emerald-100">
     Use these practical checks to reduce avoidable water waste in your household. Tick the habits you have adopted.
    </p>

    <p aria-live="polite" className="mt-5 text-sm font-bold text-emerald-100">
     {checked.length} of {habits.length} habits checked
    </p>

    <div role="progressbar" aria-label="Water conservation checklist progress" aria-valuemin={0} aria-valuemax={habits.length} aria-valuenow={checked.length} className="mt-2 h-3 overflow-hidden rounded-full bg-white/20">

     <div className="h-full rounded-full bg-[#EAF7F9] motion-safe:transition-all" style={{width:checked.length/habits.length*100+"%"}}/>

    </div>

    <div className="mt-5 grid gap-3 md:grid-cols-2">

     {habits.map((tip,i)=>
      <label key={tip} className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/15 bg-white/10 p-4 text-sm leading-6">

       <input type="checkbox" checked={checked.includes(i)} onChange={e=>{const on=e.target.checked;setChecked(old=>on?[...old,i]:old.filter(n=>n!==i));}} className="mt-1 h-5 w-5 shrink-0 accent-[#EAF7F9]"/>

       <span>{tip}</span>
      </label>
     )}
    </div>

    {checked.length===habits.length&&
     <p className="mt-4 flex items-center gap-2 text-sm font-bold text-[#EAF7F9]" role="status">
      <CheckCircle2 size={18}/> All six habits checked.
     </p>
    }
   </div>
  </section>

  <section className="rounded-[28px] border border-[#D7E9ED] bg-[#FFF2EA] p-5 sm:p-9">

   <div className="flex items-center gap-3">
    <ShieldCheck size={26} className="shrink-0 text-[#0C3D4C]"/>

    <h2 className="text-2xl font-black text-[#0C3D4C] sm:text-3xl">
     Frequently asked water bill questions
    </h2>
   </div>

   <div className="mt-6 grid items-start gap-3 md:grid-cols-2">

    {faqs.map(([q,a])=>
     <details key={q} className="group rounded-xl border border-[#D7E9ED] bg-[#F3F9FB] p-4 open:bg-[#EAF5ED]">

      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-extrabold text-[#0C3D4C]">
       <span>{q}</span>
       <ChevronDown size={17} className="shrink-0 motion-safe:transition-transform group-open:rotate-180"/>
      </summary>

      <p className="mt-3 text-sm leading-7 text-slate-600">{a}</p>
     </details>
    )}
   </div>

   <p className="mt-5 text-xs leading-6 text-slate-600">
    For general conservation tips, refer to <a href="https://delhijalboard.delhi.gov.in/jalboard/tips" target="_blank" rel="noreferrer" className="font-bold text-[#0C3D4C] underline">Delhi Jal Board&apos;s water-saving guidance</a>. For billing and tariff queries, consult your own water provider.
   </p>
  </section>

 </div>;
}
