// The pictures for each path. Every picture is a finished example of the tool, not a symbol for it.
// One project runs through a whole path, and the thing marked T(...) is red in every step.
// Classes: l line, b blue line, f pale fill, g dark fill, bf blue fill, s paper box, r red box, k red line, kf red fill.
(() => {
  const n = v => Math.round(v * 10) / 10;
  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const P = (d, c, x = "") => `<path class="${c}" d="${d}" ${x}/>`;
  const L = (a, b, c, d, k = "l") => P(`M${n(a)} ${n(b)}L${n(c)} ${n(d)}`, k);
  const R = (x, y, w, h, c = "s", r = 8) => `<rect class="${c}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}"/>`;
  const C = (x, y, r, c) => `<circle class="${c}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
  const W = (x, y, s, o = {}) => `<text x="${n(x)}" y="${n(y)}" class="${o.c || "t"}" text-anchor="${o.a || "middle"}" style="font-size:${o.s || 22}px;font-weight:${o.w || 600}">${esc(s)}</text>`;
  const T = (...x) => `<g class="thread">${x.join("")}</g>`;
  const box = (x, y, w, h, s, c = "s", o = {}) => R(x, y, w, h, c, o.r ?? 8) + W(x + w / 2, y + h / 2 + 8, s, { c: c === "r" || c === "g" ? "w" : "t", ...o });
  const arrow = (a, b, c, d, k = "l", s = 12) => {
    const t = Math.atan2(d - b, c - a), h = q => `${n(c - s * Math.cos(t + q))} ${n(d - s * Math.sin(t + q))}`;
    return L(a, b, c, d, k) + P(`M${h(.5)}L${n(c)} ${n(d)}L${h(-.5)}`, k);
  };
  const svg = (inner, label) => `<svg class="scene" viewBox="0 0 800 500" role="img" aria-label="${esc(label)}">${inner}</svg>`;

  /* ================= Software: a coffee ordering app. Red is the order. ================= */
  const phone = (x, y, inner) => R(x, y, 210, 400, "s", 28) + R(x + 80, y + 12, 50, 8, "f", 4) + inner;
  const table = (x, y, w, title, rows, c = "s") => R(x, y, w, 60 + rows.length * 34, c === "r" ? "s" : c, 6) + P(`M${x} ${y + 46}V${y + 8}Q${x} ${y} ${x + 8} ${y}H${x + w - 8}Q${x + w} ${y} ${x + w} ${y + 8}V${y + 46}Z`, c === "r" ? "kf" : "g") +
    W(x + w / 2, y + 31, title, { c: "w", w: 700 }) + rows.map((q, i) => W(x + 14, y + 72 + i * 34, q, { a: "start", s: 20, w: 500 })).join("");

  const software = {
    storymap() {
      const cols = [["Browse", "See the menu", "Search"], ["Order", "Order a coffee", "Add a note"], ["Pay", "Pay by card", "Use points"], ["Pick up", "Get a ping", "Rate it"]];
      return cols.map(([h, a, b], i) => { const x = 40 + i * 184; return box(x, 40, 168, 52, h, "g", { w: 700 }) + (i === 1 ? T(R(x, 130, 168, 100, "r")) + W(x + 84, 174, "Order", { c: "w" }) + W(x + 84, 202, "a coffee", { c: "w" }) : R(x, 130, 168, 100, "f") + W(x + 84, 188, a, { s: 21 })) + R(x, 340, 168, 100, "f") + W(x + 84, 398, b, { s: 21 }); }).join("") +
        `<path class="b" d="M40 285H776" stroke-dasharray="10 10"/>` + W(40, 270, "First version", { a: "start", s: 20, c: "tb" }) + W(40, 316, "Later", { a: "start", s: 20, c: "tb" });
    },
    flow() {
      return box(30, 90, 130, 64, "Open app") + arrow(160, 122, 206, 122) + box(210, 90, 140, 64, "Pick drink") + arrow(350, 122, 396, 122) + T(box(400, 90, 120, 64, "Order", "r")) + arrow(520, 122, 566, 122) +
        P("M650 62L730 122L650 182L570 122Z", "s") + W(650, 130, "Paid?") + arrow(650, 182, 650, 296) + W(668, 246, "Yes", { a: "start" }) + box(570, 300, 160, 64, "Make it") + arrow(570, 332, 474, 332) + box(310, 300, 160, 64, "Pick up") + arrow(310, 332, 214, 332) + C(190, 332, 16, "g") + W(190, 384, "Enjoy") +
        P("M650 62V30H460V80", "l") + P("M454 70L460 82L466 70", "l") + W(555, 22, "No, try again");
    },
    wireframe() {
      const row = (x, y) => R(x + 18, y, 46, 46, "f", 6) + R(x + 78, y + 6, 90, 10, "bf", 5) + R(x + 78, y + 26, 56, 8, "f", 4);
      return phone(70, 50, W(175, 104, "Menu", { w: 700 }) + [128, 188, 248].map(y => row(70, y)).join("") + T(box(88, 378, 174, 50, "Order", "r", { r: 25 }))) + arrow(300, 250, 480, 250) + W(390, 236, "tap") +
        phone(510, 50, W(615, 104, "Your order", { w: 700 }) + C(615, 200, 52, "f") + P("M592 200L610 218L642 182", "l") + W(615, 300, "Order sent") + R(555, 322, 120, 10, "f", 5) + R(535, 378, 160, 46, "s", 23) + W(615, 408, "Track it"));
    },
    classes() {
      const cls = (x, y, t, a, m, red) => { const h = 58 + (a.length + m.length) * 30 + 20; return R(x, y, 200, h, "s", 4) + (red ? T(R(x, y, 200, 50, "r", 4)) : R(x, y, 200, 50, "g", 4)) + W(x + 100, y + 33, t, { c: "w", w: 700 }) + a.map((q, i) => W(x + 16, y + 80 + i * 30, q, { a: "start", s: 20, w: 500 })).join("") + L(x, y + 64 + a.length * 30, x + 200, y + 64 + a.length * 30) + m.map((q, i) => W(x + 16, y + 92 + (a.length + i) * 30, q, { a: "start", s: 20, w: 500 })).join(""); };
      return L(230, 130, 300, 130) + L(500, 130, 570, 130) + L(400, 270, 400, 340) + W(242, 118, "1", { a: "start" }) + W(290, 118, "*", { a: "end" }) + W(512, 118, "1", { a: "start" }) + W(560, 118, "*", { a: "end" }) +
        cls(30, 50, "Customer", ["name", "phone"], ["order()"]) + cls(300, 50, "Order", ["total", "status"], ["pay()", "cancel()"], true) + cls(570, 50, "Drink", ["name", "price"], ["add()"]) + cls(300, 340, "Payment", ["card"], []) + W(414, 318, "1", { a: "start" });
    },
    sequence() {
      const xs = [100, 300, 500, 700], who = ["Customer", "App", "Bank", "Barista"];
      const m = (y, a, b, s, dash) => W((xs[a] + xs[b]) / 2, y - 12, s, { s: 21 }) + (dash ? arrow(xs[a], y, xs[b], y, "b") : arrow(xs[a], y, xs[b], y));
      return xs.map((x, i) => `<path class="b" d="M${x} 90V480" stroke-dasharray="8 8"/>` + box(x - 72, 36, 144, 54, who[i], "g", { w: 700 })).join("") +
        T(arrow(100, 150, 300, 150, "k", 14), W(200, 138, "order a latte", { s: 21, c: "tr" })) + m(210, 1, 2, "charge $4") + m(270, 2, 1, "paid", true) + m(330, 1, 3, "make a latte") + m(390, 3, 1, "ready", true) + m(450, 1, 0, "come and get it");
    },
    erd() {
      const foot = (x, y, d) => P(`M${x} ${y - 12}L${x + d * 18} ${y}L${x} ${y + 12}M${x + d * 18} ${y}H${x}`, "l");
      return P("M240 130H300", "l") + foot(300, 130, -1) + P("M500 170H560", "l") + foot(560, 170, -1) + P("M660 262V320", "l") + P("M648 262L660 280L672 262", "l") + table(40, 60, 200, "customers", ["id", "name", "phone"]) + T(table(300, 60, 200, "orders", ["id", "customer_id", "status", "total"], "r")) + table(560, 80, 200, "order_items", ["order_id", "drink_id", "quantity"]) + table(560, 320, 200, "drinks", ["id", "name", "price"]);
    },
    states() {
      const s = (x, y, t, c = "s") => box(x, y, 150, 64, t, c, { r: 32 });
      return C(40, 142, 14, "g") + arrow(54, 142, 90, 142) + s(94, 110, "Placed") + arrow(244, 142, 320, 142) + W(282, 126, "pay", { s: 20 }) + s(324, 110, "Paid") + arrow(474, 142, 550, 142) + W(512, 126, "start", { s: 20 }) + T(s(554, 110, "Making", "r")) + arrow(629, 174, 629, 306) + W(646, 246, "done", { a: "start", s: 20 }) + s(554, 310, "Ready") + arrow(554, 342, 478, 342) + W(516, 326, "collect", { s: 20 }) + s(324, 310, "Picked up") +
        arrow(169, 174, 169, 306) + W(186, 246, "cancel", { a: "start", s: 20 }) + s(94, 310, "Cancelled", "f") + P("M360 174Q340 280 232 306", "b") + W(352, 236, "refund", { a: "start", s: 20, c: "tb" });
    },
    architecture() {
      const cyl = (x, y, t) => P(`M${x} ${y}V${y + 80}A75 18 0 0 0 ${x + 150} ${y + 80}V${y}`, "f") + P(`M${x} ${y}V${y + 80}A75 18 0 0 0 ${x + 150} ${y + 80}V${y}`, "l") + `<ellipse class="s" cx="${x + 75}" cy="${y}" rx="75" ry="18"/>` + W(x + 75, y + 58, t);
      return R(236, 40, 530, 420, "f", 14) + W(256, 74, "Cloud", { a: "start", c: "tb", s: 20 }) + R(40, 110, 110, 190, "s", 18) + W(95, 198, "Phone") + W(95, 226, "app") + arrow(150, 205, 262, 205) + box(266, 170, 130, 70, "API") + arrow(396, 205, 460, 205) + T(box(464, 160, 150, 90, "Orders", "r", { w: 700 })) + arrow(540, 250, 540, 330) + cyl(464, 350, "Data") + arrow(614, 190, 652, 150) + box(616, 84, 136, 62, "Payments", "s", { s: 21 }) + arrow(614, 226, 652, 270) + box(616, 274, 136, 62, "Alerts", "s", { s: 21 }) + box(40, 360, 150, 80, "Barista tablet", "s", { s: 20 }) + P("M190 400H331V240", "l") + P("M325 252L331 240L337 252", "l");
    },
    kanban() {
      const col = (x, t, cards) => R(x, 40, 226, 420, "f") + W(x + 20, 80, t, { a: "start", w: 700 }) + cards.map((c, i) => box(x + 14, 104 + i * 84, 198, 68, c, c === "Order screen" ? "r" : "s", { s: 21 })).map((q, i) => cards[i] === "Order screen" ? T(q) : q).join("");
      return col(40, "To do", ["Points", "Rate it", "Add a note"]) + col(287, "Doing", ["Order screen", "Card payment"]) + col(534, "Done", ["Menu", "Sign in", "Database", "Search"]);
    },
    live() {
      const cup = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 -34H40L31 46Q30 54 20 54H-20Q-30 54 -31 46Z" fill="#fff"/><path d="M-37 -10H37L33 24H-33Z" fill="#c98a55"/><path d="M-46 -48H46V-34H-46Z" fill="#1d2a44"/><path class="steam" d="M-14 -60q-10 -14 0 -26t0 -26M14 -60q-10 -14 0 -26t0 -26" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>`;
      return `<rect width="800" height="500" fill="#f3d9bd"/><path d="M0 380H800V500H0Z" fill="#d9a878"/><circle cx="640" cy="110" r="70" fill="#fbeedd"/><ellipse cx="400" cy="470" rx="150" ry="14" fill="#b98556"/><rect x="290" y="30" width="220" height="440" rx="34" fill="#1d2a44"/><rect x="300" y="40" width="200" height="420" rx="26" fill="#8a4b2a"/>` + cup(400, 200, 1) +
        `<text x="400" y="312" text-anchor="middle" fill="#fff" style="font-size:28px;font-weight:700">Latte is ready</text><text x="400" y="342" text-anchor="middle" fill="#f3d9bd" style="font-size:20px">Counter 2</text>` + T(`<rect x="322" y="378" width="156" height="52" rx="26" fill="#e2364a"/><text x="400" y="411" text-anchor="middle" fill="#fff" style="font-size:22px;font-weight:700">Order again</text>`) + cup(160, 356, .8) + cup(650, 356, .8);
    }
  };

  /* ================= Game: a lighthouse keeper against the sea. Red is the lamp. ================= */
  const beast = {
    crab: (x, y, s = 1, c = "l") => `<g transform="translate(${x} ${y}) scale(${s})">` + P("M-24 6Q-24 -16 0 -16T24 6Q12 16 0 16T-24 6Z", c === "l" ? "s" : c) + P("M-22 -4L-38 -18M22 -4L38 -18M-20 10L-34 20M20 10L34 20M-12 14L-20 26M12 14L20 26", c === "l" ? "l" : c + " st") + C(-39, -23, 8, c === "l" ? "s" : c) + C(39, -23, 8, c === "l" ? "s" : c) + C(-8, -4, 2.5, "g") + C(8, -4, 2.5, "g") + "</g>",
    gull: (x, y, s = 1, c = "l") => `<g transform="translate(${x} ${y}) scale(${s})">` + P("M-42 -8Q-22 -28 0 0Q22 -28 42 -8Q22 -14 4 12L0 18L-4 12Q-22 -14 -42 -8Z", c === "l" ? "s" : c) + "</g>",
    eel: (x, y, s = 1, c = "l") => `<g transform="translate(${x} ${y}) scale(${s})">` + P("M-40 10Q-26 -18 -10 4T20 2Q28 -12 40 -8Q46 0 38 6Q30 4 24 12Q8 26 -8 14T-40 10Z", c === "l" ? "s" : c) + C(36, -3, 2.5, "g") + "</g>",
    siren: (x, y, s = 1, c = "l") => `<g transform="translate(${x} ${y}) scale(${s})">` + P("M-16 -14Q-16 -34 0 -34T16 -14Q24 4 14 8Q12 24 26 30Q8 34 0 20Q-6 10 -12 8Q-24 4 -16 -14Z", c === "l" ? "s" : c) + C(-5, -16, 2.5, "g") + C(6, -16, 2.5, "g") + P("M-4 -6Q1 0 5 -6", "l") + "</g>"
  };
  const lamp = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">` + P("M-14 -20H14L18 20H-18Z", "kf") + P("M-10 -20Q0 -40 10 -20", "k") + P("M0 -8Q10 4 0 12Q-10 4 0 -8Z", "wf") + "</g>";
  const game = {
    loop() {
      const N = [[400, 90, "Light the lamp"], [620, 250, "Fight"], [400, 410, "Collect oil"], [180, 250, "Upgrade"]];
      const curve = (d, a, c = "l") => P(d, c) + P(a, c);
      return curve("M500 106Q610 130 620 196", "M611 184L620 198L628 183") + curve("M620 304Q600 390 506 408", "M520 398L504 408L521 414") + curve("M294 408Q200 390 182 306", "M175 320L182 304L191 318") + curve("M180 196Q196 120 292 98", "M278 93L294 97L282 109") + N.map(([x, y, s], i) => i ? box(x - 90, y - 42, 180, 84, s) : T(box(x - 104, y - 42, 208, 84, s, "r"))).join("") + W(400, 244, "One night", { s: 30, w: 700 }) + W(400, 276, "4 minutes", { c: "tb" });
    },
    enemies() {
      const rows = [["Crab", "crab", [2, 0, 1]], ["Gull", "gull", [2, 1, 1]], ["Eel", "eel", [0, 2, 1]], ["Siren", "siren", [1, 2, 0]]], cols = ["Harpoon", "Lamp", "Dodge"];
      return cols.map((c, i) => W(364 + i * 156, 56, c, { w: 700, c: i === 1 ? "tr" : "t" })).join("") + rows.map(([t, b, v], j) => { const y = 76 + j * 100; return R(40, y, 236, 92, "f") + beast[b](98, y + 46, .95) + W(156, y + 54, t, { a: "start", w: 700 }) + v.map((q, i) => R(290 + i * 156, y, 148, 92, "s", 6) + [0, 1].map(k => C(364 + i * 156 - 18 + k * 36, y + 46, 12, k < q ? (i === 1 ? "kf" : "g") : "b")).join("")).join(""); }).join("") + T(`<rect class="k" x="442" y="72" width="156" height="400" rx="8"/>`);
    },
    level() {
      return `<rect class="f" width="800" height="500"/>` + [70, 150, 420, 460].map((y, i) => P(`M${40 + i * 160} ${y}q15 -12 30 0t30 0t30 0`, "b")).join("") + P("M250 130Q340 60 460 100T640 220Q660 340 540 400T290 390Q180 330 190 240T250 130Z", "s") + P("M400 230L780 70V270Z", "kf", 'opacity=".22"') + T(C(400, 230, 26, "r"), P("M400 230L770 76M400 230L770 264", "k")) + C(400, 230, 10, "wf") + W(400, 290, "Lighthouse", { w: 700 }) +
        `<path class="l" d="M310 350Q300 280 372 246" stroke-dasharray="3 12"/>` + R(280, 344, 56, 40, "g", 4) + W(350, 374, "Hut", { a: "start" }) + R(520, 320, 44, 30, "bf", 4) + W(542, 376, "Oil") + beast.crab(120, 330, .9) + arrow(166, 322, 206, 306) + beast.eel(690, 420, .9) + arrow(650, 402, 610, 378) + beast.gull(130, 100, .9) + arrow(176, 112, 228, 146);
    },
    brain() {
      const s = (x, y, t, c = "s") => box(x, y, 170, 70, t, c, { r: 35 });
      return beast.eel(400, 80, 1.7) + arrow(270, 215, 516, 215) + W(393, 200, "sees you") + s(100, 180, "Swim") + s(520, 180, "Hunt") + arrow(605, 250, 605, 356) + W(622, 310, "close", { a: "start" }) + s(520, 360, "Bite") + T(P("M520 395H274", "k"), P("M288 386L273 395L288 404", "k"), W(396, 380, "hit by the lamp", { c: "tr" })) + s(100, 360, "Stunned", "f") + arrow(185, 360, 185, 256) + W(168, 314, "2 seconds", { a: "end" });
    },
    curve() {
      const p = [[100, 390], [200, 350], [300, 270], [400, 310], [500, 210], [600, 250], [700, 90]];
      return P("M70 50V430H760", "l") + p.map((q, i) => L(q[0], 430, q[0], 438) + W(q[0], 466, i === 6 ? "Boss" : String(i + 1))).join("") + W(415, 494, "Night", { s: 20, c: "tb" }) + W(86, 62, "Harder", { a: "start", c: "tb", s: 20 }) + P("M100 390C150 390 150 350 200 350S250 270 300 270S350 310 400 310S450 210 500 210S550 250 600 250S650 90 700 90", "l", 'style="stroke-width:5"') + p.map((q, i) => i === 3 ? "" : C(q[0], q[1], 8, "g")).join("") + T(C(400, 310, 13, "kf"), W(412, 352, "Brighter lamp", { a: "start", c: "tr" })) + W(300, 246, "Eels") + W(500, 186, "Sirens") + W(690, 62, "Kraken", { w: 700 });
    },
    tree() {
      const nd = (x, y, t, c = "s") => box(x - 75, y - 32, 150, 64, t, c, { s: 21 });
      return P("M400 130V180H160V218M400 180V218M400 180H640V218M160 282V348M400 282V320H300V348M400 320H500V348M640 282V348", "l") + T(nd(400, 98, "Lamp", "r")) + nd(160, 250, "Wider") + nd(400, 250, "Hotter") + nd(640, 250, "Longer") + nd(160, 380, "Two beams") + nd(320, 380, "Burn") + nd(480, 380, "Blind") + nd(640, 380, "Saves oil");
    },
    hud() {
      return R(40, 30, 720, 440, "s", 10) + [0, 1, 2].map(i => P(`M${84 + i * 42} 78c-8 -14 -26 -4 -14 10l14 14l14 -14c12 -14 -6 -24 -14 -10Z`, i < 2 ? "g" : "s")).join("") + W(146, 142, "Health", { s: 20, c: "tb" }) + T(R(560, 62, 170, 26, "s", 13), R(560, 62, 112, 26, "r", 13)) + W(645, 122, "Lamp oil", { s: 20, c: "tb" }) + W(400, 90, "Night 3", { w: 700 }) + R(366, 210, 68, 190, "f", 4) + R(354, 180, 92, 30, "s", 4) + lamp(400, 158, .9) + W(400, 436, "You", { s: 20, c: "tb" }) + C(110, 400, 42, "b") + C(110, 400, 18, "bf") + W(110, 350, "Move", { s: 20, c: "tb" }) + C(690, 400, 34, "b") + W(690, 408, "Fire", { s: 20 }) + beast.eel(230, 330, 1) + beast.gull(560, 230, 1);
    },
    play() {
      return `<defs><linearGradient id="ngt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1430"/><stop offset=".7" stop-color="#2f4a86"/><stop offset="1" stop-color="#6d8fc4"/></linearGradient></defs><rect width="800" height="500" fill="url(#ngt)"/>` + [[80, 60], [190, 120], [300, 50], [520, 90], [610, 40], [720, 130], [250, 190], [680, 220], [120, 210]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${1.5 + i % 3}" fill="#fff"/>`).join("") + `<circle cx="640" cy="110" r="44" fill="#f7efd2"/><circle cx="622" cy="100" r="38" fill="#1a2650"/>` +
        `<g class="beam"><path d="M400 166L-120 40V330Z" fill="#ffd98a" opacity=".55"/></g>` + `<path d="M0 370q50 -20 100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0V500H0Z" fill="#1d3a70"/><path d="M290 400Q330 340 400 340T520 400Q540 440 500 450H310Q270 440 290 400Z" fill="#0f1a33"/>` +
        `<path d="M374 350L382 190H418L426 350Z" fill="#f4f1ea"/><path d="M380 230H420L422 268H378ZM376 306H424L426 344H374Z" fill="#c9d3e6"/><path d="M370 190H430V182H370ZM380 148H420L400 124Z" fill="#1d2a44"/>` + T(`<rect x="384" y="148" width="32" height="34" fill="#ffd98a"/><circle cx="400" cy="165" r="13" fill="#e2364a"/>`) +
        `<path d="M0 420q40 -18 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V500H0Z" fill="#142a55"/>` + `<g fill="#0a1228">` + beast.gull(180, 170, 1).replace(/class="s"/g, "") + beast.eel(150, 396, 1.3).replace(/class="[sg]"/g, "") + "</g>" + `<path d="M590 420Q570 300 620 300T640 420M660 420Q660 330 700 336T716 420" fill="none" stroke="#0a1228" stroke-width="22" stroke-linecap="round"/>` +
        [0, 1, 2].map(i => `<path d="M${44 + i * 40} 38c-7 -12 -24 -4 -13 9l13 13l13 -13c11 -13 -6 -21 -13 -9Z" fill="${i < 2 ? "#e2364a" : "#51617c"}"/>`).join("") + `<rect x="600" y="30" width="170" height="20" rx="10" fill="#0d1430"/><rect x="600" y="30" width="112" height="20" rx="10" fill="#ffd98a"/>`;
    }
  };

  /* ================= Animation: one rooftop jump. Red is the scarf. ================= */
  // A pose is a lean plus eight absolute limb angles, in degrees from straight down, facing right.
  const KEYS = {
    run: { lean: 16, a: [-62, 30, 48, 120, -18, -84, 58, -4], ground: 1 },
    crouch: { lean: 46, a: [-84, -100, -64, -84, 62, -58, 78, -46], ground: 1 },
    push: { lean: 26, a: [140, 160, 112, 140, -34, -40, 74, -14], ground: 1 },
    peak: { lean: 14, a: [-108, -84, 98, 124, -46, -112, 88, 20] },
    fall: { lean: 2, a: [-138, -160, 132, 158, -8, -40, 44, 12] },
    land: { lean: 42, a: [-74, -96, 58, 30, 50, -64, 80, -42], ground: 1 }
  };
  const mix = (p, q, t) => ({ lean: p.lean + (q.lean - p.lean) * t, a: p.a.map((v, i) => v + (q.a[i] - v) * t) });
  // Path of the hip: run on roof one (y 330), arc over the gap, land on roof two (y 330).
  const SHOT = [[0, "run", 150], [.16, "crouch", 238], [.27, "push", 290], [.55, "peak", 425], [.76, "fall", 540], [.88, "land", 590], [1, "land", 604]];
  function at(t) {
    let i = 0; while (i < SHOT.length - 2 && t > SHOT[i + 1][0]) i++;
    const [t0, k0, x0] = SHOT[i], [t1, k1, x1] = SHOT[i + 1], u = Math.max(0, Math.min(1, (t - t0) / (t1 - t0))), e = u * u * (3 - 2 * u);
    const air = Math.max(0, Math.min(1, (t - .27) / .61));
    return { ...mix(KEYS[k0], KEYS[k1], e), x: x0 + (x1 - x0) * u, lift: 4 * 150 * air * (1 - air), t };
  }
  const pt = (o, l, d) => [o[0] + l * Math.sin(d * Math.PI / 180), o[1] + l * Math.cos(d * Math.PI / 180)];
  // look: "rough" pencil lines, "ghost" pale in-between, "full" painted.
  function hero(p, foot, h, look = "rough", scarf = true) {
    const u = h / 7, legs = [[4, 5], [6, 7]].map(([i, j]) => { const k = pt([0, 0], 1.75 * u, p.a[i]); return [k, pt(k, 1.75 * u, p.a[j])]; });
    const low = Math.max(legs[0][1][1], legs[1][1][1]), hip = [p.x, foot - (p.lift || 0) - low], mv = q => [hip[0] + q[0], hip[1] + q[1]];
    const sh = pt(hip, 2.1 * u, 180 - p.lean), head = pt(sh, 1.15 * u, 180 - p.lean * .6), arms = [[0, 1], [2, 3]].map(([i, j]) => { const e = pt(sh, 1.2 * u, p.a[i]); return [e, pt(e, 1.15 * u, p.a[j])]; });
    const ln = q => "M" + q.map(z => n(z[0]) + " " + n(z[1])).join("L"), wave = Math.sin((p.t ?? p.x / 90) * 40) * u * .28, fl = p.lift ? u * .9 : 0;
    const neck = [sh[0], sh[1] - u * .15], tail = `M${n(neck[0])} ${n(neck[1])}C${n(neck[0] - u)} ${n(neck[1] - u * .3 + wave - fl * .3)} ${n(neck[0] - u * 1.8)} ${n(neck[1] + u * .7 - wave - fl)} ${n(neck[0] - u * 3)} ${n(neck[1] + u * .1 + wave - fl)}`;
    const hair = `M${n(head[0] + u * .62)} ${n(head[1] - u * .35)}Q${n(head[0] + u * .2)} ${n(head[1] - u * 1.05)} ${n(head[0] - u * .55)} ${n(head[1] - u * .62)}L${n(head[0] - u * 1.25)} ${n(head[1] - u * .55 + wave)}L${n(head[0] - u * .8)} ${n(head[1] - u * .15)}L${n(head[0] - u * 1.3)} ${n(head[1] + u * .25 + wave)}L${n(head[0] - u * .55)} ${n(head[1] + u * .35)}L${n(head[0] - u * .25)} ${n(head[1] - u * .2)}L${n(head[0] + u * .2)} ${n(head[1] - u * .05)}Z`;
    if (look !== "full") {
      const c = look === "ghost" ? "b" : "l";
      const w = `style="stroke-width:${n(Math.max(1.6, u * (look === "ghost" ? .1 : .16)))}"`;
      return P(ln([sh, ...arms[0]]) + ln([hip, ...legs[0].map(mv)]) + ln([hip, ...legs[1].map(mv)]) + ln([hip, sh]) + ln([sh, ...arms[1]]), c, w) + C(head[0], head[1], u * .62, c === "l" ? "s" : "b") + (look === "rough" ? P(hair, "g") : "") + (scarf ? T(P(tail, "k", `style="stroke-width:${n(u * (look === "ghost" ? .16 : .34))}"`)) : "");
    }
    const lim = (q, col, w) => `<path d="${ln(q)}" fill="none" stroke="${col}" stroke-width="${n(w * u)}" stroke-linecap="round" stroke-linejoin="round"/>`;
    return lim([sh, ...arms[0]], "#26345c", .5) + lim([hip, ...legs[0].map(mv)], "#141d38", .62) + lim([hip, ...legs[1].map(mv)], "#1f2b50", .66) + lim([hip, sh], "#36497f", 1.15) + `<circle cx="${n(head[0])}" cy="${n(head[1])}" r="${n(u * .64)}" fill="#ffdcc2"/><path d="${hair}" fill="#0d1430"/><circle cx="${n(head[0] + u * .34)}" cy="${n(head[1] + u * .06)}" r="${n(u * .1)}" fill="#0d1430"/>` +
      T(`<path d="${tail}" fill="none" stroke="#e2364a" stroke-width="${n(u * .52)}" stroke-linecap="round"/>`, lim([[sh[0] - u * .3, sh[1] - u * .1], [sh[0] + u * .35, sh[1] - u * .2]], "#e2364a", .55)) + lim([sh, ...arms[1]], "#45599a", .5);
  }
  const roofs = (c = "s") => P("M-200 330H320L350 366H-200ZM-200 366H330V510H-200Z", c) + P("M520 330H1000V366H490ZM510 366H1000V510H510Z", c);
  const still = (k, x) => ({ ...KEYS[k], x, lift: 0 });
  const person = (x, foot, h, view) => {
    // Turnaround drawing: big head, short coat, scarf.
    const u = h / 5, side = view === "side", back = view === "back", top = foot - h, hw = side ? .78 : .86;
    const hx = x, hy = top + u * .95;
    return P(`M${n(x - u * (side ? .32 : .46))} ${n(foot - u * 1.7)}V${n(foot - 6)}H${n(x - (side ? -u * .1 : u * .1))}V${n(foot - u * 1.5)}` + (side ? "" : `M${n(x + u * .1)} ${n(foot - u * 1.5)}V${n(foot - 6)}H${n(x + u * .46)}V${n(foot - u * 1.7)}`), "s") +
      P(`M${n(x - u * (side ? .42 : .6))} ${n(top + u * 2)}H${n(x + u * (side ? .42 : .6))}L${n(x + u * (side ? .55 : .8))} ${n(foot - u * 1.35)}H${n(x - u * (side ? .55 : .8))}Z`, "s") +
      (side ? P(`M${n(x)} ${n(top + u * 2.1)}L${n(x + u * .1)} ${n(foot - u * 1.5)}`, "l") : P(`M${n(x - u * .6)} ${n(top + u * 2.05)}L${n(x - u * 1.05)} ${n(foot - u * 1.6)}M${n(x + u * .6)} ${n(top + u * 2.05)}L${n(x + u * 1.05)} ${n(foot - u * 1.6)}` + (back ? "" : `M${n(x)} ${n(top + u * 2.2)}V${n(foot - u * 1.35)}`), "l")) +
      `<ellipse class="s" cx="${n(hx)}" cy="${n(hy)}" rx="${n(u * hw)}" ry="${n(u * .9)}"/>` +
      (back ? P(`M${n(hx - u * .95)} ${n(hy + u * .5)}Q${n(hx - u * 1.15)} ${n(hy - u * 1.15)} ${n(hx)} ${n(hy - u * 1.1)}T${n(hx + u * .95)} ${n(hy + u * .5)}L${n(hx + u * .5)} ${n(hy + u * .8)}L${n(hx + u * .15)} ${n(hy + u * .5)}L${n(hx - u * .2)} ${n(hy + u * .85)}L${n(hx - u * .5)} ${n(hy + u * .5)}Z`, "g") :
        side ? P(`M${n(hx + u * .75)} ${n(hy - u * .3)}Q${n(hx + u * .4)} ${n(hy - u * 1.2)} ${n(hx - u * .3)} ${n(hy - u * 1.05)}Q${n(hx - u * 1.1)} ${n(hy - u * .8)} ${n(hx - u * 1.05)} ${n(hy + u * .1)}L${n(hx - u * 1.3)} ${n(hy + u * .6)}L${n(hx - u * .6)} ${n(hy + u * .5)}L${n(hx - u * .1)} ${n(hy - u * .2)}L${n(hx + u * .3)} ${n(hy - u * .15)}Z`, "g") + `<ellipse class="g" cx="${n(hx + u * .5)}" cy="${n(hy + u * .2)}" rx="${n(u * .09)}" ry="${n(u * .2)}"/>` :
          P(`M${n(hx - u * .98)} ${n(hy + u * .25)}Q${n(hx - u * 1.1)} ${n(hy - u * 1.15)} ${n(hx)} ${n(hy - u * 1.12)}T${n(hx + u * .98)} ${n(hy + u * .25)}L${n(hx + u * .7)} ${n(hy - u * .25)}L${n(hx + u * .35)} ${n(hy + u * .02)}L${n(hx + u * .15)} ${n(hy - u * .4)}L${n(hx - u * .25)} ${n(hy + u * .05)}L${n(hx - u * .5)} ${n(hy - u * .35)}Z`, "g") + [-1, 1].map(q => `<ellipse class="g" cx="${n(hx + q * u * .36)}" cy="${n(hy + u * .28)}" rx="${n(u * .13)}" ry="${n(u * .21)}"/><circle class="wf" cx="${n(hx + q * u * .36 + u * .05)}" cy="${n(hy + u * .2)}" r="${n(u * .055)}"/>`).join("") + P(`M${n(hx - u * .12)} ${n(hy + u * .62)}Q${n(hx)} ${n(hy + u * .7)} ${n(hx + u * .12)} ${n(hy + u * .62)}`, "l")) +
      T(P(`M${n(x - u * .55)} ${n(top + u * 1.98)}Q${n(x)} ${n(top + u * 2.25)} ${n(x + u * .55)} ${n(top + u * 1.98)}`, "k", `style="stroke-width:${n(u * .36)}"`), P(back ? `M${n(x - u * .2)} ${n(top + u * 2.1)}Q${n(x - u * .5)} ${n(top + u * 2.9)} ${n(x - u * .1)} ${n(top + u * 3.5)}` : side ? `M${n(x - u * .4)} ${n(top + u * 2)}Q${n(x - u * 1.2)} ${n(top + u * 2.3)} ${n(x - u * 1.5)} ${n(top + u * 3)}` : `M${n(x + u * .45)} ${n(top + u * 2.1)}Q${n(x + u * .75)} ${n(top + u * 2.6)} ${n(x + u * .6)} ${n(top + u * 3)}`, "k", `style="stroke-width:${n(u * .3)}"`));
  };
  const frame = (x, y, w, h, inner, id) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">${inner}</svg>` + `<rect class="l" x="${x}" y="${y}" width="${w}" height="${h}"/>`;

  function finalShot(t) {
    const p = at(t), cam = (p.x - 400) * .25;
    return `<defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17204a"/><stop offset=".55" stop-color="#7b4a86"/><stop offset="1" stop-color="#f39a7c"/></linearGradient></defs><rect width="800" height="500" fill="url(#dusk)"/><circle cx="${n(470 - cam * .1)}" cy="190" r="120" fill="#ffe9c4"/><circle cx="${n(440 - cam * .1)}" cy="160" r="16" fill="#f7d9ad"/><circle cx="${n(510 - cam * .1)}" cy="225" r="26" fill="#f7d9ad"/>` +
      `<path transform="translate(${n(-cam * .4)} 0)" d="M-60 500V330H20V280H70V350H140V300H180V250H220V360H300V310H350V370H440V320H480V270H520V350H600V290H650V340H720V260H760V330H880V500Z" fill="#4a3468"/>` +
      `<g transform="translate(${n(-cam)} 0)"><path d="M-160 330H320L350 366H-160Z" fill="#33407a"/><path d="M-160 366H330V510H-160Z" fill="#141b3a"/><path d="M520 330H960V366H490Z" fill="#33407a"/><path d="M510 366H960V510H510Z" fill="#141b3a"/>` + [40, 130, 220, 580, 670, 760].map((x, i) => `<rect x="${x}" y="400" width="38" height="50" fill="${i % 2 ? "#ffcf7a" : "#26305c"}"/>`).join("") + `<path d="M660 330V270H700V330M680 270V230M664 240H696" fill="none" stroke="#141b3a" stroke-width="8"/>` + hero(p, 330, 128, "full") + "</g>";
  }

  const animation = {
    thumbs() {
      const v = (i, inner) => { const x = 40 + (i % 3) * 246, y = 40 + (i / 3 | 0) * 220; return R(x, y, 226, 190, "s", 2) + `<svg x="${x}" y="${y}" width="226" height="190" viewBox="0 0 226 190">${inner}</svg>`; };
      const z = (k, x, f, h, s) => hero(still(k, x), f, h, "rough", s);
      return v(0, L(0, 150, 226, 150, "b") + z("run", 110, 150, 90)) + v(1, P("M0 140H80V190M150 140H226M150 140V190", "l") + z("push", 74, 140, 84)) + v(2, C(130, 80, 58, "f") + P("M0 160H60V190M176 160H226M176 160V190", "l") + z("peak", 118, 118, 84, true)) + v(3, P("M0 190L226 90", "b") + z("land", 130, 142, 90)) + v(4, z("fall", 113, 180, 150)) + v(5, P("M20 190V60H90V190M140 190V100H210V190", "l") + z("peak", 112, 62, 44)) + `<rect class="k" x="526" y="34" width="238" height="202" rx="4"/>`;
    },
    model() {
      return [90, 170, 250, 330, 410].map(y => L(30, y, 770, y, "b")).join("") + person(150, 440, 350, "front") + person(400, 440, 350, "side") + person(650, 440, 350, "back") + W(150, 480, "Front") + W(400, 480, "Side") + W(650, 480, "Back");
    },
    board() {
      const run = roofs("f") + roofs("l") + hero(still("run", 200), 330, 150), eye = `<rect class="f" width="800" height="500"/>` + `<g transform="translate(400 250)">` + P("M-420 -40Q-200 -200 0 -90Q200 -200 420 -40V-260H-420Z", "g") + [-1, 1].map(q => `<ellipse class="s" cx="${q * 170}" cy="20" rx="90" ry="70"/><ellipse class="g" cx="${q * 170 + 20}" cy="20" rx="40" ry="56"/><circle class="wf" cx="${q * 170 + 34}" cy="0" r="14"/>`).join("") + "</g>" + T(P("M-10 450Q400 380 810 450", "k", 'style="stroke-width:70"'));
      const leap = C(480, 170, 130, "f") + P("M-10 420H200V510M600 420H810M600 420V510", "l") + hero({ ...KEYS.peak, x: 400, lift: 0 }, 330, 230), land = P("M-10 400H810", "l") + hero(still("land", 420), 400, 260) + P("M250 390q-40 -10 -60 -40M590 390q40 -10 60 -40", "l");
      return [[run, "She runs"], [eye, "She sees the gap"], [leap, "She jumps"], [land, "She lands"]].map(([d, t], i) => { const x = 50 + (i % 2) * 360, y = 22 + (i / 2 | 0) * 238; return frame(x, y, 340, 192, d) + W(x, y + 220, `${i + 1}. ${t}`, { a: "start", s: 21 }); }).join("");
    },
    layout() {
      const v = [470, 250];
      return [[0, 60], [0, 180], [0, 420], [140, 500], [330, 500], [620, 500], [800, 440], [800, 90], [800, 280]].map(q => L(...v, ...q, "b")).join("") + C(470, 190, 110, "f") + C(470, 190, 110, "b") + roofs("s") + P("M660 330V270H700V330M680 270V230M664 240H696", "l") + hero({ ...KEYS.peak, x: 425, lift: 150 }, 330, 128) + `<rect class="l" x="60" y="40" width="680" height="420" stroke-dasharray="16 10"/>` + W(76, 72, "Camera", { a: "start", s: 20, c: "tb" }) + arrow(300, 484, 500, 484, "l");
    },
    keys() {
      const K = [.0, .16, .27, .55, .76, .9], nm = ["Run", "Crouch", "Push", "Peak", "Fall", "Land"], X = [60, 185, 300, 440, 575, 700];
      return P("M0 420H350M520 420H800", "l") + `<path class="b" d="M300 330Q440 60 700 330" stroke-dasharray="6 10"/>` + K.map((t, i) => { const p = at(t); return hero({ ...p, x: X[i], lift: p.lift * 1.05 }, 420, 134); }).join("") + nm.map((q, i) => W(X[i], 466, q)).join("");
    },
    tween() {
      const N = 17, key = [0, 4, 6, 10, 13, 16]; let a = "", b = "";
      for (let i = 0; i < N; i++) { const p = at(i / (N - 1)); p.x = 60 + (p.x - 150) * 1.5; p.lift *= 1.25; if (key.includes(i)) b += hero(p, 400, 130); else a += hero(p, 400, 130, "ghost"); }
      return P("M0 400H310M520 400H800", "l") + a + b + C(56, 456, 9, "g") + W(76, 463, "key drawing", { a: "start", s: 20 }) + C(240, 456, 9, "bf") + W(260, 463, "in-between", { a: "start", s: 20 });
    },
    timing(t = .55) {
      const N = 24, X = i => 60 + i * (680 / (N - 1)), f = Math.round(t * (N - 1)), key = [0, 4, 6, 13, 17, 20];
      return `<g transform="translate(72 24) scale(.82)">` + roofs("f") + roofs("l") + hero(at(f / (N - 1)), 330, 128) + "</g>" + `<rect class="sf" x="0" y="350" width="800" height="150"/>` + L(X(0), 420, X(N - 1), 420) + Array.from({ length: N }, (_, i) => L(X(i), key.includes(i) ? 396 : 410, X(i), 420, key.includes(i) ? "l" : "b") + (key.includes(i) ? W(X(i), 386, String(i + 1), { s: 20 }) : "")).join("") + C(X(f), 420, 12, "kf") + W(400, 470, "24 drawings, 2 seconds", { s: 22 });
    },
    final(t = .55) { return finalShot(t); }
  };

  /* ================= Film: A Trip to the Moon, Georges Méliès, 1902. Red is the rocket. ================= */
  // Real sketches and frames, recolored to match. The pictures are in assets/film.
  const img = (n, x, y, w, h) => `<image href="assets/film/${n}.jpg" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/>`;
  const shot = (n, x, y, w, h) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${img(n, 0, 0, w, h)}</svg>` + `<rect class="l" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>`;
  // The red part is in the photograph itself; this only says where, for the move between pictures.
  const mark = (x, y, w, h) => T(`<rect fill="none" x="${x}" y="${y}" width="${w}" height="${h}"/>`);
  const film = {
    rough() { return img("rough", 0, 0, 800, 500) + mark(228, 192, 126, 104); },
    sketch() { return img("sketch", 0, 0, 800, 500) + mark(248, 162, 230, 172); },
    arc() {
      const p = [["f1", 95, 380, "The plan"], ["f2", 235, 300, "Building it"], ["f3", 390, 190, "Fire!"], ["f4", 545, 80, "Hit"], ["f5", 705, 210, "Captured"]];
      return P("M20 460H785", "b") + P("M95 380C170 370 170 310 235 300S330 230 390 190S480 80 545 80S640 190 705 210", "l", 'style="stroke-width:5"') + p.map(([n, x, y, t], i) => (i === 3 ? T(`<rect class="kf" x="${x - 72}" y="${y - 54}" width="144" height="108" rx="6"/>`) : "") + shot(n, x - 66, y - 48, 132, 96) + W(x, y + 76, t, { c: i === 3 ? "tr" : "t" })).join("") + W(400, 486, "Time", { s: 20, c: "tb" }) + W(24, 40, "Tension", { a: "start", s: 20, c: "tb" });
    },
    creature() { return shot("creature", 60, 30, 300, 396) + shot("creature-set", 400, 30, 350, 396) + W(210, 468, "On paper") + W(575, 468, "On set"); },
    board() { return ["Build", "Load", "Fire", "Fly", "Hit", "Land"].map((t, i) => { const x = 26 + (i % 3) * 254, y = 20 + (i / 3 | 0) * 240; return (t === "Hit" ? T(`<rect class="kf" x="${x - 6}" y="${y - 6}" width="252" height="192" rx="6"/>`) : "") + shot("b" + (i + 1), x, y, 240, 180) + W(x + 2, y + 210, `${i + 1}. ${t}`, { a: "start", c: t === "Hit" ? "tr" : "t" }); }).join(""); },
    set() { return img("set", 0, 0, 800, 500) + mark(368, 162, 240, 262); },
    color() {
      return shot("before", 30, 40, 350, 262) + shot("color", 420, 40, 350, 262) + W(205, 338, "Filmed") + W(595, 338, "Painted by hand") +
        ["#24322d", "#4c6f66", "#8c7f52", "#d8c68a"].map((c, i) => `<rect x="${30 + i * 150}" y="378" width="140" height="92" rx="6" fill="${c}"/>`).join("") + T(`<rect class="kf" x="630" y="378" width="140" height="92" rx="6"/>`);
    },
    final() { return img("color", 0, 0, 800, 500) + mark(110, 122, 262, 256); }
  };

  const all = { software, game, animation, film };
  window.SCENES = {
    picture: (p, s, t) => svg(all[p.id][s.id](t), `${s.name}: ${s.alt || s.ask}`),
    moving: { animation: { timing: 2000, final: 2000 } }
  };
})();
