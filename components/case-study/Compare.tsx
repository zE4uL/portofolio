"use client";

import { useCallback, useId, useRef, useState, type PointerEvent as RPointerEvent } from "react";

type Side = { src: string; label: string; alt?: string };

type Props = {
  before: Side;
  after: Side;
  /** Figure caption shown under the compare. */
  caption?: string;
  /** Aspect ratio of the frame, default "16 / 9". */
  aspect?: string;
  /** Initial divider position 0..100, default 50. */
  initial?: number;
  /** Prefix marks for the two labels. Defaults read as killed (×) vs shipped (→); pass neutral marks for staged pairs. */
  beforeMark?: string;
  afterMark?: string;
};

/**
 * Compare — a draggable before/after reveal for "killed vs shipped" decisions.
 * The divider is a real range input (keyboard + screen reader friendly); pointer drag
 * anywhere on the frame also moves it. Works on touch.
 */
export default function Compare({ before, after, caption, aspect = "16 / 9", initial = 50, beforeMark = "×", afterMark = "→" }: Props) {
  const [pos, setPos] = useState(initial);
  const [dragging, setDragging] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();

  const setFromPointer = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const p = ((clientX - r.left) / r.width) * 100;
    setPos(Math.max(2, Math.min(98, p)));
  }, []);

  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).tagName === "INPUT") return;
    setDragging(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setFromPointer(e.clientX);
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    if (dragging) setFromPointer(e.clientX);
  };
  const onUp = () => setDragging(false);

  return (
    <figure className={`compare${dragging ? " is-dragging" : ""}`}>
      <div
        className="compare-frame"
        ref={ref}
        style={{ aspectRatio: aspect, ["--pos" as string]: `${pos}%` }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="compare-img compare-img--before" src={before.src} alt={before.alt ?? before.label} loading="lazy" draggable={false} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="compare-img compare-img--after" src={after.src} alt={after.alt ?? after.label} loading="lazy" draggable={false} />
        <span className="compare-tag compare-tag--before">{beforeMark} {before.label}</span>
        <span className="compare-tag compare-tag--after">{afterMark} {after.label}</span>
        <span className="compare-divider" aria-hidden="true">
          <span className="compare-handle">⇆</span>
        </span>
        <input
          id={id}
          className="compare-range"
          type="range"
          min={0}
          max={100}
          step={0.5}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Reveal ${after.label} over ${before.label}`}
        />
      </div>
      {caption && <figcaption className="compare-caption">{caption}</figcaption>}
    </figure>
  );
}
