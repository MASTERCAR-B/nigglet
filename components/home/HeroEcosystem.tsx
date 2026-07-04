"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { EASE } from "@/components/ui/motion";

const SPRING = { type: "spring", stiffness: 110, damping: 14, mass: 0.9 } as const;

const LINES = [
  "M300 300C236 262 162 216 92 162",
  "M300 300C372 272 440 238 506 206",
  "M300 300C344 366 406 448 474 512",
  "M300 300C252 356 184 428 114 498",
];

function Node({
  index,
  className,
  children,
}: {
  index: number;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`eco2-node ${className}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.72, y: 28 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ ...SPRING, delay: 0.3 + index * 0.14 }}
      >
        <motion.div
          animate={{ y: [-4, 5] }}
          transition={{
            duration: 5.6 + index * 0.9,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
            delay: 0.9 + index * 0.7,
          }}
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}

export function HeroEcosystem() {
  const ref = useRef<HTMLDivElement>(null);

  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    ref.current?.style.setProperty("--ecosystem-x", x.toFixed(3));
    ref.current?.style.setProperty("--ecosystem-y", y.toFixed(3));
  };

  const reset = () => {
    ref.current?.style.setProperty("--ecosystem-x", "0");
    ref.current?.style.setProperty("--ecosystem-y", "0");
  };

  return (
    <div
      ref={ref}
      className="ecosystem"
      role="img"
      onPointerMove={move}
      onPointerLeave={reset}
      aria-label="Ett sammanhängande system: hemsida, Google-profil, recensioner och offertförfrågningar som arbetar tillsammans"
    >
      <div className="ecosystem__halo" aria-hidden="true" />
      <div className="ecosystem__orbit" aria-hidden="true" />

      <motion.div
        className="ecosystem__core"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <span>digify</span>
        <small>web</small>
      </motion.div>

      <div aria-hidden="true">
        <Node index={0} className="eco2-node--site">
          <span className="eco2-tag"><b>01</b> Hemsida</span>
          <div className="eco2-card eco2-browser">
            <div className="eco2-browser__bar">
              <i /><i /><i />
              <span>elfirmanorr.se</span>
            </div>
            <div className="eco2-browser__view">
              <Image src="/images/electrician-work-thumb.jpg" alt="" fill sizes="200px" />
              <strong>El i hela Storstockholm</strong>
            </div>
          </div>
        </Node>

        <Node index={1} className="eco2-node--listing">
          <span className="eco2-tag"><b>02</b> Google-profil</span>
          <div className="eco2-card eco2-listing">
            <div className="eco2-listing__thumb">
              <Image src="/images/electrician-portrait.jpg" alt="" fill sizes="80px" />
            </div>
            <div className="eco2-listing__body">
              <strong>Elfirma Norr AB</strong>
              <span className="eco2-stars"><b>4,8</b> <i>★★★★★</i> (127)</span>
              <small>Öppet · Stänger 17</small>
            </div>
          </div>
        </Node>

        <Node index={2} className="eco2-node--review">
          <span className="eco2-tag"><b>03</b> Recensioner</span>
          <div className="eco2-card eco2-review">
            <div className="eco2-review__head">
              <span className="eco2-review__avatar">
                <Image src="/images/carpenter-work-thumb.jpg" alt="" fill sizes="48px" />
              </span>
              <span className="eco2-stars"><i>★★★★★</i></span>
            </div>
            <p>”Snabba, tydliga och proffsiga.”</p>
            <small>— Anna L.</small>
          </div>
        </Node>

        <Node index={3} className="eco2-node--form">
          <span className="eco2-tag"><b>04</b> Offert</span>
          <div className="eco2-card eco2-form">
            <div className="eco2-form__row">
              <span>
                <small>Typ av arbete</small>
                <strong>Elinstallation</strong>
              </span>
              <i>✓</i>
            </div>
            <div className="eco2-form__row">
              <span>
                <small>Ort</small>
                <strong>Täby</strong>
              </span>
              <i>✓</i>
            </div>
            <div className="eco2-form__submit">Skicka förfrågan</div>
          </div>
        </Node>
      </div>

      <svg className="eco2-lines" viewBox="0 0 600 600" aria-hidden="true">
        {LINES.map((d, index) => (
          <motion.path
            key={d}
            d={d}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.55 }}
            transition={{ duration: 0.9, ease: EASE, delay: 1.15 + index * 0.15 }}
          />
        ))}
      </svg>

      <motion.div
        className="eco2-caption"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 1.7 }}
      >
        <span className="status-dot" />
        Delarna arbetar tillsammans
      </motion.div>
    </div>
  );
}
