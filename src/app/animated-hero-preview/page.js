"use client";

import "./hero-showcase.css";
import {
  Bell,
  Bolt,
  CreditCard,
  Flame,
  Heart,
  QrCode,
  Search,
  Settings,
  ShieldCheck,
  Smartphone,
  Star,
  Tv,
  Wifi,
} from "lucide-react";

export default function AnimatedHeroPreview() {
  return (
    <section className="hero-showcase" aria-label="Finunique Hero Showcase">
      <div className="hero-showcase__bg-orb hero-showcase__bg-orb--left" aria-hidden="true" />
      <div className="hero-showcase__bg-orb hero-showcase__bg-orb--right" aria-hidden="true" />

      <div className="hero-showcase__container">
        <h1 className="hero-showcase__title">
          Payments made <span>simple</span>
          <br />
          for everyday India
        </h1>

        <div className="hero-showcase__meta-row">
          <div className="hero-showcase__qr-block">
            <div className="hero-showcase__qr-box" aria-hidden="true">
              <QrCode size={48} color="#0c2d3e" strokeWidth={1.75} />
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

          {/* Center Phone Mockup */}
          <div className="hero-showcase__phone">
            <div className="hero-showcase__phone-screen">
              <div className="hero-showcase__phone-notch" aria-hidden="true" />

              <div className="hero-showcase__phone-header">
                <div>
                  <div style={{ fontSize: "0.72rem", color: "#4a6572" }}>Welcome back</div>
                  <div style={{ fontSize: "0.95rem", fontWeight: 800, color: "#0c2d3e" }}>
                    Hello, User
                  </div>
                </div>
                <div style={{ display: "flex", gap: "0.45rem", color: "#084c61" }}>
                  <Bell size={18} />
                  <Settings size={18} />
                </div>
              </div>

              <div className="hero-showcase__phone-balance">
                <div className="hero-showcase__phone-balance-label">Total Balance</div>
                <div className="hero-showcase__phone-balance-amount">₹12,450.75</div>
              </div>

              <div className="hero-showcase__search-bar">
                <Search size={14} />
                <span>Search services...</span>
              </div>

              <div className="hero-showcase__phone-services">
                <div className="hero-showcase__phone-svc">
                  <Smartphone size={18} className="hero-showcase__phone-svc-icon" />
                  <span>Mobile</span>
                </div>
                <div className="hero-showcase__phone-svc">
                  <Tv size={18} className="hero-showcase__phone-svc-icon" />
                  <span>DTH</span>
                </div>
                <div className="hero-showcase__phone-svc">
                  <Bolt size={18} className="hero-showcase__phone-svc-icon" />
                  <span>Power</span>
                </div>
                <div className="hero-showcase__phone-svc">
                  <Wifi size={18} className="hero-showcase__phone-svc-icon" />
                  <span>FASTag</span>
                </div>
              </div>

              <div className="hero-showcase__phone-footer">
                <strong>Popular Services</strong>
                <span>See All</span>
              </div>
            </div>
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
              </div>
              <div className="hero-showcase__grid-item">
                <Flame size={18} />
              </div>
              <div className="hero-showcase__grid-item">
                <CreditCard size={18} />
              </div>
              <div className="hero-showcase__grid-item">
                <ShieldCheck size={18} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
