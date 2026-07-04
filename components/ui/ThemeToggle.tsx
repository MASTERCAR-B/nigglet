"use client";

import { useRef } from "react";

type Theme = "light" | "dark";
type TransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> };
};

export function ThemeToggle({ inMenu = false }: { inMenu?: boolean }) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const toggleTheme = () => {
    const theme: Theme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    const nextTheme: Theme = theme === "light" ? "dark" : "light";
    const root = document.documentElement;
    const rect = buttonRef.current?.getBoundingClientRect();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const apply = () => {
      root.dataset.theme = nextTheme;
      root.style.colorScheme = nextTheme;
      localStorage.setItem("butter-theme", nextTheme);
    };

    if (!rect || reduced || !(document as TransitionDocument).startViewTransition) {
      apply();
      return;
    }

    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    root.style.setProperty("--theme-x", `${x}px`);
    root.style.setProperty("--theme-y", `${y}px`);
    root.style.setProperty("--theme-radius", `${radius}px`);
    root.dataset.themeTransition = "active";

    const transition = (document as TransitionDocument).startViewTransition?.(apply);
    transition?.finished.finally(() => {
      delete root.dataset.themeTransition;
    });
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      className={`theme-toggle ${inMenu ? "theme-toggle--menu" : ""}`}
      onClick={toggleTheme}
      aria-label="Byt mellan ljust och mörkt tema"
      title="Byt tema"
    >
      <span className="theme-toggle__track" aria-hidden="true">
        <span className="theme-toggle__orb" />
      </span>
    </button>
  );
}
