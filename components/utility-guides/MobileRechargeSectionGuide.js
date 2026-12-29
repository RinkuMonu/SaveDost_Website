"use client";
import {useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {ArrowRight, CheckCircle2, ChevronDown, Clock3, ReceiptText, Signal, Smartphone, Wifi, XCircle} from "lucide-react";

const base="/utility-bills/mobile/editorial-real/";

const plans=[
 ["calling","Data & calling packs","Daily connectivity","Match the allowance to your everyday calls, messaging and internet usage.",["Compare daily or total data","Check included calls and SMS","Review 5G eligibility and coverage"],"Man making a mobile phone call"],
 ["data","Data add-ons","Extra internet","Check whether additional data works with your existing base plan and when the allowance expires.",["Check base-plan requirements","Review extra data and expiry","Confirm how added data is used"],"People using a smartphone for online content"],
 ["validity","Long-validity packs","Fewer renewals","Compare longer plans with your regular usage and budget.",["Compare full validity","Review monthly equivalent cost","Check expiry of unused data"],"Smartphone and calendar"],
 ["postpaid","Postpaid bill payment","Monthly account","Review the statement issued by your operator instead of choosing a prepaid pack.",["Check billing cycle and due date","Review taxes and additional charges","Match payable amount to your account"],"Person reviewing expenses with a smartphone"],
];

const tips=[
 "Mobile number checked",
 "Active operator and connection type confirmed",
 "Amount, validity and pack benefits reviewed",
 "Transaction reference saved after payment; OTP and UPI PIN kept private"
];

const faqs=[
 ["Which operators can I recharge?","Select an available operator from the form, including Jio, Airtel, Vi and BSNL where supported."],
 ["How do prepaid and postpaid differ?","Prepaid users buy service in advance. Postpaid users pay a statement for their billing cycle."],
 ["Does a data add-on extend validity?","Not necessarily. Read the pack conditions and check if an active base plan is required."],
 ["Can I recharge my ported number?","Where supported, select your current active operator rather than using the old number prefix."],
 ["Why has the recharge amount changed?","Telecom operators set prices, allowances and validity. Review the current pack before paying."],
 ["How long does confirmation take?","Processing depends on operator and payment status. Check Recharge History for updates."],
 ["What if I entered the wrong number?","Contact payment support or your operator promptly with the reference. Reversals are not guaranteed."],
 ["What if the transaction is pending?","Avoid immediately making another payment. Check Recharge History and contact support if the status remains unclear."],
];

function Photo({file,alt,style=""}){
 return (
  <div className={"relative overflow-hidden "+style}>
   <Image
    src={base+file+".jpg"}
    alt={alt}
    fill
    sizes="(max-width: 768px) 90vw, 60vw"
    className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:scale-[1.035]"
   />
  </div>
 );
}

export default function MobileRechargeSectionGuide(){

 const [active,setActive]=useState(0);
 const [daily,setDaily]=useState(1.5);
 const [days,setDays]=useState(28);
 const [checked,setChecked]=useState([]);

 const [file,title,label,desc,points,alt]=plans[active];

 return <div className="mt-10 space-y-9 sm:space-y-12">

  <section className="overflow-hidden rounded-[30px] border border-[#C6E0E7] bg-[#EAF7F9]">

   <div className="grid items-end gap-6 p-6 sm:p-10 lg:grid-cols-2">

    <div>
     <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#026381]">
      <Smartphone size={17}/> Mobile recharge &amp; postpaid bills
     </p>

     <h2 className="mt-3 text-3xl font-black leading-tight text-[#0C3D4C] sm:text-5xl">
      Stay connected on your terms.
     </h2>
    </div>

    <div>
     <p className="text-sm leading-7 text-[#28515E]">
      Find a mobile plan that fits everyday needs. Explore recharge categories,
      understand postpaid bills and review payment details before confirmation.
     </p>

     <div className="mt-4 flex flex-wrap gap-3">

      <a href="#mobile-plan-explorer" className="rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white">
       Compare plan types
      </a>

      <Link href="/service-payment/recharge-history" className="inline-flex items-center gap-2 rounded-xl border border-[#C6E0E7] bg-white px-5 py-3 text-sm font-bold text-[#026381]">
       <ReceiptText size={16}/> Recharge history
      </Link>

     </div>
    </div>
   </div>

   <Photo file="connectivity" alt="Everyday smartphone use" style="h-[250px] sm:h-[340px] lg:h-[390px]"/>

  </section>

  <section className="overflow-hidden rounded-[28px] border border-[#D7E9ED] bg-white">

   <div className="p-6 sm:p-8">

    <h2 className="text-2xl font-black text-[#0C3D4C] sm:text-3xl">
     Prepaid or postpaid: what suits your routine?
    </h2>

    <p className="mt-2 text-sm text-slate-600">
     Compare payment timing, plan choices and recurring expenses.
    </p>

   </div>

   <div className="overflow-x-auto">

    <table className="w-full min-w-[540px] text-left text-sm">

     <thead>
      <tr className="text-[#0C3D4C]">
       <th scope="col" className="bg-[#F3F9FB] p-4">Compare</th>
       <th scope="col" className="bg-[#EAF7F9] p-4">
        <Signal size={18} className="mb-1"/> Prepaid
       </th>
       <th scope="col" className="bg-[#E3F3F6] p-4">
        <ReceiptText size={18} className="mb-1"/> Postpaid
       </th>
      </tr>
     </thead>

     <tbody>
      {[
       ["Payment timing","Before service usage","After billing"],
       ["Main decision","Data, calls, SMS, validity","Invoice amount and billing cycle"],
       ["Budgeting","Choose a pack in advance","Review recurring charges"],
       ["What to check","Expiry and add-ons","Due date and previous balance"]
      ].map(([name,a,b])=>
       <tr key={name} className="border-t border-[#D7E9ED]">
        <th scope="row" className="bg-[#F3F9FB] p-4 font-bold text-[#0C3D4C]">{name}</th>
        <td className="bg-[#F3F9FB] p-4 text-slate-700">{a}</td>
        <td className="bg-[#F3F9FB] p-4 text-slate-700">{b}</td>
       </tr>
      )}
     </tbody>

    </table>
   </div>
  </section>

  <section id="mobile-plan-explorer" className="scroll-mt-24 rounded-[28px] bg-[#EAF7F9] p-5 sm:p-9">

   <h2 className="text-2xl font-black text-[#0C3D4C] sm:text-3xl">
    Find a plan for the way you use your phone
   </h2>

   <div className="mt-6 grid gap-5 lg:grid-cols-[0.72fr_1.28fr]">

    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">

     {plans.map((p,i)=>

      <button
       key={p[0]}
       type="button"
       aria-pressed={active===i}
       aria-controls="mobile-plan-panel"
       onClick={()=>setActive(i)}
       className={"flex items-center justify-between gap-3 rounded-2xl border p-4 text-left font-bold transition-colors "+(active===i?"border-[#026381] bg-[#0C3D4C] text-white":"border-white bg-white text-[#0C3D4C] hover:border-[#B9E3F4]")}
      >
       <span>
        <span className="block text-xs opacity-80">{p[2]}</span>
        {p[1]}
       </span>
       <ArrowRight size={18} className="shrink-0"/>
      </button>

     )}

    </div>

    <article id="mobile-plan-panel" aria-live="polite" className="overflow-hidden rounded-2xl bg-white">

     <Photo key={file} file={file} alt={alt} style="h-[220px] sm:h-[280px]"/>

     <div className="p-6">

      <h3 className="text-xl font-black text-[#0C3D4C]">{title}</h3>

      <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>

      <ul className="mt-4 space-y-2">
       {points.map(p=>
        <li key={p} className="flex gap-2 text-sm leading-6 text-slate-700">
         <CheckCircle2 size={17} className="mt-1 shrink-0 text-[#026381]"/>
         {p}
        </li>
       )}
      </ul>

     </div>
    </article>

   </div>
  </section>

  <section className="grid items-center gap-8 rounded-[28px] bg-[#0C3D4C] p-6 text-white sm:p-10 lg:grid-cols-2">

   <div>

    <p className="flex items-center gap-2 text-sm font-bold text-[#B9E3F4]">
     <Wifi size={18}/> Data usage planner
    </p>

    <h2 className="mt-3 text-3xl font-black">
     Plan around your data needs
    </h2>

    <p className="mt-3 text-sm leading-7 text-[#C6E0E7]">
     Choose a daily usage target and a planning period. This calculator
     helps compare allowances; it is not a live telecom plan.
    </p>

    <label className="mt-6 block text-sm font-bold">

     Daily target: {daily} GB

     <input
      type="range"
      min="0.5"
      max="5"
      step="0.5"
      value={daily}
      onChange={e=>setDaily(Number(e.target.value))}
      className="mt-4 block w-full accent-[#B9E3F4]"
     />

    </label>

    <div className="mt-5 flex flex-wrap gap-2">

     {[28,30,56,84].map(d=>

      <button
       key={d}
       type="button"
       aria-pressed={days===d}
       onClick={()=>setDays(d)}
       className={"rounded-xl border px-4 py-2 text-sm font-bold "+(days===d?"bg-[#DFF3F7] text-[#0C3D4C]":"border-white/30 text-white")}
      >
       {d} days
      </button>

     )}

    </div>
   </div>

   <div aria-live="polite" className="rounded-[24px] bg-[#EAF7F9] p-8 text-[#0C3D4C]">

    <p className="font-bold">Your total data target</p>

    <p className="mt-3 text-5xl font-black tabular-nums">
     {(daily*days).toFixed(1)} GB
    </p>

    <p className="mt-4 text-sm leading-6">
     {daily} GB per day × {days} days. Compare actual plan allowances and validity.
    </p>

    <button
     type="button"
     onClick={()=>{setDaily(1.5);setDays(28);}}
     className="mt-5 text-sm font-bold text-[#026381] underline"
    >
     Reset planner
    </button>

   </div>
  </section>


  <section className="grid overflow-hidden rounded-[28px] border border-[#C6E0E7] bg-[#F3F9FB] md:grid-cols-[0.82fr_1.18fr]">

   <Photo file="operator" alt="Mobile phone and SIM card" style="min-h-[240px]"/>

   <div className="p-7 sm:p-10">

    <h2 className="text-2xl font-black text-[#026381]">
     Changed your network but kept your number?
    </h2>

    <p className="mt-3 text-sm leading-7 text-[#28515E]">
     Mobile Number Portability lets subscribers retain their number when changing
     providers. Confirm the current active operator and applicable telecom circle before recharge.
    </p>

    <a
     href="https://trai.gov.in/faqcategory/mobile-number-portability"
     target="_blank"
     rel="noopener noreferrer"
     className="mt-5 inline-block text-sm font-bold text-[#026381] underline"
    >
     Read TRAI&apos;s mobile number portability guidance
    </a>

   </div>
  </section>

  <section className="rounded-[28px] border border-[#D7E9ED] bg-white p-6 sm:p-9">

   <h2 className="text-2xl font-black text-[#0C3D4C]">
    How to make a mobile recharge
   </h2>

   <ol className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

    {[
     ["Connection type","Select prepaid or postpaid."],
     ["Mobile details","Verify the active operator and number."],
     ["Payment review","Select a pack or verify your bill."],
     ["Receipt","Complete payment and retain its reference."]
    ].map(([h,t],i)=>

     <li key={h} className="border-t-4 border-[#B9E3F4] pt-4">

      <span className="text-2xl font-black text-[#026381]">{i+1}</span>

      <h3 className="mt-2 font-black text-[#0C3D4C]">{h}</h3>

      <p className="mt-1 text-sm leading-6 text-slate-600">{t}</p>

     </li>

    )}

   </ol>
  </section>

  <section className="grid gap-5 lg:grid-cols-2">

   <div className="rounded-[28px] border border-[#D7E9ED] bg-[#EAF5ED] p-6 sm:p-8">

    <h2 className="text-2xl font-black text-[#356A42]">
     Recharge safety checklist
    </h2>

    <p aria-live="polite" className="mt-2 text-sm font-bold text-[#356A42]">
     {checked.length} of {tips.length} checks completed
    </p>

    <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#D7E9ED]">

     <div
      className="h-full rounded-full bg-[#356A42] transition-all"
      style={{width:(checked.length/tips.length*100)+"%"}}
     />

    </div>

    <div className="mt-5 space-y-3">

     {tips.map((tip,i)=>

      <label key={tip} className="flex cursor-pointer items-start gap-3 rounded-xl bg-white p-4 text-sm leading-6 text-[#28515E]">

       <input
        type="checkbox"
        checked={checked.includes(i)}
        onChange={e=>{
         const c=e.target.checked;
         setChecked(old=>c?[...old,i]:old.filter(n=>n!==i));
        }}
        className="mt-1 h-4 w-4 shrink-0 accent-[#356A42]"
       />

       {tip}

      </label>

     )}

    </div>

    <button
     type="button"
     onClick={()=>setChecked([])}
     className="mt-5 text-sm font-bold text-[#356A42] underline"
    >
     Reset checklist
    </button>

   </div>

   <div className="rounded-[28px] border border-[#D7E9ED] bg-white p-6 sm:p-8">

    <h2 className="text-2xl font-black text-[#0C3D4C]">
     Understand your transaction status
    </h2>

    <div className="mt-5 space-y-3">

     {[
      [CheckCircle2,"Successful","Check the updated service status and save the reference.","bg-emerald-50 text-emerald-900"],
      [Clock3,"Pending","Wait for confirmation and avoid duplicate payments.","bg-amber-50 text-amber-900"],
      [XCircle,"Failed","If debited, verify the transaction and contact support.","bg-rose-50 text-rose-900"]
     ].map(([Icon,h,t,c])=>

      <div key={h} className={"flex gap-3 rounded-xl p-4 "+c}>

       <Icon size={20} className="shrink-0"/>

       <div>
        <h3 className="font-bold">{h}</h3>
        <p className="mt-1 text-sm leading-6">{t}</p>
       </div>

      </div>

     )}

    </div>

    <Link href="/service-payment/recharge-history" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#026381]">
     <ReceiptText size={17}/> Recharge history
    </Link>

   </div>
  </section>

  <section className="rounded-[28px] border border-[#C6E0E7] bg-[#EEF4F8] p-6 sm:p-10">

   <h2 className="text-2xl font-black text-[#0C3D4C] sm:text-3xl">
    Mobile recharge questions, answered
   </h2>

   <div className="mt-6 grid items-start gap-3 md:grid-cols-2">

    {faqs.map(([q,a])=>

     <details key={q} className="group rounded-xl border border-[#C6E0E7] bg-[#F3F9FB] px-5 py-4 open:bg-white">

      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-[#0C3D4C]">

       {q}

       <ChevronDown size={18} className="shrink-0 transition-transform group-open:rotate-180"/>

      </summary>

      <p className="mt-3 text-sm leading-7 text-slate-600">{a}</p>

     </details>

    )}

   </div>
  </section>

 </div>;
}
