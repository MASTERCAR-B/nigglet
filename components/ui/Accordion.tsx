"use client";

import { useId, useState } from "react";

export function Accordion({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();

  return (
    <div className={`accordion ${open ? "is-open" : ""}`}>
      <button
        type="button"
        className="accordion__trigger"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
      >
        <span>{title}</span>
        <span className="accordion__plus" aria-hidden="true" />
      </button>
      <div id={id} className="accordion__grid" aria-hidden={!open}>
        <div className="accordion__inner">
          <div className="accordion__body">{children}</div>
        </div>
      </div>
    </div>
  );
}
