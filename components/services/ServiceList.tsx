"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { services } from "@/data/services";
import { EASE } from "@/components/ui/motion";
import "@/app/styles/services-v2.css";

const media: Record<string, { src: string; alt: string }> = {
  foretagshemsidor: { src: "/images/office-craft.jpg", alt: "Laptop, kaffe och anteckningsbok på ett mörkt träbord" },
  "google-business-profile": { src: "/images/hands-phone.jpg", alt: "Händer som söker på en smartphone" },
  recensionssystem: { src: "/images/barber-work.jpg", alt: "Barberare som trimmar en kunds skägg" },
  offertautomation: { src: "/images/builder-site.jpg", alt: "Byggarbetare i varselkläder på en byggarbetsplats" },
  "lokal-teknisk-seo": { src: "/images/stockholm.jpg", alt: "Stockholms silhuett i varmt kvällsljus" },
  "sociala-medier": { src: "/images/restaurant-interior.jpg", alt: "Upplagd maträtt i levande ljus på restaurang" },
  webbplatsforbattringar: { src: "/images/electrician-work.jpg", alt: "Elektriker som mäter och felsöker i ett elskåp" },
  "hosting-drift": { src: "/images/electrician-portrait.jpg", alt: "Elektriker som underhåller en installation på plats" },
  "e-handel": { src: "/images/carpenter-work.jpg", alt: "Hantverkare vid sin arbetsbänk i varmt lampljus" },
  specialprojekt: { src: "/images/hands-phone.jpg", alt: "Händer som använder ett digitalt verktyg i mobilen" },
};

export function ServiceList({ compact = false }: { compact?: boolean }) {
  const shown = compact ? services.slice(0, 6) : services;
  const [active, setActive] = useState(shown[0].slug);
  const selected = shown.find((service) => service.slug === active) ?? shown[0];
  const image = media[selected.slug] ?? media.foretagshemsidor;
  const indicatorId = useId();

  return (
    <div className={`service-explorer ${compact ? "service-explorer--compact" : ""}`}>
      <div className="service-explorer__list">
        {shown.map((service) => (
          <button
            key={service.slug}
            type="button"
            className={active === service.slug ? "is-active" : ""}
            onClick={() => setActive(service.slug)}
            onMouseEnter={() => setActive(service.slug)}
            aria-pressed={active === service.slug}
          >
            <span>{service.number}</span>
            <strong>{service.title}</strong>
            <span className="service-explorer__arrow">↗</span>
            {active === service.slug && (
              <motion.span
                className="service-explorer__indicator"
                layoutId={`service-indicator-${indicatorId}`}
                transition={{ duration: 0.45, ease: EASE }}
                aria-hidden="true"
              />
            )}
          </button>
        ))}
      </div>
      <div className="service-explorer__detail" aria-live="polite">
        <div className="service-explorer__media">
          <AnimatePresence initial={false}>
            <motion.div
              key={image.src}
              className="service-explorer__media-frame"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <Image src={image.src} alt={image.alt} fill sizes="(max-width: 820px) 100vw, 40vw" />
            </motion.div>
          </AnimatePresence>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={selected.slug}
            className="service-explorer__body"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <span className="service-explorer__index">{selected.number} / {String(shown.length).padStart(2, "0")}</span>
            <h3>{selected.title}</h3>
            <p className="lead-small">{selected.short}</p>
            <p>{selected.description}</p>
            <ul>
              {selected.includes.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <p className="service-explorer__note">{selected.note}</p>
            {!compact && <Link href={`/kontakt?tjanst=${selected.slug}`}>Fråga om tjänsten ↗</Link>}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
