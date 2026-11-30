"use client";

import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useInView, animate, useReducedMotion } from "framer-motion";
import { Moon, Sun } from "lucide-react";

/* ---------- Magnetic: element leans toward the cursor and springs back ---------- */
export function Magnetic({
  children,
  strength = 0.35,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.6 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={`hm-magnet ${className}`}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </motion.div>
  );
}

/* ---------- CountUp: the real number ships in the HTML, so previews, readers and a slow
   script never show "0". A number that starts below the fold drops to 0 there, unseen,
   and ticks up when it scrolls in; one already on screen at load stays put. ---------- */
export function CountUp({
  value,
  prefix = "",
  suffix = "",
  duration = 1.4,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(value);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return;
    const t = window.setTimeout(() => {
      setArmed(true);
      setN(0);
    }, 0);
    return () => window.clearTimeout(t);
  }, [reduce]);

  useEffect(() => {
    if (!inView || !armed) return;
    const controls = animate(0, value, {
      duration: reduce ? 0 : duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, armed, value, duration, reduce]);

  return (
    <span ref={ref} className="hm-count">
      {prefix}
      {n}
      {suffix}
    </span>
  );
}

/* ---------- Toggle: a real switch, used inline in the headline and in the nav ----------
   Theme-bound toggles take their visual state from <html data-theme>, which the boot
   script sets before first paint. So a dark-mode visitor sees the knob on the moon side
   from frame one (no hydration flip), and the knob slide + sun/moon swap are CSS
   transitions that only run when the theme actually changes. */
export function Toggle({
  on,
  onChange,
  label,
  size = "md",
  themeBound = false,
}: {
  on: boolean;
  onChange: () => void;
  label: string;
  size?: "md" | "sm" | "inline";
  /** Read the on/off look from html[data-theme="dark"] instead of the `on` prop. */
  themeBound?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      title={label}
      className={`hm-toggle hm-toggle--${size}${!themeBound && on ? " is-on" : ""}`}
      data-theme-bound={themeBound ? "" : undefined}
      onClick={onChange}
    >
      <span className="hm-toggle-knob">
        <span className="hm-toggle-icon is-sun" aria-hidden="true">
          <Sun strokeWidth={2.25} />
        </span>
        <span className="hm-toggle-icon is-moon" aria-hidden="true">
          {/* Outline, same weight as the sun: a filled crescent on the cream knob reads as an eye. */}
          <Moon strokeWidth={2.25} />
        </span>
      </span>
    </button>
  );
}

/* ---------- Reveal: fade-and-rise on scroll, once ---------- */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "header" | "footer";
}) {
  const MotionTag = motion[Tag] as typeof motion.div;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionTag>
  );
}

/* ---------- Live IST clock ---------- */
export function ISTClock() {
  const [t, setT] = useState("--:--");
  useEffect(() => {
    const tick = () => {
      const s = new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Asia/Kolkata",
      }).format(new Date());
      setT(s);
    };
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="hm-clock" suppressHydrationWarning>
      {t} IST
    </span>
  );
}
