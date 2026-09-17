"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Magnetic, Reveal } from "./primitives";
import { CV_PDF, EMAIL, LINKEDIN, PHONE } from "./data";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section className="hm-section hm-contact" id="contact" aria-labelledby="contact-title">
      <div className="hm-wrap">
        <Reveal className="hm-section-head">
          <p className="hm-kicker">
            <span className="hm-kicker-num">05</span> Contact
          </p>
          <h2 className="hm-h2 hm-h2--big" id="contact-title">
            Let&apos;s build something <em>useful</em>.
          </h2>
          <p className="hm-section-sub">
            Hiring for a Senior or Lead Product Designer who ships? Write, and I will reply within a day.
          </p>
        </Reveal>

        <Reveal className="hm-contact-grid" delay={0.08}>
          <Magnetic strength={0.2} className="hm-mail-magnet">
            <button type="button" className={`hm-mail${copied ? " is-copied" : ""}`} onClick={copy}>
              <span className="hm-mail-label">{copied ? "Copied to clipboard" : "Click to copy"}</span>
              <span className="hm-mail-addr">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? "c" : "e"}
                    initial={{ y: 14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -14, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                  >
                    {copied ? "Talk soon ✓" : EMAIL}
                  </motion.span>
                </AnimatePresence>
              </span>
            </button>
          </Magnetic>

          <ul className="hm-contact-links">
            <li>
              <span className="hm-contact-k">Email</span>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </li>
            <li>
              <span className="hm-contact-k">LinkedIn</span>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                /in/ziaulislam14 ↗
              </a>
            </li>
            <li>
              <span className="hm-contact-k">Resume</span>
              <a href={CV_PDF} download>
                Download CV (PDF) ↓
              </a>
            </li>
            <li>
              <span className="hm-contact-k">Phone</span>
              <a href={`tel:${PHONE.replace(/\s/g, "")}`}>{PHONE}</a>
            </li>
          </ul>
        </Reveal>
      </div>

      <footer className="hm-footer">
        <div className="hm-wrap hm-footer-row">
          <span>© {new Date().getFullYear()} Ziaul Islam</span>
          <span>Designed in Figma, prototyped in code, shipped from Delhi NCR.</span>
          <span>No cookies. Privacy-friendly analytics only.</span>
        </div>
      </footer>
    </section>
  );
}
