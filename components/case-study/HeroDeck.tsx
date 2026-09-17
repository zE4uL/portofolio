"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";

export type DeckImage = { src: string; caption?: string };

type Props = {
  images: DeckImage[];
  /** Label printed under the deck, e.g. "studio.now.gg". */
  label?: string;
};

/**
 * HeroDeck — a visible, fanned stack of real screenshots for case study heroes.
 * Front card is crisp by default (no hover needed). Hover tilts the stack toward
 * the cursor; click / tap / arrow keys cycle. Works on touch and with reduced motion.
 */
export function HeroDeck({ images, label }: Props) {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const n = images.length;
  const next = useCallback(() => setI((k) => (k + 1) % n), [n]);
  const prev = useCallback(() => setI((k) => (k - 1 + n) % n), [n]);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || reduce.current) return;
    const r = el.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--tx", `${nx}`);
    el.style.setProperty("--ty", `${ny}`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--tx", "0");
    el.style.setProperty("--ty", "0");
  };

  if (n === 0) return null;

  return (
    <div
      className="deck"
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      role="group"
      aria-roledescription="screenshot carousel"
      aria-label={label ? `${label} screens` : "Product screens"}
    >
      <div className="deck-stage">
        {images.map((img, k) => {
          const pos = (k - i + n) % n; // 0 = front
          return (
            <figure
              key={img.src}
              className={`deck-card${pos === 0 ? " is-front" : ""}`}
              style={{ ["--pos" as string]: pos, zIndex: n - pos }}
              aria-hidden={pos !== 0}
              onClick={pos === 0 ? next : undefined}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} alt={pos === 0 ? img.caption ?? "" : ""} loading={k === 0 ? "eager" : "lazy"} draggable={false} />
            </figure>
          );
        })}
      </div>

      <div className="deck-ui">
        <button type="button" className="deck-btn" onClick={prev} aria-label="Previous screen">
          ←
        </button>
        <div className="deck-dots" aria-hidden="true">
          {images.map((img, k) => (
            <button
              type="button"
              key={img.src}
              className={`deck-dot${k === i ? " is-on" : ""}`}
              onClick={() => setI(k)}
              tabIndex={-1}
            />
          ))}
        </div>
        <button type="button" className="deck-btn" onClick={next} aria-label="Next screen">
          →
        </button>
        <span className="deck-caption" aria-live="polite">
          {images[i].caption ?? `${i + 1} / ${n}`}
        </span>
      </div>
    </div>
  );
}

/** Pick named slots from an asset manifest, in order, with optional captions. */
export function deckFromAssets<T extends string>(
  assets: Record<T, { kind: string; src: string } | null>,
  picks: Array<T | [T, string]>
): DeckImage[] {
  const out: DeckImage[] = [];
  for (const p of picks) {
    const [id, caption] = Array.isArray(p) ? p : [p, undefined];
    const a = assets[id];
    if (a && a.kind === "image") out.push({ src: a.src, caption });
  }
  return out;
}
