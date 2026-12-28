"use client";

import "../../src/app/main.css";
import Image from "next/image";
import {
  ArrowUpRight,
  Bolt,
  CreditCard,
  Flame,
  Heart,
  Search,
  ShieldCheck,
  Smartphone,
  Star,
} from "lucide-react";

export default function HeroShowcase() {
  return (
    <section
      className="hero-showcase"
      aria-label="Finunique Hero Showcase"
    >
      <div className="hero-showcase__bg-orb hero-showcase__bg-orb--left" aria-hidden="true" />
      <div className="hero-showcase__bg-orb hero-showcase__bg-orb--right" aria-hidden="true" />

      <div className="hero-showcase__container width-container-1">
        <h1 className="hero-showcase__title">
          Payments made <span>simple</span>
          <br />
          for everyday India
        </h1>

        <div className="hero-showcase__meta-row">
          <div className="hero-showcase__qr-block">
            <div className="hero-showcase__qr-box">
              <img
                src="https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=https://apps.apple.com/in/app/finunique/id6760808229&color=0c2d3e"
                alt="QR code to download Finunique app"
                width={80}
                height={80}
                style={{ display: "block", borderRadius: "6px" }}
              />
            </div>
            <div className="hero-showcase__qr-text">
              Scan to download the Finunique app
            </div>
          </div>

          <div className="hero-showcase__rating-block">
            <div className="hero-showcase__rating-top">
              <span className="hero-showcase__brand-badge">F</span>
              <span className="hero-showcase__rating-score">4.5</span>
              <span className="hero-showcase__stars" aria-label="4.5 out of 5 stars">
                <Star size={16} fill="#0088cc" color="#0088cc" />
                <Star size={16} fill="#0088cc" color="#0088cc" />
                <Star size={16} fill="#0088cc" color="#0088cc" />
                <Star size={16} fill="#0088cc" color="#0088cc" />
                <Star size={16} color="#0088cc" />
              </span>
            </div>
            <div className="hero-showcase__rating-sub">
              Join <strong>3.5 Lakh+</strong> happy users worldwide.
            </div>
          </div>
        </div>

        <div className="hero-showcase__cta-wrap">
          <a
            href="https://apps.apple.com/in/app/finunique/id6760808229"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-showcase__cta-btn"
          >
            Download Finunique App <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="hero-showcase__stage">
          {/* Left Floating Card */}
          <div className="hero-showcase__side-card">
            <div className="hero-showcase__card-row">
              <span className="hero-showcase__pill">₹500.00</span>
              <span className="hero-showcase__pill hero-showcase__pill--muted">Today</span>
            </div>

            <div className="hero-showcase__slider-track" aria-hidden="true">
              <div className="hero-showcase__slider-fill" />
            </div>
            <div className="hero-showcase__slider-labels">
              <span>₹200</span>
              <span>₹2,500</span>
            </div>

            <div className="hero-showcase__mini-bill">
              <div className="hero-showcase__mini-bill-icon">
                <Bolt size={20} />
              </div>
              <div>
                <div className="hero-showcase__mini-bill-amount">₹1,240</div>
                <div className="hero-showcase__mini-bill-label">Electricity Bill Paid</div>
              </div>
            </div>

            <div className="hero-showcase__rating-pill">
              4.9 ★★★★★ (3.5L+)
            </div>
          </div>

          {/* Center Phone Image (Half Visible) */}
          <div className="hero-showcase__center-image-wrap">
            <Image
              src="/update-img/hero-img.png"
              alt="Finunique App Preview"
              width={340}
              height={680}
              priority
              className="hero-showcase__center-image"
            />
          </div>

          {/* Right Floating Card */}
          <div className="hero-showcase__side-card">
            <div className="hero-showcase__search-bar">
              <Search size={14} />
              <span>Search...</span>
            </div>

            <div className="hero-showcase__rewards-row">
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Heart size={18} fill="#0088cc" color="#0088cc" />
                <div className="hero-showcase__rewards-val">
                  100<span>/1100</span>
                </div>
              </div>
              <span className="hero-showcase__pill">Rewards</span>
            </div>

            <div className="hero-showcase__icon-grid">
              <div className="hero-showcase__grid-item">
                <Smartphone size={18} />
                <span>Recharge</span>
              </div>
              <div className="hero-showcase__grid-item">
                <Flame size={18} />
                <span>Gas</span>
              </div>
              <div className="hero-showcase__grid-item">
                <CreditCard size={18} />
                <span>Cards</span>
              </div>
              <div className="hero-showcase__grid-item">
                <ShieldCheck size={18} />
                <span>Insurance</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
