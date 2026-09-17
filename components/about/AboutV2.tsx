"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import PageChrome from "@/components/site/PageChrome";
import ShaderAtmosphere from "@/components/site/ShaderAtmosphere";
import Contact from "@/components/home/Contact";
import { Reveal } from "@/components/home/primitives";
import { CAREER } from "@/components/home/data";

const ON_DUTY = [
  {
    k: "How I work",
    v: "Prototype-first, agent-augmented. I build the rough edges in code and Figma plugins, then harden the parts that stick.",
  },
  {
    k: "Closest to",
    v: "Engineering and analytics. The seam between what gets built and what gets measured is where I spend most days.",
  },
  {
    k: "Operating mode",
    v: "Solo on 0 → 1, lead on 1 → N. Comfortable presenting to founders, mentoring juniors, and negotiating scope with PMs in the same afternoon.",
  },
  {
    k: "Credentials",
    v: "HFI Certified Usability Analyst · B.Tech, Computer Science Engineering · self-taught the rest.",
  },
  {
    k: "Tools",
    v: "Figma and plugins, React / Next, Claude Code and Cursor for prototyping, BigQuery and Looker for the analytics half.",
  },
];

const OFF_DUTY = [
  { k: "Gaming", v: "Battlefield 6, CS2, Rocket League, Elden Ring, Black Myth: Wukong. Competitive when the squad is online, single-player when it isn't.", glyph: "▲" },
  { k: "Anime", v: "Slow stories, loud feelings. Character over plot, atmosphere over arc. Frieren, Mushishi, Vinland Saga.", glyph: "◐" },
  { k: "Sports", v: "Cricket loud, football louder. Every weekend the fixtures line up.", glyph: "●" },
  { k: "Travel", v: "Boarding-pass curiosity. Carry-on only, plans loose, return tickets optional.", glyph: "✈" },
  { k: "Reading", v: "Hacker News rabbit holes, design-engineering newsletters, and threads from people in tech and design I trust.", glyph: "❡" },
];

const BELIEFS = [
  "Clarity is a design decision. If someone needs a tooltip to understand it, it isn't done.",
  "The best design system is the one the team actually uses.",
  "Prototype in code when the interaction matters. A static frame lies.",
  "Constraints are a feature. Unlimited options produce mediocre outcomes.",
  "Ship, measure, iterate. The first version is a hypothesis.",
];

export default function AboutV2() {
  const reduce = useReducedMotion();
  return (
    <div className="site about-v2 has-atmos">
      <ShaderAtmosphere intensity={0.8} />
      <PageChrome page="about" />
      <main>
        <section className="hm-section ab-hero" aria-labelledby="about-h1">
          <div className="hm-wrap ab-hero-grid">
            <div>
              <Reveal>
                <p className="hm-kicker">
                  <span className="hm-kicker-num">§</span> About, the longer version
                </p>
                <h1 className="hm-h1 ab-h1" id="about-h1">
                  Engineer by training, <em>designer</em> by seven years of shipping.
                </h1>
              </Reveal>
              <Reveal delay={0.06}>
                <p className="hm-lede">
                  Senior Product Designer based in Delhi NCR. I ship at scale: payments, gamification and AI
                  tooling for B2B and B2C audiences. I lead design systems that hold up across brands,
                  prototype in code so engineers stop guessing, and build the agents and Figma plugins that
                  make my own team faster. Currently designing <b>6labs.ai</b> at BlueStacks.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <dl className="ab-meta">
                  <div>
                    <dt>Role</dt>
                    <dd>Senior Product Designer</dd>
                  </div>
                  <div>
                    <dt>Base</dt>
                    <dd>Gurugram · Delhi NCR · IST</dd>
                  </div>
                  <div>
                    <dt>Years</dt>
                    <dd>{new Date().getFullYear() - 2019}, since 2019</dd>
                  </div>
                  <div>
                    <dt>Status</dt>
                    <dd className="accent">
                      <span className="hm-live-dot" aria-hidden="true" /> Open to Senior / Lead roles
                    </dd>
                  </div>
                </dl>
              </Reveal>
            </div>
            <Reveal className="ab-photo-col" delay={0.08}>
              <motion.div
                className="hm-about-photo"
                initial={{ rotate: 2 }}
                whileHover={reduce ? undefined : { rotate: 0, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 200, damping: 16 }}
              >
                <Image src="/images/profile/ziaul.jpg" alt="Ziaul Islam" width={640} height={640} priority sizes="(max-width: 900px) 70vw, 420px" />
                <span className="hm-photo-tag">28.4595°N, 77.0266°E</span>
              </motion.div>
            </Reveal>
          </div>
        </section>

        <section className="hm-section hm-section--tint" aria-labelledby="onduty">
          <div className="hm-wrap">
            <Reveal className="hm-section-head hm-section-head--tight">
              <p className="hm-kicker">
                <span className="hm-kicker-num">01</span> On duty
              </p>
              <h2 className="hm-h2" id="onduty">
                Engineering background, <em>design fluency</em>.
              </h2>
            </Reveal>
            <dl className="ab-rows">
              {ON_DUTY.map((r, i) => (
                <Reveal key={r.k} as="div" className="ab-row" delay={0.04 * i}>
                  <dt>{r.k}</dt>
                  <dd>{r.v}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        <section className="hm-section" aria-labelledby="offduty">
          <div className="hm-wrap">
            <Reveal className="hm-section-head hm-section-head--tight">
              <p className="hm-kicker">
                <span className="hm-kicker-num">02</span> Off duty
              </p>
              <h2 className="hm-h2" id="offduty">
                The other half of the day is <em>just as opinionated</em>.
              </h2>
            </Reveal>
            <ul className="ab-cards">
              {OFF_DUTY.map((c, i) => (
                <Reveal key={c.k} as="li" className="hm-card ab-card" delay={0.05 * i}>
                  <span className="ab-card-glyph" aria-hidden="true">
                    {c.glyph}
                  </span>
                  <h3 className="hm-card-title">{c.k}</h3>
                  <p className="hm-card-body">{c.v}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className="hm-section hm-section--tint" aria-labelledby="beliefs">
          <div className="hm-wrap ab-two">
            <Reveal className="hm-section-head hm-section-head--tight">
              <p className="hm-kicker">
                <span className="hm-kicker-num">03</span> Things I believe
              </p>
              <h2 className="hm-h2" id="beliefs">
                Five rules I keep <em>re-learning</em>.
              </h2>
            </Reveal>
            <ol className="ab-beliefs">
              {BELIEFS.map((b, i) => (
                <Reveal key={b} as="li" delay={0.05 * i}>
                  <span className="ab-belief-num">0{i + 1}</span>
                  <p>{b}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section className="hm-section" aria-labelledby="career-h">
          <div className="hm-wrap ab-two">
            <Reveal className="hm-section-head hm-section-head--tight">
              <p className="hm-kicker">
                <span className="hm-kicker-num">04</span> Career, briefly
              </p>
              <h2 className="hm-h2" id="career-h">
                Agency, service, product, <em>0 → 1</em>.
              </h2>
              <p className="hm-section-sub">
                The interactive version lives on the <Link href="/#career" className="hm-inline-link">home page slider</Link>.
              </p>
            </Reveal>
            <ol className="ab-timeline">
              {[...CAREER].reverse().map((c, i) => (
                <Reveal key={c.year + c.company} as="li" delay={0.04 * i}>
                  <span className="ab-tl-year">{c.year}</span>
                  <div>
                    <h3>{c.role}</h3>
                    <p className="ab-tl-co">{c.company}</p>
                    <p className="ab-tl-note">{c.note}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <Contact />
      </main>
    </div>
  );
}
