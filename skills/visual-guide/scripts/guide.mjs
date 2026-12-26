#!/usr/bin/env node
// Checks a guide and draws it.
//   node guide.mjs move.guide.json    writes move.guide.html and prints a link to the same guide
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import "./frame.cjs";

const { SITE, PIECES, check, clean, pack, picture, esc } = globalThis.FRAME;
const here = dirname(fileURLToPath(import.meta.url)), file = process.argv[2];
if (!file || !file.endsWith(".json")) { console.error("Usage: node guide.mjs <name>.guide.json"); process.exit(2); }

let raw;
try { raw = JSON.parse(readFileSync(file, "utf8")); } catch (e) { console.error(`Can't read ${file}: ${e.message}`); process.exit(2); }
const bad = check(raw);
if (bad.length) { console.error(`${bad.length} to fix:\n- ${bad.join("\n- ")}`); process.exit(1); }

const g = clean(raw), css = readFileSync(join(here, "scenes.css"), "utf8").replace(/@font-face \{[^}]*\}\n?/, "");
const order = [...PIECES].sort((a, b) => (b.id === "today") - (a.id === "today")).filter((p) => g.pieces[p.id]);
const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(g.goal)}</title>
<style>
:root { color-scheme: light dark; --table: #e9f1f8; --sheet: #fff; --graphite: #1d2a44; --soft: #51617c; --blue: #7db8e6; --blue-ink: #1b62a5; --wash: #d9eaf7; --red: #e2364a; --red-ink: #c01f35; }
@media screen and (prefers-color-scheme: dark) { :root { --table: #121d33; --sheet: #1b2a47; --graphite: #e8f0f9; --soft: #a5b6cf; --blue: #5c9dd2; --blue-ink: #93c8f3; --wash: #28416a; --red: #ff6474; --red-ink: #ff8c98; } }
* { box-sizing: border-box; margin: 0; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
body { font: 1rem/1.5 "Mona Sans", system-ui, sans-serif; background: var(--table); color: var(--graphite); max-width: 80rem; margin: 0 auto; padding: 2.5rem 1.25rem; }
h1 { font-size: clamp(2rem, 5vw, 3.4rem); line-height: 1.1; }
h2 { font-size: 1.3rem; margin-bottom: .6rem; }
main { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(26rem, 100%), 1fr)); gap: 2.2rem 1.6rem; margin-top: 2rem; }
section { break-inside: avoid; }
aside { color: var(--soft); max-width: 60ch; margin-top: 1rem; }
a { color: var(--blue-ink); }
footer { margin-top: 2.5rem; }
${css}.scene { border-radius: 10px; }
</style>
</head>
<body>
<h1>${esc(g.goal)}</h1>
${g.guesses?.length ? `<aside><strong>Check these guesses</strong><ul>${g.guesses.map((q) => `<li>${esc(q)}</li>`).join("")}</ul></aside>\n` : ""}<main>
${order.map((p) => `<section><h2>${p.ask}</h2>${picture(p.id, g.pieces[p.id], g.goal)}</section>`).join("\n")}
</main>
<footer><a href="${SITE}#g=${pack(g)}">Change this guide on the website</a></footer>
</body>
</html>
`;
const out = file.replace(/\.json$/, ".html");
writeFileSync(out, html);
console.log(`Page: ${out}\nLink: ${SITE}#g=${pack(g)}`);
