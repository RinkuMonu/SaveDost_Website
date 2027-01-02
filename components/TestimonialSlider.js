"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";

const testimonials = [
  {
    id: 1,
    name: "Ravi Kumar",
    text: "I can recharge my mobile and pay utility bills from one place. The process is simple, quick, and convenient.",
    date: "25 July 2024",
    avatar: "/image/p5.jpg",
    rating: 5,
  },
  {
    id: 2,
    name: "Raghu Sharma",
    text: "finUnique makes my everyday payments easy to manage. The website is straightforward, and the support team is always helpful.",
    date: "26 July 2025",
    avatar: "/image/p2.jpg",
    rating: 5,
  },
  {
    id: 3,
    name: "Radhey Shyam",
    text: "Paying bills and accessing financial services is now quick. The platform is easy to use and makes everyday payments more convenient.",
    date: "27 July 2025",
    avatar: "/image/p7.jpg",
    rating: 4,
  },
  {
    id: 4,
    name: "Amit Verma",
    text: "I use finUnique for recharges and bill payments. Everything I need is available in one place, which saves me time and effort.",
    date: "28 July 2025",
    avatar: "/image/p1.jpg",
    rating: 5,
  },
];

// --- Star Rating Component ---
const StarRating = ({ rating }) => {
  const stars = [];
  for (let i = 0; i < 5; i++) {
    stars.push(
      <span key={i} className={i < rating ? "text-yellow-400" : "text-gray-300"}>
        ★
      </span>
    );
  }
  return <div className="flex justify-center">{stars}</div>;
};

const TestimonialSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(3);

  // Handle responsive slides
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640)
        setSlidesToShow(1); // xs
      else if (window.innerWidth < 1024)
        setSlidesToShow(1); // md
      else setSlidesToShow(3); // lg+ unchanged
    };
    window.addEventListener("resize", handleResize);
    handleResize(); // initial
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNext = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const handlePrev = () =>
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const timer = setTimeout(handleNext, 5000);
    return () => clearTimeout(timer);
  }, [currentIndex]);

  return (
    <section className="relative overflow-hidden bg-[#0C3D4C] py-14 sm:py-16 lg:py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(2,137,173,0.28),_transparent_38%),radial-gradient(circle_at_bottom_right,_rgba(132,213,235,0.16),_transparent_34%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#84d5eb]">
            Customer experiences
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Everyday services, easier to use
          </h2>
          <p className="mt-4 text-sm leading-7 text-[#d9e8ec] sm:text-base">
            See how customers describe using finUnique for common digital payments and financial services.
          </p>
        </div>

        <div className="relative mt-10">
          <div className="relative h-[280px] sm:h-[300px]">
            {testimonials.map((testimonial, index) => {
              let position = "hidden";
              const distance = (index - currentIndex + testimonials.length) % testimonials.length;

              if (slidesToShow === 1) {
                position = index === currentIndex ? "center" : "hidden";
              } else if (slidesToShow === 3) {
                if (distance === 0) position = "center";
                else if (distance === 1 || distance === -(testimonials.length - 1))
                  position = "right";
                else if (distance === testimonials.length - 1 || distance === -1) position = "left";
              }

              const getStyle = () => {
                switch (position) {
                  case "center":
                    return { transform: "translateX(0) scale(1)", opacity: 1, zIndex: 10 };
                  case "left":
                    return { transform: "translateX(-68%) scale(0.82)", opacity: 0.38, zIndex: 5 };
                  case "right":
                    return { transform: "translateX(68%) scale(0.82)", opacity: 0.38, zIndex: 5 };
                  default:
                    return { transform: "scale(0.7)", opacity: 0, zIndex: 0 };
                }
              };

              return (
                <div
                  key={testimonial.id}
                  className="absolute inset-x-0 top-0 mx-auto w-full max-w-xl px-2 transition-all duration-500 ease-in-out"
                  style={getStyle()}
                >
                  <article className="rounded-[24px] border border-white/20 bg-white p-6 shadow-[0_24px_70px_rgba(0,0,0,0.22)] sm:p-8">
                    <div className="flex items-center gap-4">
                      <Image
                        src={testimonial.avatar}
                        alt=""
                        width={56}
                        height={56}
                        className="h-14 w-14 rounded-full object-cover ring-4 ring-[#e3f3f6]"
                      />
                      <div>
                        <h3 className="font-bold text-[#0C3D4C]">{testimonial.name}</h3>
                        <div className="mt-1 flex justify-start">
                          <StarRating rating={testimonial.rating} />
                        </div>
                      </div>
                    </div>
                    <blockquote className="mt-6 text-base leading-8 text-[#53616b] sm:text-lg">
                      “{testimonial.text}”
                    </blockquote>
                    <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#0289ad]">
                      {testimonial.date}
                    </p>
                  </article>
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-white/10 text-white transition hover:bg-white hover:text-[#0C3D4C]"
            >
              ←
            </button>
            <div className="flex gap-2" aria-label="Testimonial navigation">
              {testimonials.map((testimonial, index) => (
                <button
                  type="button"
                  key={testimonial.id}
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Show testimonial ${index + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    currentIndex === index ? "w-8 bg-[#84d5eb]" : "w-2 bg-white/35"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-white/10 text-white transition hover:bg-white hover:text-[#0C3D4C]"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSlider;
