import type { ReactNode } from "react";

/** One decision from the case, with the reason it was made. */
export type TldrCall = {
  /** The decision, as a short headline. */
  call: ReactNode;
  /** Why it was made, in one sentence. */
  why: ReactNode;
  /** Id of the chapter that argues the call, e.g. "decisions". */
  chapter: string;
  /** That chapter's number as its head shows it, e.g. "§03". */
  num: string;
};

type Props = {
  problem: ReactNode;
  role: ReactNode;
  shipped: ReactNode;
  outcome: ReactNode;
  /** The calls that shaped the work. The four cells say what happened; these say why. */
  calls?: TldrCall[];
  /** Approximate read time for the full page, in minutes. */
  readMinutes?: number;
};

const COUNT = ["", "One call", "Two calls", "Three calls", "Four calls"];

/**
 * Tldr — the 60-second version of a case study, placed right after the hero.
 * Four cells a hiring manager scans before deciding to read on, then the decisions
 * behind them, each linking to the chapter where it is argued.
 */
export default function Tldr({ problem, role, shipped, outcome, calls, readMinutes }: Props) {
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
      {calls?.length ? (
        <div className="tldr-calls">
          <h3 className="tldr-calls-head" id="tldr-calls-title">
            <span aria-hidden="true">◆</span> {COUNT[calls.length] ?? `${calls.length} calls`}, and why
          </h3>
          <ol className="tldr-calls-list" aria-labelledby="tldr-calls-title">
            {calls.map((c, i) => (
              <li key={`${c.chapter}-${i}`}>
                <a className="tldr-call" href={`#${c.chapter}`}>
                  <span className="tldr-call-top" aria-hidden="true">
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <span className="tldr-call-go">{c.num} →</span>
                  </span>
                  <span className="tldr-call-what">{c.call}</span>
                  <span className="tldr-call-why">{c.why}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      ) : null}
    </section>
  );
}
