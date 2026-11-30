# Case-study story system — authoring guide

Design decision (judge panel, 2026-09-17): each case study is one **magazine feature**. A one-sentence
**deck** under every chapter title is the 60-second path even when nobody touches a switch. Skim mode
folds prose behind labelled expanders instead of deleting it. Screenshots are **plates** you can flip
through. Only the beats move (numbers count, decision rules draw, chapter openers), and one atmosphere
(the shader, tuned to chapter tone) sits behind everything.

Shared infrastructure lives in `components/case-study/` and `components/home/home.css` ("Story layer").
It mounts on every case page through `CaseStudyChrome`, so a page gets all of this with **zero** markup:
chapter rail (desktop) with ◆ decision / ● outcome markers, story dock (mobile), Skim / Full mode,
jump chips + mode switch in the TL;DR head, segmented progress line, running chapter head in the nav,
shader atmosphere (desktop only), figure tilt + lightbox, stat count-ups, chapter-entry choreography.

What a page author controls is the **story quality**: the deck line per chapter, what survives Skim,
which decisions become visual comparisons, which flows become scrubbers, and how figures are captioned.

## Hooks a page can use

| Hook | Where | Effect |
|---|---|---|
| `<SecHead num ttl tag deck />` | replaces a `.sec-head` div | same markup plus the **deck** (`.chapter-deck`), visible in Skim and Full. Import from `@/components/case-study/SecHead`. Alternative without changing the div: add `<p className="chapter-deck">…</p>` right after `.sec-head`. |
| `data-read-only` | any element inside `section.cs` | folded in Skim (Full shows it) |
| `data-tone="setup|decide|outcome|reflect"` | on `section.cs` | overrides the auto tone (rail marker, shader mood, jump chips). **Amway India must never be `outcome`.** |
| `data-caption="…"` | wrapper around a `Slot` (e.g. `.fig-block`, `.dec-row`, a `div`) | lightbox caption. Never leave a slot id as the caption. |
| `data-count="off"` | on `.stat-num` / `.mnum` | disables count-up (use on anything that is not a clean number) |
| `data-skim-only` / `data-full-only` | any element | shown only in that mode |
| `<Compare before={{src,label}} after={{src,label}} caption aspect />` | replaces a killed/shipped pair of `Slot`s | draggable before/after reveal. Import from `@/components/case-study/Compare`. |
| `<FlowScrubber title steps={[{src,title,note}]} aspect />` | beside/in place of a tall step stack, with `data-skim-only`; give the original stack `data-full-only` | one framed screenshot + range slider through the steps. Import from `@/components/case-study/FlowScrubber`. |
| `.scene` / `.scene-fig` / `.scene-text` | opt-in wrapper for a text + figure pair with tall text | figure stays put while the text advances (desktop). Use sparingly; screenshots must stay large. |
| `id="…"` on `section.cs` | rail anchor + tone detection | keep existing ids |

Auto-folded in Skim (no markup needed): `.ctx-side, .fig-intro-body, .dec-row-body, .reflect-item-body,
.flow-body, .ship-caption, .stat-sub, .outcome-body, .pillar p, .iter-text p, .tl-step p, .tl-step ul,
.lede-sub, .stats-foot, .step-caption .body, .decision .dbody, .constraint-list, .cs-pull` and every
`.ctx-lede` after the first in its parent. Each chapter with folded blocks shows a "N more blocks in
this chapter · Read it in full →" expander automatically.

Always visible in Skim: `.sec-head`, `.chapter-deck`, the first `.ctx-lede`, all figures (`Slot`,
`Compare`, `FlowScrubber`, `HeroDeck`), `.stats-grid` numbers + labels, `.dec-row-head`, `.outcome-metric`,
`.fig-intro-title`, `.pillar h4`, `.next-cs`, `.tldr`.

## Budgets

- Skim reads in **≤ 2 minutes** (≈ 450 words) and still tells the whole story: problem → bet → what was
  built (figures) → decisions (before/after) → outcome → reflection. Full keeps every paragraph.
- Motion budget is fixed by the shared layer. Do not add animations, scroll-jacking, or new hover effects.

## Per-page checklist

1. **Deck on every chapter.** Replace each `.sec-head` with `<SecHead … deck="…" />` (or add `.chapter-deck`).
   One honest sentence, ≤ 26 words, lifted from the chapter's own copy. `<b>` on the one number or noun
   that matters. Seven decks read in a row must tell the story.
2. **A visual in the first screen of every chapter**: a `Slot`, `Compare`, `FlowScrubber`, stats grid, or
   pillar row. If a chapter is text-only, move an existing figure up or pull one from `assets.ts`.
3. **Killed-vs-shipped pairs** (two `Slot`s + tags) become one `Compare` (`before` = killed, `after` = shipped);
   keep the explanation paragraphs, mark them `data-read-only`.
4. **Tall step stacks** (`.flow-stack`, `.iter-stack`, 4+ screens) get a `FlowScrubber` for Skim
   (`data-skim-only`) and the original stack gets `data-full-only`.
5. **`data-read-only`** on: second and later paragraphs of a block, side columns, long lists, methodology,
   caveats. Keep the one sentence that carries the beat.
6. **Captions**: every `Slot` gets a human `data-caption` on its wrapper unless a `fig-head` label exists.
7. `.sec-head .ttl` is a claim, ≤ 9 words, one `<em>` on the emphasis word.
8. `data-tone` only where the auto classification is wrong (check: does the rail show ◆ on the decisions
   chapter and ● on the outcomes chapter?).
9. **Honesty.** Decks and captions are new copy and must respect the locked framings: BlueStacks/MSI
   partnership predates the design work (no "design closed the deal"); Float governance was call-based,
   not RFC; no crypto or promotion framing; Amway India has no outcomes by design (its decks must not
   imply results); PM-supplied metrics only (7K+ devs, 60+ studios, 12 studios, ~$300K/mo, 500M+ users);
   never invent a "from" baseline.
10. No new colours, fonts or spacing values: use existing classes and tokens. Page-specific CSS goes in
    `app/<slug>/story.css`, imported at the top of `page.tsx`, scoped under `.cs-<slug>`.
11. Do **not** edit `globals.css`, `home.css`, shared components, other pages, or `assets.ts` src paths.
    Do **not** remove the page's existing `useEffect` (scroll progress + `[data-reveal]` observer).

## Verify

```bash
npx tsc --noEmit -p tsconfig.json
npx eslint app/<slug>/page.tsx
```

Then read the page in Skim: does it make sense with only the surviving text? Count the words. Check the
rail markers, and that every screenshot opens in the lightbox with a human caption.

Addendum: `Compare` accepts `beforeMark` / `afterMark` (defaults `×` / `→`). Use neutral marks such as `◇` / `◆`
when the pair is a staged progression rather than a killed vs shipped decision.

## The TL;DR says why, not just what (2026-11-30)

Hiring-manager research (NN/g's survey of 204 UX hiring managers; Erik Kennedy's annotated portfolio
guide) puts the decisions and trade-offs on the 60-second path. So `<Tldr>` takes `calls`: three
decisions, each `{ call, why, chapter, num }`, rendered as "◆ Three calls, and why" under the four
cells. Each card links to the chapter that argues the call; in Skim, clicking it also unfolds that
chapter.

- `call` ≤ 8 words, the decision itself ("Six save-and-resume steps, not a wizard."). Name the killed
  path when there was one.
- `why` one sentence ≤ 22 words, lifted from the chapter, with its real number if it has one.
- Same honesty rules as decks. Amway India gets no `calls` (its content is locked as-is).

Every case page ends with `<CaseContact />` right before the next-case block: the reader who is
convinced gets email / resume / LinkedIn, the one who is not gets the next case.

Case numbers follow the home grid order: 01 6labs.ai → 02 nowStudio → 03 Float → 04 BlueStacks →
05 Gamification → 06 AI-native workflow → 07 Amway India. Breadcrumb and each next-case block must agree.
