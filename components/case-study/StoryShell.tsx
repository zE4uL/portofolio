"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, animate } from "framer-motion";
import { WORK } from "@/components/home/data";

/**
 * StoryShell — the way-finding + reading-depth layer for every case study.
 * Mounted once from CaseStudyChrome; it reads the page's <section class="cs"> elements
 * and adds, without any per-page markup:
 *   - a chapter rail (desktop) + story dock (mobile) with active chapter tracking and
 *     ◆ decision / ● outcome markers
 *   - Skim / Full reading mode: default Full, session-scoped (sessionStorage) or ?mode=skim,
 *     never persisted across visits; Skim folds prose behind a labelled per-chapter expander
 *   - "◆ Decisions" / "● Outcomes" jump chips + the mode switch in the TL;DR head
 *   - figure tilt on hover and a lightbox on click for every screenshot
 *   - count-up for clean stat numbers when their section reveals (ranges are left alone)
 *   - --atmos-progress / --atmos-tone on <html> for the shader, --story-chapters for the nav
 */

export type Tone = "setup" | "decide" | "outcome" | "reflect";
type Chapter = { id: string; num: string; label: string; el: HTMLElement; tone: Tone; hiddenCount: number };
type Mode = "skim" | "full";
type Fig = { src: string; alt: string; caption: string };

const MODE_KEY = "zi-read-mode";
const WPM = 220;

// Blocks that fold in Skim mode. Pages can add data-read-only to anything else.
export const SKIM_HIDDEN =
  ".ctx-side, .fig-intro-body, .dec-row-body, .reflect-item-body, .flow-body, .ship-caption, .stat-sub, .outcome-body, .pillar p, .iter-text p, .tl-step p, .tl-step ul, .lede-sub, .stats-foot, .step-caption .body, .decision .dbody, .constraint-list, .cs-pull, .ctx-lede ~ .ctx-lede, [data-read-only]";

/* Tone from the section id first (spec map), then from the title. data-tone on the section overrides. */
function toneFor(id: string, label: string): Tone {
  const i = id.toLowerCase();
  if (/reflect|more|again|differently/.test(i)) return "reflect";
  if (/impact|outcome|shipped|extras|evangelism|stands|result|proof|added/.test(i)) return "outcome";
  if (/decision|iteration|moves|surfaces|era|through|ai-native|evolution|overhaul|build|system|loop|layers|framing|architecture|foundations|theming/.test(i)) return "decide";
  if (/stats|context|setup|frame|pillars|problem|goldmine|bet/.test(i)) return "setup";
  const l = label.toLowerCase();
  if (/reflect|again|differently|learn|wouldn/.test(l)) return "reflect";
  if (/outcome|impact|result|stands|shipped|adopted|added up|proof/.test(l)) return "outcome";
  if (/decision|killed|iteration|overhaul|evolution|built|system|loop|surfaces|layers|era|how the/.test(l)) return "decide";
  return "setup";
}

function cleanLabel(s: string) {
  return s.replace(/\s+/g, " ").replace(/[.:,\s]+$/g, "").trim();
}

function countWords(root: Element, skipSelector?: string) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n = 0;
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const el = (node as Text).parentElement;
    if (!el) continue;
    if (skipSelector && el.closest(skipSelector)) continue;
    if (el.closest("script, style, .rail, .story-dock, .lightbox, nav, .skim-more, .story-jumps")) continue;
    n += ((node as Text).textContent || "").split(/\s+/).filter((w) => w.length > 1).length;
  }
  return n;
}

const MARK: Record<Tone, string> = { setup: "", decide: "◆", outcome: "●", reflect: "" };
const TONE_INDEX: Record<Tone, number> = { setup: 0, decide: 1, outcome: 2, reflect: 3 };

export default function StoryShell() {
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState<Mode>("full");
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [mins, setMins] = useState<{ skim: number; full: number }>({ skim: 2, full: 8 });
  const [figs, setFigs] = useState<Fig[]>([]);
  const [open, setOpen] = useState<number | null>(null);
  const [tldrHead, setTldrHead] = useState<HTMLElement | null>(null);
  const [nextCase, setNextCase] = useState<{ el: HTMLElement; cover: string; title: string } | null>(null);
  const rootRef = useRef<HTMLElement | null>(null);

  /* ---------- scan the page (in a frame callback), wire tilt/lightbox/count-up ---------- */
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    // Deferred to a timer (not rAF) so a page opened in a background tab still initialises.
    const timer = setTimeout(() => {
      const root = document.querySelector<HTMLElement>(".cs-page");
      rootRef.current = root;
      if (!root) return;

      const sections = Array.from(root.querySelectorAll<HTMLElement>("section.cs"));
      const ch: Chapter[] = sections.map((el, i) => {
        if (!el.id) el.id = `chapter-${i + 1}`;
        const num = el.querySelector(".sec-head .num")?.textContent?.trim() || `§${String(i).padStart(2, "0")}`;
        const label = cleanLabel(el.querySelector(".sec-head .ttl")?.textContent || el.id);
        const tone = (el.dataset.tone as Tone) || toneFor(el.id, label);
        el.dataset.tone = tone;
        const hiddenCount = el.querySelectorAll(SKIM_HIDDEN).length;
        return { id: el.id, num, label, el, tone, hiddenCount };
      });
      setChapters(ch);
      document.documentElement.style.setProperty("--story-chapters", String(ch.length || 1));
      setTldrHead(root.querySelector<HTMLElement>(".tldr-head"));

      // next case: find its cover for the page-turn peek
      const next = root.querySelector<HTMLAnchorElement>("a.next-cs");
      if (next) {
        const slug = (next.getAttribute("href") || "").replace(/^\//, "").split(/[?#]/)[0];
        const w = WORK.find((t) => t.slug === slug);
        const cover = w?.image || (slug === "amway-india" ? "/images/work/amway-india/app01.png" : "");
        if (cover) setNextCase({ el: next, cover, title: w?.title || slug });
      }

      // reading time
      const full = Math.max(1, Math.round(countWords(root, "[data-skim-only]") / WPM));
      const skim = Math.max(1, Math.round(countWords(root, `${SKIM_HIDDEN}, [data-full-only]`) / WPM));
      setMins({ skim, full });

      // mode: URL param wins, then this session's choice; never across visits
      try {
        const q = new URLSearchParams(location.search);
        const param = q.get("skim") ?? q.get("mode");
        if (param === "1" || param === "true" || param === "skim") setMode("skim");
        else {
          const saved = sessionStorage.getItem(MODE_KEY);
          if (saved === "skim" || saved === "full") setMode(saved);
        }
      } catch {}

      // active chapter tracking
      const io = new IntersectionObserver(
        (entries) => {
          const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (hit) setActive(sections.indexOf(hit.target as HTMLElement));
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.05, 0.2] }
      );
      sections.forEach((s) => io.observe(s));
      cleanups.push(() => io.disconnect());

      // figures: every screenshot in the story body
      const imgs = Array.from(root.querySelectorAll<HTMLImageElement>(".slot img.slot-asset, .scrubber-frame img")).filter(
        (img) => !img.closest(".hero-slab, .deck, .compare")
      );
      const looksLikeId = (t: string) => /^[a-z0-9]+([A-Z][a-z0-9]*)+$/.test(t) || /^[a-z0-9_-]+$/.test(t);
      const list: Fig[] = imgs.map((img) => {
        const inScrubber = !!img.closest(".scrubber");
        const explicit = inScrubber ? "" : img.closest<HTMLElement>("[data-caption]")?.dataset.caption;
        const block = img.closest(".fig-block, .dec-row, .flow-step, .ship-row, .iter-row, .outcome-card, .evo-split, .scrubber");
        const inBlock = block
          ?.querySelector(".fig-head span, .dec-row-name, .flow-title, .ship-title, .iter-label, .fig-intro-title, .step-caption .title, .scrubber-title")
          ?.textContent?.trim();
        let heading = "";
        const section = img.closest("section.cs");
        if (section) {
          const hs = Array.from(section.querySelectorAll<HTMLElement>("h3, h4, .fig-intro-title, .sec-head .ttl"));
          const before = hs.filter((h) => h.compareDocumentPosition(img) & Node.DOCUMENT_POSITION_FOLLOWING);
          heading = before.length ? before[before.length - 1].textContent?.trim() || "" : "";
        }
        const alt = img.alt && !looksLikeId(img.alt) ? img.alt : "";
        const caption = inScrubber ? alt || inBlock || heading : explicit || inBlock || alt || heading;
        return { src: img.currentSrc || img.src, alt: img.alt, caption: cleanLabel(caption || "") };
      });
      setFigs(list);

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const fine = window.matchMedia("(pointer: fine)").matches;

      imgs.forEach((img, i) => {
        const slot = img.closest<HTMLElement>(".slot") ?? img.closest<HTMLElement>(".scrubber-frame");
        if (!slot) return;
        slot.classList.add("fig-live");
        slot.setAttribute("role", "button");
        slot.setAttribute("tabindex", "0");
        slot.setAttribute("aria-label", `Open screenshot: ${list[i]?.caption || img.alt || "figure"}`);
        const openIt = () => setOpen(i);
        const onKey = (e: KeyboardEvent) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openIt();
          }
        };
        slot.addEventListener("click", openIt);
        slot.addEventListener("keydown", onKey);
        cleanups.push(() => {
          slot.removeEventListener("click", openIt);
          slot.removeEventListener("keydown", onKey);
        });
        if (fine && !reduce) {
          const onMove = (e: PointerEvent) => {
            const r = slot.getBoundingClientRect();
            const nx = (e.clientX - r.left) / r.width - 0.5;
            const ny = (e.clientY - r.top) / r.height - 0.5;
            slot.style.setProperty("--rx", `${(-ny * 5).toFixed(2)}deg`);
            slot.style.setProperty("--ry", `${(nx * 7).toFixed(2)}deg`);
            slot.style.setProperty("--mx", `${((nx + 0.5) * 100).toFixed(1)}%`);
            slot.style.setProperty("--my", `${((ny + 0.5) * 100).toFixed(1)}%`);
          };
          const onLeave = () => {
            slot.style.setProperty("--rx", "0deg");
            slot.style.setProperty("--ry", "0deg");
          };
          slot.addEventListener("pointermove", onMove);
          slot.addEventListener("pointerleave", onLeave);
          cleanups.push(() => {
            slot.removeEventListener("pointermove", onMove);
            slot.removeEventListener("pointerleave", onLeave);
          });
        }
      });

      // count-up for clean stat numbers (ranges like "4–5 days" or "0–5%" are left alone; data-count="off" opts out)
      const stats = Array.from(root.querySelectorAll<HTMLElement>(".stat-num, .metric .mnum")).filter((el) => el.dataset.count !== "off");
      const statIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            statIo.unobserve(e.target);
            const el = e.target as HTMLElement;
            const text = Array.from(el.childNodes).find((n) => n.nodeType === 3 && /\d/.test(n.textContent || "")) as Text | undefined;
            if (!text) return;
            const m = (text.textContent || "").trim().match(/^(~?\$?)(\d[\d,]*(?:\.\d+)?)([KkMm%+]?)$/);
            if (!m) return;
            const [, pre, numStr, post] = m;
            const target = parseFloat(numStr.replace(/,/g, ""));
            const decimals = (numStr.split(".")[1] || "").length;
            const useCommas = numStr.includes(",");
            if (reduce || !Number.isFinite(target)) return;
            const fmt = (v: number) => {
              const s = v.toFixed(decimals);
              return useCommas ? Number(s).toLocaleString("en-US", { minimumFractionDigits: decimals }) : s;
            };
            const ctrl = animate(0, target, {
              duration: 1.3,
              ease: [0.16, 1, 0.3, 1],
              onUpdate: (v) => {
                text.textContent = `${pre}${fmt(v)}${post}`;
              },
            });
            cleanups.push(() => ctrl.stop());
          });
        },
        { threshold: 0.4 }
      );
      stats.forEach((s) => statIo.observe(s));
      cleanups.push(() => statIo.disconnect());
    });

    return () => {
      clearTimeout(timer);
      cleanups.forEach((fn) => fn());
      document.documentElement.style.removeProperty("--story-chapters");
    };
  }, []);

  /* ---------- apply mode / expanded / current chapter + atmosphere vars ---------- */
  useEffect(() => {
    const root = rootRef.current;
    if (root) root.dataset.mode = mode;
  }, [mode]);

  useEffect(() => {
    chapters.forEach((c) => {
      if (expanded.has(c.id)) c.el.dataset.expanded = "true";
      else delete c.el.dataset.expanded;
    });
  }, [expanded, chapters]);

  useEffect(() => {
    const n = chapters.length;
    const p = n > 1 ? active / (n - 1) : 0;
    const tone = chapters[active]?.tone ?? "setup";
    chapters.forEach((c, i) => c.el.classList.toggle("is-current", i === active));
    document.documentElement.style.setProperty("--atmos-progress", p.toFixed(3));
    document.documentElement.style.setProperty("--atmos-tone", String(TONE_INDEX[tone]));
    window.dispatchEvent(
      new CustomEvent("story:chapter", { detail: { label: chapters[active]?.label ?? "", num: chapters[active]?.num ?? "", tone } })
    );
    return () => {
      document.documentElement.style.removeProperty("--atmos-progress");
      document.documentElement.style.removeProperty("--atmos-tone");
    };
  }, [active, chapters]);

  const setModeSession = useCallback((m: Mode) => {
    setMode(m);
    if (m === "full") setExpanded(new Set());
    try {
      sessionStorage.setItem(MODE_KEY, m);
    } catch {}
  }, []);

  const go = useCallback((c: Chapter) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    c.el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }, []);

  const expandOne = useCallback((id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  }, []);

  // TL;DR calls jump to the chapter that argues them, and open it if Skim folded it.
  // Without JS they stay plain #anchors.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest<HTMLAnchorElement>("a.tldr-call");
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      const c = chapters.find((ch) => ch.id === decodeURIComponent(a.hash.slice(1)));
      if (!c) return;
      e.preventDefault();
      if (mode === "skim") expandOne(c.id);
      go(c);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [chapters, mode, go, expandOne]);

  // lightbox keyboard + scroll lock
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % figs.length));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o - 1 + figs.length) % figs.length));
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, figs.length]);

  const modeToggle = useMemo(
    () => (
      <div className="story-mode" role="group" aria-label="Reading depth">
        <button type="button" className={mode === "skim" ? "is-on" : ""} aria-pressed={mode === "skim"} onClick={() => setModeSession("skim")}>
          Skim <span>~{mins.skim} min</span>
        </button>
        <button type="button" className={mode === "full" ? "is-on" : ""} aria-pressed={mode === "full"} onClick={() => setModeSession("full")}>
          Full story <span>~{mins.full} min</span>
        </button>
      </div>
    ),
    [mode, mins, setModeSession]
  );

  const decisions = chapters.filter((c) => c.tone === "decide");
  const outcomes = chapters.filter((c) => c.tone === "outcome");

  if (typeof document === "undefined") return null;

  return (
    <>
      {/* Desktop chapter rail */}
      {chapters.length > 1 && (
        <nav className="rail" aria-label="Chapters">
          {modeToggle}
          <ol className="rail-list">
            {chapters.map((c, i) => (
              <li key={c.id} className={`rail-item tone-${c.tone}${i === active ? " is-active" : ""}${i < active ? " is-past" : ""}`}>
                <button type="button" onClick={() => go(c)} aria-current={i === active ? "true" : undefined}>
                  <span className="rail-dot" aria-hidden="true">
                    {MARK[c.tone]}
                  </span>
                  <span className="rail-num">{c.num}</span>
                  <span className="rail-label">{c.label}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
      )}

      {/* Mobile story dock */}
      {chapters.length > 1 && (
        <div className="story-dock" role="toolbar" aria-label="Story controls">
          <button
            type="button"
            className="story-dock-chapter"
            onClick={() => go(chapters[Math.min(active + 1, chapters.length - 1)])}
            aria-label="Next chapter"
          >
            <span className="story-dock-count">
              {String(active + 1).padStart(2, "0")}/{String(chapters.length).padStart(2, "0")}
            </span>
            <span className="story-dock-label">{chapters[active]?.label}</span>
            <span aria-hidden="true">↓</span>
          </button>
          <button
            type="button"
            className={`story-dock-mode${mode === "skim" ? " is-skim" : ""}`}
            aria-pressed={mode === "skim"}
            onClick={() => setModeSession(mode === "skim" ? "full" : "skim")}
          >
            {mode === "skim" ? "Full story" : "Skim"}
          </button>
          <button type="button" className="story-dock-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            ↑
          </button>
        </div>
      )}

      {/* TL;DR head: reading depth + jump chips to decisions / outcomes */}
      {tldrHead &&
        createPortal(
          <div className="story-jumps">
            {modeToggle}
            {decisions[0] && (
              <button type="button" className="story-jump tone-decide" onClick={() => go(decisions[0])}>
                ◆ Decisions
              </button>
            )}
            {outcomes[0] && (
              <button type="button" className="story-jump tone-outcome" onClick={() => go(outcomes[0])}>
                ● Outcomes
              </button>
            )}
          </div>,
          tldrHead
        )}

      {/* Skim mode: one labelled, focusable expander per chapter */}
      {mode === "skim" &&
        chapters
          .filter((c) => c.hiddenCount > 0 && !expanded.has(c.id))
          .map((c) =>
            createPortal(
              <button type="button" className="skim-more" onClick={() => expandOne(c.id)}>
                <span className="skim-more-line" aria-hidden="true" />
                <span>
                  {c.hiddenCount} more {c.hiddenCount === 1 ? "block" : "blocks"} in this chapter · Read it in full →
                </span>
              </button>,
              c.el
            )
          )}

      {/* Next case: cover peeks up from the page-turn block */}
      {nextCase &&
        createPortal(
          <span className="next-peek" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={nextCase.cover} alt="" loading="lazy" />
          </span>,
          nextCase.el
        )}

      {/* Lightbox */}
      {createPortal(
        <AnimatePresence>
          {open !== null && figs[open] && (
            <motion.div
              className="lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setOpen(null)}
              role="dialog"
              aria-modal="true"
              aria-label={figs[open].caption || "Screenshot"}
            >
              <motion.figure
                className="lightbox-fig"
                initial={{ scale: 0.96, y: 12 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.98, y: 8 }}
                transition={{ type: "spring", stiffness: 260, damping: 26 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={figs[open].src} alt={figs[open].alt} />
                <figcaption>
                  <span>{figs[open].caption}</span>
                  <span className="lightbox-count">
                    {open + 1} / {figs.length}
                  </span>
                </figcaption>
              </motion.figure>
              {figs.length > 1 && (
                <ol className="lightbox-strip" onClick={(e) => e.stopPropagation()}>
                  {figs.map((f, k) => (
                    <li key={f.src + k}>
                      <button type="button" className={k === open ? "is-on" : ""} onClick={() => setOpen(k)} aria-label={`Screenshot ${k + 1}: ${f.caption}`}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={f.src} alt="" loading="lazy" />
                      </button>
                    </li>
                  ))}
                </ol>
              )}
              {figs.length > 1 && (
                <>
                  <button
                    type="button"
                    className="lightbox-nav prev"
                    aria-label="Previous"
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpen((open - 1 + figs.length) % figs.length);
                    }}
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    className="lightbox-nav next"
                    aria-label="Next"
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpen((open + 1) % figs.length);
                    }}
                  >
                    →
                  </button>
                </>
              )}
              <button type="button" className="lightbox-close" aria-label="Close" onClick={() => setOpen(null)}>
                ×
              </button>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
