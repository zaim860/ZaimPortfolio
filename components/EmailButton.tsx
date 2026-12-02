"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

type Props = {
  label: string;
  email: string;
  placement: "top" | "bottom"; // where the popout appears, so two open popouts never overlap
};

// Button that pops out a bubble with the email address instead of opening the mail app.
export default function EmailButton({ label, email, placement }: Props) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shift, setShift] = useState(0); // keeps the bubble inside the screen on small phones
  const wrap = useRef<HTMLSpanElement>(null);
  const bubble = useRef<HTMLDivElement>(null);

  // close on outside click / Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // nudge the bubble left if it would run off the right edge of the screen
  useLayoutEffect(() => {
    if (!open) {
      setShift(0);
      return;
    }
    const rect = bubble.current?.getBoundingClientRect();
    if (rect) setShift(Math.min(0, window.innerWidth - 12 - rect.right));
  }, [open]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard blocked: the address is still selectable */
    }
  };

  return (
    <span ref={wrap} className={`email ${open ? "email--open" : ""}`}>
      <button type="button" className="btn" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {label}
      </button>
      {open && (
        <div
          ref={bubble}
          role="dialog"
          aria-label={label}
          className={`popout popout--${placement}`}
          style={{ "--shift": `${shift}px` } as React.CSSProperties}
        >
          <p className="popout__email">{email}</p>
          <div className="popout__actions">
            <button type="button" className="btn btn--small" onClick={copy}>
              {copied ? "Copied!" : "Copy"}
            </button>
            <a className="btn btn--small btn--yellow" href={`mailto:${email}`}>
              Mail app
            </a>
          </div>
        </div>
      )}
    </span>
  );
}