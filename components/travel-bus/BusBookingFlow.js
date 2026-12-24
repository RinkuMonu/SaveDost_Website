"use client";

import { useState, useRef, useEffect } from "react";
import { Bus, ShieldCheck, BedDouble, MapPin, Headphones, ChevronDown, Check, ArrowRight, MessageCircle } from "lucide-react";
import BusSearchForm from "./BusSearchForm";
import BusResults from "./BusResults";
import BusSeatSelection from "./BusSeatSelection";
import BusPassengerDetails from "./BusPassengerDetails";
import BusBookingSummary from "./BusBookingSummary";
import BusBookingResult from "./BusBookingResult";
import { busApi, normalizeTrips } from "./busUtils";

const STEPS = ["Search", "Buses", "Seats", "Passengers", "Summary", "Result"];

const SAMPLE_TRIPS = [
  { id: "d1", travels: "finUnique Express", busType: "AC Sleeper", departureTime: "21:30", arrivalTime: "05:45", duration: "8h 15m", durationMinutes: 495, departureMinutes: 1290, availableSeats: 12, fare: 899, rating: 4.6 },
];

function Img({ src, alt, className }) {
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-sky-100 to-blue-200 ${className}`}>
      <img src={src} alt={alt} className="h-full w-full object-cover transition-transform duration-700 will-change-transform" onError={(e) => { e.currentTarget.style.display = "none"; }} />
    </div>
  );
}

export default function BusBookingFlow() {
  const [step, setStep] = useState(0);
  const [maxStep, setMaxStep] = useState(0);
  const [search, setSearch] = useState(null);
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [booking, setBooking] = useState(null);
  const [result, setResult] = useState(null);
  const [prefill, setPrefill] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);
  const [demoSeats, setDemoSeats] = useState([]);
  const [heroIndex, setHeroIndex] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const searchRef = useRef(null);
  const sectionsRef = useRef([]);

  const goTo = (next) => { setStep(next); setMaxStep((p) => Math.max(p, next)); };
  const handleSearch = async (s) => {
    setSearch(s); setLoading(true); setSearchError(""); setTrips([]); goTo(1);
    try {
      const data = await busApi("getavailabletrips", { body: { source_id: s.from.id, destination_id: s.to.id, date_of_journey: s.date } });
      const list = normalizeTrips(data); setTrips(list.length ? list : SAMPLE_TRIPS);
    } catch { setTrips(SAMPLE_TRIPS); } finally { setLoading(false); }
  };
  const reset = () => { setStep(0); setMaxStep(0); setSearch(null); setTrips([]); setSearchError(""); setSelectedTrip(null); setBooking(null); setResult(null); };
  const canGoTo = (i) => i <= maxStep && i !== step;
  const scrollToSearch = () => searchRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  const fillRoute = (from, to) => {
    setPrefill({ from: { id: from, name: from.charAt(0).toUpperCase() + from.slice(1) }, to: { id: to, name: to.charAt(0).toUpperCase() + to.slice(1) }, date: new Date().toISOString().slice(0, 10) });
    setTimeout(scrollToSearch, 50);
  };
  const toggleSeat = (n) => setDemoSeats((p) => p.includes(n) ? p.filter((x) => x !== n) : [...p, n]);

  const routes = [
    ["jaipur", "delhi", "Jaipur ? Delhi", "Daily departures, comfortable overnight options."],
    ["jaipur", "udaipur", "Jaipur ? Udaipur", "Scenic route through Rajasthan."],
    ["delhi", "manali", "Delhi ? Manali", "Hill journey with sleeper buses."],
    ["jaipur", "ahmedabad", "Jaipur ? Ahmedabad", "Fast intercity connectivity."],
  ];

  const faqs = [
    ["How to book a bus ticket on Finunique?", "Search route, choose bus, select seats, add passengers, pay and get confirmation."],
    ["Can I cancel my bus ticket?", "Yes, cancellation is available as per operator policy from your bookings."],
    ["Can I select my preferred bus seat?", "Yes, choose from available seats in the seat map during booking."],
    ["How can I check my booking status?", "Use My Applications / booking reference to track status."],
    ["How do I find my boarding point?", "Boarding point is shown on ticket and in booking details."],
    ["What happens if my bus is delayed?", "You will be notified; support assists with rescheduling/refund per policy."],
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      if (!document.hidden) setHeroIndex((i) => (i + 1) % 4);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("fu-visible"); obs.unobserve(e.target); } });
    }, { threshold: 0.15 });
    sectionsRef.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const reg = (el) => { if (el && !sectionsRef.current.includes(el)) sectionsRef.current.push(el); };

  return (
    <div className="w-full space-y-10 fu-page">
      <style>{`
        .fu-page { scroll-behavior: smooth; }
        .fu-section { opacity: 0; transform: translateY(24px); transition: opacity .6s ease, transform .6s ease; }
        .fu-section.fu-visible { opacity: 1; transform: none; }
        .hero-slide { position: absolute; inset: 0; opacity: 0; transition: opacity 1s ease; transform: scale(1.05); }
        .hero-slide.active { opacity: 1; animation: slowZoom 5s ease-in-out forwards; }
        @keyframes slowZoom { from { transform: scale(1); } to { transform: scale(1.08); } }
        .cat-card { transition: transform .3s ease, box-shadow .3s ease; }
        @media (hover: hover) and (pointer: fine) {
          .cat-card:hover { transform: translateY(-6px); box-shadow: 0 12px 30px rgba(0,0,0,.12); }
          .cat-card:hover img { transform: scale(1.08); }
          .route-card:hover { transform: translateX(6px); }
          .route-card:hover .route-arrow { transform: translateX(6px); }
          .assist-tile:hover { transform: scale(1.06) translateY(-4px); }
        }
        .route-card { transition: transform .3s ease, box-shadow .3s ease; }
        .route-arrow { transition: transform .3s ease; display: inline-block; }
        .assist-tile { transition: transform .3s ease; }
        .seat-btn { transition: transform .2s ease, background-color .2s ease, color .2s ease, opacity .2s ease; }
        .step-progress { transition: width .4s ease; }
        .faq-body { transition: max-height .3s ease, opacity .3s ease; overflow: hidden; }
        .plus-icon { transition: transform .3s ease; }
        .pulse { animation: pulse 2s infinite; }
        @keyframes pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.08); } }
        @media (prefers-reduced-motion: reduce) {
          .fu-section, .hero-slide, .cat-card, .route-card, .assist-tile, .seat-btn, .step-progress, .faq-body, .plus-icon, .pulse { transition: none !important; animation: none !important; transform: none !important; }
        }
      `}</style>

      <section className="relative overflow-hidden rounded-3xl bg-sky-50 fu-section" ref={reg}>
        <div className="grid items-center gap-6 px-6 py-10 md:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-[#026381] shadow"><Bus size={16} /> Finunique Travel</span>
            <h1 className="mt-4 text-3xl font-bold text-[#0C3D4C] md:text-4xl">Plan Your Journey with the Right Bus</h1>
            <p className="mt-2 text-gray-600">Compare operators, explore seat options, check boarding points and travel comfortably.</p>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {["Verified Operators", "Sleeper & Seater Options", "Flexible Boarding Points", "24x7 Support"].map((t, i) => {
                const icons = [ShieldCheck, BedDouble, MapPin, Headphones];
                const I = icons[i];
                return <div key={t} className="flex flex-col items-center rounded-xl bg-white p-3 text-center text-xs font-semibold shadow"><I size={20} className="text-[#00a8e8]" />{t}</div>;
              })}
            </div>
          </div>
          <div className="relative h-64 w-full overflow-hidden rounded-2xl md:h-80">
            {[1,2,3,4].map((n, i) => (
              <div key={n} className={`hero-slide ${i === heroIndex ? "active" : ""}`}>
                <Img src={`/bus/hero-${n}.jpg`} alt="bus" className="h-full w-full" />
              </div>
            ))}
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
              {[0,1,2,3].map((i) => (
                <button key={i} onClick={() => setHeroIndex(i)} className={`h-2.5 w-2.5 rounded-full ${i === heroIndex ? "bg-white" : "bg-white/50"}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="-mt-16 px-2 fu-section" ref={(el) => { searchRef.current = el; reg(el); }}>
        <div className="rounded-3xl bg-white p-6 shadow-xl">
          <h2 className="text-xl font-bold text-[#0C3D4C]">Book Bus Tickets</h2>
          <p className="text-sm text-gray-500">Search and book buses across popular routes.</p>
          <div className="mb-4 mt-3">
            <div className="relative h-2 w-full rounded-full bg-slate-100">
              <div className="step-progress absolute left-0 top-0 h-2 rounded-full bg-[#00a8e8]" style={{ width: `${(step / 5) * 100}%` }} />
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {STEPS.slice(0, 5).map((label, i) => {
                const active = i === step; const done = i < step;
                return <span key={label} className={`rounded-full px-3 py-1 text-xs font-semibold transition-all duration-300 ${active ? "bg-[#026381] text-white scale-105" : done ? "bg-[#d9f0f5] text-[#026381]" : "bg-slate-100 text-slate-400"}`}>{i + 1}. {label}</span>;
              })}
            </div>
          </div>
          <BusSearchForm onSearch={handleSearch} loading={loading} initialSearch={prefill || search} />
        </div>
      </section>

      {step === 1 && (<BusResults trips={trips} loading={loading} error={searchError} from={search?.from} to={search?.to} date={search?.date} onSelect={(trip) => { setSelectedTrip(trip); goTo(2); }} />)}
      {step === 2 && selectedTrip && (<BusSeatSelection trip={selectedTrip} from={search?.from} to={search?.to} date={search?.date} onBack={() => setStep(1)} onContinue={(b) => { setBooking(b); goTo(3); }} />)}
      {step === 3 && booking && (<BusPassengerDetails booking={booking} onBack={() => setStep(2)} onContinue={(b) => { setBooking(b); goTo(4); }} />)}
      {step === 4 && booking && (<BusBookingSummary booking={booking} onBack={() => setStep(3)} onResult={(r) => { setResult(r); goTo(5); }} />)}
      {step === 5 && result && (<BusBookingResult result={result} onNewSearch={reset} />)}

      <section className="fu-section" ref={reg}>
        <h2 className="mb-4 text-2xl font-bold text-[#0C3D4C]">Choose Your Bus Experience</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["AC Sleeper", "cat-ac-sleeper.jpg", "Overnight comfort with reclining berths.", ["AC", "Blanket", "Charging"]],
            ["AC Seater", "cat-ac-seater.jpg", "Day travel with cool air comfort.", ["AC", "Wi-Fi", "Water"]],
            ["Non-AC Seater", "cat-non-ac-seater.jpg", "Budget-friendly everyday travel.", ["Charging", "Water"]],
            ["Luxury Coach", "cat-luxury-coach.jpg", "Premium experience with extra legroom.", ["AC", "Wi-Fi", "Blanket"]],
          ].map(([t, img, d, chips]) => (
            <div key={t} className="cat-card rounded-2xl bg-white p-4 shadow">
              <Img src={`/bus/${img}`} alt={t} className="h-36 w-full rounded-xl" />
              <h3 className="mt-3 font-bold text-[#0C3D4C]">{t}</h3>
              <p className="text-sm text-gray-600">{d}</p>
              <div className="mt-2 flex flex-wrap gap-1">{chips.map((c) => <span key={c} className="rounded-full bg-sky-50 px-2 py-0.5 text-xs">{c}</span>)}</div>
              <button onClick={scrollToSearch} className="mt-3 w-full rounded-xl bg-[#00a8e8] py-2 text-white">View Buses</button>
            </div>
          ))}
        </div>
      </section>

      <section className="fu-section" ref={reg}>
        <h2 className="mb-4 text-2xl font-bold text-[#0C3D4C]">Explore Popular Routes</h2>
        <div className="grid gap-3">
          {routes.map(([f, t, label, desc]) => (
            <button key={label} onClick={() => fillRoute(f, t)} className="route-card flex items-center gap-4 rounded-2xl bg-white p-3 text-left shadow hover:shadow-md">
              <Img src={`/bus/route-${f}-${t}.jpg`} alt={label} className="h-16 w-24 rounded-xl" />
              <div className="flex-1"><p className="font-bold text-[#0C3D4C]">{label}</p><p className="text-sm text-gray-600">{desc}</p></div>
              <ArrowRight className="route-arrow text-[#00a8e8]" />
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-3xl bg-sky-50 p-6 fu-section" ref={reg}>
        <h2 className="mb-4 text-2xl font-bold text-[#0C3D4C]">Bus Seat Selection Guide</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-4 shadow">
            <div className="grid grid-cols-4 gap-2">
              {[1,2,3,4,5,6,7,8].map((n) => (
                <button key={n} onClick={() => toggleSeat(n)} className={`seat-btn h-10 rounded-lg text-xs font-bold ${demoSeats.includes(n) ? "bg-[#00a8e8] text-white scale-110" : "bg-slate-100"}`}>S{n}</button>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-white p-4 shadow">
            <ul className="space-y-2 text-sm">
                           {["Window Seat - best for views", "Aisle Seat - easy movement", "Upper Sleeper - budget friendly", "Lower Sleeper - more comfort", "Front Seat - less motion"].map((t, i) => (
                <li key={t} className="flex items-center gap-2"><span className="h-3 w-3 rounded-full" style={{ background: ["#00a8e8", "#026381", "#8acddd", "#4db6e3", "#bfe7f3"][i] }} />{t}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-white p-4 shadow text-center">
            <Check className="mx-auto text-green-500" />
            <p className="mt-2 font-bold text-[#0C3D4C]">Smart Choice</p>
            <p className="text-sm text-gray-600">Select your preferred seat for a comfortable journey.</p>
          </div>
        </div>
      </section>

      <section className="fu-section" ref={reg}>
        <h2 className="mb-4 text-2xl font-bold text-[#0C3D4C]">Compare Bus Facilities</h2>
        <div className="overflow-x-auto rounded-2xl bg-white shadow">
          <table className="w-full min-w-[500px] text-sm">
            <thead><tr className="bg-sky-50"><th className="p-3 text-left">Facilities</th><th>Budget Bus</th><th>Standard Bus</th><th>Premium Bus</th></tr></thead>
            <tbody>
              {[
                ["AC", "Depends", "Available", "Available"],
                ["Charging Point", "No", "Available", "Available"],
                ["Blanket", "No", "Depends", "Available"],
                ["Water Bottle", "No", "Available", "Available"],
                ["Wi-Fi", "No", "Depends", "Available"],
              ].map((r) => (
                <tr key={r[0]} className="border-t"><td className="p-3 font-medium">{r[0]}</td><td className="text-center">{r[1]}</td><td className="text-center">{r[2]}</td><td className="text-center">{r[3]}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="fu-section" ref={reg}>
        <h2 className="mb-4 text-2xl font-bold text-[#0C3D4C]">Travel Assistance</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {["Boarding Point Guide", "Dropping Point Guide", "Travel Checklist", "Cancellation Guide"].map((t) => (
            <div key={t} className="assist-tile rounded-2xl bg-white p-4 text-center shadow"><MapPin className="mx-auto text-[#00a8e8]" /><p className="mt-2 text-sm font-semibold">{t}</p></div>
          ))}
        </div>
      </section>

      <section className="fu-section" ref={reg}>
        <h2 className="mb-4 text-2xl font-bold text-[#0C3D4C]">Bus Booking FAQs</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {faqs.map(([q, a], i) => (
            <div key={q} className="rounded-2xl bg-white p-4 shadow">
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="flex w-full items-center justify-between text-left font-semibold text-[#0C3D4C]">
                {q}<ChevronDown className={`plus-icon transition ${openFaq === i ? "rotate-180" : ""}`} />
              </button>
              <div className="faq-body" style={{ maxHeight: openFaq === i ? 200 : 0, opacity: openFaq === i ? 1 : 0 }}>
                <p className="mt-2 text-sm text-gray-600">{a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className={`fixed bottom-24 right-6 rounded-full bg-[#026381] p-3 text-white shadow-lg transition ${showTop ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
        ?
      </button>
      <button className="fixed bottom-6 right-6 rounded-full bg-[#00a8e8] p-3 text-white shadow-lg pulse">
        <MessageCircle size={20} />
      </button>
    </div>
  );
}