"use client";

import { useRef } from "react";

const layers = [
  { label: "Hemsida", className: "ecosystem__site" },
  { label: "Google", className: "ecosystem__google" },
  { label: "Recensioner", className: "ecosystem__reviews" },
  { label: "Offert", className: "ecosystem__quote" },
  { label: "Socialt", className: "ecosystem__social" },
];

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
    <div ref={ref} className="ecosystem" onPointerMove={move} onPointerLeave={reset} aria-label="Ett sammanhängande system av hemsida, Google, recensioner, offert och sociala medier">
      <div className="ecosystem__halo" aria-hidden="true" />
      <div className="ecosystem__orbit" aria-hidden="true" />
      <div className="ecosystem__core">
        <span>digify</span>
        <small>web</small>
      </div>
      {layers.map((layer, index) => (
        <div key={layer.label} className={`ecosystem__node ${layer.className}`}>
          <span>0{index + 1}</span>
          <strong>{layer.label}</strong>
        </div>
      ))}
      <svg className="ecosystem__lines" viewBox="0 0 600 600" aria-hidden="true">
        <path d="M300 300C260 194 176 177 115 214M300 300c95-52 155-16 179 38M300 300c-46 83-28 158 39 202M300 300c-99 31-153 84-152 154M300 300c62-69 72-139 23-207" />
      </svg>
      <div className="ecosystem__caption">
        <span className="status-dot" />
        Delarna arbetar tillsammans
      </div>
    </div>
  );
}
