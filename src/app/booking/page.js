"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import BookingFeatures from "../../../components/BookingFeatures";
import PromotionSlider from "../../../components/PromotionSlider";
import ServicesSection3 from "../../../components/ServicesSection3";
import TravelAssured from "../../../components/TravelAssured";
import BenefitsSection2 from "../../../components/BenefitsSection2";
import TestimonialSlider from "../../../components/TestimonialSlider";
import ContactBanner from "../../../components/ContactBanner";
import BookingServicesSection from "../../../components/BookingServices";
import FAQ from "../../../components/Bike Insurance/FAQ";
import {
  BusFront,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Hotel,
  Luggage,
  MapPin,
  Plane,
  ShieldCheck,
  TrainFront,
} from "lucide-react";

const flightPlanningSteps = [
  {
    icon: MapPin,
    title: "Choose your route",
    description: "Choose your destination, travel dates and the number of travellers.",
  },
  {
    icon: CalendarDays,
    title: "Compare the details",
    description: "Compare journey times, fares, room types and available travel options.",
  },
  {
    icon: ShieldCheck,
    title: "Confirm with care",
    description: "Review passenger or guest details, the total price and cancellation conditions.",
  },
];

const popularFlightRoutes = [
  "Delhi – Mumbai",
  "Delhi – Jaipur",
  "Mumbai – Bengaluru",
  "Bengaluru – Hyderabad",
  "Bengaluru – Mysuru",
  "Chennai – Bengaluru",
];

const bannerSlides = [
  {
    id: "flights",
    eyebrow: "Flight Booking",
    title: "Plan Every Journey in One Place",
    description:
      "Compare domestic and international flights, review fares and timings, and book with confidence for every trip.",
    image: "/booking/plane.png",
    imageAlt: "Airplane flying for flight booking",
    cta: "Book Flights",
    href: "/service-payment/flight-booking",
    accent: "from-[#dff3f8] via-[#eaf6f9] to-[#f7fcfd]",
    badge: "Flights made simple",
  },
  {
    id: "hotels",
    eyebrow: "Hotel Booking",
    title: "Find Your Perfect Stay",
    description:
      "Explore stays that fit your plans, compare options, and book hotels with clarity, comfort, and convenience.",
    image: "/booking/h1.png",
    imageAlt: "Comfortable hotel stay option",
    cta: "Book Hotels",
    href: "/service-payment/hotel-booking",
    accent: "from-[#e8f4f6] via-[#f2f9fa] to-[#fbfefe]",
    badge: "Stays you can trust",
  },
  {
    id: "trains",
    eyebrow: "Train Booking",
    title: "Book Smarter, Travel Better",
    description:
      "Find the right train, check schedules and seat options, and plan smooth rail journeys with trusted booking support.",
    image: "/booking/t1.png",
    imageAlt: "Train journey booking visual",
    cta: "Book Trains",
    href: "/service-payment/train-booking",
    accent: "from-[#e6f2f5] via-[#eef8fa] to-[#fbfefd]",
    badge: "Smooth rail journeys",
  },
  {
    id: "buses",
    eyebrow: "Bus Booking",
    title: "Travel Far, In Comfort",
    description:
      "Discover comfortable bus routes, compare timings and fares, and reserve your seat for easy intercity travel.",
    image: "/booking/b1.png",
    imageAlt: "Comfortable bus travel booking visual",
    cta: "Book Buses",
    href: "/service-payment/bus-booking",
    accent: "from-[#e9f5f7] via-[#f1f9fb] to-[#fcfefe]",
    badge: "Comfort on every route",
  },
];

function PrimaryHeroSlide({ data }) {
  return (
    <div className="relative isolate overflow-hidden bg-[#fbfafc]">
      <Image
        src={data.bgImage}
        alt=""
        fill
        priority
        aria-hidden="true"
        className="pointer-events-none -z-10 object-cover object-center opacity-80"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-20 hidden h-56 overflow-visible lg:block"
        aria-hidden="true"
      >
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1440 224"
          fill="none"
          preserveAspectRatio="none"
        >
          <ellipse
            cx="720"
            cy="112"
            rx="790"
            ry="86"
            stroke="#0289ad"
            strokeWidth="2.25"
            strokeDasharray="8 10"
            opacity=".42"
          />
        </svg>
        <Image
          src="/booking/plane.png"
          alt=""
          width={1382}
          height={403}
          priority
          className="booking-hero-plane absolute left-0 top-0 z-10 w-40 object-contain drop-shadow-[0_8px_8px_rgba(12,61,76,0.25)]"
        />
      </div>
      <div className="mx-auto grid min-h-[560px] max-w-7xl items-center gap-8 px-5 py-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-0">
        <div className="relative z-30 max-w-xl">
          <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-[#027f9f]">
            {data.subheading}
          </p>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0C3D4C] sm:text-5xl lg:text-6xl">
            {data.heading}
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
            {data.description}
          </p>
          <Link href="/service-payment/mobile-recharge" className="pan-hero-button mt-8">
            Start Booking
          </Link>
        </div>

        <div className="relative mx-auto h-[390px] w-full max-w-[650px] sm:h-[470px] lg:h-[520px]">
          <div className="absolute inset-0 overflow-hidden">
            <Image
              src="/booking/book4.png"
              alt="Traveller planning a journey on her phone"
              width={566}
              height={617}
              className="absolute bottom-[-3%] right-[-4%] z-30 h-[96%] w-auto object-contain sm:right-0"
            />
            <div
              className="absolute bottom-[3%] left-0 z-20 h-[39%] w-[49%] overflow-hidden"
              aria-label="Bus travel"
            >
              <Image
                src={data.centerImage}
                alt="Bus travel"
                width={957}
                height={279}
                className="absolute left-0 top-0 h-full w-auto max-w-none object-contain drop-shadow-[0_10px_9px_rgba(12,61,76,0.22)]"
              />
            </div>
            <div
              className="absolute right-0 top-[7%] z-20 h-[34%] w-[57%] overflow-hidden"
              aria-label="Train travel"
            >
              <Image
                src={data.centerImage}
                alt="Train travel"
                width={957}
                height={279}
                className="absolute right-0 top-0 h-full w-auto max-w-none object-contain drop-shadow-[0_10px_9px_rgba(12,61,76,0.22)]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BannerSlide({ slide, index }) {
  return (
    <div className={`relative isolate overflow-hidden bg-gradient-to-br ${slide.accent}`}>
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#bfe4eb]/40 blur-2xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-10 bottom-0 h-40 w-40 rounded-full bg-[#d7eff3]/60 blur-2xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          <div className="text-center lg:text-left">
            <span className="inline-flex rounded-full border border-[#b9e1e9] bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#026381] shadow-sm">
              {slide.eyebrow}
            </span>
            <h2 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-[#0C3D4C] sm:text-5xl lg:text-6xl">
              {slide.title.split(" ").slice(0, -2).join(" ")}{" "}
              <span className="text-[#0289ad]">{slide.title.split(" ").slice(-2).join(" ")}</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 lg:mx-0 lg:text-lg">
              {slide.description}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link href={slide.href} className="pan-hero-button">
                {slide.cta}
              </Link>
              <a
                href="#booking-services"
                className="inline-flex items-center rounded-full border border-[#9fcfdb] bg-white/90 px-6 py-3 text-sm font-semibold text-[#026381] transition hover:bg-[#f2fafc]"
              >
                Explore services
              </a>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-2.5 lg:justify-start">
              {["Secure booking", "Clear pricing", "Trusted support"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#cde5ea] bg-white/85 px-4 py-2 text-xs font-semibold text-[#355f6b] shadow-[0_2px_8px_rgba(12,61,76,0.04)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[640px]">
            <div className="relative h-[300px] overflow-hidden rounded-[28px] border border-white/70 bg-white/35 shadow-[0_18px_45px_rgba(12,61,76,0.10)] backdrop-blur-[2px] sm:h-[420px] lg:h-[480px]">
              <div className="absolute inset-x-[10%] top-[10%] h-[72%] rounded-full bg-[radial-gradient(circle_at_center,_rgba(2,137,173,0.18),_rgba(234,246,249,0)_72%)]" />
              <div className="absolute right-[4%] top-[6%] z-10 hidden rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-[0_10px_28px_rgba(12,61,76,0.1)] backdrop-blur sm:block">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0289ad]">Easy planning</p>
                <p className="mt-1 text-sm font-semibold text-[#0C3D4C]">{slide.badge}</p>
              </div>
              <div className="absolute bottom-[5%] left-[4%] z-10 hidden rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-[0_10px_28px_rgba(12,61,76,0.1)] backdrop-blur sm:block">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0289ad]">finUnique travel</p>
                <p className="mt-1 text-sm font-semibold text-[#0C3D4C]">{slide.cta}</p>
              </div>
              <div className="absolute inset-[6%] sm:inset-[7%]">
                <Image
                  src={slide.image}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 80vw, 46vw"
                  alt={slide.imageAlt}
                  className="object-contain drop-shadow-[0_18px_24px_rgba(12,61,76,0.16)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Page() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const totalSlides = 1 + bannerSlides.length;

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % totalSlides);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, totalSlides]);

  const goToSlide = (index) => setActiveSlide((index + totalSlides) % totalSlides);
  const prevSlide = () => goToSlide(activeSlide - 1);
  const nextSlide = () => goToSlide(activeSlide + 1);
  const tabs = [
    {
      id: "airlines",
      label: "Airlines",
      icon: "/booking/ait.png",
      data: {
        sliderImages: [
          {
            id: 1,
            url: "/booking/s4.png",
            alt: "Black Friday travel sale with an airplane on a red and blue background.",
          },
          {
            id: 2,
            url: "/booking/s2.png",
            alt: 'A woman on vacation with text "Holiday Season!" and "50% Off".',
          },
          {
            id: 3,
            url: "/booking/s3.png",
            alt: "A year-end travel promotion banner showing a hand holding a ticket through an airplane window.",
          },
          {
            id: 4,
            url: "/booking/s1.png",
            alt: "A year-end travel promotion banner showing a hand holding a ticket through an airplane window.",
          },
        ],
        booking: {
          title: "Travel Smart,\nTravel finUnique",
          features: [
            {
              cardBgImageUrl: "/booking/c1.png",
              iconUrl: "/booking/i1.png",
              text: "Best Deals, Best Service\nsirf finUnique par",
              boldWords: [],
              textColor: "text-white",
            },
            {
              cardBgImageUrl: "/booking/c2.png",
              iconUrl: "/booking/i2.png",
              text: "Fast, Easy aur\nReliable Booking",
              boldWords: ["Reliable"],
              textColor: "text-white",
            },
            {
              cardBgImageUrl: "/booking/c3.png",
              iconUrl: "/booking/i3.png",
              text: "Har Booking Par Trust,\nHar Journey Par Comfort",
              boldWords: ["Trust,", "Comfort"],
              textColor: "text-white",
            },
            {
              cardBgImageUrl: "/booking/c4.png",
              iconUrl: "/booking/i4.png",
              text: "finUnique Jahan Har \nBooking Ho Assured",
              boldWords: ["Assured"],
              textColor: "text-white",
            },
            {
              cardBgImageUrl: "/booking/c5.png",
              iconUrl: "/booking/i5.png",
              text: "24x7 \nCustomer support",
              boldWords: ["24x7"],
              textColor: "text-white",
            },
          ],
        },
        aeps: {
          subheading: "BOOKING",
          heading: "Easy Travelling with finUnique",
          description:
            "Book your flights effortlessly with finUnique, whether for domestic or international journeys. Enjoy a smooth, hassle-free booking experience with just a few clicks. ",
          features: [
            "Search, select, and secure your flights instantly. With flexible options, real-time support, and reliable service, your trips whether business or leisure are always stress-free and on time. ",
            "Fly smart, travel confidently, and make every journey seamless with finUnique.",
          ],
        },
        travel: {
          title: "Air Travel Made Easy",
          cards: [
            {
              title: "Instant Booking Confirmation",
              description:
                "Reserve your tickets online quickly, safely, and without any queues or hassle.",
            },
            {
              title: "Flexible Rescheduling",
              description: "Change your plans effortlessly with no extra fees or penalties.",
            },
            {
              title: "24/7 Customer Support",
              description: "Enjoy worry-free travel with round-the-clock assistance.",
            },
            {
              title: "Safe & Secure Payments",
              description: "Book flights conveniently with our secure online payment system.",
            },
          ],
          imageUrl: "/booking/air1.png",
        },
        info: [
          {
            title: "Bus Booking",
            description: [
              "Planning your next trip has never been easier. With finUnique, you can book flights instantly and receive confirmed tickets within minutes. Enjoy a stress-free journey, whether itΓÇÖs for business or leisure.",
              "Our platform offers fast, secure booking on both mobile and desktop. Compare fares, select convenient timings, and confirm your flights in just a few simple steps.",
              "At finUnique, we prioritize quality service and prompt support, ensuring your travel experience is smooth, comfortable, and hassle-free from start to finish.",
            ],
          },
          {
            title: "Train Booking",
            description: [
              "finUnique makes booking your flights faster and easier than ever. Whether itΓÇÖs a domestic or international journey, enjoy instant confirmation and travel without worries.",
              "We help you find the best flights that match your schedule and budget, providing a platform with secure payments, easy booking, and reliable support anytime, anywhere.",
              "Travel smart, travel comfortably, and make every trip a memorable experience with finUnique.",
            ],
          },
          {
            title: "Hotel Booking",
            description: [
              "Book your flights in just a few clicks, whether itΓÇÖs a domestic or international journey. Find the best options quickly and travel with peace of mind.",
              "Compare airlines, choose convenient timings and fares, and make secure online payments. Our booking process is fast, simple, and available anytime, anywhere.",
              "With finUnique, enjoy a hassle-free travel experience from start to finish. Fly comfortably, conveniently, and stress-free.",
            ],
          },
          {
            title: "Flight Booking",
            description: [
              "Book your flights in just a few clicks, whether itΓÇÖs a domestic or international journey. Find the best options quickly and travel with peace of mind.",
              "Compare airlines, choose convenient timings and fares, and make secure online payments. Our booking process is fast, simple, and available anytime, anywhere.",
              "With finUnique, enjoy a hassle-free travel experience from start to finish. Fly comfortably, conveniently, and stress-free.",
            ],
          },
        ],
      },
    },
    {
      id: "hotels",
      label: "Hotels",
      icon: "/booking/hotel.png",
      data: {
        sliderImages: [
          {
            id: 1,
            url: "/booking/h3.png",
            alt: "Black Friday travel sale with an airplane on a red and blue background.",
          },
          {
            id: 2,
            url: "/booking/h2.png",
            alt: 'A woman on vacation with text "Holiday Season!" and "50% Off".',
          },
          {
            id: 3,
            url: "/booking/h3.png",
            alt: "A year-end travel promotion banner showing a hand holding a ticket through an airplane window.",
          },
          {
            id: 4,
            url: "/booking/h4.png",
            alt: "A year-end travel promotion banner showing a hand holding a ticket through an airplane window.",
          },
        ],
        booking: {
          title: "Book Smart,\nBook finUnique",
          features: [
            {
              cardBgImageUrl: "/booking/c1.png",
              iconUrl: "/booking/i1.png",
              text: "Best Deals, Best Service\nsirf finUnique par",
              boldWords: [],
              textColor: "text-white",
            },
            {
              cardBgImageUrl: "/booking/c2.png",
              iconUrl: "/booking/i2.png",
              text: "Fast, Easy aur\nReliable Booking",
              boldWords: ["Reliable"],
              textColor: "text-white",
            },
            {
              cardBgImageUrl: "/booking/c3.png",
              iconUrl: "/booking/i3.png",
              text: "Har Booking Par Trust,\nHar Journey Par Comfort",
              boldWords: ["Trust,", "Comfort"],
              textColor: "text-white",
            },
            {
              cardBgImageUrl: "/booking/c4.png",
              iconUrl: "/booking/i4.png",
              text: "finUnique Jahan Har \nBooking Ho Assured",
              boldWords: ["Assured"],
              textColor: "text-white",
            },
            {
              cardBgImageUrl: "/booking/c5.png",
              iconUrl: "/booking/i5.png",
              text: "24x7 \nCustomer support",
              boldWords: ["24x7"],
              textColor: "text-white",
            },
          ],
        },
        aeps: {
          subheading: "HOTEL BOOKING",
          heading: "Turant Confirmation, Aasaan Booking.",
          description:
            "It has never been so easy to book your hotel stay. While booking with finUnique, one can search, compare, and book a room just by clicking a few times. From budget rooms to luxurious suites, we make booking a smooth and easy process for travellers.",
          features: [
            "All our reservations are instantly confirmed. You do not have to wait until email arrives or fear about the hotel being overbooked. You can arrange your travel at your own time because of flexible check-in and check-out, which will provide you with the maximum freedom.",
            "We also provide the best deals and 24/7 customer service. Compare various hotels, get competitive prices, and be sure that our team is always at your service. Travel without the worry that you have a place to stay and be with you throughout the journey   .",
          ],
        },
        travel: {
          title: "Hotel Stay Assured",
          cards: [
            {
              title: "Instant Confirmation",
              description: " Book a hotel immediately and avoid waiting, no doubt.",
            },
            {
              title: "Flexible Cancellation",
              description:
                "Book or cancel or make changes to your stay in minutes, and have refunds within hours according to the policy.",
            },
            {
              title: "Best Price Guarantee",
              description:
                "Book and be sure that you are getting the best rates at your selected hotel.",
            },
            {
              title: "24/7 Customer Support",
              description:
                " You can always contact our group to help with booking problems or amendments.",
            },
          ],
          imageUrl: "/booking/hotel1.png",
        },
        info: [
          {
            title: "Fast and easy hotel reservation",
            description: [
              "Reserve a hotel in real time with finUnique. Whether it is a budget accommodation or luxury suites, search and book the ideal accommodation in a few clicks.",
              "Book at several hotels, compare prices, and make the final decision in the shortest time possible. Make a booking in a secure, comfortable, and convenient way at any time and place.",
              "Travel worry free and make your stay worry free with 24/7 support and flexibility in the check-in/check-out.",
            ],
          },

          {
            title: "Your Perfect Stay, Just a Click Away",
            description: [
              "Booking a hotel has never been easier. With finUnique, you can find the ideal room in seconds whether itΓÇÖs a cozy budget option or a luxurious suite.",
              "Compare deals, choose your favorite, and get instant confirmation. Enjoy hassle-free payments, flexible check-in and check-out, and worry-free reservations.",
              "Our friendly 24/7 support team ensures your trip is smooth, relaxing, and memorable from start to finish.",
            ],
          },
          {
            title: "Fast and stress-free hotel reservation.",
            description: [
              " Reserve your hotel within a few clicks with finUnique. Whether it is budget accommodations or luxury suites, book the best accommodation to enjoy your trip immediately.",
              "Check and compare hotels, select the most attractive deals, and receive confirmation. Have a comfortable, safe, and convenient booking process anywhere, anytime.",
              "Travel without stress and make it a comfortable and stress-free stay with flexible check-in /check-out schedules and 24/7 customer care.",
            ],
          },
        ],
      },
    },

    {
      id: "trains",
      label: "Trains",
      icon: "/booking/train.png",
      data: {
        sliderImages: [
          {
            id: 1,
            url: "/booking/t1.png",
            alt: "Black Friday travel sale with an airplane on a red and blue background.",
          },
          {
            id: 2,
            url: "/booking/t2.png",
            alt: 'A woman on vacation with text "Holiday Season!" and "50% Off".',
          },
          {
            id: 3,
            url: "/booking/t3.png",
            alt: "A year-end travel promotion banner showing a hand holding a ticket through an airplane window.",
          },
          {
            id: 4,
            url: "/booking/t4.png",
            alt: "A year-end travel promotion banner showing a hand holding a ticket through an airplane window.",
          },
        ],
        booking: {
          title: "Book Smart,\nBook finUnique",
          features: [
            {
              cardBgImageUrl: "/booking/c1.png",
              iconUrl: "/booking/i1.png",
              text: "Best Deals, Best Service\nsirf finUnique par",
              boldWords: [],
              textColor: "text-white",
            },
            {
              cardBgImageUrl: "/booking/c2.png",
              iconUrl: "/booking/i2.png",
              text: "Fast, Easy aur\nReliable Booking",
              boldWords: ["Reliable"],
              textColor: "text-white",
            },
            {
              cardBgImageUrl: "/booking/c3.png",
              iconUrl: "/booking/i3.png",
              text: "Har Booking Par Trust,\nHar Journey Par Comfort",
              boldWords: ["Trust,", "Comfort"],
              textColor: "text-white",
            },
            {
              cardBgImageUrl: "/booking/c4.png",
              iconUrl: "/booking/i4.png",
              text: "finUnique Jahan Har \nBooking Ho Assured",
              boldWords: ["Assured"],
              textColor: "text-white",
            },
            {
              cardBgImageUrl: "/booking/c5.png",
              iconUrl: "/booking/i5.png",
              text: "24x7 \nCustomer support",
              boldWords: ["24x7"],
              textColor: "text-white",
            },
          ],
        },
        aeps: {
          subheading: "TRAINS BOOKING",
          heading: "Turant Confirmation, Aasaan Booking.",
          description:
            "With finUnique, booking your train tickets has become a simple affair. Local trains or long-distance trains: discover the best routes and seats in the shortest time possible with a few clicks.",
          features: [
            "Travel when you want and choose your coach to suit your schedule. Real-time confirmations make you travel without worries and on time.",
            "Compare trains, best fares, and 24/7 customer support. You can travel without worrying that you will never see a face because help will always be there when you need it.",
          ],
        },
        travel: {
          title: "Train Travel Assured",
          cards: [
            {
              title: "Instant Confirmation",
              description: "Confirm your train tickets instantly no waiting, no uncertainty.",
            },
            {
              title: "Flexible Cancellation",
              description:
                " Easy cancellation or modification of booking and prompt refunds according to policy.",
            },
            {
              title: "On-Time Travel Guarantee",
              description:
                "We make certain to provide the schedule and train delays in time to have a smooth ride.",
            },
            {
              title: "24/7 Customer Support",
              description:
                "Our team will never fail to help you in case of any booking changes or travelling issues.",
            },
          ],
          imageUrl: "/booking/train1.png",
        },
        info: [
          {
            title: "Fast and Convenient Train ticket booking.",
            description: [
              "Book tickets instantly with finUnique. Whether it is a regional trip or long-distance travel, book your seat within a few clicks.",
              "Compare trains, select the most suitable coach, and receive instant confirmation. Book smoothly, safely, and conveniently anywhere around the clock.",
              "Flexible travel dates, 24/7 customer support, plan your trip without any stress, and travel with confidence.",
            ],
          },
          {
            title: "Fast & Reliable Train Tickets",
            description: [
              "Make your train reservations fast with finUnique. Select among all the existing trains, classes, and times that will best fit your plans.",
              "Get real-time seat availability, and bookings are confirmed. The waiting time is now over, and there is no doubt that your travel is booked in a few clicks.",
              "Flexible cancellations, best fare offers, and 24/7 customer service. Always travel with confidence, stress-free, and smart enough whenever you get to the tracks.",
            ],
          },
          {
            title: "Fast & Easy Train Booking",
            description: [
              "finUnique allows you to book your train tickets in a few clicks. Whether it is a local train or a long-distance ride, reserve your seat immediately.",
              "Compare trains, choose a coach of your choice and timing, and get immediate confirmation to have a hassle-free ride",
              "Bring your own dates, cancel without any difficulties, and with 24/7 customer service, you can plan your trip and travel without any worries.",
            ],
          },
        ],
      },
    },
    {
      id: "buses",
      label: "Buses",
      icon: "/booking/bus.png",
      data: {
        sliderImages: [
          {
            id: 1,
            url: "/booking/b1.png",
            alt: "Black Friday travel sale with an airplane on a red and blue background.",
          },
          {
            id: 2,
            url: "/booking/b2.png",
            alt: 'A woman on vacation with text "Holiday Season!" and "50% Off".',
          },
          {
            id: 3,
            url: "/booking/b3.png",
            alt: "A year-end travel promotion banner showing a hand holding a ticket through an airplane window.",
          },
          {
            id: 4,
            url: "/booking/b4.png",
            alt: "A year-end travel promotion banner showing a hand holding a ticket through an airplane window.",
          },
        ],
        booking: {
          title: "Book Smart,\nBook finUnique",
          features: [
            {
              cardBgImageUrl: "/booking/c1.png",
              iconUrl: "/booking/i1.png",
              text: "Best Deals, Best Service\nsirf finUnique par",
              boldWords: [],
              textColor: "text-white",
            },
            {
              cardBgImageUrl: "/booking/c2.png",
              iconUrl: "/booking/i2.png",
              text: "Fast, Easy aur\nReliable Booking",
              boldWords: ["Reliable"],
              textColor: "text-white",
            },
            {
              cardBgImageUrl: "/booking/c3.png",
              iconUrl: "/booking/i3.png",
              text: "Har Booking Par Trust,\nHar Journey Par Comfort",
              boldWords: ["Trust,", "Comfort"],
              textColor: "text-white",
            },
            {
              cardBgImageUrl: "/booking/c4.png",
              iconUrl: "/booking/i4.png",
              text: "finUnique Jahan Har \nBooking Ho Assured",
              boldWords: ["Assured"],
              textColor: "text-white",
            },
            {
              cardBgImageUrl: "/booking/c5.png",
              iconUrl: "/booking/i5.png",
              text: "24x7 \nCustomer support",
              boldWords: ["24x7"],
              textColor: "text-white",
            },
          ],
        },
        aeps: {
          subheading: "BUS BOOKING",
          heading: "Turant Confirmation, Aasaan Booking.",
          description:
            "Get your bus tickets with finUnique. From local routes to intercity travels, book your seat within a few clicks and travel without any hassles. Travel When You Want To",
          features: [
            "Enjoy the opportunity to travel at your time and in the seat or coach of your choice. Schedule your trip with quick bookings that will give you confidence in your travels.",
            "Get real-time seat availability, and bookings are confirmed. The waiting time is now over, and there is no doubt that your travel is booked in a few clicks.",
          ],
        },
        travel: {
          title: "Bus Travel Guaranteed",
          cards: [
            {
              title: "Instant Confirmation",
              description: "Instantly confirm your bus tickets with no waiting or second-guessing.",
            },
            {
              title: "Adaptable Cancellation",
              description:
                "Instead of rescheduling, bookings can be canceled with simple refunds issued back through the app within the week.",
            },
            {
              title: "On-time Transit Alerts",
              description:
                "Real-time routing of bus schedules will be easily available to help you maximize your time.",
            },
            {
              title: "Prioritize Customer Support",
              description:
                "Staff is available at any hour of the day to assist you with booking changes or travel issues.",
            },
          ],
          imageUrl: "/booking/bus1.png",
        },
        info: [
          {
            title: "The Right Price, Always Here For You",
            description:
              "Compare buses, get offered the greatest price, and count on us 24/7 for customer care. Enjoy the freedom of travel knowing we are there to support you anytime.",
          },
          {
            title: "Fast & Hassle-Free Bus Booking",
            description: [
              "finUnique provides the quickest experience with your bus booking. Reserve your bus tickets quickly and easily. If you are booking a local route or intercity travel, your tickets can be bought in 3-clicks or less, and travel without the stress of long wait times.",
              "Compare buses, select your ideal premium seat and time, and receive immediate confirmation for your bus ticket. Enjoy personalized, convenient bus booking no matter where you go.",
              "Plan your trip with confidence, and travel easily with flexible cancellations, easy refunds, and 24/7 customer care.",
            ],
          },
          {
            title: "Your Journey, Our Priority",
            description: [
              "At any time you travel, finUnique is there to get you there. Book your bus ticket now ,so that you can sit back and enjoy the ride, whether it is local or an intercity trip you'll stay relaxed on your journey.",
              "Choose from several bus companies, select your seat and time of departure, and receive an instant confirmation to help provide you a pleasurable journey.",
              "Flexible cancellations, secure payment processing, and customer support 24/7, all add to the comfort, peace of mind and stress-free travel that a finUnique traveler is accustomed to!",
            ],
          },
        ],
      },
    },
  ];

  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const activeData = tabs.find((tab) => tab.id === activeTab);

  // Static top-section data
  const data = {
    subheading: "ONLINE TRAVEL BOOKING",
    heading: "Travel Booking Made Simple",
    description:
      "Plan your next trip with FinUnique. Explore flight, train, bus and hotel booking options, compare travel details and choose what suits your journey.",
    bgImage: "/booking/bookingbg.png",
    centerImage: "/booking/book1.png",
  };
  const faqs = [
    {
      question: "What travel services can I explore on FinUnique?",
      answer: "FinUnique brings flight, train, bus and hotel booking services together so you can choose the right option for your trip.",
    },
    {
      question: "How do I make a booking?",
      answer:
        "Select a travel category, review the available options and follow the instructions on that service to complete your reservation.",
    },
    {
      question: "Is the booking process secure?",
      answer:
        "Payments are completed through the booking platform's available payment methods and security process.",
    },
    {
      question: "How do I know when my booking is confirmed?",
      answer: "Check your booking status and the confirmation details provided by the selected travel service. Confirmation times can vary by provider.",
    },
    {
      question: "Can I cancel or change my booking?",
      answer:
        "Changes, cancellations and refunds depend on the travel provider and booking conditions. Review the applicable policy before confirming.",
    },
    {
      question: "What support is available if I face issues?",
      answer: "Our support team is available Monday to Saturday, 9:30 AM to 6:30 PM.",
    },
    {
      question: "What should I check before confirming a flight booking?",
      answer:
        "Review the travel dates, airport codes, passenger names matching ID/passport, baggage allowance, and the fare's change or cancellation conditions before paying.",
    },
    {
      question: "What should I keep in mind when booking an intercity bus?",
      answer:
        "Compare seater and sleeper options, check boarding and drop-off locations, and follow the operator’s arrival and ID requirements.",
    },
    {
      question: "What should I check before booking a train ticket?",
      answer:
        "Check train stations, travel dates, coach class, passenger details and ticket availability. Keep the PNR or ticket reference after confirmation.",
    },
    {
      question: "What should I review before booking a hotel?",
      answer:
        "Compare room types, guest limits, included meals, total charges, check-in and check-out times, ID rules and cancellation conditions.",
    },
  ];
  return (
    <>
      {/* ================= HERO / BANNER CAROUSEL ================= */}
      <section
        className="relative isolate overflow-hidden"
        aria-label="Travel and booking hero"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${activeSlide * 100}%)` }}
          >
            <div className="min-w-full">
              <PrimaryHeroSlide data={data} />
            </div>
            {bannerSlides.map((slide, index) => (
              <div key={slide.id} className="min-w-full">
                <BannerSlide slide={slide} index={index} />
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-2 top-1/2 z-30 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-[#b9dce3] bg-white/90 text-[#0C3D4C] shadow-md backdrop-blur transition hover:bg-[#026381] hover:text-white sm:left-4 sm:h-11 sm:w-11"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-2 top-1/2 z-30 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-[#b9dce3] bg-white/90 text-[#0C3D4C] shadow-md backdrop-blur transition hover:bg-[#026381] hover:text-white sm:right-4 sm:h-11 sm:w-11"
        >
          <ChevronRight size={22} />
        </button>

        <div className="absolute inset-x-0 bottom-4 z-30 flex items-center justify-center gap-2.5">
          {[{ id: "primary", label: "Primary travel banner" }, ...bannerSlides.map((s) => ({ id: s.id, label: s.title }))].map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}: ${slide.label}`}
              aria-current={activeSlide === index ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all duration-300 ${activeSlide === index ? "w-8 bg-[#026381]" : "w-2.5 bg-[#9fc7d2] hover:bg-[#5fa8b8]"}`}
            />
          ))}
        </div>
      </section>
      {/* <ServicesSection3 data={activeData?.data.aeps} /> */}
      <section id="booking-services" className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Travel With finUnique
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Flights, Trains, Buses &amp; Hotels
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Choose how you want to travel or where you want to stay. Open a service to explore booking options for your dates and destination.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Plane,
                title: "Flight Booking",
                text: "Explore airlines, flight timings and fares for domestic and international trips.",
                href: "/service-payment/flight-booking",
              },
              {
                icon: Hotel,
                title: "Hotel Booking",
                text: "Find hotels by destination, travel dates, room type and budget.",
                href: "/service-payment/hotel-booking",
              },
              {
                icon: TrainFront,
                title: "Train Booking",
                text: "Explore railway routes, coach classes and ticket availability.",
                href: "/service-payment/train-booking",
              },
              {
                icon: BusFront,
                title: "Bus Booking",
                text: "Compare intercity bus operators, seat types and boarding points.",
                href: "/service-payment/bus-booking",
              },
            ].map(({ icon: Icon, title, text, href }) => (
              <Link
                key={title}
                href={href}
                className="group rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6 transition hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(12,61,76,0.1)]"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                  <Icon size={23} />
                </span>
                <h3 className="mt-5 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      {/* Tabs Section */}
      <section className="">
        <div className="">
          {/* Tab Buttons */}
          {/* <div className="flex gap-8 mb-10 max-w-6xl mx-auto px-4 lg:px-0">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`relative flex flex-col items-center transition-transform hover:scale-105 ${activeTab === tab.id ? "text-[#018EDE]" : "text-[#0C3D4C]"}`}
                            >
                                <div className={`w-12 h-12 md:w-20 md:h-20 flex items-center justify-center rounded-full ${activeTab === tab.id ? "border-2 border-[#018EDE] shadow-md" : "border border-gray-300"}`}>
                              <Image
  src={tab.icon}
  width={tab.id === "airlines" || tab.id === "buses" ? 64 : 48}
  height={tab.id === "airlines" || tab.id === "buses" ? 64 : 20}
  alt={tab.label}
  className="object-cover"
/>

                                </div>
                                {activeTab === tab.id && <span className="absolute -bottom-3 w-12 h-[3px] bg-[#018EDE] rounded-full"></span>}
                                <p className="mt-3 text-sm font-medium">{tab.label}</p>
                            </button>
                        ))}
                    </div> */}

          {/* Active Tab Content */}
          {/* <PromotionSlider sliderImages={activeData?.data.sliderImages} /> */}
          {/* <BookingFeatures title={activeData?.data.booking.title} features={activeData?.data.booking.features} /> */}
          {/* <BenefitsSection2 /> */}

          {/* Info Sections + Travel Assured */}
          {/* <section className=" mt-10 mb-16">
                        <div>
                            {activeData?.data.info.slice(0, 2).map((item, index) => (
                                <div
                                    key={index}
                                    className={`bg-[#E6F6FE] rounded-2xl p-5 lg:p-16 max-w-6xl my-10 ${index % 2 === 0 ? "" : "ms-auto"
                                        }`}
                                >
                                    <h2 className="text-2xl md:text-3xl font-bold text-[#043C5C] mb-4">
                                        {item.title}
                                    </h2>

                                    {Array.isArray(item.description) ? (
                                        item.description.map((para, i) => (
                                            <p key={i} className="text-gray-600 leading-relaxed mb-4">
                                                {para}
                                            </p>
                                        ))
                                    ) : (
                                        <p className="text-gray-600 leading-relaxed">{item.description}</p>
                                    )}
                                </div>
                            ))}

                        </div>

                        <TravelAssured data={activeData?.data.travel} />

                        <div className="mt-24">
                            {activeData?.data.info.slice(2, 6).map((item, index) => (
                                <div
                                    key={index}
                                    className={`bg-[#E6F6FE] rounded-2xl p-5 lg:p-16 max-w-5xl my-10 ${index % 2 !== 0 ? "" : "ms-auto"
                                        }`}
                                >
                                    <h2 className="text-2xl md:text-3xl font-bold text-[#043C5C] mb-4">
                                        {item.title}
                                    </h2>

                                    {Array.isArray(item.description) ? (
                                        item.description.map((para, i) => (
                                            <p key={i} className="text-gray-600 leading-relaxed mb-4">
                                                {para}
                                            </p>
                                        ))
                                    ) : (
                                        <p className="text-gray-600 leading-relaxed">{item.description}</p>
                                    )}
                                </div>
                            ))}
                        </div>

                    </section> */}
        </div>
      </section>
      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-8 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_34px_rgba(12,61,76,0.06)] sm:p-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12 lg:p-12">
            <div className="relative flex min-h-[250px] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#e7f7fb] via-[#f2fbfd] to-[#d8f0f6] p-5 sm:min-h-[320px]">
              <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/90 px-3 py-1.5 text-xs font-bold text-[#026381] shadow-sm">
                <Plane size={15} aria-hidden="true" />
                Trip planning
              </span>
              <Image
                src="/booking/air1.png"
                alt="Illustration of an airplane and a route marker"
                width={612}
                height={612}
                className="h-full max-h-[290px] w-full object-contain"
                sizes="(max-width: 1024px) 90vw, 40vw"
              />
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Travel planning guide
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
                Plan Your Journey with Confidence
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                Whether you are planning a holiday, business trip or family visit, start with your destination and dates. Compare flights, trains, buses and accommodation to find the right combination for your trip.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-3">
                {flightPlanningSteps.map(({ icon: Icon, title, description }, index) => (
                  <article
                    key={title}
                    className="rounded-2xl border border-[#e1edf0] bg-[#f8fcfd] p-4"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e1f4f8] text-[#027f9f]">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <p className="mt-4 text-xs font-bold uppercase tracking-wide text-[#0289ad]">
                      Step {index + 1}
                    </p>
                    <h3 className="mt-1 text-sm font-extrabold text-[#0C3D4C]">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                  </article>
                ))}
              </div>

              <div className="mt-5 flex items-start gap-3 rounded-xl bg-[#f0f8fa] p-4">
                <Luggage size={19} className="mt-0.5 shrink-0 text-[#027f9f]" aria-hidden="true" />
                <p className="text-sm leading-6 text-slate-600">
                  Check baggage limits, boarding or check-in times, identification requirements and cancellation rules for your chosen travel service.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-[24px] border border-[#d7e9ed] bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0289ad]">
                  Route inspiration
                </p>
                <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                  Explore Travel Routes Across India
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-6 text-slate-600">
                Get inspiration for your next city-to-city trip. Available transport modes, schedules and prices depend on the route and travel date.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {popularFlightRoutes.map((route) => (
                <span
                  key={route}
                  className="inline-flex items-center gap-2 rounded-full border border-[#d8e9ed] bg-[#f7fbfc] px-4 py-2 text-sm font-semibold text-[#28515e]"
                >
                  <MapPin size={14} className="text-[#0289ad]" aria-hidden="true" />
                  {route}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-8 rounded-[28px] border border-[#d7e9ed] bg-[#f7fbfc] p-6 sm:p-8 lg:grid-cols-[1fr_1.15fr] lg:p-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
                Before you confirm
              </p>
              <h2 className="mt-3 text-3xl font-extrabold text-[#0C3D4C] sm:text-4xl">
                How to Book Your Journey
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">
                Select a booking service, review available options and provide the required details. Follow the booking instructions, check the final amount and keep your confirmation for travel.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                {
                  icon: MapPin,
                  title: "Choose the right option",
                  text: "Compare route, destination, date, timing, availability, and fare or room category.",
                },
                {
                  icon: ShieldCheck,
                  title: "Enter accurate details",
                  text: "Check names, age, contact information, identification, and passenger or guest counts.",
                },
                {
                  icon: Luggage,
                  title: "Review travel requirements",
                  text: "Check baggage, boarding, check-in, hotel, cancellation, and provider-specific rules.",
                },
                {
                  icon: CalendarDays,
                  title: "Keep confirmation details",
                  text: "Save the booking reference, PNR, e-ticket, hotel voucher, or payment receipt.",
                },
              ].map(({ icon: Icon, title, text }) => (
                <article key={title} className="rounded-2xl border border-[#dcebef] bg-white p-5">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#e3f3f6] text-[#026381]">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-4 text-sm font-extrabold text-[#0C3D4C]">{title}</h3>
                  <p className="mt-2 text-xs leading-5 text-slate-600">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <BookingServicesSection />

      {/* Dedicated 4-Mode Visual Guide */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              All Four Travel Services
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#0C3D4C] sm:text-4xl">
              Travel Booking Checklist by Service
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Know what to review before booking your ticket or stay. Each service offers different options, requirements and provider policies.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                title: "Bus Booking",
                tag: "Road Travel",
                image: "/booking/bus1.png",
                href: "/service-payment/bus-booking",
                summary:
                  "Choose an intercity bus based on departure time, seat type, operator and pickup location. Review the trip details before booking.",
                points: ["Seater and sleeper options", "Boarding and drop-off locations", "Operator cancellation rules"],
              },
              {
                title: "Train Booking",
                tag: "Rail Travel",
                image: "/booking/train1.png",
                href: "/service-payment/train-booking",
                summary:
                  "Plan rail travel by selecting stations, travel dates and coach preferences. Check ticket availability and the reservation status before departure.",
                points: ["Coach classes and seat availability", "Passenger details and valid ID", "PNR and booking status"],
              },
              {
                title: "Flight Booking",
                tag: "Air Travel",
                image: "/booking/air1.png",
                href: "/service-payment/flight-booking",
                summary:
                  "Compare flight timings, total journey duration and fare conditions. Review baggage allowances and airport information before confirming.",
                points: ["Departure and arrival airports", "Baggage allowance and fare rules", "Airline check-in requirements"],
              },
              {
                title: "Hotel Booking",
                tag: "Stays & Rooms",
                image: "/booking/hotel1.png",
                href: "/service-payment/hotel-booking",
                summary:
                  "Find a stay that suits your trip by comparing location, room type, guest capacity, facilities and the total booking price.",
                points: ["Room types and included amenities", "Guest ID and check-in policy", "Taxes and cancellation conditions"],
              },
            ].map((item) => (
              <article
                key={item.title}
                className="flex flex-col gap-5 rounded-[24px] border border-[#d7e9ed] bg-[#f7fbfc] p-6 transition hover:border-[#8bcbd6] hover:bg-white hover:shadow-[0_14px_30px_rgba(12,61,76,0.08)] sm:flex-row sm:items-center"
              >
                <div className="relative h-36 w-full shrink-0 overflow-hidden rounded-2xl bg-white p-3 sm:h-40 sm:w-40">
                  <Image
                    src={item.image}
                    alt={`${item.title} illustration`}
                    fill
                    sizes="160px"
                    className="object-contain p-2"
                  />
                </div>
                <div className="flex-1">
                  <span className="inline-block rounded-full bg-[#dff3f7] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#026381]">
                    {item.tag}
                  </span>
                  <h3 className="mt-2 text-xl font-extrabold text-[#0C3D4C]">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-5 text-slate-600">{item.summary}</p>
                  <ul className="mt-3 space-y-1 text-xs font-semibold text-[#315a67]">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-1.5">
                        <ShieldCheck size={13} className="shrink-0 text-[#65ae31]" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={item.href}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#026381] hover:underline"
                  >
                    Explore {item.title} →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Support & Payment Safety Bar */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#d7e9ed] bg-[#0C3D4C] p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#9de4ef]">
                Booking Support &amp; Refund Guidance
              </p>
              <h3 className="mt-1.5 text-xl font-extrabold">
                Pending confirmation or need help with a cancellation?
              </h3>
              <p className="mt-1.5 text-sm leading-6 text-white/75">
                Avoid booking the same ticket or room twice while a payment shows Pending. Keep your
                booking reference ID or PNR handy and reach support Monday to Saturday, 9:30 AM ΓÇô 6:30 PM.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2.5">
              <Link
                href="/contact"
                className="rounded-xl bg-white px-5 py-2.5 text-xs font-extrabold text-[#0C3D4C] transition hover:bg-[#e7f7fb]"
              >
                Contact Support
              </Link>
              <Link
                href="/refund-policy"
                className="rounded-xl border border-white/25 px-5 py-2.5 text-xs font-extrabold text-white transition hover:bg-white/10"
              >
                Refund Policy
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Travel Mode Comparison, ID Checklist & Refund Guidance */}
      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="overflow-hidden rounded-[24px] border border-[#d7e9ed] bg-white shadow-[0_10px_28px_rgba(12,61,76,0.06)]">
            <div className="border-b border-[#d7e9ed] bg-[#eef8fa] px-6 py-5 sm:px-8">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Travel Guide
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                Compare Your Travel and Stay Options
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                A quick reference for IDs, confirmations, baggage, and cancellation checks across
                all four booking categories.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[740px] text-left text-sm">
                <thead className="bg-[#0c3d4c] text-white">
                  <tr>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Category</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Confirmation Proof</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Typical ID Needed</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Arrival / Check-In Buffer</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Key Rule to Check</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3f0f3]">
                  {[
                    ["Bus Booking", "M-ticket / e-ticket & booking ID", "Valid photo ID (Aadhaar/DL/Voter)", "Check operator boarding time", "Boarding point & operator cancellation slab"],
                    ["Train Booking", "PNR & Ticket PDF / SMS", "Original govt photo ID (for reserved)", "Allow time to reach the platform", "CNF/RAC/WL status & chart timing"],
                    ["Flight Booking", "PNR / E-ticket & boarding pass", "Govt ID (domestic) / Passport (intl)", "Follow airline check-in guidance", "Exact name match & baggage limit"],
                    ["Hotel Booking", "Booking voucher & ref ID", "Original photo ID for all adult guests", "Check property check-in time", "Cancellation policy & taxes"],
                  ].map(([cat, proof, idDoc, buf, rule]) => (
                    <tr key={cat} className="hover:bg-[#f7fbfc]">
                      <th scope="row" className="px-6 py-4 font-extrabold text-[#0C3D4C]">{cat}</th>
                      <td className="px-6 py-4 text-slate-600">{proof}</td>
                      <td className="px-6 py-4 text-slate-600">{idDoc}</td>
                      <td className="px-6 py-4 text-slate-600">{buf}</td>
                      <td className="px-6 py-4 text-slate-600">{rule}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: "Name & ID Accuracy",
                text: "Enter passenger and guest names exactly as printed on the government ID or passport you will carry during the journey or hotel check-in.",
              },
              {
                icon: CalendarDays,
                title: "Cancellation & Refund Slabs",
                text: "Refund eligibility usually shrinks as the travel or check-in date approaches. Read fare rules and free-cancellation cutoffs before confirming.",
              },
              {
                icon: Luggage,
                title: "Keep Offline Copies Ready",
                text: "Save your PNR, e-ticket PDF, or hotel voucher directly on your phone so low mobile signal at stations, highways, or airports never slows you down.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-sm"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                  <Icon size={21} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* <TestimonialSlider /> */}

      {/* finUnique Travel & Booking Highlights */}
      <section className="bg-[#F8FAFC] py-14 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
              finUnique Travel &amp; Booking
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#0C3D4C] sm:text-3xl">
              Why Plan Your Travel with FinUnique?
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#6B7280]">
              Explore the right booking service for your journey, understand the details and find helpful guidance before you confirm.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "One Place for Travel", desc: "Explore flight, train, bus and hotel booking services from a single platform." },
              { title: "Informed Travel Choices", desc: "Review fares, travel dates, journey types and provider conditions before booking." },
              { title: "Helpful Booking Guides", desc: "Find practical information about tickets, baggage, boarding and hotel check-in." },
              { title: "Booking Assistance", desc: "Find support and refund-policy information if you need help with a reservation." },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
                <h3 className="text-base font-semibold text-[#0C3D4C]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#6B7280]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQ
        faqs={faqs}
        subheading="Find answers to common questions about travel booking and support."
      />
      <ContactBanner />
    </>
  );
}

export default Page;
