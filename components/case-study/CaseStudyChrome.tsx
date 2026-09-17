"use client";

import type { ReactNode } from "react";
import PageChrome from "@/components/site/PageChrome";

type CaseStudyChromeProps = {
  /** Short context label shown in the nav, e.g. "Case study · nowStudio". */
  context: string;
  /** Optional extra actions (Live link etc.). */
  rightSlot?: ReactNode;
};

/** Case study chrome: the same nav as the home page, with the case context in the centre
    and a scroll progress line underneath. */
export default function CaseStudyChrome({ context, rightSlot }: CaseStudyChromeProps) {
  return <PageChrome page="case" center={tidy(context)} rightSlot={rightSlot} />;
}

/* "CASE STUDY · CASE 03 · NOW STUDIO" → "Case study · nowStudio"-ish: keep it readable, not shouty. */
function tidy(s: string) {
  const parts = s
    .split("·")
    .map((p) => p.trim())
    .filter(Boolean)
    .filter((p) => !/^case \d+$/i.test(p) && !/^\d+ \/ \d+$/.test(p));
  const cased = parts.map((p) => (p.toUpperCase() === p ? p.charAt(0) + p.slice(1).toLowerCase() : p));
  return cased.join(" · ");
}
