"use client";

import { useRef, useState } from "react";
import Image from "next/image";

type Props = {
  avatar?: string;
  alt: string;
  position?: string;
  fit?: "contain" | "cover"; // contain = whole photo visible, cover = zoomed-in crop
};

// HELLO! burst. Hover (desktop) or tap (phone) flips it to your photo; do it again to flip back.
export default function HelloBurst({ avatar, alt, position = "center", fit = "contain" }: Props) {
  const [photo, setPhoto] = useState(false);
  const [flips, setFlips] = useState(0);
  const armed = useRef(true); // stops the pop animation from re-triggering itself
  const last = useRef(0);

  if (!avatar) {
    return (
      <div className="burst" aria-hidden="true">
        <span className="burst__text">HELLO!</span>
      </div>
    );
  }

  const toggle = () => {
    setPhoto((p) => !p);
    setFlips((n) => n + 1);
  };

  return (
    <div className="burst-area">
      <div className={`burst-fx ${flips === 0 ? "burst-fx--idle" : ""}`}>
        <button
          type="button"
          className={`burst ${photo ? "burst--photo" : ""} pop-${flips % 2}`}
          aria-label={photo ? "Show hello" : "Reveal my photo"}
          onPointerEnter={(e) => {
            if (e.pointerType !== "mouse" || !armed.current) return;
            armed.current = false;
            last.current = Date.now();
            toggle();
          }}
          onPointerLeave={(e) => {
            if (e.pointerType !== "mouse") return;
            const wait = Math.max(0, 700 - (Date.now() - last.current));
            setTimeout(() => (armed.current = true), wait);
          }}
          onPointerUp={(e) => {
            if (e.pointerType !== "mouse") toggle(); // touch / pen tap
          }}
          onClick={(e) => {
            if (e.detail === 0) toggle(); // keyboard (Enter / Space)
          }}
        >
          <span className="burst__text">HELLO!</span>
          <Image
            src={avatar}
            alt={alt}
            fill
            sizes="300px"
            className={`burst__img burst__img--${fit}`}
            style={{ objectFit: fit, objectPosition: position }}
          />
        </button>
      </div>
      <p className="hint" aria-hidden="true" style={{ visibility: photo ? "hidden" : "visible" }}>
        Who&apos;s behind the HELLO? <span className="only-hover">Hover</span>
        <span className="only-touch">Tap</span> to find out!
      </p>
    </div>
  );
}