"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Toggle } from "./primitives";
import { EMAIL } from "./data";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export type NavPage = "home" | "about" | "case" | "resume";

type Props = {
  theme: "light" | "dark";
  onToggleTheme: () => void;
  /** Which page the nav sits on. Home gets scroll-spy; others get absolute links. */
  page?: NavPage;
  /** Case pages: replaces the segmented control with a context label. */
  center?: ReactNode;
  /** Extra actions before the Resume button (e.g. a Live link on case pages). */
  rightSlot?: ReactNode;
};

export default function Nav({ theme, onToggleTheme, page = "home", center, rightSlot }: Props) {
  const isHome = page === "home";
  const [active, setActive] = useState<string>(page === "about" ? "about" : "");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const segRef = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  });

  const hrefFor = (id: string) => (isHome ? `#${id}` : id === "about" ? "/about" : `/#${id}`);
  const [chapter, setChapter] = useState("");

  // Case pages: StoryShell announces the active chapter; show it as a running head.
  useEffect(() => {
    if (page !== "case") return;
    const onChapter = (e: Event) => {
      const d = (e as CustomEvent<{ label: string; num: string }>).detail;
      setChapter(d?.label ? `${d.num} ${d.label}` : "");
    };
    window.addEventListener("story:chapter", onChapter);
    return () => window.removeEventListener("story:chapter", onChapter);
  }, [page]);

  // Scroll state + (home only) scroll-spy so the segmented control follows the section in view.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const first = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });

    let io: IntersectionObserver | undefined;
    if (isHome) {
      const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
      io = new IntersectionObserver(
        (entries) => {
          const hit = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (hit) setActive(hit.target.id);
          else if (window.scrollY < window.innerHeight * 0.5) setActive("");
        },
        { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.1, 0.5] }
      );
      sections.forEach((s) => io!.observe(s));
    }
    return () => {
      cancelAnimationFrame(first);
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, [isHome]);

  // Measure the active link so the pill can slide to it.
  useEffect(() => {
    const measure = () => {
      const seg = segRef.current;
      if (!seg) return;
      const el = seg.querySelector<HTMLAnchorElement>(`[data-id="${active}"]`);
      if (!el) {
        setPill((p) => ({ ...p, visible: false }));
        return;
      }
      setPill({ left: el.offsetLeft, width: el.offsetWidth, visible: true });
    };
    const id = requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", measure);
    };
  }, [active]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className={`hm-nav${scrolled ? " is-scrolled" : ""}${page === "case" ? " hm-nav--case" : ""}`}>
        <div className="hm-wrap hm-nav-row">
          <Link href={isHome ? "#top" : "/"} className="hm-brand" aria-label="Ziaul Islam, home">
            <span className="hm-brand-mark" aria-hidden="true">
              <span />
              <span />
            </span>
            <span className="hm-brand-name">Ziaul Islam</span>
          </Link>

          {page === "case" ? (
            <div className="hm-nav-context" aria-label="You are reading">
              <span className="hm-live-dot" aria-hidden="true" />
              <span className="hm-nav-context-text">{center}</span>
              <span className="hm-nav-chapter">{chapter}</span>
            </div>
          ) : (
            <nav className="hm-seg" ref={segRef} aria-label="Sections">
              <motion.span
                className="hm-seg-pill"
                aria-hidden="true"
                animate={{ left: pill.left, width: pill.width, opacity: pill.visible ? 1 : 0 }}
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
              {LINKS.map((l) => (
                <a
                  key={l.id}
                  href={hrefFor(l.id)}
                  data-id={l.id}
                  className={`hm-seg-link${active === l.id ? " is-active" : ""}`}
                >
                  {l.label}
                </a>
              ))}
            </nav>
          )}

          <div className="hm-nav-right">
            {rightSlot}
            {page === "case" && (
              <Link href="/#work" className="hm-btn hm-btn--ghost hm-btn--sm hm-nav-allwork">
                All work
              </Link>
            )}
            {page !== "resume" && (
              <Link href="/resume" className="hm-btn hm-btn--ghost hm-btn--sm hm-nav-resume">
                Resume
              </Link>
            )}
            <Toggle on={theme === "dark"} onChange={onToggleTheme} label="Toggle dark mode" size="sm" />
            <button
              type="button"
              className={`hm-burger${open ? " is-open" : ""}`}
              aria-expanded={open}
              aria-controls="hm-sheet"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
        {page === "case" && <span id="scrollProg" className="hm-nav-progress" aria-hidden="true" />}
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="hm-sheet"
            className="hm-sheet"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav className="hm-sheet-links" aria-label="Menu">
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.id}
                  href={hrefFor(l.id)}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <span className="hm-sheet-num">0{i + 1}</span>
                  {l.label}
                </motion.a>
              ))}
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 }}
              >
                <Link href="/resume" onClick={() => setOpen(false)}>
                  <span className="hm-sheet-num">04</span>Resume
                </Link>
              </motion.span>
            </nav>
            <a className="hm-sheet-mail" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
