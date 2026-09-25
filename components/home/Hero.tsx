"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CountUp, ISTClock, Magnetic, Toggle } from "./primitives";
import { EMAIL, STATS } from "./data";

type Props = { theme: "light" | "dark"; onToggleTheme: () => void };

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero({ theme, onToggleTheme }: Props) {
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const rise = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay: 0.08 * i, ease },
        };

  return (
    <section className="hm-hero" id="top" aria-labelledby="hero-title">
      <div className="hm-wrap">
        <motion.div className="hm-status" {...rise(0)}>
          <span className="hm-status-chip">
            <span className="hm-live-dot" aria-hidden="true" />
            Open to Senior / Lead roles
          </span>
          <span className="hm-status-meta">
            Delhi NCR · <ISTClock /> · remote-friendly
          </span>
        </motion.div>

        <motion.p className="hm-eyebrow" {...rise(1)}>
          Ziaul Islam · Senior Product Designer · BlueStacks / now.gg
        </motion.p>

        <motion.h1 className="hm-h1" id="hero-title" {...rise(2)}>
          I{" "}
          <motion.span
            className="hm-avatar"
            whileHover={reduce ? undefined : { rotate: 8, scale: 1.08 }}
            transition={{ type: "spring", stiffness: 300, damping: 14 }}
            aria-hidden="true"
          >
            <Image src="/images/profile/ziaul.jpg" alt="" width={112} height={112} priority />
          </motion.span>{" "}
          design AI products and the <em>design systems</em> that ship{" "}
          <span className="hm-nowrap">
            them
            <span className="hm-h1-toggle">
              <Toggle on={theme === "dark"} onChange={onToggleTheme} label="Toggle dark mode" size="inline" themeBound />
            </span>
          </span>
        </motion.h1>

        <motion.p className="hm-lede" {...rise(3)}>
          Seven years and about thirty shipped products across payments, gaming and AI. Right now I lead
          design for <b>6labs.ai</b>, an AI gameplay-analytics platform that twelve game studios pay to
          use, and I keep the design systems behind four products honest.
        </motion.p>

        <motion.div className="hm-cta-row" {...rise(4)}>
          <Magnetic>
            <a href="#work" className="hm-btn hm-btn--primary">
              See the work
              <span className="hm-btn-arrow" aria-hidden="true">
                ↓
              </span>
            </a>
          </Magnetic>
          <Magnetic strength={0.25}>
            <Link href="/resume" className="hm-btn hm-btn--ghost">
              Resume
            </Link>
          </Magnetic>
          <Magnetic strength={0.25}>
            <button type="button" className={`hm-btn hm-btn--ghost${copied ? " is-copied" : ""}`} onClick={copyEmail}>
              {copied ? "Copied ✓" : "Copy email"}
            </button>
          </Magnetic>
        </motion.div>

        <motion.ul className="hm-proof" {...rise(5)} aria-label="Proof at a glance">
          {STATS.map((s) => (
            <li key={s.label}>
              <Link href={s.href} className="hm-proof-tile">
                <span className="hm-proof-num">
                  <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} />
                </span>
                <span className="hm-proof-label">{s.label}</span>
                <span className="hm-proof-src">{s.source} →</span>
              </Link>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
