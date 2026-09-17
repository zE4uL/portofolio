import type { ReactNode } from "react";

type Props = {
  problem: ReactNode;
  role: ReactNode;
  shipped: ReactNode;
  outcome: ReactNode;
  /** Approximate read time for the full page, in minutes. */
  readMinutes?: number;
};

/**
 * Tldr — the 60-second version of a case study, placed right after the hero.
 * Four cells a hiring manager scans before deciding to read on.
 */
export default function Tldr({ problem, role, shipped, outcome, readMinutes }: Props) {
  return (
    <section className="tldr" aria-labelledby="tldr-title">
      <div className="tldr-head">
        <h2 id="tldr-title">
          The short version<span className="tldr-dot">.</span>
        </h2>
        {readMinutes ? <span className="tldr-read">Full story · ~{readMinutes} min read below</span> : null}
      </div>
      <dl className="tldr-grid">
        <div className="tldr-cell">
          <dt>Problem</dt>
          <dd>{problem}</dd>
        </div>
        <div className="tldr-cell">
          <dt>My role &amp; team</dt>
          <dd>{role}</dd>
        </div>
        <div className="tldr-cell">
          <dt>What shipped</dt>
          <dd>{shipped}</dd>
        </div>
        <div className="tldr-cell tldr-cell--outcome">
          <dt>Outcome</dt>
          <dd>{outcome}</dd>
        </div>
      </dl>
    </section>
  );
}
