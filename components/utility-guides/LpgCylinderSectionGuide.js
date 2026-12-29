"use client";
import {useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {Flame, CalendarClock, ReceiptText, Truck, ShieldCheck, AlertTriangle, ChevronDown, CheckCircle2} from "lucide-react";

const base="/utility-bills/lpg/refill-real/";

const providers=[
 ["Indane (IndianOil)","Find your LPG account identifier on the latest refill invoice or official Indane account. Match the registered details before booking."],
 ["Bharatgas (BPCL)","Use the account information requested for your Bharatgas connection. Confirm the distributor and consumer details on the fetched record."],
 ["HP Gas (HPCL)","Check the consumer identifier in your HP Gas records and enter the registered details requested by the form."],
];

const bookingStages=[
 ["Request submitted","Note the transaction or booking reference. Check whether the distributor has accepted a refill request."],
 ["Payment recorded","Review payment status separately from refill status. Keep the invoice and reference for reconciliation."],
 ["Delivery scheduled","Follow the distributor's dispatch or delivery information. A payment confirmation does not guarantee a delivery date."],
 ["Cylinder received","Check the delivered cylinder and invoice with the authorised delivery person before acknowledging receipt."],
];

const checklist=[
 "Match the consumer details and refill invoice.",
 "Ask the delivery person to verify the intact seal and correct cylinder weight.",
 "Ask the authorised delivery person to check the cylinder condition and applicable test markings.",
 "Confirm the payable amount and retain the available invoice.",
 "Acknowledge receipt only after satisfactory delivery checks.",
];

const faqs=[
 ["Which LPG providers can I book through this page?","Choose an available provider in the booking form. Listed options include Indane, Bharatgas and HP Gas, subject to current biller and distributor availability."],
 ["Which number do I enter to book a refill?","Use the Consumer ID or other LPG account identifier requested by the form, along with the registered mobile details where required. Check your latest invoice or official provider account."],
 ["Is the LPG refill price the same in every city?","Not necessarily. Prices depend on location, cylinder category and applicable provider terms. Check the actual amount shown before making payment."],
 ["Does a payment confirmation mean my cylinder is already booked?","Not always. Payment and distributor booking statuses can differ. Check the available booking reference and confirm acceptance through the provider."],
 ["Can I book another refill if a previous booking is pending?","Check the existing request first. Contact support or your distributor before repeating a payment or creating another booking."],
 ["What if I have changed my delivery address?","Update your registered address through the LPG provider or distributor using its official procedure before booking a refill."],
 ["Can I use this service to apply for a new LPG connection?","This page is intended for existing supported refill accounts. Follow the provider's official application process for a new connection."],
 ["When should I share a delivery authentication code?","If your provider requires a delivery code, follow its official instructions and share only that delivery code with authorised personnel after satisfactory receipt. Never share banking OTPs or payment PINs."],
 ["Is an LPG subsidy part of the booking payment?","Subsidy eligibility and settlement follow applicable scheme and provider rules. Check the official account for your subsidy status rather than assuming a discount at checkout."],
 ["What happens to the empty cylinder?","Follow your authorised distributor's exchange procedure for your connection and cylinder category. Do not transfer gas between cylinders yourself."],
];

function Photo({file,alt,style="",contain=false}){
 return <div className={"relative overflow-hidden "+style}>
  <Image src={base+file+".jpg"} alt={alt} fill sizes="(max-width:768px) 90vw, 50vw" className={contain?"object-contain":"object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:scale-[1.035]"}/>
 </div>;
}

const field="mt-2 w-full min-w-0 rounded-xl border border-[#D7E9ED] bg-white px-3 py-3 text-base text-[#0C3D4C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0C3D4C]";

const validDays=(v,min,max)=>v.trim()!==""&&Number.isInteger(Number(v))&&Number(v)>=min&&Number(v)<=max;

export default function LpgCylinderSectionGuide(){
 const [cycle,setCycle]=useState("35");
 const [elapsed,setElapsed]=useState("20");
 const [lead,setLead]=useState("4");
 const [stage,setStage]=useState(0);
 const [checked,setChecked]=useState([]);

 const valid=validDays(cycle,1,365)&&validDays(elapsed,0,365)&&validDays(lead,0,365);

 const remaining=Math.max(0,Number(cycle)-Number(elapsed));
 const reviewIn=Math.max(0,remaining-Number(lead));

 return <div className="mt-10 space-y-9 sm:space-y-12">
  <section className="overflow-hidden rounded-[30px] border border-[#D7E9ED] bg-[#F3F9FB]">

   <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">

    <div className="flex flex-col justify-center p-6 sm:p-10">

     <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#026381]">
      <Flame size={18}/> Domestic LPG refill booking
     </p>

     <h2 className="mt-4 text-3xl font-black leading-tight text-[#0C3D4C] sm:text-5xl">
      Keep your kitchen ready for the next meal.
     </h2>

     <p className="mt-4 text-sm leading-7 text-slate-700 sm:text-base">
      Book an eligible refill for your existing Indane, Bharatgas or HP Gas connection. Review your registered account, booking status and delivery details before confirming the next cylinder.
     </p>

     <div className="mt-6 flex flex-wrap gap-3">

      <Link href="/service-payment/bill-history" className="inline-flex items-center gap-2 rounded-xl bg-[#0C3D4C] px-5 py-3 text-sm font-bold text-white hover:bg-[#0C3D4C]">
       <ReceiptText size={16}/> Booking history
      </Link>

      <a href="#lpg-refill-planner" className="rounded-xl bg-[#B9E3F4] px-5 py-3 text-sm font-bold text-[#0C3D4C] hover:bg-[#DFF3F7]">
       Plan next refill
      </a>

     </div>
    </div>

    <Photo file="kitchen" alt="Kitchen with a gas stove" style="min-h-[250px] sm:min-h-[350px] lg:min-h-[420px]"/>

   </div>

   <div className="grid gap-4 border-t border-[#D7E9ED] bg-white p-5 text-center sm:grid-cols-3 sm:p-6">

    <a href="#lpg-provider-guide" className="rounded-xl p-3 text-sm font-extrabold text-[#0C3D4C] hover:bg-[#F3F9FB]">
     Find your provider details
    </a>

    <a href="#lpg-booking-status" className="rounded-xl p-3 text-sm font-extrabold text-[#0C3D4C] hover:bg-[#F3F9FB]">
     Understand booking status
    </a>

    <a href="#lpg-delivery-check" className="rounded-xl p-3 text-sm font-extrabold text-[#0C3D4C] hover:bg-[#F3F9FB]">
     Check cylinder delivery
    </a>

   </div>
  </section>

  <section id="lpg-provider-guide" className="scroll-mt-28 rounded-[28px] border border-[#D7E9ED] bg-white p-5 sm:p-9">

   <h2 className="text-2xl font-black text-[#0C3D4C] sm:text-3xl">
    Identify your existing LPG connection
   </h2>

   <p className="mt-2 text-sm leading-6 text-slate-600">
    Choose the provider registered for your cylinder subscription. Use the account identifier requested by the booking form, not a number from an unrelated connection.
   </p>

   <div className="mt-6 grid gap-6 lg:grid-cols-[0.65fr_1.35fr] lg:items-center">

    <figure className="rounded-2xl bg-[#EAF7F9] p-3">

     <Photo file="cylinder" alt="Photograph of a domestic LPG cylinder in India" style="h-[290px] sm:h-[350px]" contain/>

     <figcaption className="mt-2 text-xs leading-5 text-slate-600">
      Illustrative cylinder photo: <a className="underline" href="https://commons.wikimedia.org/wiki/File:LPG_cylinder_(2013).jpg" target="_blank" rel="noreferrer">Prabhupuducherry</a>, <a className="underline" href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noreferrer">CC BY-SA 3.0</a> (resized for display).
     </figcaption>

    </figure>

    <div className="divide-y divide-[#D7E9ED]">
     {providers.map(([t,d])=>
      <article key={t} className="py-5 first:pt-0 last:pb-0">
       <h3 className="text-xl font-extrabold text-[#0C3D4C]">{t}</h3>
       <p className="mt-2 text-sm leading-7 text-slate-600">{d}</p>
      </article>
     )}
    </div>
   </div>
  </section>

  <section id="lpg-refill-planner" className="scroll-mt-28 rounded-[28px] bg-[#0C3D4C] p-5 text-white sm:p-9">

   <h2 className="flex items-center gap-3 text-2xl font-black sm:text-3xl">
    <CalendarClock size={27} className="shrink-0 text-[#B9E3F4]"/> LPG refill planning calculator
   </h2>

   <p className="mt-2 text-sm leading-6 text-slate-200">
    Use your previous refill experience to estimate when to review the next booking. This is a reminder estimate, not a measurement of gas remaining in the cylinder.
   </p>

   <div className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">

    <div className="grid gap-4 sm:grid-cols-2">

     <label className="text-sm font-bold text-white">
      Typical days one cylinder lasts
      <input type="number" min="1" max="365" step="1" value={cycle} onChange={e=>setCycle(e.target.value)} className={field}/>
     </label>

     <label className="text-sm font-bold text-white">
      Days since current cylinder started
      <input type="number" min="0" max="365" step="1" value={elapsed} onChange={e=>setElapsed(e.target.value)} className={field}/>
     </label>

     <label className="text-sm font-bold text-white">
      Usual delivery lead time (days)
      <input type="number" min="0" max="365" step="1" value={lead} onChange={e=>setLead(e.target.value)} className={field}/>
     </label>

     <button type="button" onClick={()=>{setCycle("35");setElapsed("20");setLead("4");}} className="self-end rounded-xl border border-white/40 px-4 py-3 text-sm font-bold hover:bg-white/10">
      Reset example
     </button>

    </div>

    <div aria-live="polite" className="rounded-2xl bg-[#B9E3F4] p-6 text-[#0C3D4C]">

     <p className="text-sm font-bold">Suggested time to review your next booking</p>

     <p className="mt-3 break-words text-3xl font-black">
      {valid?(reviewIn===0?"Review now":"In "+reviewIn+" days"):"—"}
     </p>

     <p className="mt-3 text-sm leading-6">
      {valid?"Based only on your typical usage period and entered delivery lead time. Check actual distributor availability and any existing request.":"Enter whole days within the displayed limits."}
     </p>

    </div>
   </div>

   <p className="mt-5 text-xs leading-6 text-slate-200">
    The calculator does not book a cylinder, check quantity remaining or detect gas leaks. Actual LPG consumption and delivery timing may vary.
   </p>

  </section>
  <section id="lpg-booking-status" className="scroll-mt-28 rounded-[28px] border border-[#D7E9ED] bg-[#F3F9FB] p-5 sm:p-9">

   <h2 className="text-2xl font-black text-[#0C3D4C] sm:text-3xl">
    From refill request to delivery
   </h2>

   <p className="mt-2 text-sm leading-6 text-slate-600">
    Select a stage to read its meaning. This guide does not retrieve your live booking or delivery status.
   </p>

   <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_1fr] lg:items-stretch">

    <div className="grid gap-2">
     {bookingStages.map(([t],i)=>
      <button key={t} type="button" aria-pressed={stage===i} aria-controls="lpg-stage-details" onClick={()=>setStage(i)} className={"flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0C3D4C] "+(stage===i?"bg-[#0C3D4C] text-white":"border border-[#D7E9ED] bg-white text-[#0C3D4C] hover:bg-[#EAF7F9]")}>

       <span className={"flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-black "+(stage===i?"bg-[#B9E3F4] text-[#0C3D4C]":"bg-[#EAF7F9] text-[#0C3D4C]")}>
        {i+1}
       </span>
       {t}

      </button>
     )}
    </div>

    <div id="lpg-stage-details" aria-live="polite" className="rounded-2xl border border-[#D7E9ED] bg-white p-6">

     <Truck size={27} className="text-[#026381]"/>

     <h3 className="mt-3 text-xl font-extrabold text-[#0C3D4C]">
      {bookingStages[stage][0]}
     </h3>

     <p className="mt-3 text-sm leading-7 text-slate-600">
      {bookingStages[stage][1]}
     </p>

    </div>
   </div>

   <div className="mt-6 grid items-center gap-5 rounded-2xl bg-white p-4 sm:grid-cols-[0.9fr_1.1fr] sm:p-5">

    <Photo file="delivery" alt="Gas cylinders being transported for delivery" style="h-[200px] rounded-xl sm:h-[230px]"/>

    <div>
     <h3 className="text-lg font-extrabold text-[#0C3D4C]">
      If your payment or delivery is pending
     </h3>

     <p className="mt-2 text-sm leading-7 text-slate-600">
      Check booking history and the provider account before making a second payment. For a delayed or incorrect refill, keep the reference and contact the authorised distributor or payment support.
     </p>

     <Link href="/contact" className="mt-4 inline-block rounded-xl border border-[#0C3D4C] px-4 py-3 text-sm font-bold text-[#0C3D4C] hover:bg-[#EAF7F9]">
      Contact support
     </Link>

    </div>
   </div>
  </section>

  <section id="lpg-delivery-check" className="scroll-mt-28 rounded-[28px] border border-[#D7E9ED] bg-white p-5 sm:p-9">

   <div className="flex flex-wrap items-center justify-between gap-3">

    <h2 className="flex items-center gap-3 text-2xl font-black text-[#0C3D4C] sm:text-3xl">
     <ShieldCheck size={27} className="shrink-0 text-[#026381]"/> Cylinder delivery checklist
    </h2>

    <button type="button" onClick={()=>setChecked([])} className="rounded-xl border border-[#0C3D4C] px-4 py-2.5 text-sm font-bold text-[#0C3D4C] hover:bg-[#EAF7F9]">
     Reset checklist
    </button>

   </div>

   <p className="mt-2 text-sm leading-6 text-slate-600">
    Complete these checks with the authorised delivery person. A completed checklist is not a technical safety certification.
   </p>

   <p aria-live="polite" className="mt-5 text-sm font-bold text-[#0C3D4C]">
    {checked.length} of {checklist.length} checks marked
   </p>

   <div role="progressbar" aria-label="Cylinder delivery checklist progress" aria-valuemin={0} aria-valuemax={checklist.length} aria-valuenow={checked.length} className="mt-2 h-3 overflow-hidden rounded-full bg-[#EAF7F9]">

    <div className="h-full rounded-full bg-[#0C3D4C] motion-safe:transition-all" style={{width:checked.length/checklist.length*100+"%"}}/>

   </div>

   <div className="mt-5 grid gap-3 md:grid-cols-2">
    {checklist.map((tip,i)=>
     <label key={tip} className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#D7E9ED] bg-[#F3F9FB] p-4 text-sm leading-6 text-slate-700">

      <input type="checkbox" checked={checked.includes(i)} onChange={e=>{const on=e.target.checked;setChecked(old=>on?[...old,i]:old.filter(n=>n!==i));}} className="mt-1 h-5 w-5 shrink-0 accent-[#0C3D4C]"/>

      <span>{tip}</span>

     </label>
    )}
   </div>

   {checked.length===checklist.length&&
    <p role="status" className="mt-4 flex items-center gap-2 text-sm font-bold text-[#0C3D4C]">
     <CheckCircle2 size={18}/> All checklist items marked.
    </p>
   }
  </section>

  <section className="overflow-hidden rounded-[28px] border border-[#D7E9ED] bg-white">

   <div className="grid sm:grid-cols-[0.8fr_1.2fr]">

    <Photo file="cooking" alt="Person preparing food on a gas stove at home" style="min-h-[230px]"/>

    <div className="p-6 sm:p-8">

     <h2 className="text-2xl font-black text-[#0C3D4C]">Everyday LPG safety</h2>

     <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
      {[
       "Keep the cylinder upright in a ventilated area, away from heat and combustible materials.",
       "Do not leave the stove unattended. Turn off burner controls and the regulator when it is not in use, according to the provider's instructions.",
       "Ask the authorised distributor to inspect or replace damaged equipment. Do not modify the cylinder, hose or regulator yourself.",
      ].map(t=>
       <li key={t} className="flex gap-2">
        <ShieldCheck size={17} className="mt-0.5 shrink-0 text-[#026381]"/>
        {t}
       </li>
      )}
     </ul>

    </div>
   </div>

   <div className="border-t border-amber-200 bg-[#FFF1DC] p-5 sm:p-8">

    <div className="flex items-center gap-3 text-[#753A18]">
     <AlertTriangle size={25} className="shrink-0"/>
     <h3 className="text-xl font-black">If you smell gas or suspect a leak</h3>
    </div>

    <p className="mt-3 text-sm leading-7 text-[#633A22]">
     Avoid flames, electrical switches and phone use in the affected area. If safe, switch off the regulator and open doors and windows. Leave the affected area and call the LPG emergency service from a safe place. Do not attempt to locate a leak with a flame or repair the equipment yourself.
    </p>

    <a href="tel:1906" className="mt-4 inline-block rounded-xl bg-[#753A18] px-5 py-3 text-sm font-bold text-white">
     LPG leakage helpline: 1906
    </a>

    <p className="mt-3 text-xs leading-6 text-[#633A22]">
     Source: <a href="https://www.iocl.com/download/CitizenCharterofLPG21092026.pdf" target="_blank" rel="noreferrer" className="font-bold underline">IndianOil LPG Citizen Charter</a>. Follow the emergency team&apos;s instructions.
    </p>

   </div>
  </section>

  <section className="rounded-[28px] border border-[#D7E9ED] bg-[#EEF4F8] p-5 sm:p-9">

   <h2 className="text-2xl font-black text-[#0C3D4C] sm:text-3xl">
    LPG cylinder booking FAQs
   </h2>

   <div className="mt-5 divide-y divide-[#D7E9ED] rounded-2xl bg-white px-5">

    {faqs.map(([q,a])=>
     <details key={q} className="group py-4">

      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-extrabold text-[#0C3D4C]">
       <span>{q}</span>
       <ChevronDown size={17} className="shrink-0 motion-safe:transition-transform group-open:rotate-180"/>
      </summary>

      <p className="mt-3 text-sm leading-7 text-slate-600">{a}</p>

     </details>
    )}
   </div>
  </section>

 </div>;
}
