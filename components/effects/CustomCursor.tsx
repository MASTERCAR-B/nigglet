"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;

    let x = -100;
    let y = -100;
    let tx = -100;
    let ty = -100;
    let raf = 0;

    const move = (event: PointerEvent) => {
      tx = event.clientX;
      ty = event.clientY;
      cursor.classList.add("is-visible");
      const interactive = (event.target as Element | null)?.closest("[data-cursor]");
      cursor.classList.toggle("is-active", Boolean(interactive));
      cursor.dataset.label = interactive?.getAttribute("data-cursor") || "";
    };
    const leave = () => cursor.classList.remove("is-visible");
    const clearActive = () => {
      cursor.classList.remove("is-active");
      cursor.dataset.label = "";
    };
    const tick = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", clearActive, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", clearActive);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, []);

  return <div ref={cursorRef} className="custom-cursor" aria-hidden="true"><span /></div>;
}
