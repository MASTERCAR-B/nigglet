"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(!localStorage.getItem("privacy-choice")), 0);
    return () => window.clearTimeout(timer);
  }, []);
  if (!visible) return null;

  const choose = (choice: "necessary" | "analytics") => {
    localStorage.setItem("privacy-choice", choice);
    window.dispatchEvent(new CustomEvent("privacy-choice", { detail: choice }));
    setVisible(false);
  };

  return (
    <aside className="cookie" aria-label="Val för analys">
      <p>Vi använder nödvändig lagring för tema och formulär. Valfri analys laddas först efter ert godkännande. <Link href="/integritet">Läs mer</Link></p>
      <div>
        <button type="button" onClick={() => choose("necessary")}>Endast nödvändiga</button>
        <button type="button" onClick={() => choose("analytics")}>Tillåt analys</button>
      </div>
    </aside>
  );
}
