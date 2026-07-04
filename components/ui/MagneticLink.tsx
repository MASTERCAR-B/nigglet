"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";

export function MagneticLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "text";
}) {
  const move = (event: MouseEvent<HTMLAnchorElement>) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.12;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.16;
    target.style.setProperty("--mx", `${x}px`);
    target.style.setProperty("--my", `${y}px`);
  };

  const reset = (event: MouseEvent<HTMLAnchorElement>) => {
    event.currentTarget.style.setProperty("--mx", "0px");
    event.currentTarget.style.setProperty("--my", "0px");
  };

  return (
    <Link
      href={href}
      className={`button button--${variant}`}
      onMouseMove={move}
      onMouseLeave={reset}
      data-cursor="Öppna"
    >
      <span>{children}</span>
      <span className="button__arrow" aria-hidden="true">↗</span>
    </Link>
  );
}
