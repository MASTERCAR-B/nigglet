"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { navigation, site } from "@/data/site";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-locked", menuOpen);
    if (menuOpen) requestAnimationFrame(() => closeRef.current?.focus());
    return () => document.body.classList.remove("menu-locked");
  }, [menuOpen]);

  return (
    <>
      <header className={`header ${compact ? "is-compact" : ""}`}>
        <Link href="/" className="brand" aria-label={`${site.name}, startsida`}>
          <span className="brand__glyph" aria-hidden="true">d</span>
          <span>{site.name}</span>
        </Link>
        <nav className="desktop-nav" aria-label="Huvudmeny">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
        </nav>
        <div className="header__actions">
          <Link href="/kontakt" className="header__cta">Starta ett projekt <span>↗</span></Link>
          <ThemeToggle />
          <button
            className="menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            Meny
          </button>
        </div>
      </header>

      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
        <div className="mobile-menu__top">
          <span>{site.name}</span>
          <button ref={closeRef} type="button" onClick={() => setMenuOpen(false)}>Stäng</button>
        </div>
        <nav aria-label="Mobilmeny">
          {navigation.map((item, index) => (
            <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              <span>0{index + 1}</span>{item.label}
            </Link>
          ))}
        </nav>
        <div className="mobile-menu__bottom">
          <Link href="/kontakt" onClick={() => setMenuOpen(false)}>Starta ett projekt ↗</Link>
          <ThemeToggle inMenu />
        </div>
      </div>
    </>
  );
}
