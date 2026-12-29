"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, ArrowLeft, CheckCircle2, ChevronDown,
  ShieldCheck, CalendarDays, FileText, Clock,
  AlertCircle, WalletCards, ClipboardList
} from "lucide-react";

const services = [
  {
    name:"Electricity Bill",
    image:"electricity",
    slug:"electricity",
    color:"#026381",
    light:"#EAF7F9",
    text:"Manage electricity expenses and review your monthly power consumption.",
    details:"Locate the consumer number on your electricity invoice and review energy charges, fixed charges, billing period and due date.",
    required:["Electricity provider","Consumer number","Latest electricity invoice"]
  },
  {
    name:"Water Bill",
    image:"water",
    slug:"water",
    color:"#026381",
    light:"#EAF7F9",
    text:"Review municipal water bills and household connection details.",
    details:"Check your registered water connection and review consumption charges, service charges and outstanding balances before proceeding.",
    required:["Water authority","Consumer ID","Current billing period"]
  },
  {
    name:"Piped Gas",
    image:"gas",
    slug:"piped-gas",
    color:"#026381",
    light:"#EAF7F9",
    text:"Manage recurring piped natural gas bills for your household.",
    details:"Review your PNG account reference, meter usage, billing period and payable amount according to your gas provider.",
    required:["PNG provider","Customer or BP number","Latest gas invoice"]
  },
  {
    name:"LPG Cylinder",
    image:"cylinder",
    slug:"cylinder",
    color:"#026381",
    light:"#EAF7F9",
    text:"Explore LPG refill services and manage booking references.",
    details:"Use the consumer information associated with your LPG connection. Check distributor instructions and confirm refill details.",
    required:["LPG distributor","Registered mobile or consumer ID","Refill reference"]
  },
  {
    name:"Broadband",
    image:"broadband",
    slug:"broadband",
    color:"#026381",
    light:"#EAF7F9",
    text:"Keep track of home internet subscriptions and recurring charges.",
    details:"Review your broadband package, account number, billing cycle and any additional service charges before confirming payment.",
    required:["Internet provider","Subscriber ID","Subscription details"]
  },
  {
    name:"Mobile Recharge",
    image:"mobile",
    slug:"mobile",
    color:"#356A42",
    light:"#EAF5ED",
    text:"Review prepaid recharge plans and postpaid mobile bills.",
    details:"Check your operator, mobile number and applicable plan. Review validity and benefits for prepaid plans or outstanding charges for postpaid bills.",
    required:["Mobile operator","Mobile number","Recharge or bill amount"]
  },
  {
    name:"DTH Recharge",
    image:"dth",
    slug:"dth",
    color:"#026381",
    light:"#EAF7F9",
    text:"Manage television subscriptions and recharge requirements.",
    details:"Confirm the DTH operator and subscriber number. Review your active television package and applicable renewal information.",
    required:["DTH operator","Subscriber ID","Recharge details"]
  },
  {
    name:"OTT Subscription",
    image:"ott",
    slug:"ott",
    color:"#026381",
    light:"#EAF7F9",
    text:"Explore available digital entertainment subscriptions.",
    details:"Review the available subscription plan, validity and redemption conditions. Subscription availability depends on the provider.",
    required:["Subscription provider","Account details where required","Plan validity"]
  },
  {
    name:"FASTag Recharge",
    image:"fastag",
    slug:"fastag",
    color:"#026381",
    light:"#EAF7F9",
    text:"Keep your FASTag account organised before travelling.",
    details:"Confirm your FASTag issuer, vehicle details and account reference. Review the required recharge amount before your next journey.",
    required:["FASTag issuing bank","Vehicle or account number","Recharge amount"]
  },
  {
    name:"Other Bill Payments",
    image:"other",
    href:"/credit-card",
    color:"#28515E",
    light:"#EAF7F9",
    text:"Organise additional recurring payment obligations.",
    details:"Credit card bills, eligible loan repayments and other obligations have different account references and payment requirements. Check the applicable provider instructions.",
    required:["Bill category","Account reference","Provider instructions"]
  }
];

const fields = [
  "Electricity","Water","Gas","Broadband",
  "Mobile Postpaid","DTH","Other Bills"
];

const safety = [
  "Select the correct service provider and bill category.",
  "Verify your consumer number or account reference.",
  "Review the payable amount and billing period.",
  "Check the transaction status before retrying.",
  "Save your available receipt and transaction reference."
];

const questions = [
  ["What details are required for bill payments?",
   "Requirements vary by provider. You may need a consumer number, subscriber ID, account number or registered mobile number."],
  ["Can I manage bills for different properties?",
   "Where supported, enter the registered details of each connection separately. Verify the provider and account information before paying."],
  ["Why is my bill amount different every month?",
   "Changes in consumption, subscription charges, previous balances and other provider charges can affect monthly bills."],
  ["What if my service provider is unavailable?",
   "Check the bill category and provider name. Availability depends on the supported biller directory."],
  ["What should I do if my payment is pending?",
   "Check the latest status and keep your transaction reference before attempting another payment."],
  ["What if money is deducted but the status is unclear?",
   "Review your bank record and transaction status. Contact authorised support before repeating the payment."],
  ["Does the monthly bill calculator make payments?",
   "No. The calculator only estimates your expenses from the amounts you enter. It does not fetch bills or debit funds."],
  ["How can I keep track of my bill payment records?",
   "Retain the biller name, date, amount, account reference and available transaction confirmation."],
  ["Can I share my OTP or payment PIN with support?",
   "No. Never disclose your OTP, payment PIN or password to another person."]
];

const money = value => value.toLocaleString("en-IN", {
  style:"currency",
  currency:"INR",
  maximumFractionDigits:2
});

function Photo({name, alt, className="", priority=false}) {
  return (
    <span className={"relative block overflow-hidden "+className}>
      <Image
        src={"/bill-payments/overview-real/"+name+".jpg"}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 45vw"
        className="object-cover"
      />
    </span>
  );
}

export default function BillPaymentsOverview2026() {
  const [active,setActive] = useState(0);
  const [amounts,setAmounts] = useState({});
  const [checked,setChecked] = useState([]);

  const selected = services[active];

  const total = fields.reduce((sum,field)=>{
    const number = Number(amounts[field] || 0);
    return sum + (Number.isFinite(number) && number >= 0 ? number : 0);
  },0);

  const progress = Math.round(checked.length / safety.length * 100);

  return (
    <div className="bg-[#F3F9FB] px-4 py-8 text-[#0C3D4C] sm:px-7 lg:px-12">
      <div className="mx-auto max-w-[1320px] space-y-9">

        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-[#026381]">
          <ArrowLeft size={16}/> Back to Home
        </Link>

        {/* Hero */}
        <section className="grid overflow-hidden rounded-[30px] bg-[#0C3D4C] text-white shadow-lg lg:grid-cols-2">
          <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-14">
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[#B9E3F4]">
              Everyday Payments
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">
              Manage Your Bills with Confidence
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-200 sm:text-base">
              Organise household expenses, review important account details and explore bill payment services for your everyday needs.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#bill-category-guide" className="inline-flex items-center gap-2 rounded-xl bg-[#B9E3F4] px-5 py-3 text-sm font-bold text-[#0C3D4C] hover:bg-white">
                Explore Bill Services <ArrowRight size={17}/>
              </a>
              <a href="#bill-budget" className="rounded-xl border border-white/40 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">
                Calculate Monthly Bills
              </a>
            </div>
          </div>

          <Photo
            name="hero"
            alt="People reviewing household bills and monthly expenses"
            priority
            className="min-h-[270px] lg:min-h-[460px]"
          />
        </section>

        {/* Service directory */}
        <section id="bill-category-guide" className="scroll-mt-28 rounded-[28px] border border-slate-200 bg-white p-5 sm:p-9">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Explore Bill Payment Services
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Select a service to learn which account details you need before proceeding.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
            {services.map((service,index)=>(
              <button
                key={service.name}
                type="button"
                aria-pressed={active===index}
                aria-controls="bill-category-panel"
                onClick={()=>{
                  setActive(index);
                  document.getElementById("bill-category-panel")
                    ?.scrollIntoView({block:"nearest", behavior:"smooth"});
                }}
                className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border text-left transition motion-safe:hover:-translate-y-1 hover:shadow-lg"
                style={{
                  background:service.light,
                  borderColor:active===index ? service.color : "#D7E9ED"
                }}
              >
                <Photo
                  name={service.image}
                  alt={service.name+" related photograph"}
                  className="aspect-[16/11] w-full"
                />

                <span className="flex flex-1 flex-col p-3 sm:p-4">
                  <span className="text-sm font-extrabold sm:text-base" style={{color:service.color}}>
                    {service.name}
                  </span>

                  <span className="mt-2 text-xs leading-5 text-slate-600">
                    {service.text}
                  </span>

                  <span className="mt-auto flex items-center gap-1 pt-4 text-xs font-bold" style={{color:service.color}}>
                    {active===index ? "Selected" : "View Details"} <ArrowRight size={14}/>
                  </span>
                </span>
              </button>
            ))}
          </div>

          <div
            id="bill-category-panel"
            aria-live="polite"
            className="mt-7 grid scroll-mt-28 gap-6 rounded-2xl border p-6 lg:grid-cols-[1.2fr_1fr]"
            style={{background:selected.light,borderColor:selected.color+"55"}}
          >
            <div>
              <h3 className="text-2xl font-extrabold" style={{color:selected.color}}>
                {selected.name}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-700">{selected.details}</p>
              <Link
                href={selected.href || "/service-payment/"+selected.slug}
                className="mt-5 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white"
                style={{background:selected.color}}
              >
                Open Service <ArrowRight size={16}/>
              </Link>
            </div>

            <div className="rounded-xl bg-white/80 p-5">
              <h4 className="font-bold">Keep These Details Ready</h4>
              <ul className="mt-4 space-y-3">
                {selected.required.map(item=>(
                  <li key={item} className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle2 size={18} className="shrink-0" style={{color:selected.color}}/>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Payment timeline */}
        <section className="grid gap-8 rounded-[28px] border border-emerald-100 bg-[#EAF5ED] p-6 sm:p-10 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <h2 className="text-3xl font-extrabold">
              A Simpler Way to Manage Recurring Bills
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Keep your registered account details ready and review the amount before authorising any payment.
            </p>
            <Link href="/service-payment/bill-history" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-emerald-800">
              View Bill History <ArrowRight size={16}/>
            </Link>
          </div>

          <ol className="space-y-6">
            {[
              ["Choose Your Service","Select the appropriate bill category and provider."],
              ["Review Bill Details","Verify your consumer number, billing period and payable amount."],
              ["Confirm and Save","Use the available payment option and retain the transaction reference."]
            ].map(([title,text],index)=>(
              <li key={title} className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#356A42] text-lg font-bold text-white">
                  {index+1}
                </span>
                <div className="border-b border-emerald-200 pb-5">
                  <h3 className="font-extrabold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Calculator */}
        <section id="bill-budget" className="scroll-mt-28 rounded-[28px] border border-blue-100 bg-[#EAF7F9] p-6 sm:p-10">
          <h2 className="text-3xl font-extrabold">
            Monthly Household Bill Calculator
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Enter your estimated monthly expenses to calculate a combined household bill budget.
          </p>

          <div className="mt-7 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
            <div className="rounded-2xl bg-white p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {fields.map(field=>(
                  <label key={field} className="text-sm font-bold">
                    {field}
                    <div className="mt-2 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3">
                      <span>₹</span>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="0"
                        value={amounts[field] || ""}
                        onChange={event=>{
                          const value=event.target.value;
                          if(value==="" || Number(value)>=0){
                            setAmounts(previous=>({...previous,[field]:value}));
                          }
                        }}
                        className="w-full min-w-0 bg-transparent py-3 font-normal outline-none"
                      />
                    </div>
                  </label>
                ))}
              </div>

              <button type="button" onClick={()=>setAmounts({})}
                className="mt-5 rounded-xl border border-blue-200 px-5 py-3 text-sm font-bold text-blue-800 hover:bg-blue-50">
                Reset Calculator
              </button>
            </div>

            <div className="rounded-2xl bg-[#0C3D4C] p-7 text-white">
              <div className="flex items-center gap-3 text-sm font-bold">
                <WalletCards size={24}/> Estimated Monthly Budget
              </div>

              <p aria-live="polite" className="mt-5 break-words text-4xl font-extrabold">{money(total)}</p>

              <div className="mt-6 space-y-4">
                {fields.filter(field=>Number(amounts[field])>0).map(field=>(
                  <div key={field}>
                    <div className="mb-1 flex justify-between gap-2 text-xs">
                      <span>{field}</span>
                      <span>{money(Number(amounts[field]))}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/20">
                      <div className="h-full rounded-full bg-[#B9E3F4] transition-all"
                        style={{width:total ? Number(amounts[field])/total*100+"%" : "0%"}}/>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-7 border-t border-white/20 pt-4 text-xs leading-6 text-blue-100">
                Planning tool only. No actual bills are fetched or paid.
              </p>
            </div>
          </div>
        </section>

        {/* Original editorial content */}
        <section className="grid overflow-hidden rounded-[28px] border border-amber-100 bg-[#EAF7F9] lg:grid-cols-[.85fr_1.15fr]">
          <Photo
            name="planning"
            alt="Person planning household expenses with a calendar"
            className="min-h-[280px] lg:min-h-[430px]"
          />

          <div className="p-6 sm:p-10">
            <h2 className="text-3xl font-extrabold">
              Build Better Monthly Bill Habits
            </h2>

            <div className="mt-5 divide-y divide-amber-200">
              {[
                [CalendarDays,"Plan Ahead of Due Dates","Maintain a monthly calendar for recurring household expenses."],
                [ClipboardList,"Organise Different Connections","Keep separate account references for your home, office and other properties."],
                [FileText,"Review Your Monthly Invoices","Compare current charges with previous bills to understand changes in expenses."],
                [WalletCards,"Maintain Payment Records","Record the payment date, bill category, amount and available transaction reference."]
              ].map(([Icon,title,text])=>(
                <article key={title} className="flex items-start gap-4 py-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-[#026381]">
                    <Icon size={21}/>
                  </span>
                  <div>
                    <h3 className="font-extrabold">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Payment status */}
        <section className="rounded-[28px] border border-slate-200 bg-white p-6 sm:p-10">
          <h2 className="text-3xl font-extrabold">Understanding Payment Status</h2>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {[
              [CheckCircle2,"Successful","Keep your available confirmation and reference number.","#EAF5ED","#356A42"],
              [Clock,"Pending","Review the latest transaction status before paying again.","#EAF7F9","#026381"],
              [AlertCircle,"Failed or Unclear","Check your account debit status and contact authorised support if necessary.","#EAF7F9","#026381"]
            ].map(([Icon,title,text,bg,color])=>(
              <article key={title} className="rounded-2xl p-6"
                style={{background:bg,borderLeft:"4px solid "+color}}>
                <Icon size={27} style={{color}}/>
                <h3 className="mt-4 text-lg font-bold" style={{color}}>{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Interactive safety checklist */}
        <section className="grid gap-8 rounded-[28px] border border-teal-100 bg-[#EAF7F9] p-6 sm:p-10 lg:grid-cols-2">
          <div>
            <ShieldCheck className="text-teal-700" size={36}/>
            <h2 className="mt-4 text-3xl font-extrabold">Bill Payment Safety Checklist</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Never share your PIN, OTP or password. Review important account and payment information before proceeding.
            </p>

            <div className="mt-6 flex justify-between text-sm font-bold">
              <span>{checked.length} of {safety.length} reviewed</span>
              <span aria-live="polite">{progress}%</span>
            </div>

            <div className="mt-3 h-3 overflow-hidden rounded-full bg-teal-100"
                 role="progressbar" aria-label="Checklist progress"
                 aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
              <div className="h-full rounded-full bg-teal-700 transition-all" style={{width:progress+"%"}}/>
            </div>

            <Link href="/contact" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-800 px-5 py-3 text-sm font-bold text-white">
              Contact Support <ArrowRight size={17}/>
            </Link>
          </div>

          <div className="rounded-2xl bg-white p-6">
            {safety.map((item,index)=>(
              <label key={item} className="flex cursor-pointer items-start gap-3 border-b border-slate-100 py-4 text-sm leading-6">
                <input
                  type="checkbox"
                  checked={checked.includes(index)}
                  onChange={event=>{
                    const value=event.target.checked;
                    setChecked(previous=>value
                      ? [...new Set([...previous,index])]
                      : previous.filter(x=>x!==index));
                  }}
                  className="mt-1 h-5 w-5 shrink-0 accent-teal-700"
                />
                {item}
              </label>
            ))}

            <button onClick={()=>setChecked([])} type="button"
              className="mt-5 rounded-xl border border-teal-200 px-5 py-3 text-sm font-bold text-teal-800 hover:bg-teal-50">
              Reset Checklist
            </button>
          </div>
        </section>

        {/* FAQ near the footer */}
        <section className="grid gap-8 rounded-[28px] border border-slate-200 bg-[#FAF8F2] p-6 sm:p-10 lg:grid-cols-[.7fr_1.3fr]" id="bill-faqs">
          <div>
            <h2 className="text-3xl font-extrabold">Frequently Asked Questions</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Helpful answers about bill payments, account information and transaction management.
            </p>
          </div>

          <div className="space-y-3">
            {questions.map(([question,answer])=>(
              <details key={question} className="group rounded-xl border border-slate-200 bg-[#F3F9FB] p-5 open:border-teal-300 open:bg-teal-50">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold">
                  {question}
                  <ChevronDown size={20} className="shrink-0 text-teal-700 transition-transform group-open:rotate-180"/>
                </summary>
                <p className="mt-4 text-sm leading-7 text-slate-600">{answer}</p>
              </details>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
