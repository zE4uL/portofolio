"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "./primitives";
import { SKILLS } from "./data";

export default function AboutStrip() {
  const reduce = useReducedMotion();
  return (
    <section className="hm-section hm-section--tint" id="about" aria-labelledby="about-title">
      <div className="hm-wrap hm-about">
        <Reveal className="hm-about-photo-wrap">
          <motion.div
            className="hm-about-photo"
            initial={{ rotate: -3 }}
            whileHover={reduce ? undefined : { rotate: 0, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 200, damping: 16 }}
          >
            <Image src="/images/profile/ziaul.jpg" alt="Ziaul Islam" width={640} height={640} sizes="(max-width: 900px) 70vw, 420px" />
            <span className="hm-photo-tag">Gurugram, IN · 28.46°N</span>
          </motion.div>
        </Reveal>

        <div className="hm-about-text">
          <Reveal className="hm-section-head hm-section-head--tight">
            <p className="hm-kicker">
              <span className="hm-kicker-num">04</span> About
            </p>
            <h2 className="hm-h2" id="about-title">
              Engineering background, <em>design fluency</em>, gamer&apos;s patience.
            </h2>
          </Reveal>

          <Reveal delay={0.06}>
            <p className="hm-about-p">
              I studied computer science, then spent seven years learning to make software people actually
              want to use. I sit closest to engineering and analytics, the seam between what gets built and
              what gets measured, and I would rather ship something honest than describe something perfect.
            </p>
            <p className="hm-about-p">
              I have led design solo on 0 → 1 products and across teams on 1 → N ones, presented to founders,
              mentored junior designers, and kept a design system alive across four products and five
              designers. HFI Certified Usability Analyst, B.Tech in Computer Science.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="hm-chips-label">Skills you can drag around</p>
            <ul className="hm-chips" aria-label="Skills">
              {SKILLS.map((s, k) => (
                <motion.li
                  key={s}
                  className="hm-chip-drag"
                  drag={!reduce}
                  dragSnapToOrigin
                  dragElastic={0.6}
                  dragTransition={{ bounceStiffness: 420, bounceDamping: 18 }}
                  whileDrag={{ scale: 1.08, rotate: k % 2 ? 4 : -4, zIndex: 5 }}
                  whileHover={reduce ? undefined : { y: -3 }}
                >
                  {s}
                </motion.li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="hm-offduty">
              <b>Off duty:</b> Battlefield and Rocket League with the squad, slow anime like Frieren and
              Mushishi, cricket loud, football louder.{" "}
              <Link href="/about" className="hm-inline-link">
                The longer version →
              </Link>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
