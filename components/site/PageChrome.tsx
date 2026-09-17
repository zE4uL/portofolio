"use client";

import { useEffect, useState, type ReactNode } from "react";
import Nav, { type NavPage } from "@/components/home/Nav";
import { useSiteTheme } from "@/components/theme/store";

type Props = {
  page: Exclude<NavPage, "home">;
  center?: ReactNode;
  rightSlot?: ReactNode;
  /** Show the floating back-to-top pill after scrolling (default on). */
  backToTop?: boolean;
};

/** Themed nav + back-to-top for every non-home page (case studies, about, resume). */
export default function PageChrome({ page, center, rightSlot, backToTop = true }: Props) {
  const { theme, toggle } = useSiteTheme();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    if (!backToTop) return;
    const onScroll = () => setShowTop(window.scrollY > 900);
    const first = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(first);
      window.removeEventListener("scroll", onScroll);
    };
  }, [backToTop]);

  return (
    <>
      <Nav theme={theme} onToggleTheme={toggle} page={page} center={center} rightSlot={rightSlot} />
      {backToTop && (
        <button
          type="button"
          className={`hm-totop${showTop ? " is-visible" : ""}`}
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <span aria-hidden="true">↑</span> Top
        </button>
      )}
    </>
  );
}
