"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "motion/react";
import { EASE, useMounted } from "@/components/ui/motion";

/**
 * Realistic mobile Google-search mockup for the "Glappet" section.
 * The screen is a fixed light artifact (px units, Google grays) so it stays
 * believable in dark theme; the frame + blob integrate with site tokens.
 */

const GOOGLE_INK = "#202124";

const GoogleG = (
  <svg width="27" height="27" viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
);

const Mic = (
  <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285f4" d="M12 14.7a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6.7a3 3 0 0 0 3 3Z" />
    <path d="M5.8 11.2a6.2 6.2 0 0 0 12.4 0" fill="none" stroke="#34a853" strokeWidth="2" strokeLinecap="round" />
    <rect x="11" y="17.6" width="2" height="3" fill="#fbbc04" />
    <rect x="8.2" y="20.8" width="7.6" height="2" rx="1" fill="#ea4335" />
  </svg>
);

const Signal = (
  <svg width="16" height="11" viewBox="0 0 16 11" aria-hidden="true" fill={GOOGLE_INK}>
    <rect x="0" y="7.2" width="3" height="3.8" rx=".8" />
    <rect x="4.2" y="5" width="3" height="6" rx=".8" />
    <rect x="8.4" y="2.6" width="3" height="8.4" rx=".8" />
    <rect x="12.6" y="0" width="3" height="11" rx=".8" />
  </svg>
);

const Wifi = (
  <svg width="15" height="11" viewBox="0 0 16 12" aria-hidden="true" fill={GOOGLE_INK}>
    <path d="M8 11.6 1 4.6C2.9 2.7 5.3 1.6 8 1.6s5.1 1.1 7 3l-7 7Z" />
  </svg>
);

const Battery = (
  <svg width="24" height="12" viewBox="0 0 25 12" aria-hidden="true">
    <rect x=".5" y=".5" width="20" height="11" rx="3.2" fill="none" stroke={GOOGLE_INK} opacity=".38" />
    <rect x="2.2" y="2.2" width="14.5" height="7.6" rx="1.8" fill={GOOGLE_INK} />
    <path d="M22.6 4v4c1.1-.2 1.8-1 1.8-2s-.7-1.8-1.8-2Z" fill={GOOGLE_INK} opacity=".38" />
  </svg>
);

const BrokenImg = (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="#bdc1c6">
    <path d="M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2ZM8.5 13.5l2.5 3 3.5-4.5 4.5 6H5l3.5-4.5Z" />
  </svg>
);

const PhoneIcon = (
  <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true" fill="#1a73e8">
    <path d="M6.6 10.8c1.5 2.9 3.8 5.2 6.7 6.7l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.3c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.1 2.2Z" />
  </svg>
);

const DirIcon = (
  <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true" fill="#1a73e8">
    <path d="M21.7 11.3l-9-9a1 1 0 0 0-1.4 0l-9 9a1 1 0 0 0 0 1.4l9 9a1 1 0 0 0 1.4 0l9-9a1 1 0 0 0 0-1.4ZM14 14.5V12h-4v3H8v-4a1 1 0 0 1 1-1h5V7.5l3.5 3.5-3.5 3.5Z" />
  </svg>
);

const GlobeIcon = (
  <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#1a73e8" strokeWidth="2">
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a14.5 14.5 0 0 1 0 18M12 3a14.5 14.5 0 0 0 0 18" />
  </svg>
);

function Stars({ filled, dim = false }: { filled: number; dim?: boolean }) {
  return (
    <span className="sp-stars" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 24 24">
          <path
            fill={i < filled ? (dim ? "#c7a94f" : "#fbbc04") : "#dadce0"}
            d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
          />
        </svg>
      ))}
    </span>
  );
}

const listingVariant = (delay: number): Variants => ({
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE, delay } },
});

const featuredVariant: Variants = {
  hidden: { opacity: 0, y: 22, boxShadow: "0 1px 2px rgba(60,64,67,.10)" },
  visible: {
    opacity: 1,
    y: [22, 0, 0, -4],
    boxShadow: [
      "0 1px 2px rgba(60,64,67,.10)",
      "0 1px 2px rgba(60,64,67,.10)",
      "0 1px 2px rgba(60,64,67,.10)",
      "0 12px 26px rgba(60,64,67,.20)",
    ],
    transition: {
      duration: 1.8,
      times: [0, 0.35, 0.68, 1],
      ease: EASE,
      delay: 0.32,
      opacity: { duration: 0.55, ease: "easeOut", delay: 0.32 },
    },
  },
};

const ringVariant: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: "easeOut", delay: 1.7 } },
};

const pulseVariant: Variants = {
  hidden: { scale: 1 },
  visible: { scale: [1, 1.07, 1], transition: { duration: 0.55, ease: "easeInOut", delay: 2.2 } },
};

export function SearchPhone() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const mounted = useMounted();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-3.4, -1]);

  return (
    <div
      className="search-phone"
      ref={ref}
      role="img"
      aria-label="Illustration: mobilt Google-sökresultat för ”elektriker nära mig” där ett företag med komplett profil sticker ut."
    >
      <div aria-hidden="true">
        <motion.div className="sp-frame" style={{ rotate: mounted && reduced ? -3 : rotate }}>
          <span className="sp-island" />
          <motion.div
            className="sp-screen"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.45 }}
          >
            <div className="sp-status">
              <span>09:41</span>
              <span className="sp-status__icons">{Signal}{Wifi}{Battery}</span>
            </div>

            <div className="sp-ghead">
              {GoogleG}
              <div className="sp-search">
                <span className="sp-search__q">elektriker nära mig</span>
                {Mic}
              </div>
            </div>

            <div className="sp-chips">
              <span className="sp-chip sp-chip--active">Alla</span>
              <span className="sp-chip">Kartor</span>
              <span className="sp-chip">Bilder</span>
              <span className="sp-chip">Nyheter</span>
            </div>

            <p className="sp-header">Företag i närheten</p>

            <motion.div className="sp-card sp-card--muted" variants={listingVariant(0.16)}>
              <div className="sp-card__body">
                <b>Okänd Elfirma</b>
                <span className="sp-rate">3,9 <Stars filled={4} dim /> (8)</span>
                <span className="sp-meta">Elektriker</span>
                <span className="sp-meta">Öppettider saknas · Ingen webbplats</span>
              </div>
              <span className="sp-thumb sp-thumb--broken">{BrokenImg}</span>
            </motion.div>

            <motion.div className="sp-card sp-card--featured" variants={featuredVariant}>
              <motion.span className="sp-card__ring" variants={ringVariant} />
              <div className="sp-card__row">
                <div className="sp-card__body">
                  <b>Elfirma Norr AB</b>
                  <span className="sp-rate">4,8 <Stars filled={5} /> (127)</span>
                  <span className="sp-meta">Elektriker · Täby</span>
                  <span className="sp-meta"><i className="sp-open">Öppet</i> · Stänger 17:00</span>
                </div>
                <span className="sp-thumb">
                  <Image src="/images/electrician-work-thumb.jpg" alt="Elektriker som mäter i elcentral" width={58} height={58} />
                </span>
              </div>
              <div className="sp-actions">
                <motion.span className="sp-pill" variants={pulseVariant}>{PhoneIcon} Ring</motion.span>
                <span className="sp-pill">{DirIcon} Vägbeskrivning</span>
                <span className="sp-pill">{GlobeIcon} Webbplats</span>
              </div>
            </motion.div>

            <motion.div className="sp-card" variants={listingVariant(0.48)}>
              <div className="sp-card__body">
                <b>Watt &amp; Volt El</b>
                <span className="sp-rate">4,6 <Stars filled={5} /> (43)</span>
                <span className="sp-meta">Elektriker · Sollentuna</span>
              </div>
              <span className="sp-thumb">
                <Image src="/images/electrician-portrait.jpg" alt="Elektriker i gul hjälm vid väggenhet" width={58} height={58} />
              </span>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          className="sp-float"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: EASE, delay: 1.2 }}
        >
          <span className="sp-float__inner">
            <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="var(--accent)" d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
            4,8 · 127 recensioner
          </span>
        </motion.div>
      </div>
    </div>
  );
}
