"use client";

import { Reveal } from "./primitives";

export default function Method() {
  return (
    <section className="hm-section hm-section--tint" id="method" aria-labelledby="method-title">
      <div className="hm-wrap">
        <Reveal className="hm-section-head">
          <p className="hm-kicker">
            <span className="hm-kicker-num">02</span> How I work
          </p>
          <h2 className="hm-h2" id="method-title">
            Three habits that <em>survive</em> the third PM.
          </h2>
        </Reveal>

        <ul className="hm-method-grid">
          <Reveal as="li" className="hm-card">
            <div className="hm-demo hm-demo--metric" aria-hidden="true">
              <span className="hm-demo-label">Time to publish a game</span>
              <span className="hm-demo-bar">
                <i />
              </span>
              <span className="hm-demo-row">
                <b>4–5 days</b>
                <span>→</span>
                <b className="accent">one sitting</b>
              </span>
            </div>
            <h3 className="hm-card-title">Metric before screen.</h3>
            <p className="hm-card-body">
              I don&apos;t open Figma until I can name the number a screen moves and the person it serves,
              in one sentence. nowStudio cut publishing from days to a single session because that was the
              brief, not the layout.
            </p>
          </Reveal>

          <Reveal as="li" className="hm-card" delay={0.08}>
            <div className="hm-demo hm-demo--tokens" aria-hidden="true">
              <span className="hm-demo-label">Hover a token</span>
              <span className="hm-sw-row">
                <i className="hm-sw hm-sw--a" />
                <i className="hm-sw hm-sw--b" />
                <i className="hm-sw hm-sw--c" />
                <i className="hm-sw hm-sw--d" />
              </span>
              <span className="hm-mini-btn">Publish</span>
            </div>
            <h3 className="hm-card-title">System before screens.</h3>
            <p className="hm-card-body">
              Tokens, themes and primitives first. Float runs four products from one parent library, so a
              new surface gets designed in days and stays consistent after I leave the room.
            </p>
          </Reveal>

          <Reveal as="li" className="hm-card" delay={0.16}>
            <div className="hm-demo hm-demo--term" aria-hidden="true">
              <span className="hm-demo-label">Prototype, not deck</span>
              <span className="hm-term">
                <span className="hm-term-prompt">$</span>
                <span className="hm-term-type">/forge → 12 screens, tokens bound</span>
                <span className="hm-term-caret" />
              </span>
            </div>
            <h3 className="hm-card-title">The prototype is the spec.</h3>
            <p className="hm-card-body">
              I build in code with AI agents and Figma plugins as a second pair of hands. Real interactions,
              real tokens. 6labs.ai was designed this way end to end, and this page was too.
            </p>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}
