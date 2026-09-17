import type { ReactNode } from "react";

type Props = {
  /** e.g. "§02" */
  num: string;
  /** The chapter claim, ≤ 9 words; use <em> for the emphasis word. */
  ttl: ReactNode;
  /** Right-hand tag, e.g. "setup · 2022". */
  tag?: ReactNode;
  /** The deck: one honest sentence that carries the chapter's beat. Visible in Skim AND Full. */
  deck?: ReactNode;
};

/**
 * SecHead — the existing `.sec-head` grammar (num · title · tag) plus the chapter deck line.
 * Seven decks read top to bottom are the 60-second version of the story, so the deck is real,
 * selectable DOM text, never a CSS pseudo-element.
 */
export default function SecHead({ num, ttl, tag, deck }: Props) {
  return (
    <>
      <div className="sec-head">
        <span className="num">{num}</span>
        <span className="ttl">{ttl}</span>
        <span>{tag}</span>
      </div>
      {deck ? <p className="chapter-deck">{deck}</p> : null}
    </>
  );
}
