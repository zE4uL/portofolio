"use client";

import Link from "next/link";
import { useState } from "react";
import { EMAIL, LINKEDIN } from "@/components/home/data";

/**
 * CaseContact — the end of every case study offers two ways on: this, for the reader who
 * is already convinced, and the next-case page turn below it for the one who is not.
 */
export default function CaseContact() {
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

  return (
    <section className="case-contact" aria-labelledby="case-contact-title">
      <div className="case-contact-copy">
        <p className="case-contact-kicker">
          <span className="case-contact-dot" aria-hidden="true" />
          Open to Senior / Lead roles
        </p>
        <h2 id="case-contact-title">Hiring for a Senior or Lead Product Designer?</h2>
        <p className="case-contact-sub">
          Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a> and I will reply within a day.
        </p>
      </div>
      <div className="case-contact-actions">
        <button type="button" className={`hm-btn hm-btn--primary${copied ? " is-copied" : ""}`} onClick={copyEmail}>
          {copied ? "Copied ✓" : "Copy email"}
        </button>
        <Link href="/resume" className="hm-btn hm-btn--ghost">
          Resume
        </Link>
        <a href={LINKEDIN} className="hm-btn hm-btn--ghost" target="_blank" rel="noopener noreferrer">
          LinkedIn ↗
        </a>
      </div>
    </section>
  );
}
