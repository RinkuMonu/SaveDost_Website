import Link from "next/link";
import { ArrowRight, Gift, LockKeyhole, ShieldCheck, Sparkles } from "lucide-react";
import styles from "./GiftCardsHero.module.css";

export default function GiftCardsHero({
  eyebrow = "finUnique Gift Cards Collection",
  title = "Timeless digital gifting for every milestone & celebration",
  subtitle = "Discover curated brand and prepaid bank gift cards crafted for effortless personal gifting, festive moments, and thoughtful corporate rewards—delivered digitally and protected inside your account.",
  primaryHref = "#gift-card-categories",
  primaryLabel = "Explore Gift Cards",
  secondaryHref = "#how-it-works",
  secondaryLabel = "How It Works",
  rounded = false,
}) {
  return (
    <section
      aria-label="Gift Cards overview banner"
      className={`${styles.hero} ${rounded ? styles.heroRounded : ""}`}
    >
      <div className={styles.patternOverlay} aria-hidden="true" />
      <div
        className={`${styles.goldRule} h-[1.5px] w-full opacity-70`}
        aria-hidden="true"
      />

      <div
        className={`relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10 ${
          rounded ? "lg:px-12 lg:py-16" : "lg:px-10 lg:py-20"
        }`}
      >
        {/* Left Copy */}
        <div className="max-w-2xl">
          <span
            className={`${styles.eyebrow} inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em]`}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {eyebrow}
          </span>

          <h1
            className={`${styles.serifHeading} mt-6 text-3xl font-normal leading-[1.12] text-[#faf6ee] sm:text-5xl lg:text-[3.4rem]`}
          >
            {title}
          </h1>

          <div
            className="mt-6 h-[1px] w-20 bg-gradient-to-r from-[#d4af6a] to-transparent"
            aria-hidden="true"
          />

          <p className={`${styles.ivoryMuted} mt-5 max-w-xl text-base leading-7 sm:text-[1.0625rem]`}>
            {subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={primaryHref}
              className={`${styles.primaryBtn} inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold tracking-wide`}
            >
              {primaryLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            {secondaryHref && secondaryLabel ? (
              secondaryHref.startsWith("#") ? (
                <a
                  href={secondaryHref}
                  className={`${styles.secondaryBtn} inline-flex items-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold`}
                >
                  {secondaryLabel}
                </a>
              ) : (
                <Link
                  href={secondaryHref}
                  className={`${styles.secondaryBtn} inline-flex items-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold`}
                >
                  {secondaryLabel}
                </Link>
              )
            ) : null}
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#d4af6a]/20 pt-6 text-xs font-medium text-[#ede3cf]">
            <li className="inline-flex items-center gap-2">
              <Gift className="h-4 w-4 text-[#dfc185]" aria-hidden="true" />
              Brand &amp; Bank Prepaid Cards
            </li>
            <li className="inline-flex items-center gap-2">
              <LockKeyhole className="h-4 w-4 text-[#dfc185]" aria-hidden="true" />
              Masked Codes Until Reveal
            </li>
            <li className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#dfc185]" aria-hidden="true" />
              Personal &amp; Corporate Ready
            </li>
          </ul>
        </div>

        {/* Right Dual Metallic Gift Card Visual */}
        <div className={`${styles.cardStage} mx-auto flex w-full max-w-[440px] items-center justify-center py-8 sm:py-10`}>
          <div className={styles.haloRing} aria-hidden="true" />

          {/* Back Ivory Card */}
          <div
            className={`${styles.cardIvory} absolute h-[200px] w-[300px] rounded-2xl p-5 sm:h-[220px] sm:w-[350px] sm:p-6`}
            aria-hidden="true"
          >
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#8c6b2f]">
                    Prepaid Privilege
                  </p>
                  <p className={`${styles.serifHeading} mt-1 text-lg text-[#0b1e36]`}>
                    Celebration Edition
                  </p>
                </div>
                <span className="grid h-9 w-9 place-items-center rounded-full border border-[#cfa862]/60 bg-[#fbf5e8] text-[#8c6b2f]">
                  <Gift className="h-4 w-4" />
                </span>
              </div>

              <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#cfa862]/60 to-transparent" />

              <div className="flex items-end justify-between">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5e4d2e]">
                  Digital E-Voucher
                </p>
                <p className={`${styles.serifHeading} text-xs tracking-[0.14em] text-[#0b1e36]`}>
                  finUnique
                </p>
              </div>
            </div>
          </div>

          {/* Front Navy & Champagne Gold Card */}
          <div
            className={`${styles.cardNavy} relative z-10 h-[210px] w-[312px] rounded-2xl p-6 sm:h-[232px] sm:w-[372px] sm:p-7`}
            role="img"
            aria-label="Illustration of a navy blue and champagne gold finUnique digital gift card"
          >
            {/* Inner filigree frame */}
            <div
              className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#d4af6a]/28"
              aria-hidden="true"
            />

            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className={`${styles.goldText} text-[10px] font-semibold uppercase tracking-[0.26em]`}>
                    Digital Gift Card
                  </p>
                  <p className={`${styles.serifHeading} mt-1.5 text-2xl text-[#faf6ee] sm:text-[1.7rem]`}>
                    finUnique
                  </p>
                </div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e5cfa0]/45 bg-[#d4af6a]/12 text-[#ecd7ab]">
                  <Gift className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className={`${styles.chip} block h-8 w-11 rounded-md`}
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <div className="h-1.5 w-20 rounded-full bg-[#e5cfa0]/30" />
                  <div className="h-1.5 w-12 rounded-full bg-[#faf6ee]/20" />
                </div>
              </div>

              <div className="flex items-end justify-between border-t border-[#d4af6a]/22 pt-3">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#ede3cf]/70">
                    For Personal &amp; Business Gifting
                  </p>
                  <p className={`${styles.goldText} mt-0.5 text-xs font-semibold tracking-[0.16em]`}>
                    • • • •  • • • •  VOUCHER
                  </p>
                </div>
                <span className="rounded-full border border-[#e5cfa0]/40 bg-[#faf6ee]/8 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#f3e4c3]">
                  Digital
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`${styles.goldRule} h-[1px] w-full opacity-55`}
        aria-hidden="true"
      />
    </section>
  );
}
