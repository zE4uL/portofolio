"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { Reveal } from "./primitives";
import { WORK, type WorkTile } from "./data";

function Tile({ tile, index }: { tile: WorkTile; index: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(my, { stiffness: 160, damping: 20 });
  const ry = useSpring(mx, { stiffness: 160, damping: 20 });
  const ix = useSpring(mx, { stiffness: 120, damping: 20 });
  const iy = useSpring(my, { stiffness: 120, damping: 20 });

  // Hover: cycle through extra screenshots so the tile shows the product, not one still.
  const frames = [tile.image, ...(tile.frames ?? [])];
  const [hovering, setHovering] = useState(false);
  const [frame, setFrame] = useState(0);
  useEffect(() => {
    if (!hovering || reduce || frames.length < 2) return;
    const id = setInterval(() => setFrame((f) => (f + 1) % frames.length), 900);
    return () => clearInterval(id);
  }, [hovering, reduce, frames.length]);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    mx.set(nx);
    my.set(ny);
  };
  const onEnter = () => setHovering(true);
  const onLeave = () => {
    mx.set(0);
    my.set(0);
    setHovering(false);
    setFrame(0);
  };

  return (
    <Reveal as="li" className={`hm-tile${tile.wide ? " is-wide" : ""}`} delay={0.05 * (index % 2)}>
      <Link href={`/${tile.slug}`} className="hm-tile-link" aria-label={`${tile.title}: ${tile.line}`}>
        <motion.div
          ref={ref}
          className="hm-frame"
          onMouseMove={onMove}
          onMouseEnter={onEnter}
          onMouseLeave={onLeave}
          style={{
            rotateX: useTransformDeg(rx, -4),
            rotateY: useTransformDeg(ry, 6),
          }}
        >
          <div className="hm-frame-bar" aria-hidden="true">
            <span className="hm-frame-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="hm-frame-url">{tile.url}</span>
            <span className="hm-frame-years">{tile.years}</span>
          </div>
          <motion.div
            className="hm-frame-img"
            style={{
              x: useTransformPx(ix, -14),
              y: useTransformPx(iy, -10),
            }}
          >
            {frames.map((src, k) => (
              <Image
                key={src}
                src={src}
                alt={k === 0 ? tile.imageAlt : ""}
                fill
                sizes={tile.wide ? "(max-width: 900px) 100vw, 1240px" : "(max-width: 900px) 100vw, 620px"}
                style={{ objectFit: "cover", objectPosition: k === 0 ? tile.position ?? "50% 50%" : "50% 0%", opacity: k === frame ? 1 : 0, transition: "opacity .45s ease" }}
                priority={index === 0 && k === 0}
                loading={k === 0 ? undefined : "lazy"}
              />
            ))}
            {frames.length > 1 && (
              <span className="hm-frame-dots-nav" aria-hidden="true">
                {frames.map((_, k) => (
                  <i key={k} className={k === frame ? "is-on" : ""} />
                ))}
              </span>
            )}
          </motion.div>
          <span className="hm-chip hm-chip--role">{tile.role}</span>
          <span className="hm-tile-go" aria-hidden="true">
            ↗
          </span>
        </motion.div>

        <div className="hm-tile-body">
          <div className="hm-tile-head">
            <h3 className="hm-tile-title">{tile.title}</h3>
            <span className="hm-sticker">{tile.metric}</span>
          </div>
          <p className="hm-tile-line">{tile.line}</p>
        </div>
      </Link>
    </Reveal>
  );
}

/* Small helpers so we can map -0.5..0.5 into a transform range without extra imports. */
import { useTransform, type MotionValue } from "framer-motion";
function useTransformDeg(v: MotionValue<number>, max: number) {
  return useTransform(v, [-0.5, 0.5], [`${max}deg`, `${-max}deg`]);
}
function useTransformPx(v: MotionValue<number>, max: number) {
  return useTransform(v, [-0.5, 0.5], [`${-max}px`, `${max}px`]);
}

export default function WorkGrid() {
  return (
    <section className="hm-section" id="work" aria-labelledby="work-title">
      <div className="hm-wrap">
        <Reveal className="hm-section-head">
          <p className="hm-kicker">
            <span className="hm-kicker-num">01</span> Selected work
          </p>
          <h2 className="hm-h2" id="work-title">
            Six things I would <em>show you first</em>.
          </h2>
          <p className="hm-section-sub">
            Real screens, real numbers, and the decisions behind them. Each one opens a full case study.
          </p>
        </Reveal>

        <ul className="hm-work-grid">
          {WORK.map((t, i) => (
            <Tile key={t.slug} tile={t} index={i} />
          ))}
        </ul>

        <Reveal className="hm-earlier">
          <span className="hm-earlier-label">Earlier</span>
          <Link href="/amway-india" className="hm-earlier-link">
            Amway India, app + web redesign and design system, 2020–21 <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
