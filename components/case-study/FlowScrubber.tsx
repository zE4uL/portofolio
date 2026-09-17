"use client";

import { useState } from "react";

export type ScrubStep = { src: string; title: string; note?: string };

type Props = {
  steps: ScrubStep[];
  /** Caption above the frame, e.g. "The six-step publish flow". */
  title?: string;
  aspect?: string;
};

/**
 * FlowScrubber — compresses a multi-step flow into one frame with a range slider
 * (the home page's career slider, reused as a live component). Drag or use arrow keys to
 * move through the steps; the title and note update beneath. Perfect for Skim mode where a
 * 6-screen stack would otherwise be 6 viewports tall.
 */
export default function FlowScrubber({ steps, title, aspect = "16 / 9" }: Props) {
  const [i, setI] = useState(0);
  const last = steps.length - 1;
  if (steps.length === 0) return null;
  const step = steps[i];
  const pct = last > 0 ? (i / last) * 100 : 0;

  return (
    <figure className="scrubber">
      {title && <figcaption className="scrubber-title">{title}</figcaption>}
      <div className="scrubber-frame" style={{ aspectRatio: aspect }}>
        {steps.map((s, k) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={s.src + k} src={s.src} alt={s.title} className={k === i ? "is-on" : ""} loading={k === 0 ? "eager" : "lazy"} draggable={false} />
        ))}
        <span className="scrubber-step">
          {String(i + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
        </span>
      </div>
      <div className="scrubber-track" style={{ ["--pct" as string]: `${pct}%` }}>
        <input
          type="range"
          min={0}
          max={last}
          step={1}
          value={i}
          onChange={(e) => setI(Number(e.target.value))}
          aria-label={title ? `${title}, step` : "Flow step"}
          aria-valuetext={`${i + 1} of ${steps.length}: ${step.title}`}
        />
        <div className="scrubber-ticks" aria-hidden="true">
          {steps.map((s, k) => (
            <button type="button" key={s.src + "t" + k} className={`scrubber-tick${k === i ? " is-active" : ""}${k < i ? " is-past" : ""}`} onClick={() => setI(k)} tabIndex={-1}>
              <span />
            </button>
          ))}
        </div>
      </div>
      <div className="scrubber-meta">
        <h4>{step.title}</h4>
        {step.note && <p>{step.note}</p>}
      </div>
    </figure>
  );
}
