"use client";
import {useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {ArrowRight,ChevronDown,AlertTriangle,ShieldCheck} from "lucide-react";
import {GoldSilverSipEstimator} from "./RechargeInteractiveTools";

const base="/digital-gold-silver/bullion-real/";
const sebi="https://www.sebi.gov.in/media-and-notifications/press-releases/nov-2025/caution-to-public-regarding-dealing-in-digital-gold-_97676.html";

const resources=[
 ["Gold & Silver Learning Centre","Understand fineness, custody and bullion terminology.","/digital-gold-silver/learning-centre"],
 ["Your Gold & Silver Journey","Learn about the account, purchase records and redemption process.","/digital-gold-silver/your-journey"],
 ["Gold & Silver Gifting Guide","Explore eligible gifting options and review recipient requirements.","/digital-gold-silver/gifting-guide"],
 ["Smart Buying Guide","Learn to compare prices, product terms, costs and alternatives.","/digital-gold-silver/smart-buying-guide"],
];

const steps=[
 ["Identify the provider","Read product disclosures, issuer details and eligibility requirements."],
 ["Review the order","Check metal purity, per-gram quote, taxes, charges and cancellation terms."],
 ["Keep the records","After confirmation, review the invoice and any holding statement from the provider."],
 ["Understand exit options","Review sell quotes, settlement conditions and physical delivery eligibility before requesting redemption."],
];

const comparisons=[
 ["What you receive","Provider-recorded gold holding","Provider-recorded silver holding","Physical item purchased"],
 ["Purity","Check stated gold fineness","Check stated silver fineness","Check hallmark or seller specification"],
 ["Storage","Check provider custody terms","Check provider custody terms","Arrange personal storage and security"],
 ["Price movements","Gold price exposure","Silver price exposure","Metal value and resale conditions"],
 ["Additional costs","Review spread, taxes and any fees","Review spread, taxes and any fees","Review making charges, taxes and resale deductions"],
 ["Redemption","Check sell and delivery eligibility","Check sell and delivery eligibility","Resale through eligible buyers"],
];

const checks=[
 "Read the provider's terms and check who is responsible for the holding.",
 "Compare buy and sell quotes with their units and timestamps.",
 "Review taxes, storage conditions and other applicable costs.",
 "Understand the expected settlement and delivery process.",
 "Consider downside risk and whether this product is appropriate for you.",
];

const faqs=[
 ["Are digital gold products regulated by SEBI?","SEBI's 8 November 2025 caution states that the digital gold and e-gold products described in the notice are outside its regulatory framework. They do not have the investor protections available under SEBI's securities-market framework. See the linked caution above."],
 ["Is digital silver the same as digital gold?","They represent different metals, with different market prices and uses. Check the specific digital silver provider's product disclosures, custody arrangements and regulatory status."],
 ["Can I buy or sell through finUnique?","Check the available partner-enabled gold or silver journey and its current eligibility, pricing, charges and order terms."],
 ["Is the amount shown in the calculator a live quote?","No. The quote comparison uses the values you enter. The SIP estimator is illustrative. Check the actual partner quote before placing any order."],
 ["Why are the buy and sell prices different?","Partners may quote different prices for purchase and sale. The difference is commonly called a spread. Taxes and other fees can further affect the actual amounts."],
 ["How do I confirm the purity of the metal?","Review the fineness and purity stated by the specific provider and the product documentation before purchasing."],
 ["How are digital holdings stored?","Storage depends on the provider's arrangements. Check the disclosed custodian, allocation or backing terms, insurance conditions and storage charges."],
 ["Are returns guaranteed?","No. Gold and silver prices fluctuate. Losses are possible, and digital products may involve additional provider and operational risks."],
 ["Can I receive a physical coin or bar?","Physical delivery depends on the provider, location, available products and minimum redemption requirements. Check all related charges before requesting it."],
 ["When will the proceeds of a sell request arrive?","Settlement timing and payment options depend on the provider and transaction status. Review its stated process and contact support for a delayed request."],
 ["What taxes and charges should I check?","Review the order's applicable tax and fee breakdown. Before selling, consult current rules or a qualified tax professional about any tax obligations."],
 ["What happens if a provider stops operating?","The outcome depends on the specific custody, ownership and contractual arrangements. Understand the provider and its dispute-resolution process before buying."],
];

function Photo({file,alt,style="",priority=false}){
 return <div className={"relative overflow-hidden "+style}>
  <Image src={base+file+".jpg"} alt={alt} fill priority={priority} sizes="(max-width:768px) 95vw, 50vw" className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:scale-[1.03]"/>
 </div>;
}

const money=n=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:2}).format(n);

const positive=v=>v.trim()!==""&&Number.isFinite(Number(v))&&Number(v)>=0.01&&Number(v)<=1000000000;

const field="mt-2 w-full min-w-0 rounded-xl border border-[#D8DCE4] bg-white px-4 py-3 text-base text-[#252B3A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#88621F]";

function QuoteComparison(){
 const [budget,setBudget]=useState("");
 const [buy,setBuy]=useState("");
 const [sell,setSell]=useState("");

 const valid=positive(budget)&&positive(buy)&&positive(sell);
 const grams=valid?Number(budget)/Number(buy):0;
 const proceeds=grams*Number(sell);

 return <section id="quote-comparison" className="scroll-mt-24 rounded-[28px] border border-[#D8DCE4] bg-white p-6 sm:p-9">

  <h2 className="text-2xl font-black sm:text-3xl">Compare a buy and sell quote</h2>

  <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">Enter a hypothetical purchase budget and the buy and sell quotes for the same metal, in rupees per gram. This illustrates the effect of different quotes before charges.</p>

  <div className="mt-6 grid gap-4 md:grid-cols-3">
   {[["Purchase budget (₹)",budget,setBudget],["Buy quote (₹/gram)",buy,setBuy],["Sell quote (₹/gram)",sell,setSell]].map(([label,value,set])=>
    <label key={label} className="text-sm font-bold">{label}
     <input type="number" min="0.01" max="1000000000" step="any" inputMode="decimal" placeholder="Enter amount" value={value} onChange={e=>set(e.target.value)} className={field}/>

     {value!==""&&!positive(value)&&<span className="mt-2 block text-xs text-[#8C3545]">Enter a positive value between ₹0.01 and ₹1,00,00,00,000.</span>}
    </label>
   )}
  </div>

  <div aria-live="polite" className="mt-5 grid gap-3 md:grid-cols-3">
   <div className="rounded-2xl bg-[#F8F7F3] p-5">
    <p className="text-sm text-slate-600">Indicative metal quantity</p>
    <p className="mt-2 break-words text-2xl font-black">{valid?grams.toLocaleString("en-IN",{maximumFractionDigits:6})+" g":"—"}</p>
   </div>

   <div className="rounded-2xl bg-[#EDF0F4] p-5">
    <p className="text-sm text-slate-600">Illustrative sale value</p>
    <p className="mt-2 break-words text-2xl font-black">{valid?money(proceeds):"—"}</p>
   </div>

   <div className="rounded-2xl bg-[#252B3A] p-5 text-white">
    <p className="text-sm text-[#E2E6ED]">Sale value minus purchase budget</p>
    <p className="mt-2 break-words text-2xl font-black">{valid?money(proceeds-Number(budget)):"—"}</p>
   </div>
  </div>

  <p className="mt-4 text-xs leading-6 text-slate-600">Hypothetical arithmetic only, not a live rate, actual holding, sale instruction or expected return. Taxes, fees, rounding, minimum quantities and subsequent quote changes are excluded.</p>

  <button type="button" onClick={()=>{setBudget("");setBuy("");setSell("");}} className="mt-4 rounded-xl border border-[#D8DCE4] px-4 py-2 text-sm font-bold hover:bg-[#F8F7F3]">Reset comparison</button>

 </section>;
}

export default function DigitalGoldSilverOverview(){
 const [completed,setCompleted]=useState([]);

 return <div className="bg-[#F8F7F3] text-[#252B3A]">

  <section className="overflow-hidden bg-[#252B3A] text-white">
   <div className="mx-auto grid max-w-7xl items-center lg:grid-cols-[1fr_1fr]">
    <div className="p-6 py-12 sm:p-12 lg:py-16">

     <p className="text-xs font-bold uppercase tracking-widest text-[#E7C986]">Digital Gold &amp; Silver</p>

     <h1 className="mt-4 text-4xl font-black leading-tight sm:text-6xl">Precious metals. Informed choices.</h1>

     <p className="mt-5 max-w-xl text-base leading-8 text-[#E2E6ED]">Explore partner-enabled digital gold and silver services, understand product terms, compare pricing and learn about the available purchase and redemption processes.</p>

     <div className="mt-7 flex flex-wrap gap-3">
      <a href="#bullion-options" className="inline-flex items-center gap-2 rounded-xl bg-[#E7C986] px-5 py-3.5 text-sm font-bold text-[#252B3A] hover:bg-white">Explore options <ArrowRight size={16}/></a>

      <a href="#bullion-risk" className="rounded-xl border border-white/40 px-5 py-3.5 text-sm font-bold text-white hover:bg-white/10">Understand the risks</a>
     </div>

     <p className="mt-5 text-xs leading-6 text-[#E2E6ED]">Market-linked prices can rise or fall. Returns are not guaranteed.</p>
    </div>

    <Photo file="hero" alt="Collection of gold and silver coins" style="min-h-[300px] lg:min-h-[470px]" priority/>
   </div>
  </section>

  <div className="mx-auto max-w-7xl space-y-12 px-5 py-9 sm:space-y-16 sm:px-8 sm:py-14">

   <section id="bullion-risk" className="scroll-mt-24 rounded-[24px] border border-[#D8C390] bg-[#FFF5D9] p-5 sm:p-7">

    <div className="flex items-start gap-3">
     <AlertTriangle size={24} className="mt-1 shrink-0 text-[#88621F]"/>

     <div>
      <h2 className="text-xl font-extrabold text-[#4D3B1C]">Important: understand digital gold risks</h2>

      <p className="mt-2 text-sm leading-7 text-[#4D3B1C]">SEBI&apos;s 8 November 2025 public caution explains that the digital gold and e-gold products discussed in its notice fall outside SEBI&apos;s regulatory framework. They carry possible counterparty and operational risks and lack the protections available for SEBI-regulated securities-market investments. Digital gold differs from regulated gold ETFs and Electronic Gold Receipts. For digital silver, check the particular provider&apos;s product terms and regulatory status separately.</p>

      <a href={sebi} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-bold text-[#6B501E] underline">Read SEBI&apos;s official public caution</a>
     </div>
    </div>
   </section>

   <section id="bullion-options" className="scroll-mt-24">
    <h2 className="text-3xl font-black sm:text-4xl">Explore gold and silver separately</h2>

    <div className="mt-6 grid gap-5 lg:grid-cols-2">

     <article className="overflow-hidden rounded-[28px] border border-[#DFD0AC] bg-[#FFF5DC]">
      <Photo file="gold" alt="Gold bullion bars" style="h-64 sm:h-72"/>

      <div className="p-6 sm:p-8">
       <h3 className="text-2xl font-black">Digital Gold</h3>

       <p className="mt-3 text-sm leading-7 text-slate-700">Review the partner&apos;s gold purchase and sell options, fineness disclosure, per-gram pricing and holding conditions. The actual quote and order requirements are shown by the provider.</p>

       <Link href="/service-payment/digital-gold" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#88621F] px-5 py-3 text-sm font-bold text-white hover:bg-[#6B501E]">Explore digital gold <ArrowRight size={16}/></Link>
      </div>
     </article>

     <article className="overflow-hidden rounded-[28px] border border-[#D8DCE4] bg-[#EDF0F4]">
      <Photo file="silver" alt="Silver bullion bar and coins" style="h-64 sm:h-72"/>

      <div className="p-6 sm:p-8">
       <h3 className="text-2xl font-black">Digital Silver</h3>

       <p className="mt-3 text-sm leading-7 text-slate-700">Explore available silver options and their product disclosures. Compare unit pricing, applicable charges and redemption rules independently of gold.</p>

       <Link href="/service-payment/digital-silver" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#465468] px-5 py-3 text-sm font-bold text-white hover:bg-[#252B3A]">Explore digital silver <ArrowRight size={16}/></Link>
      </div>
     </article>

    </div>
   </section>

   <section className="grid overflow-hidden rounded-[28px] border border-[#D8DCE4] bg-white lg:grid-cols-[.9fr_1.1fr]">

    <Photo file="vault" alt="Illustrative secure vault door or deposit lockers" style="min-h-[270px] lg:min-h-[350px]"/>

    <div className="p-6 sm:p-9">

     <h2 className="text-3xl font-black">Know how holdings are recorded and stored</h2>

     <p className="mt-3 text-sm leading-7 text-slate-600">Digital bullion arrangements vary. Review the provider&apos;s description of what you own, whether metal is allocated or otherwise backed, and who is responsible for maintaining the records.</p>

     <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-700">
      {["Verify the disclosed custodian and holding arrangement.","Check insurance coverage, exclusions and storage time limits.","Understand provider default, dispute and redemption procedures."].map(t=><li key={t} className="flex gap-3">
       <ShieldCheck size={18} className="mt-0.5 shrink-0 text-[#88621F]"/>{t}
      </li>)}
     </ul>

     <p className="mt-4 text-xs text-slate-500">Photograph is illustrative, not an image of a verified finUnique partner vault.</p>
    </div>

   </section>

   <section id="plans" className="scroll-mt-24 rounded-[28px] bg-[#EDF0F4] p-5 sm:p-8">

    <h2 className="text-3xl font-black">Plan periodic contributions</h2>

    <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">Use the existing illustrative SIP estimator to explore contribution scenarios. Any assumed growth rate is a hypothetical input, not a forecast. Actual prices may fall; charges and taxes can affect results.</p>

    <div className="mt-5"><GoldSilverSipEstimator/></div>

   </section>

   <QuoteComparison/>

   <section>
    <h2 className="text-3xl font-black">Understand the purchase-to-redemption process</h2>

    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

     {steps.map(([title,desc],i)=><article key={title} className="rounded-2xl border border-[#D8DCE4] bg-white p-5">

      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#252B3A] text-sm font-bold text-[#E7C986]">{i+1}</span>

      <h3 className="mt-4 font-extrabold">{title}</h3>

      <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>

     </article>)}

    </div>
   </section>

   <section className="overflow-hidden rounded-[28px] border border-[#D8DCE4] bg-white">

    <div className="grid items-center gap-5 bg-[#F2E9D4] lg:grid-cols-[1.1fr_.9fr]">

     <div className="p-6 sm:p-9">
      <h2 className="text-3xl font-black">Digital bullion and physical jewellery</h2>

      <p className="mt-3 text-sm leading-7 text-slate-700">These are different purchase types. Compare form of ownership, costs, storage and exit conditions rather than considering the quoted metal price alone.</p>
     </div>

     <Photo file="jewellery" alt="Traditional jewellery or jewellery craftsmanship" style="min-h-[210px] lg:min-h-[240px]"/>

    </div>

    <div className="overflow-x-auto">
     <table className="w-full min-w-[650px] text-left text-sm">

      <thead className="bg-[#252B3A] text-white">
       <tr>{["Feature","Digital gold","Digital silver","Physical jewellery"].map(t=><th key={t} scope="col" className="px-5 py-4 font-bold">{t}</th>)}</tr>
      </thead>

      <tbody className="divide-y divide-[#D8DCE4]">

       {comparisons.map(([f,g,s,p])=><tr key={f} className="hover:bg-[#F8F7F3]">

        <th scope="row" className="px-5 py-4 font-bold">{f}</th>

        {[g,s,p].map((v,i)=><td key={i} className="px-5 py-4 leading-6 text-slate-600">{v}</td>)}

       </tr>)}

      </tbody>
     </table>
    </div>

   </section>

   <section className="grid gap-5 lg:grid-cols-2">

    <article className="overflow-hidden rounded-[28px] border border-[#D8DCE4] bg-white">

     <Photo file="delivery" alt="Decorative precious-metal coin" style="h-56"/>

     <div className="p-6 sm:p-8">

      <h2 className="text-2xl font-black">Physical delivery and redemption</h2>

      <p className="mt-3 text-sm leading-7 text-slate-600">If physical delivery is offered, review available coin or bar sizes, minimum redemption quantities, minting or packaging charges, delivery coverage and expected timelines.</p>

      <Link href="/contact" className="mt-4 inline-block text-sm font-bold text-[#88621F] underline">Ask about current redemption options</Link>

     </div>
    </article>

    <article className="overflow-hidden rounded-[28px] border border-[#D8DCE4] bg-white">

     <Photo file="gifting" alt="Jewellery presented in a gift box" style="h-56"/>

     <div className="p-6 sm:p-8">

      <h2 className="text-2xl font-black">Precious-metal gifting</h2>

      <p className="mt-3 text-sm leading-7 text-slate-600">Explore available gifting choices and confirm recipient eligibility, delivery or redemption conditions. Brand gift cards are a separate product with their own issuer terms.</p>

      <div className="mt-4 flex flex-wrap gap-4">

       <Link href="/digital-gold-silver/gifting-guide" className="text-sm font-bold text-[#88621F] underline">Read gifting guide</Link>

       <Link href="/service-payment/gift-card" className="text-sm font-bold text-[#88621F] underline">Explore gift cards</Link>

      </div>
     </div>
    </article>

   </section>

   <section className="rounded-[28px] bg-[#252B3A] p-6 text-white sm:p-9">

    <h2 className="text-3xl font-black">Before you place an order</h2>

    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

     <p aria-live="polite" className="text-sm font-bold text-[#E7C986]">{completed.length} of {checks.length} reviewed</p>

     <button type="button" onClick={()=>setCompleted([])} className="text-sm font-bold text-[#E7C986] underline">Reset checklist</button>

    </div>

    <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/20" role="progressbar" aria-label="Review checklist" aria-valuenow={completed.length} aria-valuemin={0} aria-valuemax={checks.length}>

     <div className="h-full rounded-full bg-[#E7C986] motion-safe:transition-all" style={{width:completed.length/checks.length*100+"%"}}/>

    </div>

    <div className="mt-5 grid gap-3 sm:grid-cols-2">

     {checks.map((t,i)=><label key={t} className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/15 bg-white/5 p-4 text-sm leading-6">

      <input type="checkbox" checked={completed.includes(i)} onChange={e=>setCompleted(old=>e.target.checked?[...old,i]:old.filter(v=>v!==i))} className="mt-1 h-4 w-4 shrink-0 accent-[#E7C986]"/>

      {t}

     </label>)}

    </div>

   </section>

   <section>

    <h2 className="text-3xl font-black">Learn more about digital bullion</h2>

    <p className="mt-3 text-sm leading-7 text-slate-600">Read the available learning resources and review current provider disclosures before making a decision.</p>

    <div className="mt-6 grid gap-4 sm:grid-cols-2">

     {resources.map(([title,desc,href])=><Link key={href} href={href} className="group flex items-center justify-between gap-4 rounded-2xl border border-[#D8DCE4] bg-white p-6 hover:border-[#B88633]">

      <div>

       <h3 className="text-lg font-black">{title}</h3>

       <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>

      </div>

      <ArrowRight size={20} className="shrink-0 text-[#88621F] motion-safe:transition-transform group-hover:translate-x-1"/>

     </Link>)}

    </div>

   </section>

  </div>
 </div>;
}

export function DigitalBullionFaq(){

 return <section id="bullion-faqs" className="bg-[#F8F7F3] px-5 py-12 text-[#252B3A] sm:px-8">

  <div className="mx-auto max-w-7xl rounded-[28px] border border-[#D8DCE4] bg-white p-6 sm:p-9">

   <h2 className="text-3xl font-black">Digital Gold &amp; Silver FAQs</h2>

   <div className="mt-6 grid items-start gap-3 md:grid-cols-2">

    {faqs.map(([q,a])=><details key={q} className="group rounded-2xl border border-[#D8DCE4] bg-[#F8F7F3] p-5 open:bg-white">

     <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold">

      <span>{q}</span>

      <ChevronDown size={18} className="shrink-0 text-[#88621F] motion-safe:transition-transform group-open:rotate-180"/>

     </summary>

     <p className="mt-3 text-sm leading-7 text-slate-600">{a}</p>

    </details>)}

   </div>

  </div>

 </section>;
}
