// One-off: convert hardcoded ink/white colours in the case-study region of app/globals.css
// into theme tokens so the pages work in both light and dark mode.
// Usage: node scripts/tokenize-case-css.mjs [--dry]
import fs from "node:fs";
import postcss from "postcss";

const FILE = new URL("../app/globals.css", import.meta.url);
const START_LINE = 2840; // everything before is the retired brutalist home; leave it alone
const dry = process.argv.includes("--dry");

const src = fs.readFileSync(FILE, "utf8");
const root = postcss.parse(src);

const INK = /#0a0a0a\b|rgba\(\s*10\s*,\s*10\s*,\s*10\s*,\s*(0?\.\d+|1|0)\s*\)/gi;
const WHITE = /#fff\b(?![0-9a-f])|#ffffff\b|rgba\(\s*255\s*,\s*255\s*,\s*255\s*,\s*(0?\.\d+|1|0)\s*\)/gi;

const stats = { rules: 0, decls: 0, byKind: {} };
const bump = (k) => (stats.byKind[k] = (stats.byKind[k] || 0) + 1);

function alphaOf(match) {
  const m = match.match(/,\s*(0?\.\d+|1|0)\s*\)$/);
  return m ? parseFloat(m[1]) : 1;
}

/** Map a colour occurrence to a token based on where it is used. */
function tokenFor({ prop, alpha, isWhite, onAccent, onInkFill }) {
  const p = prop.toLowerCase();
  if (p === "color" || p === "fill" || p === "stroke" || p === "-webkit-text-fill-color" || p === "caret-color") {
    if (onAccent) return "var(--accent-fg)";
    if (onInkFill) return "var(--paper)"; // text on an ink-filled block
    if (alpha >= 0.75) return "var(--ink)";
    if (alpha >= 0.45) return "var(--ink-2)";
    return "var(--ink-3)";
  }
  if (p.includes("border") || p === "outline" || p === "outline-color" || p.includes("column-rule")) {
    return alpha <= 0.14 ? "var(--line)" : "var(--line-2)";
  }
  if (p.startsWith("background") || p === "box-shadow" || p === "text-shadow") {
    if (p === "box-shadow" || p === "text-shadow") return alpha <= 0.12 ? "var(--line)" : "var(--line-2)";
    if (alpha <= 0.08) return "var(--paper-2)";
    if (alpha <= 0.25) return "var(--paper-3)";
    // solid fills: ink block vs paper block
    return isWhite ? "var(--paper)" : "var(--ink)";
  }
  // unknown property: keep the safe text mapping
  return alpha >= 0.75 ? "var(--ink)" : alpha >= 0.45 ? "var(--ink-2)" : "var(--ink-3)";
}

root.walkRules((rule) => {
  if (!rule.source?.start || rule.source.start.line < START_LINE) return;
  if (rule.selector.startsWith(":root")) return;

  // Context: does this rule paint an accent or solid ink background?
  let onAccent = false;
  let onInkFill = false;
  rule.walkDecls(/^background(-color)?$/, (d) => {
    if (/var\(--accent\)|var\(--accent-hover\)|var\(--sticker\)/.test(d.value)) onAccent = true;
    if (/^#0a0a0a\b|^rgba\(\s*10\s*,\s*10\s*,\s*10\s*,\s*(0?\.[89]\d*|1)\s*\)|^var\(--ink\)$/.test(d.value.trim())) onInkFill = true;
  });

  let touched = false;
  rule.walkDecls((decl) => {
    if (decl.prop.startsWith("--")) return; // scoped variable blocks are handled by hand
    const before = decl.value;
    let after = before.replace(INK, (m) => {
      bump("ink");
      return tokenFor({ prop: decl.prop, alpha: alphaOf(m), isWhite: false, onAccent, onInkFill });
    });
    after = after.replace(WHITE, (m) => {
      bump("white");
      // white on ink-filled blocks means "text/lines on dark": invert to paper-side tokens
      const alpha = alphaOf(m);
      const p = decl.prop.toLowerCase();
      if (p === "color" || p === "fill" || p === "stroke") {
        if (onAccent) return "var(--accent-fg)";
        if (onInkFill) return alpha >= 0.75 ? "var(--paper)" : "var(--paper-3)";
        return alpha >= 0.75 ? "var(--ink)" : alpha >= 0.45 ? "var(--ink-2)" : "var(--ink-3)";
      }
      return tokenFor({ prop: decl.prop, alpha, isWhite: true, onAccent, onInkFill });
    });
    if (after !== before) {
      decl.value = after;
      touched = true;
      stats.decls++;
    }
  });
  if (touched) stats.rules++;
});

const out = root.toString();
if (dry) {
  console.log(JSON.stringify(stats));
} else {
  fs.writeFileSync(FILE, out.replace(/\r\n/g, "\n"), "utf8");
  console.log("written", JSON.stringify(stats));
}
