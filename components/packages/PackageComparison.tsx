"use client";

import { useState } from "react";
import { packages } from "@/data/packages";

const comparison = [
  ["Komplett hemsida", false, true, true],
  ["Google-profil", true, false, true],
  ["Recensionssystem", true, false, true],
  ["Offertflöde", false, true, true],
  ["Grundläggande SEO", false, true, true],
] as const;

export function PackageComparison() {
  const projectPackages = packages.slice(0, 3);
  const [first, setFirst] = useState(0);
  const [second, setSecond] = useState(2);
  return (
    <div className="comparison">
      <div className="comparison__selectors">
        <label>Jämför
          <select value={first} onChange={(event) => setFirst(Number(event.target.value))}>
            {projectPackages.map((item, index) => <option value={index} key={item.slug}>{item.title}</option>)}
          </select>
        </label>
        <span>med</span>
        <label>
          <span className="sr-only">Andra paketet</span>
          <select value={second} onChange={(event) => setSecond(Number(event.target.value))}>
            {projectPackages.map((item, index) => <option value={index} key={item.slug}>{item.title}</option>)}
          </select>
        </label>
      </div>
      <div className="comparison__rows">
        {comparison.map(([name, ...values]) => (
          <div className="comparison__row" key={name}>
            <span>{name}</span>
            <strong>{values[first] ? "Ingår" : "—"}</strong>
            <strong>{values[second] ? "Ingår" : "—"}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
