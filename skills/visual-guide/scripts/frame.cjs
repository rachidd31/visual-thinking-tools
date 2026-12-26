// The framework: any goal, broken into eight small questions. Each question has one shape
// that answers it. The website and the agent skill both use this file, so a guide made in
// one opens in the other. No page code here: it also runs in Node.
(() => {
  "use strict";
  const SITE = "https://rachidd31.github.io/visual-thinking-tools/guide.html";
  const MOST = 7; // more than seven things in one picture stop being a picture

  const PIECES = [
    { id: "why", name: "Why", ask: "Why do you want it?", how: "One reason per line. Ask \"why?\" again after each one.",
      rule: "Each line answers \"why?\" about the line above. The last line is the real reason.",
      eg: ["My room is loud", "I sleep badly", "I can't think at work", "I want quiet"] },
    { id: "what", name: "What", ask: "What is it made of?", how: "One part per line. Add small pieces after a colon.",
      rule: "\"Part: piece, piece, piece\". Parts must not overlap, and together they cover the goal.",
      eg: ["Money: deposit, rent, truck", "* New home: find, sign, get keys", "Old home: give notice, clean", "My things: sort, pack"] },
    { id: "which", name: "Which", ask: "Which way will you go?", how: "One option per line, with 0 to 3 points: Bike: cheap 3, fast 1",
      rule: "\"Option: quality 0-3, quality 0-3\". Two to four real options, the same two to four qualities for each. More is always better.",
      eg: ["City center: quiet 1, price 1, near work 3", "* By the park: quiet 3, price 2, near work 2", "Far out: quiet 3, price 3, near work 0"] },
    { id: "how", name: "How", ask: "What comes first, and then?", how: "One step per line, in order.",
      rule: "Steps in order, each starting with a verb. A step ends in something you can see.",
      eg: ["Set a budget", "See five homes", "Sign the contract", "Pack", "* Get the keys", "Move in"] },
    { id: "when", name: "When", ask: "When does it happen?", how: "One moment per line: Week 1: Set a budget",
      rule: "\"Time: what happens\", in order.",
      eg: ["Week 1: Set a budget", "Week 2: See five homes", "Week 4: Sign", "Week 7: Pack", "* Week 8: Get the keys"] },
    { id: "much", name: "How much", ask: "What does it cost you?", how: "Money or time, one per line: Truck: $120. Not sure yet? Write a question mark.",
      rule: "\"Thing: number with unit\", the same unit in every line. Write \"?\" for a number nobody knows yet. Never invent one.",
      eg: ["Deposit: $1,600", "* First rent: $800", "Truck: $120", "Boxes: ?"] },
    { id: "whatif", name: "What if", ask: "What could go wrong?", how: "The problem, then your plan: The truck is late: start at 8",
      rule: "\"Problem: what I do then\". Likely problems first.",
      eg: ["The home is gone: keep two more on the list", "The truck is late: start at 8, not at noon", "* The keys are not ready: sleep at a friend's"] },
    { id: "today", name: "Today", ask: "What can you do today?", how: "Up to three. The first should take less than half an hour. Tap a line when it is done.",
      rule: "One to three actions. The first takes less than 30 minutes and needs nobody's permission.",
      eg: ["Write down the most I can pay", "Save three homes I like", "Ask Sam to help on moving day"] }
  ];
  const EXAMPLE = "Move to a new home";
  const piece = id => PIECES.find(p => p.id === id);
  const most = id => id === "today" ? 3 : id === "which" ? 5 : MOST;

  /* Lines. "* " marks the red one, "x " a finished one. */
  const read = l => { const m = /^\s*(?:([*x])\s+)?(.*?)\s*$/i.exec(l); return { red: m[1] === "*", done: /x/i.test(m[1] || ""), text: m[2] }; };
  const write = q => (q.done ? "x " : q.red ? "* " : "") + q.text;
  const halves = s => { const m = /^(.*?):(?:\s+|$)(.*)$/.exec(s); return m ? [m[1].trim(), m[2].trim()] : [s, ""]; };
  const list = s => s.split(/\s*[,،、]\s*/).filter(Boolean);
  function items(id, lines) {
    const all = (lines || []).map(read).filter(q => q.text).map(q => {
      const [a, b] = halves(q.text);
      if (id === "what") return { ...q, head: a, rest: list(b) };
      if (id === "which") return { ...q, head: a, marks: list(b).map(c => { const m = /^(.*?)\s*(\d+)$/.exec(c); return m ? { name: m[1], n: Math.min(3, +m[2]) } : { name: c, n: null }; }) };
      if (id === "when" || id === "whatif") return { ...q, head: a, rest: b };
      if (id === "much") { const m = /\d[\d,]*(?:\.\d+)?/.exec(b); return { ...q, head: a, rest: b, n: m ? +m[0].replace(/,/g, "") : null, unit: m ? b.replace(m[0], "#") : "" }; }
      return { ...q, head: q.text };
    });
    // Without a choice, only point at a line when the question itself has an answer.
    if (all.length && !all.some(q => q.red)) {
      let i = -1;
      if (id === "why") i = all.length - 1;
      if (id === "today") i = all.findIndex(q => !q.done);
      if (id === "which") { const s = all.map(q => q.marks.reduce((t, m) => t + (m.n || 0), 0)), top = Math.max(...s); if (all.length > 1 && s.filter(n => n === top).length === 1) i = s.indexOf(top); }
      if (i >= 0) all[i].red = true;
    }
    let seen = false;
    all.forEach(q => { if (q.red && seen) q.red = false; seen = seen || q.red; });
    return all;
  }

  /* Text that always fits its box: smaller first, then more lines, then cut. */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const wide = (s, z, bold) => { let w = 0; for (const c of s) w += c.codePointAt(0) > 0x2e7f ? 1.02 : /[iIl.,:;'|!jtfr ]/.test(c) ? .34 : /[mwMW@%]/.test(c) ? .92 : /[A-Z]/.test(c) ? .72 : .59; return w * z * (bold ? 1.06 : 1); };
  function wrap(s, w, z, bold) {
    const out = []; let line = "";
    const parts = s.split(/\s+/).flatMap(p => { const r = []; let q = ""; for (const c of p) { if (q && wide(q + c, z, bold) > w) { r.push(q); q = ""; } q += c; } r.push(q); return r; });
    for (const p of parts) { const next = line ? line + " " + p : p; if (line && wide(next, z, bold) > w) { out.push(line); line = p; } else line = next; }
    out.push(line); return out;
  }
  function fit(s, w, h, top, bold) {
    for (let z = top; z >= 15; z--) {
      const l = wrap(s, w, z, bold), broken = l.join("") !== s.replace(/\s+/g, "") && l.join(" ") !== s.replace(/\s+/g, " ");
      if (l.length * z * 1.2 <= h && !(broken && z > 15)) return { l, z };
    }
    const l = wrap(s, w, 15, bold), n = Math.max(1, Math.floor(h / 18));
    if (l.length > n) { l.length = n; l[n - 1] = l[n - 1].slice(0, -1) + "…"; }
    return { l, z: 15 };
  }
  const n1 = v => +(+v).toFixed(1);
  // Text centred on y inside a w by h space.
  function say(x, y, s, w, h, o = {}) {
    const { l, z } = fit(String(s), w, h, o.z || 23, (o.b || 600) > 650), y0 = y - (l.length - 1) * z * .6 + z * .35;
    return `<text x="${n1(x)}" y="${n1(y0)}" class="${o.c || "t"}" font-size="${z}" font-weight="${o.b || 600}" text-anchor="${o.a || "middle"}">${l.map((q, i) => `<tspan x="${n1(x)}"${i ? ` dy="${n1(z * 1.2)}"` : ""}>${esc(q)}</tspan>`).join("")}</text>`;
  }
  const box = (x, y, w, h, c, r = 8) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${r}" class="${c}"/>`;
  const line = (d, c = "l") => `<path d="${d}" class="${c}"/>`;
  function arrow(x1, y1, x2, y2, c = "l") {
    const a = Math.atan2(y2 - y1, x2 - x1), k = s => `${n1(x2 - 11 * Math.cos(a + s))} ${n1(y2 - 11 * Math.sin(a + s))}`;
    return line(`M${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}M${k(.6)}L${n1(x2)} ${n1(y2)}L${k(-.6)}`, c);
  }
  const card = (q, x, y, w, h, s, o = {}) => box(x, y, w, h, q.red ? "kf" : "f") + say(o.a === "start" ? x + 18 : x + w / 2, y + h / 2, s, w - (o.a === "start" ? 34 : 24), h - 10, { ...o, c: q.red ? "w" : "t" });
  const item = (q, i, s) => `<g class="item${q.red ? " thread" : ""}" data-i="${i}">${s}</g>`;
  const gap = (x, y, w, h) => `<rect x="${x}" y="${n1(y)}" width="${w}" height="${n1(h)}" rx="8" class="b" stroke-dasharray="7 7"/>` + say(x + w / 2, y + h / 2, "?", 40, h, { c: "tb", b: 700 });

  const DRAW = {
    why(a) {
      const n = a.length, h = Math.min(74, 452 / n - 24), y0 = 250 - (n * h + (n - 1) * 24) / 2, w = n > 5 ? 580 : 470, dx = n > 1 ? Math.min(90, (740 - w) / (n - 1)) : 0, x0 = 400 - (w + dx * (n - 1)) / 2;
      return a.map((q, i) => { const x = x0 + dx * i, y = y0 + i * (h + 24); return (i ? arrow(x + 34, y - 23, x + 34, y - 4) + say(x + 52, y - 12, "why?", 60, 20, { z: 16, c: "tb", a: "start" }) : "") + item(q, i, card(q, x, y, w, h, q.head)); }).join("");
    },
    what(a, goal) {
      const n = a.length, p = 440 / n, h = Math.min(84, p - 14), mid = 250;
      let s = line(`M176 ${mid}H208`) + (n > 1 ? line(`M208 ${n1(mid - p * (n - 1) / 2)}V${n1(mid + p * (n - 1) / 2)}`) : "");
      s += box(24, mid - 62, 152, 124, "g") + say(100, mid, goal, 132, 110, { c: "w", b: 700 });
      return s + a.map((q, i) => {
        const y = mid + p * (i - (n - 1) / 2), ws = q.rest.map(r => wide(r, 18) + 26), sum = ws.reduce((t, w) => t + w + 8, -8);
        let x = 462, r = "";
        if (q.rest.length && sum <= 318) r = q.rest.map((t, k) => { const g = box(x, y - 19, ws[k], 38, "s", 19) + say(x + ws[k] / 2, y, t, ws[k], 30, { z: 18 }); x += ws[k] + 8; return g; }).join("");
        else if (q.rest.length) r = say(464, y, q.rest.join(", "), 312, h, { z: 19, a: "start" });
        return line(`M208 ${n1(y)}H236`) + r + item(q, i, card(q, 236, y - h / 2, 206, h, q.head, { b: 700 }));
      }).join("");
    },
    which(a) {
      const cols = [...new Set(a.flatMap(q => q.marks.map(m => m.name)))].slice(0, 5), n = a.length, h = Math.min(92, 390 / n), y0 = 276 - n * h / 2, cw = cols.length ? 500 / cols.length : 500;
      return cols.map((c, k) => say(270 + cw * (k + .5), y0 - 28, c, cw - 12, 46, { z: 21, c: "tb" })).join("") + a.map((q, i) => {
        const y = y0 + i * h, cy = y + (h - 10) / 2;
        return item(q, i, box(24, y, 752, h - 10, q.red ? "kf" : "f") + say(44, cy, q.head, 210, h - 18, { a: "start", b: 700, c: q.red ? "w" : "t" })) + cols.map((c, k) => {
          const m = q.marks.find(v => v.name === c), x = 270 + cw * (k + .5);
          if (!m || m.n === null) return say(x, cy, "?", 30, 40, { c: q.red ? "wt" : "tb", b: 700 });
          const r = Math.min(10, cw / 11);
          return [0, 1, 2].map(d => `<circle cx="${n1(x + (d - 1) * r * 2.9)}" cy="${n1(cy)}" r="${n1(r)}" ${d < m.n ? `class="${q.red ? "wf" : "g"}"` : `fill="none" stroke-width="2" class="${q.red ? "wl" : "b"}"`}/>`).join("");
        }).join("");
      }).join("");
    },
    how(a) {
      const n = a.length, per = n <= 4 ? Math.min(n, n === 4 ? 2 : 3) : 3, rows = Math.ceil(n / per), w = per === 3 ? 212 : 270, h = rows > 2 ? 104 : 124, gx = 52, gy = 48;
      const x0 = 400 - (per * w + (per - 1) * gx) / 2, y0 = 250 - (rows * h + (rows - 1) * gy) / 2;
      const at = i => { const r = Math.floor(i / per), k = i % per, c = r % 2 ? per - 1 - k : k; return [x0 + c * (w + gx), y0 + r * (h + gy), r]; };
      return a.map((q, i) => {
        const [x, y, r] = at(i); let s = "";
        if (i) { const [u, v, t] = at(i - 1); s = t === r ? u < x ? arrow(u + w + 7, y + h / 2, x - 8, y + h / 2) : arrow(u - 7, y + h / 2, x + w + 8, y + h / 2) : arrow(x + w / 2, v + h + 7, x + w / 2, y - 8); }
        return s + item(q, i, card(q, x, y, w, h, q.head));
      }).join("");
    },
    when(a) {
      const n = a.length, p = 700 / n, x = i => 50 + p * (i + .5), w = Math.min(230, n > 3 ? p * 2 - 24 : p - 24);
      return line("M30 250H770") + line("M758 241L770 250L758 259") + a.map((q, i) => {
        const up = i % 2 === 0, s = up ? -1 : 1, cx = Math.max(w / 2 + 14, Math.min(786 - w / 2, x(i))), c = q.red ? "tr" : "tb", { l, z } = fit(q.rest || "?", w, 92, 20), th = l.length * z * 1.2;
        return item(q, i, line(`M${n1(x(i))} 250V${250 + s * 46}`, q.red ? "k" : "l") + `<circle cx="${n1(x(i))}" cy="250" r="${q.red ? 15 : 10}" class="${q.red ? "kf" : "g"}"/>`
          + say(cx, up ? 178 - th : 314, q.head, w, 26, { c, b: 700, z: 21 }) + say(cx, up ? 194 - th / 2 : 330 + th / 2, q.rest || "?", w, 92, { z: 20 }));
      }).join("");
    },
    much(a) {
      const n = a.length, known = a.filter(q => q.n !== null), top = Math.max(...known.map(q => q.n), 1), same = known.length > 1 && known.every(q => q.unit === known[0].unit), p = Math.min(78, 400 / n), y0 = (same ? 222 : 250) - n * p / 2;
      const sum = known.reduce((t, q) => t + q.n, 0);
      return a.map((q, i) => {
        const y = y0 + i * p, h = p - 18, cy = y + h / 2, w = q.n === null ? 0 : Math.max(5, q.n / top * 350);
        return item(q, i, say(236, cy, q.head, 208, p - 6, { a: "end", z: 21 }) + (q.n === null ? gap(252, y, 110, h) : box(252, y, w, h, q.red ? "kf" : "bf", 5) + say(264 + w, cy, q.rest, 150, h, { a: "start", b: 700, z: 21, c: q.red ? "tr" : "t" })));
      }).join("") + (same ? say(400, y0 + n * p + 26, (known.length < n ? "So far: " : "Together: ") + known[0].unit.replace("#", (Math.round(sum * 100) / 100).toLocaleString("en-US")), 700, 34, { b: 700, z: 25 }) : "");
    },
    whatif(a) {
      const n = a.length, p = Math.min(104, 420 / n), y0 = 268 - n * p / 2, h = p - 16;
      return say(196, y0 - 26, "If", 200, 30, { c: "tb" }) + say(604, y0 - 26, "Then", 200, 30, { c: "tb" }) + a.map((q, i) => {
        const y = y0 + i * p;
        return box(24, y, 344, h, "f") + say(196, y + h / 2, q.head, 320, h - 8, { z: 21 }) + arrow(376, y + h / 2, 424, y + h / 2)
          + item(q, i, q.rest ? (q.red ? box(432, y, 344, h, "kf") : `<rect x="433.5" y="${n1(y + 1.5)}" width="341" height="${n1(h - 3)}" rx="8" class="s"/>`) + say(604, y + h / 2, q.rest, 318, h - 8, { z: 21, c: q.red ? "w" : "t" }) : gap(433, y + 1, 341, h - 2));
      }).join("");
    },
    today(a) {
      const hs = a.map(q => q.red ? 130 : 92), all = hs.reduce((t, h) => t + h + 20, -20); let y = 250 - all / 2;
      return a.map((q, i) => {
        const h = hs[i], cy = y + h / 2, g = item(q, i, box(70, y, 660, h, q.red ? "kf" : "f") + `<rect x="98" y="${n1(cy - 18)}" width="36" height="36" rx="7" ${q.red ? 'class="wl"' : 'class="l"'}/>`
          + (q.done ? line(`M105 ${n1(cy)}l9 10l16 -21`, "b") : "") + say(160, cy, q.head, 545, h - 14, { a: "start", z: q.red ? 29 : 23, b: q.red ? 700 : 600, c: q.red ? "w" : "t" }));
        y += h + 20; return g;
      }).join("");
    }
  };
  function picture(id, lines, goal, title) {
    const a = items(id, lines).slice(0, most(id));
    const words = a.map(q => q.text).join(". ");
    return `<svg class="scene" viewBox="0 0 800 500" role="img" aria-label="${esc((title || piece(id).name) + ". " + words)}">${a.length ? DRAW[id](a, goal) : ""}</svg>`;
  }

  /* Guides from outside (a link, an AI answer, a file) are cleaned before anything else sees them. */
  const flat = (s, n) => String(s ?? "").replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ").trim().slice(0, n);
  function clean(raw) {
    if (!raw || typeof raw !== "object" || !flat(raw.goal, 90)) return null;
    const pieces = {}, from = Array.isArray(raw.pieces) ? Object.fromEntries(raw.pieces.map(p => [p?.id, p?.lines])) : raw.pieces || {};
    for (const p of PIECES) { const l = Object.hasOwn(from, p.id) ? from[p.id] : null; if (Array.isArray(l)) { const k = l.map(v => flat(v, 140)).filter(Boolean).slice(0, 12); if (k.length) pieces[p.id] = k; } }
    const g = { v: 1, goal: flat(raw.goal, 90), pieces };
    if (raw.red) g.red = flat(raw.red, 60);
    if (Array.isArray(raw.guesses)) g.guesses = raw.guesses.map(v => flat(v, 300)).filter(Boolean).slice(0, 12);
    return g;
  }
  // The answer of an AI often comes with words around it.
  function parse(text) {
    const s = String(text), i = s.indexOf("{"), j = s.lastIndexOf("}");
    if (i < 0 || j < i) return null;
    try { return clean(JSON.parse(s.slice(i, j + 1))); } catch (e) { return null; }
  }
  // What keeps a guide from being a good one. The agent fixes these before it shows anything.
  function check(raw) {
    const g = clean(raw), bad = [];
    if (!g) return ["There is no goal."];
    if (String(raw.goal).length > 60) bad.push("goal: longer than 60 characters.");
    if (!g.red) bad.push("red: name the one thing that runs through every picture.");
    const src = Array.isArray(raw.pieces) ? {} : raw.pieces || {};
    if (Array.isArray(raw.pieces)) bad.push("pieces: use an object with the piece ids as keys.");
    for (const k of Object.keys(src)) { if (!piece(k)) bad.push(`${k}: not one of ${PIECES.map(p => p.id).join(", ")}.`); else if (!Array.isArray(src[k])) bad.push(`${k}: must be a list of lines.`); }
    for (const id of ["why", "how", "today"]) if (!g.pieces[id]) bad.push(`${id}: missing. Every guide needs it.`);
    for (const [id, l] of Object.entries(g.pieces)) {
      const full = src[id] || l, a = items(id, full.map(String));
      if (full.length > most(id)) bad.push(`${id}: ${full.length} lines, the most is ${most(id)}. Move the rest to a guide of its own.`);
      if (full.filter(v => read(String(v)).red).length > 1) bad.push(`${id}: more than one red line.`);
      a.forEach((q, i) => {
        const at = `${id} line ${i + 1}`;
        if (q.text.length > 70) bad.push(`${at}: longer than 70 characters.`);
        if (["when", "whatif", "much", "which"].includes(id) && !halves(q.text)[1]) bad.push(`${at}: needs a colon and a second half.`);
        if (id === "which" && q.marks.some(m => m.n === null)) bad.push(`${at}: every quality needs a number from 0 to 3.`);
      });
      if (id === "which" && new Set(a.map(q => q.marks.map(m => m.name).sort().join())).size > 1) bad.push("which: every option needs the same qualities.");
      if (id === "much" && new Set(a.filter(q => q.n !== null).map(q => q.unit)).size > 1) bad.push("much: use one unit for all lines.");
      if (id === "why" && a.length < 3) bad.push("why: go at least three steps down.");
    }
    const guesses = Array.isArray(raw.guesses) ? raw.guesses.map(String) : [];
    if (guesses.length > 5) bad.push(`guesses: ${guesses.length}, the most is 5. Keep the ones that would change the plan.`);
    guesses.forEach((q, i) => { if (q.length > 160) bad.push(`guesses line ${i + 1}: longer than 160 characters.`); });
    return bad;
  }
  function pack(g) { const b = new TextEncoder().encode(JSON.stringify(g)); let s = ""; b.forEach(v => { s += String.fromCharCode(v); }); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
  function unpack(s) { try { return clean(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0))))); } catch (e) { return null; } }

  function prompt(g) {
    const mine = Object.keys(g.pieces).length ? `\nI already wrote these lines. Keep them and build on them:\n${JSON.stringify(g.pieces, null, 1)}\n` : "";
    return `Help me break this goal into small pieces I can see: "${g.goal}"
${mine}
First ask me up to three short questions, only about things that would change the plan. After I answer, reply with one JSON object and nothing else.

{"goal": "...", "red": "...", "pieces": {"why": ["..."], "what": ["..."]}, "guesses": ["..."]}

"red" is the one thing that runs through every piece. In each piece, start the line about it with "* ". At most one per piece.
"guesses" lists what you assumed and I should check: at most five, one short sentence each.

The pieces, each a list of lines:
${PIECES.map(p => `- "${p.id}" (${p.ask}) ${p.rule} Example: ${JSON.stringify(p.eg.slice(0, 2))}`).join("\n")}

Rules:
- Always write why, how and today. Leave out any other piece that would not change what I do.
- At most ${MOST} lines in a piece and 70 characters in a line. Plain words, in my language.
- Use my real situation. Never invent prices, dates or facts. Write "?" where a number is missing.
- If it is about health, law or money at risk, say in "guesses" which expert I should ask.`;
  }

  globalThis.FRAME = { SITE, PIECES, EXAMPLE, MOST, piece, most, read, write, items, picture, clean, parse, check, pack, unpack, prompt, esc };
})();
