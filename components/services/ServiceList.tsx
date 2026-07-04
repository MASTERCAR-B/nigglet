"use client";

import { useState } from "react";
import Link from "next/link";
import { services } from "@/data/services";

export function ServiceList({ compact = false }: { compact?: boolean }) {
  const shown = compact ? services.slice(0, 6) : services;
  const [active, setActive] = useState(shown[0].slug);
  const selected = shown.find((service) => service.slug === active) ?? shown[0];

  return (
    <div className={`service-explorer ${compact ? "service-explorer--compact" : ""}`}>
      <div className="service-explorer__list" role="list">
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
          </button>
        ))}
      </div>
      <div className="service-explorer__detail" aria-live="polite">
        <span className="service-explorer__index">{selected.number} / {String(shown.length).padStart(2, "0")}</span>
        <h3>{selected.title}</h3>
        <p className="lead-small">{selected.short}</p>
        <p>{selected.description}</p>
        <ul>
          {selected.includes.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <p className="service-explorer__note">{selected.note}</p>
        {!compact && <Link href={`/kontakt?tjanst=${selected.slug}`}>Fråga om tjänsten ↗</Link>}
      </div>
    </div>
  );
}
