"use client";

import type { ReactNode } from "react";
import PageChrome from "@/components/site/PageChrome";

type CaseStudyChromeProps = {
  /** Short context label shown in the nav, e.g. "Case study · nowStudio". */
  context: string;
  /** Optional extra actions from the page (Live link etc.). Links to /#work are hidden: the nav has its own. */
  rightSlot?: ReactNode;
};

/** Case study chrome: the same nav as the home page, with the case context in the centre
    and a scroll progress line underneath. */
export default function CaseStudyChrome({ context, rightSlot }: CaseStudyChromeProps) {
  return (
    <PageChrome
      page="case"
      center={tidy(context)}
      rightSlot={rightSlot ? <span className="hm-nav-extra">{rightSlot}</span> : undefined}
    />
  );
}

const KEEP_UPPER = new Set(["AI", "DS", "B2B", "B2C", "UX", "UI", "SDK"]);

/* "CASE STUDY · CASE 03 · NOW STUDIO" → "Case study · Now studio": readable, not shouty. */
function tidy(s: string) {
  const parts = s
    .split("·")
    .map((p) => p.trim())
    .filter(Boolean)
    .filter((p) => !/^case \d+$/i.test(p) && !/^\d+ \/ \d+$/.test(p));
  const cased = parts.map((p) => {
    if (p.toUpperCase() !== p) return p;
    return p
      .split(" ")
      .map((w, i) => (KEEP_UPPER.has(w) ? w : i === 0 ? w.charAt(0) + w.slice(1).toLowerCase() : w.toLowerCase()))
      .join(" ");
  });
  return cased.join(" · ");
}
