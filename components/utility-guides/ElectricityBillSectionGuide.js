"use client";
import {useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {Zap, ReceiptText, ChevronDown, CalendarClock, Lightbulb, ShieldCheck, CheckCircle2} from "lucide-react";

const base="/utility-bills/electricity/power-real/";

const appliances=[
 {id:"fan",name:"Ceiling fan",file:"fan",alt:"Ceiling fan in a residential room",watts:"60",hours:"8"},
 {id:"ac",name:"Air conditioner",file:"ac",alt:"Wall-mounted air conditioner",watts:"1200",hours:"4"},
 {id:"washer",name:"Washing machine",file:"washer",alt:"Person loading a washing machine",watts:"500",hours:"0.5"},
];

const charges=[
 ["Metered energy","Units consumed × applicable tariff. Your provider may use different rates for different consumption slabs."],
 ["Fixed or demand charges","Connection-based charges may depend on the sanctioned load, category or recorded demand."],
 ["Duties and adjustments","Electricity duty, power-purchase adjustments, surcharges or applicable rebates can change the total."],
 ["Previous balance","Unpaid charges, credits and payments recorded in earlier cycles can affect the amount currently payable."],
];

const faqs=[
 ["Where can I find my Consumer Number or CA Number?","Look on your electricity bill or provider account. It may also be labelled Service Connection Number, Account Number or IVRS ID. Use the identifier requested by the form."],
 ["What is a prepaid electricity meter?","A prepaid connection uses available account credit for electricity consumption, while a postpaid connection is billed after usage. Follow the recharge or payment method supported by your provider."],
 ["Can I pay bills for more than one property?","Where supported, use the correct provider and consumer identifier for each connection. Review and complete each bill separately."],
 ["Why does the form show no outstanding bill?","The latest bill may already have been paid or may not yet be available. Verify the status directly with your electricity provider."],
 ["Can I pay after the due date?","This depends on the provider's rules and current account status. Check the updated payable amount and applicable late charges before paying."],
 ["What if I entered the wrong consumer number?","Do not confirm the payment if account details do not match. If a payment has already been made, contact payment support promptly with the reference; reversal is not guaranteed."],
 ["My payment succeeded but the bill still appears unpaid. What should I do?","Verify the transaction status and provider account. Keep the payment reference and contact support if the provider has not updated the record. Avoid paying again while it is unresolved."],
 ["Why does my bill mention an estimated reading?","A provider may issue an estimated bill when an actual reading is unavailable. Ask the provider how the estimate was determined and how later readings are reconciled."],
 ["Does a domestic connection use the same tariff as a shop?","Not necessarily. Residential, commercial and other categories may have different tariffs, fixed charges and conditions."],
 ["Where can I review my electricity payment receipt?","Open Bill History and look for the relevant available payment confirmation or transaction reference. The provider's statement can also help reconcile payments."],
];

function Photo({file,alt,style=""}){
 return <div className={"relative overflow-hidden "+style}>
  <Image src={base+file+".jpg"} alt={alt} fill sizes="(max-width:768px) 90vw, 50vw" className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:scale-[1.035]"/>
 </div>;
}

const fmt=n=>n.toLocaleString("en-IN",{maximumFractionDigits:2});
const money=n=>n.toLocaleString("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:2});
const validNum=(value,max,min=0)=>value.trim()!==""&&Number.isFinite(Number(value))&&Number(value)>=min&&Number(value)<=max;

const field="mt-2 w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-base text-[#026381] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#026381]";

export default function ElectricityBillSectionGuide(){
 const [devices,setDevices]=useState(appliances);
 const [days,setDays]=useState("30");
 const [rate,setRate]=useState("7");
 const [previous,setPrevious]=useState("180");
 const [previousDays,setPreviousDays]=useState("30");
 const [current,setCurrent]=useState("210");
 const [currentDays,setCurrentDays]=useState("35");

 const update=(id,key,value)=>setDevices(old=>old.map(d=>d.id===id?{...d,[key]:value}:d));

 const valid=validNum(days,365,1)&&Number.isInteger(Number(days))&&validNum(rate,10000)&&devices.every(d=>validNum(d.watts,50000)&&validNum(d.hours,24));

 const units=d=>Number(d.watts)*Number(d.hours)*Number(days)/1000;
 const total=devices.reduce((sum,d)=>sum+units(d),0);

 const compareValid=validNum(previous,10000000)&&validNum(current,10000000)&&validNum(previousDays,365,1)&&validNum(currentDays,365,1)&&Number.isInteger(Number(previousDays))&&Number.isInteger(Number(currentDays));

 const before=Number(previous)/Number(previousDays);
 const after=Number(current)/Number(currentDays);
 const maxDaily=Math.max(before,after,0.01);

 return <div className="mt-10 space-y-9 sm:space-y-12">
  <section className="overflow-hidden rounded-[30px] bg-[#026381] text-white">
   <div className="p-6 sm:p-10">
    <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr] lg:items-end">
     <div>
      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B9E3F4]">
       <Zap size={18}/> Electricity bill payments
      </p>

      <h2 className="mt-3 max-w-2xl text-3xl font-black leading-tight sm:text-5xl">
       Know what powers your monthly bill.
      </h2>
     </div>

     <div>
      <p className="text-sm leading-7 text-rose-100 sm:text-base">
       Review your registered connection, understand your electricity charges and plan everyday energy use before making your next bill payment.
      </p>

      <Link href="/service-payment/bill-history" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#B9E3F4] px-5 py-3 text-sm font-bold text-[#0C3D4C] hover:bg-[#DFF3F7]">
       <ReceiptText size={16}/> View bill history
      </Link>
     </div>
    </div>

    <div className="mt-7 grid gap-3 sm:grid-cols-[1.65fr_1fr]">
     <Photo file="powered-city" alt="Illuminated residential buildings in India at night" style="h-[215px] rounded-2xl sm:h-[300px]"/>
     <Photo file="meter" alt="Electricity meter mounted on a wall" style="h-[180px] rounded-2xl sm:h-[300px]"/>
    </div>
   </div>

   <div className="flex flex-col items-start justify-between gap-3 bg-[#B9E3F4] px-6 py-4 text-[#0C3D4C] sm:flex-row sm:items-center sm:px-10">
    <p className="text-sm font-bold">Estimate household energy usage before the next billing cycle.</p>
    <a href="#electricity-calculator" className="shrink-0 text-sm font-extrabold underline underline-offset-4">
     Open consumption calculator
    </a>
   </div>
  </section>

  <section id="electricity-bill-anatomy" className="scroll-mt-28 rounded-[28px] border border-[#D7E9ED] bg-[#F3F9FB] p-5 sm:p-9">
   <h2 className="text-2xl font-black text-[#026381] sm:text-3xl">
    Read your electricity bill, line by line
   </h2>

   <p className="mt-2 text-sm leading-6 text-slate-600">
    Understand the details that make up the payable amount. Actual charges depend on your distribution company, connection category and applicable tariff.
   </p>

   <div className="mt-6 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
    <div className="overflow-hidden rounded-2xl bg-[#026381] text-white">
     <Photo file="bill-records" alt="Person reviewing documents with a calculator" style="h-[230px] sm:h-[260px]"/>

     <div className="p-5">
      <h3 className="text-lg font-extrabold text-[#B9E3F4]">1 unit = 1 kWh</h3>
      <p className="mt-2 text-sm leading-6 text-rose-100">
       A 1,000-watt appliance operating continuously for one hour uses one kilowatt-hour of energy.
      </p>
     </div>
    </div>

    <div className="rounded-2xl border border-[#D7E9ED] bg-white p-5 sm:p-6">
     <div className="flex items-center justify-between gap-3 border-b-2 border-dashed border-slate-200 pb-4">
      <h3 className="text-lg font-black text-[#026381]">Common bill components</h3>
      <ReceiptText className="shrink-0 text-[#026381]" size={24}/>
     </div>

     <dl className="divide-y divide-slate-200">
      {charges.map(([t,d])=>
       <div key={t} className="py-4">
        <dt className="font-bold text-[#026381]">{t}</dt>
        <dd className="mt-1 text-sm leading-6 text-slate-600">{d}</dd>
       </div>
      )}
     </dl>
    </div>
   </div>
  </section>

  <section id="electricity-calculator" className="scroll-mt-28 rounded-[28px] border border-slate-200 bg-white p-5 sm:p-9">

   <h2 className="text-2xl font-black text-[#026381] sm:text-3xl">
    Estimate appliance electricity consumption
   </h2>

   <p className="mt-2 text-sm leading-6 text-slate-600">
    The starting values are examples. Enter each appliance&apos;s average operating power and daily usage. Set zero hours for an appliance you do not use.
   </p>

   <div className="mt-5 grid gap-4 sm:grid-cols-2">
    <label className="text-sm font-bold text-slate-700">
     Number of days
     <input type="number" min="1" max="365" step="1" value={days} onChange={e=>setDays(e.target.value)} className={field}/>
    </label>

    <label className="text-sm font-bold text-slate-700">
     Illustrative rate (₹ per kWh)
     <input type="number" min="0" max="10000" step="0.01" value={rate} onChange={e=>setRate(e.target.value)} className={field}/>
    </label>
   </div>

   <div className="mt-6 grid gap-4 md:grid-cols-3">
    {devices.map(d=>
     <article key={d.id} className="overflow-hidden rounded-2xl border border-[#D7E9ED] bg-[#F3F9FB]">

      <Photo file={d.file} alt={d.alt} style="h-[180px] sm:h-[210px]"/>

      <div className="p-4">
       <h3 className="text-lg font-extrabold text-[#026381]">{d.name}</h3>

       <label className="mt-3 block text-sm font-bold text-slate-700">
        Average power (watts)
        <input aria-label={d.name+" average watts"} type="number" min="0" max="50000" step="0.1" value={d.watts} onChange={e=>update(d.id,"watts",e.target.value)} className={field}/>
       </label>

       <label className="mt-3 block text-sm font-bold text-slate-700">
        Daily use (hours)
        <input aria-label={d.name+" daily hours"} type="number" min="0" max="24" step="0.1" value={d.hours} onChange={e=>update(d.id,"hours",e.target.value)} className={field}/>
       </label>

       <p className="mt-4 rounded-xl bg-white p-3 text-sm font-bold text-[#026381]">
        {valid?fmt(units(d))+" kWh in "+days+" days":"Enter valid values"}
       </p>
      </div>
     </article>
    )}
   </div>

   <div aria-live="polite" className="mt-5 grid gap-4 rounded-2xl bg-[#026381] p-5 text-white sm:grid-cols-2 sm:p-7">
    <div>
     <p className="text-sm text-rose-100">Combined estimated usage</p>
     <p className="mt-2 break-words text-3xl font-black text-[#B9E3F4]">{valid?fmt(total)+" kWh":"—"}</p>
    </div>

    <div>
     <p className="text-sm text-rose-100">Illustrative energy charge</p>
     <p className="mt-2 break-words text-3xl font-black text-[#B9E3F4]">{valid?money(total*Number(rate)):"—"}</p>
    </div>

    <p className="text-xs leading-6 text-rose-100 sm:col-span-2">
     {valid?"Estimate only: excludes other appliances, tariff slabs, fixed charges, duties and subsidies. AC and washing-machine consumption can vary with operating mode and load.":"Use non-negative power and rate values, 0–24 hours per day, and whole days from 1 to 365."}
    </p>
   </div>

   <button type="button" onClick={()=>{setDevices(appliances);setDays("30");setRate("7");}} className="mt-4 rounded-xl border border-[#026381] px-4 py-2.5 text-sm font-bold text-[#026381] hover:bg-[#F3F9FB]">
    Reset example
   </button>
  </section>
  <section className="rounded-[28px] border border-slate-200 bg-[#EAF7F9] p-5 sm:p-9">

   <h2 className="text-2xl font-black text-[#026381] sm:text-3xl">Compare two billing cycles</h2>

   <p className="mt-2 text-sm leading-6 text-slate-600">
    Compare daily consumption when billing periods have different lengths. Use the billed units and number of days from each invoice.
   </p>

   <div className="mt-6 grid gap-4 md:grid-cols-2">

    <div className="rounded-2xl border border-slate-200 bg-white p-5">
     <h3 className="font-extrabold text-[#026381]">Previous bill</h3>

     <div className="mt-3 grid grid-cols-2 gap-3">
      <label className="text-sm font-bold text-slate-700">
       Billed units
       <input type="number" min="0" max="10000000" value={previous} onChange={e=>setPrevious(e.target.value)} className={field}/>
      </label>

      <label className="text-sm font-bold text-slate-700">
       Billing days
       <input type="number" min="1" max="365" step="1" value={previousDays} onChange={e=>setPreviousDays(e.target.value)} className={field}/>
      </label>
     </div>
    </div>

    <div className="rounded-2xl border border-[#D7E9ED] bg-white p-5">
     <h3 className="font-extrabold text-[#026381]">Current bill</h3>

     <div className="mt-3 grid grid-cols-2 gap-3">
      <label className="text-sm font-bold text-slate-700">
       Billed units
       <input type="number" min="0" max="10000000" value={current} onChange={e=>setCurrent(e.target.value)} className={field}/>
      </label>

      <label className="text-sm font-bold text-slate-700">
       Billing days
       <input type="number" min="1" max="365" step="1" value={currentDays} onChange={e=>setCurrentDays(e.target.value)} className={field}/>
      </label>
     </div>
    </div>
   </div>

   <div aria-live="polite" className="mt-5 rounded-2xl bg-white p-5">
    {compareValid?<>

     <div className="flex justify-between gap-2 text-sm font-bold text-slate-700">
      <span>Previous daily usage</span>
      <span>{fmt(before)} kWh/day</span>
     </div>

     <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-100">
      <div className="h-full rounded-full bg-slate-500 motion-safe:transition-all" style={{width:before/maxDaily*100+"%"}}/>
     </div>

     <div className="mt-5 flex justify-between gap-2 text-sm font-bold text-[#026381]">
      <span>Current daily usage</span>
      <span>{fmt(after)} kWh/day</span>
     </div>

     <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-100">
      <div className="h-full rounded-full bg-[#026381] motion-safe:transition-all" style={{width:after/maxDaily*100+"%"}}/>
     </div>

     <p className="mt-5 rounded-xl bg-[#F3F9FB] p-4 text-sm font-bold text-[#026381]">
      {Math.abs(after-before)<0.005?"Daily usage is approximately the same in both periods.":(after>before?"Daily usage increased by ":"Daily usage decreased by ")+fmt(Math.abs(after-before))+" kWh per day."} Compare tariff changes and earlier dues separately.
     </p>

    </>:<p className="text-sm text-slate-600">Enter valid billed units and whole billing days from 1 to 365.</p>}
   </div>
  </section>

  <section className="overflow-hidden rounded-[28px] border border-[#D7E9ED] bg-white">

   <div className="bg-[#B9E3F4] p-6 sm:p-8">
    <h2 className="flex items-center gap-3 text-2xl font-black text-[#0C3D4C]">
     <Lightbulb className="shrink-0" size={27}/> Everyday energy-saving habits
    </h2>

    <p className="mt-2 text-sm leading-6 text-[#28515E]">
     Small changes in usage can help manage consumption without relying on an assumed savings percentage.
    </p>
   </div>

   <div className="grid gap-4 p-5 sm:p-8 md:grid-cols-2">
    {[
     ["Lighting","Switch off lighting in empty rooms and compare efficient bulb options for the brightness you need."],
     ["Cooling","Avoid unnecessary AC operation and follow the manufacturer's filter-care instructions."],
     ["Appliance selection","Compare the BEE energy label for similar appliances, including rated consumption and capacity."],
     ["Usage habits","Review your daily consumption and choose suitable appliance cycles for the actual load."],
    ].map(([t,d])=>
     <article key={t} className="flex gap-3 border-l-4 border-[#B9E3F4] py-2 pl-4">
      <CheckCircle2 className="mt-0.5 shrink-0 text-[#026381]" size={20}/>

      <div>
       <h3 className="font-extrabold text-[#026381]">{t}</h3>
       <p className="mt-1 text-sm leading-6 text-slate-600">{d}</p>
      </div>
     </article>
    )}
   </div>
  </section>

  <section className="grid gap-5 rounded-[28px] bg-[#026381] p-6 text-white sm:p-9 lg:grid-cols-[0.8fr_1.2fr]">

   <div>
    <CalendarClock size={28} className="text-[#B9E3F4]"/>

    <h2 className="mt-3 text-2xl font-black sm:text-3xl">
     From bill details to payment records
    </h2>

    <p className="mt-3 text-sm leading-7 text-rose-100">
     Keep track of the due date and verify the amount on the current bill before confirming.
    </p>

    <Link href="/service-payment/bill-history" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#B9E3F4] px-5 py-3 text-sm font-bold text-[#0C3D4C] hover:bg-[#DFF3F7]">
     <ReceiptText size={16}/> Bill history
    </Link>
   </div>

   <ol className="space-y-3">
    {[
     ["Select state and board","Choose the electricity distribution company for your connection."],
     ["Enter account details","Use the registered consumer identifier from your invoice."],
     ["Verify the fetched bill","Match the customer or account details, payable amount and due date."],
     ["Retain the confirmation","After paying, check the available transaction status and save the reference."],
    ].map(([t,d],i)=>
     <li key={t} className="flex gap-3 rounded-xl border border-white/15 bg-white/10 p-4">

      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#B9E3F4] font-black text-[#0C3D4C]">{i+1}</span>

      <div>
       <h3 className="font-bold">{t}</h3>
       <p className="mt-1 text-sm leading-6 text-rose-100">{d}</p>
      </div>
     </li>
    )}
   </ol>
  </section>

  <section className="rounded-[28px] border border-[#D7E9ED] bg-[#FFF2EA] p-5 sm:p-9">

   <div className="flex items-center gap-3">
    <ShieldCheck className="shrink-0 text-[#026381]" size={26}/>
    <h2 className="text-2xl font-black text-[#026381] sm:text-3xl">Electricity bill FAQs</h2>
   </div>

   <div className="mt-6 grid items-start gap-3 md:grid-cols-2">
    {faqs.map(([q,a])=>
     <details key={q} className="group rounded-xl border border-[#D7E9ED] bg-[#F3F9FB] p-4 open:bg-white">

      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-extrabold text-[#026381]">
       <span>{q}</span>
       <ChevronDown size={17} className="shrink-0 motion-safe:transition-transform group-open:rotate-180"/>
      </summary>

      <p className="mt-3 text-sm leading-7 text-slate-600">{a}</p>
     </details>
    )}
   </div>

   <p className="mt-5 text-xs leading-6 text-slate-600">
    Learn more about appliance energy labels from the <a href="https://udit.beeindia.gov.in/standards-labeling/" target="_blank" rel="noreferrer" className="font-bold text-[#026381] underline">Bureau of Energy Efficiency</a>. For tariff and billing questions, contact your electricity provider.
   </p>
  </section>

 </div>;
}
