"use client";

import "./story.css";
import Link from "next/link";
import { useEffect } from "react";
import { Slot } from "@/components/assets/Slot";
import { HeroDeck, deckFromAssets } from "@/components/case-study/HeroDeck";
import Tldr from "@/components/case-study/Tldr";
import CaseContact from "@/components/case-study/CaseContact";
import CaseStudyChrome from "@/components/case-study/CaseStudyChrome";
import SecHead from "@/components/case-study/SecHead";
import FlowScrubber, { type ScrubStep } from "@/components/case-study/FlowScrubber";
import { amwayAssets, type AmwaySlotId } from "./assets";

const DECK_IMAGES = deckFromAssets(amwayAssets, [["appShot01", "Seller app — customer flow"], ["webShot01", "Web — nutrition catalogue"], ["dsShot01", "Catalog card sort"], ["appShot02", "App — ABO flow"], ["webShot02", "Visual design summary"]]);

const BEHANCE_URL =
  "https://www.behance.net/gallery/121037207/E-commerce-platform-UX-case-study?utm_source=portfolio&utm_medium=case-study";

/* Recap plates for the reflection chapter — the same assets, in the order the work happened.
   Built from the manifest only; a slot without an image drops out of the scrubber. */
const plate = (k: AmwaySlotId) => amwayAssets[k]?.src ?? "";
const RECAP_STEPS: ScrubStep[] = [
  { src: plate("research"), title: "Discovery", note: "Five stakeholder interviews, the lead ABO persona, a competitive teardown of Oriflame, Herbalife and Vestige, the customer journey map and user flows." },
  { src: plate("dsShot01"), title: "Catalog card sort", note: "The four main navigations regrouped into sections that follow how ABOs and buyers look for products." },
  { src: plate("appShot01"), title: "App — customer flow", note: "Home, nutrition catalog, product detail, cart, address, order confirmed." },
  { src: plate("appShot02"), title: "App — ABO flow", note: "Profile completion, the orientation program, AmPoint rewards." },
  { src: plate("webShot01"), title: "Web — nutrition catalogue", note: "Listing with the filter rail, sort and add-to-cart, on the global Amway frame." },
  { src: plate("webShot02"), title: "Visual design summary", note: "200+ screens and 60+ layouts across web landing, listing and app product pages, on the new design system." },
].filter((step) => step.src !== "");

export default function AmwayIndiaCaseStudy() {

  useEffect(() => {
    const prog = document.getElementById("scrollProg");
    const updateProg = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? (window.scrollY / h) * 100 : 0;
      if (prog) prog.style.width = p + "%";
    };
    window.addEventListener("scroll", updateProg, { passive: true });
    updateProg();

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -10% 0px" }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener("scroll", updateProg);
      io.disconnect();
    };
  }, []);

  return (
    <div className="site cs-page cs-amway">
      <div className="grain"></div>

      <CaseStudyChrome
        context="CASE STUDY · 05 / 06"
        rightSlot={
          <>
            <a href={BEHANCE_URL} target="_blank" rel="noopener noreferrer" data-cursor="go">
              Behance <span className="cs-float-menu-arrow">↗</span>
            </a>
            <Link href="/#work" data-cursor="go">
              All Work <span className="cs-float-menu-arrow">↗</span>
            </Link>
          </>
        }
      />

      <section className="hero-cs">
        <div className="breadcrumb">
          <span>Case 07</span><span className="sep">/</span>
          <span>Selected Work</span><span className="sep">/</span>
          <b>Amway India</b><span className="sep">/</span>
          <span className="accent">2020 → 2021</span>
        </div>

        <div className="hero-grid">
          <h1 className="hero-title">
            <span className="row"><span>App, web,</span></span>
            <span className="row"><span>and the <em>system</em></span></span>
            <span className="row"><span>that held them <em>together.</em></span></span>
          </h1>
          <aside className="hero-side">
            <p className="lede">
              <b>Amway India</b> — the country&apos;s largest direct-selling platform — needed its <em>app and website</em> reworked under one consistent visual language. We redesigned both surfaces and built a shared <em>design system</em> so neither would drift again.
            </p>
            <p className="lede" style={{ color: "var(--ink-2)", fontSize: 14 }}>
              <b>Product designer — DS lead</b> (with 1 peer on app/web execution) — I led the design-system effort and shared app + web screens with 1 co-designer. <b>I rolled off during rollout</b> — what shipped is documented here; what continued is in the team&apos;s backlog.
            </p>
            <p className="lede" style={{ color: "var(--ink-2)", fontSize: 14 }}>
              The full long-form case study — research and personas — lives on Behance.{" "}
              <a href={BEHANCE_URL} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", textDecoration: "underline" }}>
                Read it there →
              </a>
            </p>
          </aside>
        </div>

        <div className="meta-strip">
          <div>
            <h6>Role</h6>
            <p>Product designer<br />DS lead + app/web</p>
          </div>
          <div>
            <h6>Timeline</h6>
            <p>2020 → 2021<br /><b>~10 months</b></p>
          </div>
          <div>
            <h6>Team</h6>
            <p>2 designers<br />+ Amway brand</p>
          </div>
          <div>
            <h6>Scope</h6>
            <p>App · Web<br />Design System</p>
          </div>
          <div>
            <h6>Type</h6>
            <p>B2C · MLM<br />Direct-selling commerce</p>
          </div>
        </div>

        <div className="hero-role">
          <div className="hero-role-cell">
            <span className="hero-role-kicker">— What I owned</span>
            <p className="hero-role-text">DS lead · app and web flows. Product designer on a <em>2-designer pod</em>.</p>
          </div>
          <div className="hero-role-cell">
            <span className="hero-role-kicker">— Worked with</span>
            <p className="hero-role-text">1 co-designer + Amway India brand team. <b>Shipped in part</b> — long-form research and personas live on Behance.</p>
          </div>
        </div>

        <div className="hero-slab">
          <div className="slab-grid"></div>
          <HeroDeck images={DECK_IMAGES} label="Amway India" />
          <div className="slab-corner tl">FIG. 01 / OVERVIEW</div>
          <div className="slab-corner tr">amway india · b2c</div>
          <div className="slab-corner bl">2020 — 2021</div>
          <div className="slab-corner br">● SHIPPED (in part)</div>
          <div className="slab-label">
            <span className="big"><em>Amway</em></span>
          </div>
        </div>
      </section>

      <Tldr
        readMinutes={6}
        problem={<>Amway India&rsquo;s app and website served sellers and buyers in two different visual languages, with no shared system between them.</>}
        role={<>Contract product designer on a 2-designer pod. Led the design system and shared app + web screens with one co-designer.</>}
        shipped={<>Redesigned app and web flows on a shared design system aligned to Amway&rsquo;s global brand guidelines.</>}
        outcome={<>Rolled off mid-rollout, so <b>shipped in part</b>. Long-form research and personas live on Behance.</>}
      />

      {/* CONTEXT */}
      <section className="cs" id="context" data-reveal data-tone="setup">
        <SecHead
          num="§01"
          ttl={<>The <em>brief.</em> &nbsp; What was on the table.</>}
          tag="2020 / Pre-redesign"
          deck={<>Millions of <b>ABOs</b> ran their businesses across an app and a website that had grown apart — same brand, two visual languages, no shared library.</>}
        />

        <div className="ctx-grid">
          <p className="ctx-lede">
            Amway India serves millions of <em>ABOs</em> (Amway Business Owners) running independent direct-sales businesses across the country.{" "}
            <span data-read-only>The existing app and website had grown organically — flows were inconsistent, the mobile catalog and the web catalog felt like different products, and the global Amway brand sat awkwardly on top of locally-specific user behaviour.</span>
          </p>
          <div className="ctx-side">
            <dl><dt>Pain · 01</dt><dd>App and web evolved separately — same brand, two different visual languages.</dd></dl>
            <dl><dt>Pain · 02</dt><dd>Complex Indian-market flows (catalog, payments, regional preferences) bolted onto a global template.</dd></dl>
            <dl><dt>Pain · 03</dt><dd>No shared component library — every screen was a one-off, re-drawn from scratch.</dd></dl>
            <dl><dt>Pain · 04</dt><dd>Two surfaces, two designers — no source of truth meant constant cross-checking and rework.</dd></dl>
          </div>
        </div>

        <div className="art-block" data-caption="Discovery — five stakeholder interviews, the lead ABO persona, a competitive teardown of Oriflame, Herbalife and Vestige, the customer journey map and user flows">
          <div className="art-block-head">
            <span><b>FIG. 02</b> · Research, personas, opportunity map</span>
          </div>
          <Slot id="research" project="amway-india" entry={amwayAssets.research} aspect="16:10">
            <div className="ph-grid"></div>
          </Slot>
          <div className="caption">
            <span data-read-only><b>About this:</b> a slice from discovery — stakeholder interview verbatims (left column), the lead-persona card, competitive teardown of Oriflame, Herbalife and Vestige, and the six-stage customer journey map (discover → engage → inquire → buy → during → after) that anchored the redesign brief.</span>
            <span className="accent">research · 2020</span>
          </div>
        </div>
      </section>

      {/* WHAT I WORKED ON */}
      <section className="cs inv" id="pillars" data-reveal data-tone="setup">
        <SecHead
          num="§02"
          ttl={<>Three things at once. <em>App, web, system.</em></>}
          tag="The Move"
          deck={<>The bet: rework <b>app and web in parallel</b> and build the shared system alongside the screens, so each surface could feed the next.</>}
        />

        <div>
          <p className="ctx-lede" style={{ maxWidth: "62ch", marginBottom: 24 }}>
            <b>From research to pillars.</b> Eight ABO interviews surfaced two recurring frustrations: app users couldn&apos;t complete returns without calling the helpline, and web users gave up at checkout because addresses didn&apos;t pre-fill from the app.{" "}
            <span data-read-only>Both pains traced back to disjoint information architecture — which set up <em>Pillar 02</em>: a single shared system across app and web.</span>
          </p>

          <p className="ctx-lede" style={{ maxWidth: "62ch", marginBottom: 60 }}>
            The redesign couldn&apos;t happen in series — both surfaces were live and the brand team was actively shipping. We worked in parallel and built the <em>system</em> alongside the screens, so each one could feed the next.
          </p>
        </div>

        <div className="pillars pillars--3">
          <div className="pillar">
            <div className="num">01 — APP</div>
            <h4>Rework the <em>mobile</em> surface</h4>
            <p>Re-architected the home, catalog, product, and checkout flows around the way ABOs actually use the app — list-heavy, repeat-purchase, regional-preference-aware.</p>
          </div>
          <div className="pillar">
            <div className="num">02 — WEB</div>
            <h4>Re-anchor the <em>desktop</em> surface</h4>
            <p>Rebuilt the website to align with the global Amway brand while keeping the India-specific catalog and content patterns intact.</p>
          </div>
          <div className="pillar">
            <div className="num">03 — SYSTEM</div>
            <h4>Build a <em>shared</em> DS</h4>
            <p>Color, type, spacing, components, and patterns — the layer that made app and web feel like one product instead of two cousins.</p>
          </div>
        </div>

        <div className="art-block" style={{ marginTop: 80 }} data-caption="Card sorting — the four main navigations regrouped into sections that follow how ABOs and buyers look for products">
          <div className="art-block-head">
            <span><b>FIG. 03</b> · Card sorting — the catalog information architecture</span>
          </div>
          <Slot id="dsShot01" project="amway-india" entry={amwayAssets.dsShot01} aspect="16:10">
            <div className="ph-grid"></div>
          </Slot>
          <div className="caption">
            <span data-read-only><b>About this:</b> the shared IA that both surfaces would sit on. The existing navigation submenus were split into more defined sections, and the four main navigations — Nutrition, Beauty, Personal care, Home &amp; living — were regrouped by how people actually look for products rather than by how the catalog was stored.</span>
            <span className="accent">ia · shared across app + web</span>
          </div>
        </div>
      </section>

      {/* APP */}
      <section className="cs" id="app" data-reveal data-tone="decide">
        <SecHead
          num="§03"
          ttl={<>The <em>app.</em> Rebuilt for repeat purchase.</>}
          tag="iOS / Android"
          deck={<>Two flows on one app: the <b>customer</b> path from home to order confirmed, and the ABO path through profile, orientation and AmPoint rewards.</>}
        />

        <div className="art-quad art-quad--2">
          <div data-caption="App — the customer flow: home, nutrition catalog, product detail, cart, address, order confirmed">
            <Slot id="appShot01" project="amway-india" entry={amwayAssets.appShot01} aspect="4:5">
              <div className="ph-grid"></div>
            </Slot>
          </div>
          <div data-caption="App — the ABO flow: profile completion, the orientation program, AmPoint rewards">
            <Slot id="appShot02" project="amway-india" entry={amwayAssets.appShot02} aspect="4:5">
              <div className="ph-grid"></div>
            </Slot>
          </div>
        </div>
        <div className="caption" style={{ marginTop: 16 }}>
          <span>
            <b>About this:</b> two sides of the same app.{" "}
            <span data-read-only>Left — the customer flow: home, nutrition catalog, product detail, cart, address, order confirmed. Right — the ABO flow: profile completion, the orientation program, AmPoint rewards.</span>
          </span>
          <span className="accent">app · ios + android</span>
        </div>
      </section>

      {/* WEB */}
      <section className="cs inv" id="web" data-reveal data-tone="decide">
        <SecHead
          num="§04"
          ttl={<>The <em>web.</em> Global brand, local catalog.</>}
          tag="Desktop / responsive"
          deck={<>Landing, discovery, product detail and cart rebuilt in the <b>global Amway</b> frame, with the India catalog and content patterns kept as they were.</>}
        />

        <div className="art-block" data-caption="Web — the nutrition catalogue: filter rail, sort, results grid and add-to-cart">
          <Slot id="webShot01" project="amway-india" entry={amwayAssets.webShot01} aspect="16:9">
            <div className="ph-grid"></div>
          </Slot>
          <div className="caption">
            <span><b>FIG. 04</b> · Web — nutrition catalogue</span>
            <span className="accent">desktop</span>
          </div>
        </div>

        <div className="art-block" style={{ marginTop: 40 }} data-caption="Visual design summary — 200+ screens, 60+ layouts and 80+ hours of prototyping across web landing, listing and app product pages">
          <Slot id="webShot02" project="amway-india" entry={amwayAssets.webShot02} aspect="16:9">
            <div className="ph-grid"></div>
          </Slot>
          <div className="caption">
            <span><b>FIG. 05</b> · Visual design summary — web and app</span>
            <span className="accent">desktop</span>
          </div>
        </div>
      </section>

      {/* DS */}
      <section className="cs" id="ds" data-reveal data-tone="decide">
        <SecHead
          num="§05"
          ttl={<>The <em>system</em> that held both together.</>}
          tag="Design System · 2020"
          deck={<>Color, type, spacing, components and patterns — the <b>one layer</b> built so app and web would read as one product instead of two cousins.</>}
        />

        <div className="art-block" data-caption="App and web on one visual language — the cover of the platform redesign">
          <div className="art-block-head">
            <span><b>FIG. 06</b> · App and web on one visual language</span>
          </div>
          <Slot id="coverHero" project="amway-india" entry={amwayAssets.coverHero} aspect="16:10">
            <div className="ph-grid"></div>
          </Slot>
          <div className="caption">
            <span data-read-only><b>About this:</b> the web landing and the app product page side by side — the same type, colour, spacing and component grammar on both surfaces, inside Amway&apos;s global brand frame.</span>
            <span className="accent">design system · 2020</span>
          </div>
        </div>

                <div>
          <p className="ctx-lede" style={{ maxWidth: "62ch", marginTop: 48, marginBottom: 24 }}>
            A shared design system was built alongside the screens, in accordance with Amway&apos;s global brand guidelines — so two designers could ship app and web surfaces without the brand drifting.
          </p>
        </div>

        <a className="fig-cap-cont" href={BEHANCE_URL} target="_blank" rel="noopener noreferrer" style={{ display: "block", textDecoration: "none", borderTop: "1px solid var(--line)", marginTop: 8 }}>
          <span>— Read the <b>full case study</b> on <span className="fig-cap-cont-link">Behance ↗</span></span>
        </a>
      </section>

      {/* WHY IT EARNS A SPOT */}
      <section className="cs inv" id="reflect" data-reveal data-tone="reflect">
        <SecHead
          num="§06"
          ttl={<>Why this <em>still earns a spot.</em></>}
          tag="Honest self-review"
          deck={<>A 2020 contract, three years before Float — I <b>rolled off mid-rollout</b>, so this chapter is what it proved and what I&rsquo;d push harder on.</>}
        />

        <div>
          <p className="ctx-lede ctx-lede-intro" data-read-only>
            A 2020 contract — three years before Float, my first real design-system effort. The work didn&apos;t fully ship under my hand (I rolled off mid-rollout), but the instincts it taught me show up in everything since. Listed below: what it proves, and what I&apos;d push harder on next time.
          </p>
        </div>

        <div className="reflect-recap">
          <FlowScrubber title="What was on the table when I rolled off" steps={RECAP_STEPS} aspect="16 / 10" />
        </div>

        <div className="reflect-stack">
          <article className="reflect-card reflect-pos">
            <header className="reflect-card-head">
              <span className="reflect-mark">+</span>
              <div className="reflect-card-meta">
                <span className="reflect-eyebrow">Kept</span>
                <h3 className="reflect-card-title">What it <em>proves.</em></h3>
                <p className="reflect-skim">B2C anchor at mainstream scale · Design-system thinking, year zero · Brand discipline under global guidelines</p>
              </div>
            </header>
            <ol className="reflect-list">
              <li className="reflect-item">
                <span className="reflect-no">01</span>
                <div className="reflect-item-body">
                  <h5 className="reflect-item-title">B2C anchor at mainstream scale.</h5>
                  <p className="reflect-item-text">Most of my recent work is gaming and dev-platform. Amway is the proof I can ship for mainstream Indian consumers — ABO sellers and retail buyers on app and web — under the constraints of a global enterprise brand.</p>
                </div>
              </li>
              <li className="reflect-item">
                <span className="reflect-no">02</span>
                <div className="reflect-item-body">
                  <h5 className="reflect-item-title">Design-system thinking, year zero.</h5>
                  <p className="reflect-item-text">2020 — three years before Float. The instinct to build the system <em>alongside</em> the screens, so two designers could ship two surfaces without drift, was already there. Float later took the same instinct multi-brand.</p>
                </div>
              </li>
              <li className="reflect-item">
                <span className="reflect-no">03</span>
                <div className="reflect-item-body">
                  <h5 className="reflect-item-title">Brand discipline under global guidelines.</h5>
                  <p className="reflect-item-text">Solving local-market flows for ABO sellers and retail buyers while staying inside Amway&apos;s global guideline frame — the same tension that shows up in every multi-region B2C project I&apos;ve worked on since.</p>
                </div>
              </li>
            </ol>
          </article>

          <article className="reflect-card reflect-neg">
            <header className="reflect-card-head">
              <span className="reflect-mark">−</span>
              <div className="reflect-card-meta">
                <span className="reflect-eyebrow">Pushed harder next time</span>
                <h3 className="reflect-card-title">What I&apos;d <em>change.</em></h3>
                <p className="reflect-skim">Build the system sooner · Tighter ABO research loop · A stronger handover artifact</p>
              </div>
            </header>
            <ol className="reflect-list">
              <li className="reflect-item">
                <span className="reflect-no">01</span>
                <div className="reflect-item-body">
                  <h5 className="reflect-item-title">Build the system sooner.</h5>
                  <p className="reflect-item-text">We started screens-first and extracted the system afterwards. Should have inverted the order — the rework was real. On Float I started with the system; the difference in pace was obvious.</p>
                </div>
              </li>
              <li className="reflect-item">
                <span className="reflect-no">02</span>
                <div className="reflect-item-body">
                  <h5 className="reflect-item-title">Tighter ABO research loop.</h5>
                  <p className="reflect-item-text">Two designers, dozens of screens — research happened in bursts at the start of each module rather than continuously. A steady cadence would have surfaced regional and language edge-cases earlier, before they became rework.</p>
                </div>
              </li>
              <li className="reflect-item">
                <span className="reflect-no">03</span>
                <div className="reflect-item-body">
                  <h5 className="reflect-item-title">A stronger handover artifact.</h5>
                  <p className="reflect-item-text">I rolled off contract mid-rollout. The partial handover was awkward — a tighter system doc plus written rationale per pattern would have let the remaining designer carry it without losing the why.</p>
                </div>
              </li>
            </ol>
          </article>
        </div>
      </section>

      <CaseContact />

      {/* BEHANCE CTA */}
      <a
        className="next-cs"
        href={BEHANCE_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className="sub">— FULL CASE STUDY &nbsp; ·  &nbsp; <b>BEHANCE</b> &nbsp; — &nbsp; Research · personas · interview methodology</div>
        <div className="next-title">Read the <em>long-form</em> on Behance<span className="arrow">↗</span></div>
      </a>

      <footer className="cs-foot">
        <span>© ZIAUL ISLAM — 2026</span>
        <span>Amway India · 2020 → 2021</span>
        <span>Contract · 2 designers</span>
        <span><Link href="/">← Index</Link></span>
      </footer>
    </div>
  );
}
