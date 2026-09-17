"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Reveal } from "./primitives";
import { CAREER } from "./data";

export default function CareerSlider() {
  const last = CAREER.length - 1;
  const [i, setI] = useState(last);
  const [touched, setTouched] = useState(false);
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Auto-scrub from the start once the section is in view, until the visitor grabs it.
  useEffect(() => {
    if (touched || reduce || !inView) return;
    let step = 0;
    let id: ReturnType<typeof setTimeout>;
    const tick = () => {
      setI(step);
      step += 1;
      if (step <= last) id = setTimeout(tick, 1500);
    };
    id = setTimeout(tick, 0);
    return () => clearTimeout(id);
  }, [inView, touched, reduce, last]);

  const stop = CAREER[i];
  const pct = (i / last) * 100;

  return (
    <section className="hm-section" id="career" aria-labelledby="career-title" ref={sectionRef}>
      <div className="hm-wrap">
        <Reveal className="hm-section-head">
          <p className="hm-kicker">
            <span className="hm-kicker-num">03</span> Seven years
          </p>
          <h2 className="hm-h2" id="career-title">
            Agency to product company to <em>0 → 1 lead</em>. Drag the slider.
          </h2>
        </Reveal>

        <Reveal className="hm-slider">
          <div className="hm-slider-track" style={{ ["--pct" as string]: `${pct}%` }}>
            <input
              type="range"
              min={0}
              max={last}
              step={1}
              value={i}
              aria-label="Career timeline"
              aria-valuetext={`${stop.year}, ${stop.role} at ${stop.company}`}
              onChange={(e) => {
                setTouched(true);
                setI(Number(e.target.value));
              }}
              onPointerDown={() => setTouched(true)}
            />
            <div className="hm-slider-ticks" aria-hidden="true">
              {CAREER.map((c, k) => (
                <button
                  type="button"
                  key={c.year + c.company}
                  className={`hm-tick${k === i ? " is-active" : ""}${k < i ? " is-past" : ""}`}
                  onClick={() => {
                    setTouched(true);
                    setI(k);
                  }}
                  tabIndex={-1}
                >
                  <span className="hm-tick-dot" />
                  <span className="hm-tick-year">{c.year}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="hm-slider-card">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={i}
                className="hm-slider-card-inner"
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="hm-slider-year">{stop.year}</p>
                <h3 className="hm-slider-role">{stop.role}</h3>
                <p className="hm-slider-co">{stop.company}</p>
                <p className="hm-slider-note">{stop.note}</p>
                <ul className="hm-tags">
                  {stop.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
            <span className="hm-slider-count" aria-hidden="true">
              {String(i + 1).padStart(2, "0")} / {String(CAREER.length).padStart(2, "0")}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
