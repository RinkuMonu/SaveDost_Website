"use client";

import {useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {ArrowRight,ChevronDown,Gift,ShieldCheck} from "lucide-react";

const base="/gift-cards/celebration-real/";

const categories=[
 ["shopping","Shopping & fashion","Let recipients choose apparel, accessories and eligible products from a favourite retailer.","Shopping bags and fashion retail"],
 ["dining","Food & dining","Treat someone to a meal, a takeaway or a shared dining experience.","Friends sharing a meal at a restaurant"],
 ["travel","Travel & experiences","Plan a thoughtful contribution toward eligible travel bookings or experiences.","Travellers with luggage at an airport"],
 ["cinema","Entertainment","Discover eligible movie, event and digital entertainment vouchers.","Cinema entertainment and popcorn"],
 ["groceries","Everyday essentials","Give practical choice through supported grocery and household shopping vouchers.","Grocery shopping basket with produce"],
];

const brands=["Amazon Pay","Flipkart","Myntra","Swiggy","Zomato","BookMyShow","MakeMyTrip","Nykaa","BigBasket","Uber","Croma","Domino's"];

const occasions=[
 ["Birthdays & milestones","Choose a favourite brand or an everyday category based on the recipient's interests."],
 ["Festivals & weddings","Give recipients the flexibility to select something useful for their celebration."],
 ["Thank-you gifts","Choose an appropriate denomination and a category the recipient can actually use."],
 ["Housewarming & graduation","Consider essentials, home shopping or experiences that suit their next chapter."],
];

const steps=[
 ["Choose a card","Check the available catalog and issuer restrictions."],
 ["Choose a value","Review eligible denominations, quantity and total cost."],
 ["Review and pay","Confirm the order and use the available payment methods."],
 ["Share or redeem","After issuance, use the official redemption instructions and keep codes private."],
];

const faqs=[
 ["How do digital gift cards work?","A gift card carries a specified prepaid value for eligible purchases, subject to the issuing brand or bank's terms."],
 ["Which gift card brands are available?","The examples on this page show possible gifting categories. Check the current catalog or contact the team to confirm available brands and denominations."],
 ["How will I receive my voucher?","Check the order confirmation and available delivery instructions. Completed orders may appear in My vouchers when purchased through the account."],
 ["Can I send more than one gift card?","Review the currently allowed quantities and order limits at checkout. For larger team orders, contact the corporate gifting team."],
 ["Can I use a gift card for any purchase?","Acceptance depends on the issuer, region, merchant and product restrictions. Check eligible categories and redemption channels before buying."],
 ["Can I use the remaining balance later?","Some issuers allow partial redemption, while others require single use. Confirm balance and expiry rules in the voucher terms."],
 ["Can I cancel or refund an issued gift card?","Review issuer terms and applicable rules before purchasing. Cancellation, return and refund eligibility may be restricted after issuance."],
 ["What payment methods and fees apply?","Check the payment methods, voucher price and any applicable charges or discounts displayed before confirming your order."],
 ["What if a voucher code does not work?","Check the expiry, correct merchant, account eligibility and exact code. Retain the order reference and contact support if the issue continues."],
 ["Can finUnique help with corporate gifting?","Contact the team with the intended purpose, recipient count, budget and preferred brands to discuss available bulk or business options."],
];

const money=n=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:2}).format(n);

const field="mt-2 w-full min-w-0 rounded-xl border border-[#D7E9ED] bg-white px-4 py-3 text-base text-[#0C3D4C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#026381]";

function Photo({file,alt,style="",priority=false}){
 return <div className={"relative overflow-hidden "+style}>
  <Image src={base+file+".jpg"} alt={alt} fill priority={priority} sizes="(max-width:768px) 95vw, 50vw" className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:scale-[1.035]"/>
 </div>;
}

export default function GiftCardsPublicOverview({resourceLinks=[]}){
 const [occasion,setOccasion]=useState(0);
 const [count,setCount]=useState("");
 const [value,setValue]=useState("");

 const validCount=count.trim()!==""&&Number.isInteger(Number(count))&&Number(count)>=1&&Number(count)<=10000;
 const validValue=value.trim()!==""&&Number.isFinite(Number(value))&&Number(value)>0&&Number(value)<=1000000;
 const valid=validCount&&validValue;

 return <div className="bg-[#F3F9FB] text-[#0C3D4C]">

  <section className="overflow-hidden bg-[#026381] text-white">
   <div className="mx-auto grid max-w-7xl items-center gap-7 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-12">
    <div className="py-3">
     <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E3F3F6]"><Gift size={18}/> finUnique gift cards</p>

     <h1 className="mt-5 text-4xl font-black leading-[1.1] tracking-tight sm:text-6xl">A thoughtful gift. Endless ways to enjoy it.</h1>

     <p className="mt-5 max-w-xl text-base leading-8 text-[#EAF7F9]">Make a birthday, festival, team milestone or everyday thank-you special with eligible digital gift cards. Choose a value that fits your budget and let the recipient select what matters to them.</p>

     <div className="mt-7 flex flex-wrap gap-3">
      <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-[#DFF3F7] px-5 py-3.5 text-sm font-bold text-[#0C3D4C] hover:bg-white">Enquire about gift cards <ArrowRight size={16}/></Link>
      <a href="#gift-card-categories" className="rounded-xl border border-white/45 px-5 py-3.5 text-sm font-bold text-white hover:bg-white/10">Explore gift types</a>
     </div>
    </div>

    <div className="rounded-[32px] bg-[#DFF3F7] p-3 sm:p-4">
     <Photo file="hero" alt="Elegantly wrapped present and greeting card" style="aspect-[5/4] rounded-[24px]" priority/>
    </div>
   </div>
  </section>

  <div className="mx-auto max-w-7xl space-y-12 px-5 py-10 sm:space-y-16 sm:px-8 sm:py-16">

   <section id="gift-card-categories" className="scroll-mt-24">
    <h2 className="text-3xl font-black sm:text-4xl">Find a gift for their favourite things</h2>
    <p className="mt-2 max-w-3xl text-sm leading-7 text-[#28515E]">Explore different ways to gift. Actual brands, card values and redemption options depend on the available catalog and issuer terms.</p>

    <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
     {categories.map(([file,title,desc,alt],i)=>
      <article key={file} className={"overflow-hidden rounded-[24px] border border-[#D7E9ED] bg-white "+(i<2?"lg:col-span-3":"lg:col-span-2")}>
       <Photo file={file} alt={alt} style={i<2?"h-56 sm:h-64":"h-48"}/>
       <div className="p-5 sm:p-6">
        <h3 className="text-xl font-extrabold">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-[#28515E]">{desc}</p>
       </div>
      </article>
     )}
    </div>
   </section>

   <section className="rounded-[28px] border border-[#D7E9ED] bg-white p-6 sm:p-9">
    <h2 className="text-2xl font-black">Explore popular brand categories</h2>
    <p className="mt-2 text-sm leading-7 text-[#28515E]">Examples from shopping, dining, travel and entertainment. Confirm current brand availability before placing an order.</p>

    <ul className="mt-5 flex flex-wrap gap-3">
     {brands.map(brand=><li key={brand} className="rounded-full border border-[#D7E9ED] bg-[#F3F9FB] px-4 py-2.5 text-sm font-bold text-[#026381]">{brand}</li>)}
    </ul>

    <Link href="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#026381] underline">Request current brand list <ArrowRight size={15}/></Link>
   </section>

   <section className="grid overflow-hidden rounded-[30px] border border-[#D7E9ED] bg-[#DFF3F7] lg:grid-cols-[.9fr_1.1fr]">

    <Photo file="occasion" alt="Family celebrating a birthday with gifts" style="min-h-[270px] lg:min-h-[400px]"/>

    <div className="flex flex-col justify-center p-6 sm:p-10">
     <h2 className="text-3xl font-black">Make the occasion personal</h2>
     <p className="mt-3 text-sm leading-7 text-[#28515E]">Choose an occasion to explore a gifting suggestion.</p>

     <div className="mt-5 grid gap-2 sm:grid-cols-2">
      {occasions.map(([title],i)=><button key={title} type="button" onClick={()=>setOccasion(i)} aria-pressed={occasion===i} className={"rounded-xl px-4 py-3 text-left text-sm font-bold "+(occasion===i?"bg-[#026381] text-white":"bg-white text-[#0C3D4C] hover:bg-[#F3F9FB]")}>{title}</button>)}
     </div>

     <div aria-live="polite" className="mt-4 rounded-2xl bg-[#F3F9FB] p-5">
      <h3 className="font-extrabold">{occasions[occasion][0]}</h3>
      <p className="mt-2 text-sm leading-7 text-[#28515E]">{occasions[occasion][1]}</p>
     </div>
    </div>
   </section>

   <section className="grid overflow-hidden rounded-[30px] bg-[#0C3D4C] text-white lg:grid-cols-[1.15fr_.85fr]">
    <div className="p-6 sm:p-10">
     <h2 className="text-3xl font-black sm:text-4xl">Gifting that recognises great work</h2>

     <p className="mt-4 text-sm leading-7 text-[#E3F3F6] sm:text-base">Plan employee recognition, partner incentives and customer appreciation campaigns around a clear gifting budget. Discuss available brand selections, distribution options and order requirements with our team.</p>

     <div className="mt-6 grid gap-4 sm:grid-cols-2">
      {[
       ["Employee recognition","Celebrate achievements, work anniversaries and performance milestones."],
       ["Customer loyalty","Plan meaningful appreciation or campaign rewards."],
       ["Partner incentives","Choose rewards suitable for dealer and channel programmes."],
       ["Bulk gifting & integrations","Discuss fulfilment, reporting and any available integration options before launching."]
      ].map(([title,desc])=><article key={title} className="border-l-2 border-[#B9E3F4] pl-4">
       <h3 className="font-extrabold text-[#E3F3F6]">{title}</h3>
       <p className="mt-1 text-sm leading-6 text-[#EAF7F9]">{desc}</p>
      </article>)}
     </div>

     <Link href="/contact" className="mt-7 inline-flex w-fit items-center gap-2 rounded-xl bg-[#DFF3F7] px-5 py-3 text-sm font-bold text-[#0C3D4C] hover:bg-white">Talk to the corporate gifting team <ArrowRight size={16}/></Link>
    </div>

    <Photo file="corporate" alt="Colleagues exchanging a gift in the office" style="min-h-[280px] lg:min-h-[420px]"/>
   </section>

   <section id="gift-budget" className="scroll-mt-24 rounded-[28px] border border-[#D7E9ED] bg-white p-6 sm:p-9">
    <h2 className="text-3xl font-black">Plan your gifting budget</h2>

    <p className="mt-2 text-sm leading-7 text-[#28515E]">Estimate the face-value cost for a personal celebration or team reward before making an enquiry.</p>

    <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_1fr_1.1fr]">
     <label className="text-sm font-bold">Number of recipients
      <input type="number" min="1" max="10000" step="1" inputMode="numeric" placeholder="e.g. 20" value={count} className={field} onChange={e=>setCount(e.target.value)}/>
      {count!==""&&!validCount&&<span className="mt-2 block text-xs text-[#026381]">Enter a whole number from 1 to 10,000.</span>}
     </label>

     <label className="text-sm font-bold">Gift value per recipient (₹)
      <input type="number" min="0.01" max="1000000" step="0.01" inputMode="decimal" placeholder="e.g. 500" value={value} className={field} onChange={e=>setValue(e.target.value)}/>
      {value!==""&&!validValue&&<span className="mt-2 block text-xs text-[#026381]">Enter a positive value up to ₹10,00,000.</span>}
     </label>

     <div aria-live="polite" className="rounded-2xl bg-[#026381] p-5 text-white">
      <p className="text-sm font-semibold text-[#E3F3F6]">Estimated voucher value</p>
      <p className="mt-2 break-words text-3xl font-black">{valid?money(Number(count)*Number(value)):"—"}</p>
     </div>
    </div>

    <p className="mt-4 text-xs leading-6 text-[#28515E]">Estimate only. Not a checkout or a quotation. Available denominations, order limits, discounts and charges must be confirmed separately.</p>

    <button type="button" onClick={()=>{setCount("");setValue("");}} className="mt-4 rounded-xl border border-[#D7E9ED] px-4 py-2 text-sm font-bold text-[#026381] hover:bg-[#F3F9FB]">Reset calculator</button>
   </section>

   <section id="how-it-works" className="scroll-mt-24">
    <h2 className="text-3xl font-black">From selecting to redeeming</h2>

    <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
     {steps.map(([title,desc],i)=><article key={title} className="rounded-2xl border border-[#D7E9ED] bg-white p-5">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#026381] font-bold text-white">{i+1}</span>
      <h3 className="mt-4 font-extrabold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[#28515E]">{desc}</p>
     </article>)}
    </div>
   </section>

   <section className="grid overflow-hidden rounded-[28px] border border-[#D7E9ED] bg-white lg:grid-cols-[.8fr_1.2fr]">

    <Photo file="voucher" alt="Gift card or voucher arranged for gifting" style="min-h-[240px] lg:min-h-[330px]"/>

    <div className="p-6 sm:p-9">
     <h2 className="text-2xl font-black sm:text-3xl">Choose the right kind of gift card</h2>

     <div className="mt-5 grid gap-4 sm:grid-cols-2">
      <article className="rounded-2xl bg-[#F3F9FB] p-5">
       <h3 className="text-lg font-extrabold">Brand gift card</h3>
       <p className="mt-2 text-sm leading-6 text-[#28515E]">A tailored gift for a specific brand or merchant. Verify where it can be used, exclusions and expiry conditions.</p>
      </article>

      <article className="rounded-2xl bg-[#DFF3F7] p-5">
       <h3 className="text-lg font-extrabold">Bank prepaid card</h3>
       <p className="mt-2 text-sm leading-6 text-[#28515E]">May support a wider range of eligible merchants, depending on issuing bank and card-network rules.</p>
      </article>
     </div>

     <p className="mt-4 text-sm leading-7 text-[#28515E]">Before choosing either card, compare merchant acceptance, expiry, partial redemption and any applicable restrictions.</p>
    </div>
   </section>

   <section className="rounded-[28px] border border-[#D7E9ED] bg-[#DFF3F7] p-6 sm:p-9">
    <h2 className="flex items-center gap-3 text-2xl font-black sm:text-3xl"><ShieldCheck size={28} className="shrink-0"/> Keep gifting safe</h2>

    <div className="mt-5 grid gap-4 md:grid-cols-3">
     {[
      ["Verify the terms","Check validity, accepted merchants, region and balance rules before purchasing."],
      ["Protect your voucher code","Share it privately with the intended recipient. Do not give codes or PINs to unknown callers or people demanding gift cards as payment."],
      ["Use official redemption channels","Redeem through the issuer's approved website, app or participating store. Keep your order reference for support."]
     ].map(([title,desc])=><article key={title} className="rounded-2xl bg-[#F3F9FB] p-5">
      <h3 className="font-extrabold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[#28515E]">{desc}</p>
     </article>)}
    </div>
   </section>

   <section className="flex flex-col justify-between gap-5 rounded-[28px] bg-[#026381] p-7 text-white sm:p-10 lg:flex-row lg:items-center">
    <div>
     <h2 className="text-2xl font-black sm:text-3xl">For retailers and business partners</h2>
     <p className="mt-2 max-w-2xl text-sm leading-7 text-[#EAF7F9]">Discuss gift voucher distribution, supported brands and available business integration options with finUnique.</p>
    </div>

    <Link href="/contact" className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-[#DFF3F7] px-5 py-3 text-sm font-bold text-[#0C3D4C] hover:bg-white">Partner enquiries <ArrowRight size={16}/></Link>
   </section>

   {resourceLinks.length>0&&<section className="rounded-2xl border border-[#D7E9ED] bg-white p-5">
    <h2 className="text-xl font-black">More gifting resources</h2>
    <div className="mt-4 flex flex-wrap gap-4">
     {resourceLinks.map(({href,label})=><Link key={href} href={href} className="font-bold text-[#026381] underline">{label}</Link>)}
    </div>
   </section>}

   <section id="gift-card-faqs" className="scroll-mt-24 rounded-[28px] border border-[#D7E9ED] bg-[#FAF8F2] p-6 sm:p-9">

    <h2 className="text-3xl font-black">Gift card frequently asked questions</h2>

    <div className="mt-6 grid items-start gap-3 md:grid-cols-2">
     {faqs.map(([q,a])=><details key={q} className="group rounded-2xl border border-[#D7E9ED] bg-[#F3F9FB] p-5 open:bg-white">

      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold">
       <span>{q}</span>
       <ChevronDown size={18} className="shrink-0 text-[#026381] motion-safe:transition-transform group-open:rotate-180"/>
      </summary>

      <p className="mt-3 text-sm leading-7 text-[#28515E]">{a}</p>
     </details>)}
    </div>
   </section>

  </div>
 </div>;
}
