// The Learn paths: math, biology, space, history, data and writing. See scenes.js for the class names and helpers.
(() => {
  const { n, P, L, R, C, W, T, box, arrow, fig, grad } = window.VT;
  const E = Math.PI * 2, ease = t => t * t * (3 - 2 * t), part = (t, a, b) => ease(Math.min(1, Math.max(0, (t - a) / (b - a))));
  const Lx = (lines, x, y, o = {}) => lines.map((s, i) => W(x, y + i * (o.g || 27), s, o)).join(""); // several lines of text
  const start = { a: "start" };

  /* ================= Math: a² + b² = c². Red is the longest side. ================= */
  const cells = (x, y, k, m, c) => R(x, y, k * m, k * m, c, 0) + Array.from({ length: m - 1 }, (_, i) => L(x + (i + 1) * k, y, x + (i + 1) * k, y + k * m, "wl") + L(x, y + (i + 1) * k, x + k * m, y + (i + 1) * k, "wl")).join("");
  const math = {
    problem() {
      const rung = i => { const q = i / 9, x = 230 + 240 * q, y = 420 - 320 * q; return L(x - 15, y - 12, x + 15, y + 12, "k"); };
      return R(486, 40, 90, 380, "f", 0) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => L(486, 60 + i * 48, 576, 60 + i * 48, "b") + L(i % 2 ? 516 : 548, 60 + i * 48, i % 2 ? 516 : 548, Math.min(420, 108 + i * 48), "b")).join("") + L(486, 40, 486, 420) + R(500, 74, 62, 70, "s", 4) + L(531, 74, 531, 144) + L(100, 420, 700, 420) +
        T(L(214, 410, 455, 90, "k") + L(246, 432, 487, 112, "k") + [1, 2, 3, 4, 5, 6, 7, 8].map(rung).join("")) + W(286, 236, "? m", { s: 40, w: 800, c: "tr" }) + arrow(620, 260, 620, 106) + arrow(620, 290, 620, 418) + W(620, 283, "4 m", { w: 700 }) + arrow(330, 456, 236, 456) + arrow(390, 456, 484, 456) + W(360, 464, "3 m", { w: 700 });
    },
    sketch() {
      return P("M250 400H520V40Z", "f") + L(250, 400, 520, 400) + L(520, 400, 520, 40) + P("M492 400V372H520", "l") + T(L(250, 400, 520, 40, "k")) + W(385, 440, "a = 3", { s: 30 }) + W(540, 230, "b = 4", { s: 30, a: "start" }) + W(350, 200, "c", { s: 40, w: 800, c: "tr", a: "end" });
    },
    squares() {
      const k = 38, x = 330, y = 326, a = 3 * k, b = 4 * k; // right angle at (x + a, y)
      return cells(x, y, k, 3, "bf") + cells(x + a, y - b, k, 4, "bf") + T(`<g transform="translate(${x} ${y}) rotate(${n(-Math.atan2(4, 3) * 360 / E)})">${cells(0, -5 * k, k, 5, "kf")}</g>`) + P(`M${x} ${y}H${x + a}V${y - b}Z`, "s") +
        W(x + a / 2, y + a + 34, "9", { s: 32, w: 800 }) + W(x + a + b + 14, y - b / 2 + 10, "16", { s: 32, w: 800, a: "start" }) + W(150, 90, "25", { s: 32, w: 800, c: "tr" }) + W(690, 440, "9 + 16 = 25", { s: 32, w: 800 });
    },
    proof(t = 0) {
      const a = 150, b = 250, s = a + b, X = 200, Y = 50, p1 = part(t, .08, .32), p2 = part(t, .36, .58), p3 = part(t, .62, .84);
      const tri = (q, dx, dy) => `<g transform="translate(${n(X + dx)} ${n(Y + dy)})">${P("M" + q.map(z => z.join(" ")).join("L") + "Z", "f") + P("M" + q.map(z => z.join(" ")).join("L") + "Z", "l")}</g>`;
      const o0 = 1 - part(t, .04, .12), o1 = part(t, .86, .95), lab = (x, y, s, o) => `<g opacity="${n(o)}">${W(X + x, Y + y, s, { s: 44, w: 800, c: "wt" })}</g>`;
      return T(R(X, Y, s, s, "kf", 0)) + tri([[0, 0], [a, 0], [0, b]], 0, 0) + tri([[s, 0], [s, a], [a, 0]], 0, b * p2) + tri([[s, s], [b, s], [s, a]], -b * p1, -a * p1) + tri([[0, s], [0, b], [b, s]], a * p3, 0) + lab(s / 2, s / 2 + 14, "c²", o0) + lab(a / 2, b + a / 2 + 14, "a²", o1) + lab(a + b / 2, b / 2 + 14, "b²", o1) + W(400, 486, t < .1 ? "The red area is c²" : t > .9 ? "Same red area, now a² + b²" : "Only the blue pieces move", { s: 24 });
    },
    use() {
      const tree = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="6" cy="8" rx="40" ry="34" fill="#4d8f53" opacity=".5"/><circle r="36" fill="#3f8a4a"/><circle cx="-8" cy="-9" r="22" fill="#5aa863"/></g>`;
      return `<rect width="800" height="500" fill="#a9d48c"/><path d="M0 416H640V0H730V500H0Z" fill="#efe6d2"/><path d="M0 458H685V0" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="16 14"/>` + [[70, 70, 1.1], [180, 150, .8], [330, 60, 1], [560, 330, 1.05], [440, 366, .8], [520, 60, .7]].map(q => tree(...q)).join("") + `<path d="M160 230q50 -30 90 6t-30 60t-80 -20Z" fill="#7cc4e8"/>` +
        T(`<path d="M130 440L668 70" fill="none" stroke="#e2364a" stroke-width="13" stroke-linecap="round" stroke-dasharray="1 26"/>`) + `<g fill="#1d2a44" style="font-weight:800;font-size:30px"><text x="390" y="490" text-anchor="middle">40 m</text><text x="794" y="240" text-anchor="end" style="font-size:24px">30 m</text></g><g transform="rotate(-34.5 400 254)"><rect x="336" y="196" width="128" height="46" rx="23" fill="#e2364a"/><text x="400" y="230" text-anchor="middle" fill="#fff" style="font-weight:800;font-size:30px">50 m</text></g>` + fig(124, 452, 92, [-30, -10, 40, 70, -22, -14, 22, 10], "#1d2a44") + `<circle cx="682" cy="58" r="15" fill="#e2364a"/>`;
    }
  };

  /* ================= Biology: the heart. Red is the blood. ================= */
  const heart = (x, y, s) => `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s)})">` + P("M0 34C-46 4 -36 -34 -14 -34C-4 -34 0 -26 0 -20C0 -26 4 -34 14 -34C36 -34 46 4 0 34Z", "kf") + "</g>";
  const biology = {
    place() {
      return P("M400 34C362 34 344 62 344 96C344 128 358 150 368 162C368 186 356 194 318 206C256 224 236 254 230 312L216 480H584L570 312C564 254 544 224 482 206C444 194 432 186 432 162C442 150 456 128 456 96C456 62 438 34 400 34Z", "f") + P("M282 480L290 330M518 480L510 330", "l") + P("M386 232C340 226 312 270 306 372Q344 394 384 366ZM414 232C460 226 488 270 494 372Q466 390 440 372Q436 330 416 316Z", "s") + T(heart(416, 322, 1.5)) +
        L(444, 318, 600, 270) + W(612, 264, "Your heart", { ...start, w: 700 }) + W(612, 292, "As big as your fist", { ...start, s: 20, w: 500 }) + L(200, 250, 330, 300) + W(190, 256, "Lungs", { a: "end", w: 700 });
    },
    parts() {
      const lab = (x1, y1, x2, y2, s, a) => L(x1, y1, x2, y2) + C(x2, y2, 5, "g") + W(a === "end" ? x1 - 10 : x1 + 10, y1 + 7, s, { a, w: 700 });
      return P("M300 170V60M500 170V60", "l") + P("M400 120C340 70 236 100 232 210C230 320 320 420 408 460C500 410 572 320 568 210C564 100 460 70 400 120Z", "s") + T(P("M386 146C340 112 262 128 256 206H386ZM414 146C460 112 538 128 544 206H414ZM256 232C262 320 330 386 386 418V232ZM544 232C540 320 470 390 414 424V232Z", "kf")) +
        P("M290 206L318 232L346 206M454 206L482 232L510 206", "wl") + W(322, 178, "in", { c: "wt", s: 24 }) + W(478, 178, "in", { c: "wt", s: 24 }) + W(330, 306, "out", { c: "wt", s: 24 }) + W(470, 306, "out", { c: "wt", s: 24 }) +
        lab(196, 150, 262, 180, "Right atrium", "end") + lab(196, 330, 290, 310, "Right ventricle", "end") + lab(604, 150, 538, 180, "Left atrium", "start") + lab(604, 330, 512, 310, "Left ventricle", "start") + lab(604, 240, 494, 222, "Valve", "start") + W(400, 494, "Left and right are the owner's, not yours", { s: 20, w: 500 });
    },
    loop() {
      return T(P("M400 124C230 124 190 170 190 250S230 376 400 376S610 330 610 250S570 124 400 124", "k", 'style="stroke-width:12"')) + [[256, 146, -22], [252, 352, 206], [548, 146, 22], [544, 356, 156]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})">` + P("M-12 -20L16 0L-12 20Z", "g") + "</g>").join("") +
        box(290, 70, 220, 90, "Lungs", "s", { s: 28, w: 700, r: 45 }) + box(290, 330, 220, 90, "Body", "s", { s: 28, w: 700, r: 45 }) + box(110, 206, 160, 88, "", "g") + Lx(["Heart,", "right side"], 190, 244, { c: "w", w: 700 }) + box(530, 206, 160, 88, "", "g") + Lx(["Heart,", "left side"], 610, 244, { c: "w", w: 700 }) + W(400, 196, "picks up oxygen", { s: 21, w: 500, c: "tb" }) + W(400, 312, "drops off oxygen", { s: 21, w: 500, c: "tb" });
    },
    beat(t = .2) {
      const f = (t * 3) % 1, sq = f < .5 ? 0 : Math.sin((f - .5) * E), open = f < .5, d = open ? f * 2 : (f - .5) * 2, w = 130 - sq * 46;
      const dot = (x, y) => C(x, y, 10, "wf");
      return P(`M270 60H530V190H${400 + w}C${400 + w} 330 ${440 - sq * 10} 400 400 430C${360 + sq * 10} 400 ${400 - w} 330 ${400 - w} 190H270Z`, "s") + T(P(`M286 ${open ? 76 + d * 50 : 126 - d * 50}H514V178H286ZM${414 - w} 204H${386 + w}C${386 + w} 320 ${430 - sq * 8} 386 400 412C${370 + sq * 8} 386 ${414 - w} 320 ${414 - w} 204Z`, "kf")) +
        (open ? P("M286 190L330 236M514 190L470 236", "l", 'style="stroke-width:8"') + [340, 400, 460].map((x, i) => dot(x, 150 + d * 150 + i % 2 * 24)).join("") : P("M286 190H514", "l", 'style="stroke-width:8"') + [350, 400, 450].map((x, i) => dot(x, 310 - d * 60 + i % 2 * 24)).join("") + arrow(386 + w - 10, 260 - d * 20, 640, 170 - d * 20, "k", 22)) +
        W(120, 130, "Top room", { w: 700 }) + W(120, 310, "Bottom room", { w: 700 }) + W(400, 482, open ? "Relax: the valve opens and blood falls in" : "Squeeze: the valve shuts and blood shoots out", { s: 24 });
    },
    pulse() {
      const X = m => 110 + m * 64, Y = b => 420 - (b - 40) * 2.7, pts = [[0, 70], [1, 70], [2, 72], [3, 112], [4, 138], [5, 148], [6, 150], [7, 118], [8, 94], [9, 80], [10, 74]].map(([m, b]) => [X(m), Y(b)]);
      return R(X(2), 60, X(6) - X(2), 360, "f", 0) + W(X(4), 94, "Running", { w: 700 }) + W(X(1), 94, "Resting", { w: 700 }) + W(X(8.2), 94, "Resting again", { w: 700 }) + [60, 90, 120, 150].map(b => L(110, Y(b), 750, Y(b), "b") + W(96, Y(b) + 7, String(b), { a: "end", s: 20 })).join("") + L(110, 420, 750, 420) + T(window.VT.smooth(pts, "k")) + C(X(6), Y(150), 9, "g") + [0, 2, 4, 6, 8, 10].map(m => W(X(m), 450, String(m), { s: 20 })).join("") + W(430, 484, "Minutes", { s: 20, c: "tb" }) + W(40, 40, "Beats per minute", { ...start, s: 20, c: "tb" });
    },
    run() {
      return grad("morn", "#8fd0f0", "#fff1cf") + `<circle cx="610" cy="250" r="86" fill="#ffd57a"/><path d="M0 330Q160 250 330 318T800 280V500H0Z" fill="#8cc79a"/><path d="M0 400Q300 350 800 392V500H0Z" fill="#4f9a6a"/><path d="M0 452H800V500H0Z" fill="#e9dcc0"/><g fill="#fff">${[[130, 90], [400, 70]].map(([x, y]) => `<path d="M${x} ${y}a24 24 0 0 1 46 -14a30 30 0 0 1 54 14a16 16 0 0 1 0 30h-100a15 15 0 0 1 0 -30Z"/>`).join("")}</g>` +
        fig(340, 462, 330, [-50, 40, 60, 140, -34, -84, 52, -10], "#1d2a44", 12) + T(`<path transform="translate(352 246) scale(1)" d="M0 34C-46 4 -36 -34 -14 -34C-4 -34 0 -26 0 -20C0 -26 4 -34 14 -34C36 -34 46 4 0 34Z" fill="#e2364a" stroke="#fff" stroke-width="5"/>`);
    }
  };

  /* ================= Space: the phases of the Moon. Red is you. ================= */
  // The Moon as seen from the north of Earth. p runs from 0 (new) through .5 (full) to 1.
  const moonLit = (x, y, r, p) => { const q = p > .5 ? 1 - p : p, k = Math.abs(Math.cos(q * E)) * r, side = p <= .5 ? 1 : 0, bulge = q < .25 ? 1 - side : side; return `M${n(x)} ${n(y - r)}A${r} ${r} 0 0 ${side} ${n(x)} ${n(y + r)}A${n(k)} ${r} 0 0 ${bulge} ${n(x)} ${n(y - r)}Z`; };
  const seen = (x, y, r, p) => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="#1a2547"/><path d="${moonLit(x, y, r, p)}" fill="#ffe9ae"/>`;
  const half = (x, y, r) => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="#1a2547" stroke="#7f93cc" stroke-width="2"/><path d="M${n(x)} ${n(y - r)}A${r} ${r} 0 0 1 ${n(x)} ${n(y + r)}Z" fill="#ffe9ae"/>`;
  const night = (x, y, w, h, r = 8) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#27376b"/>`;
  const names = ["New", "Crescent", "First quarter", "Gibbous", "Full", "Gibbous", "Last quarter", "Crescent"];
  const sun = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffc94d"/>`;
  const you = (x, y, a, s = 1) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(a)}) scale(${s})">` + P("M-9 0V-14Q-9 -22 0 -22T9 -14V0Z", "kf") + C(0, -31, 8, "kf") + "</g>";
  const space = {
    diary() {
      return [0, 1, 2, 3, 4, 5].map(i => { const x = 40 + (i % 3) * 248, y = 30 + (i / 3 | 0) * 222, d = [3, 6, 9, 14, 19, 24][i]; return night(x, y, 226, 160) + seen(x + 113, y + 64, 36, d / 29.5) + `<path d="M${x} ${y + 152}V${y + 134}Q${x + 113} ${y + 116} ${x + 226} ${y + 134}V${y + 152}Q${x + 226} ${y + 160} ${x + 218} ${y + 160}H${x + 8}Q${x} ${y + 160} ${x} ${y + 152}Z" fill="#131c3a"/>` + (i ? you(x + 40, y + 134, 0, .8) : T(you(x + 40, y + 134, 0, .8))) + W(x + 113, y + 190, `Day ${d}`); }).join("");
    },
    model() {
      return P("M640 440H740M690 440V220", "l", 'style="stroke-width:7"') + `<path d="M690 130L400 60V330Z" fill="#ffc94d" opacity=".28"/>` + sun(690, 170, 46) + W(690, 480, "Lamp is the Sun", { w: 700 }) + T(P("M240 200A64 64 0 1 1 239 201ZM150 440C150 350 196 334 240 334S330 350 330 440Z", "kf")) + W(240, 480, "Your head is Earth", { w: 700 }) + P("M300 372L410 280", "l", 'style="stroke-width:14"') + L(414, 276, 430, 200) + half(434, 160, 42) + W(434, 96, "Orange is the Moon", { w: 700 }) + P("M170 130A130 70 0 0 1 320 96", "l") + P("M302 88L322 96L308 112", "l") + W(110, 80, "Turn slowly to", { w: 500 }) + W(110, 107, "your left", { w: 500 });
    },
    orbit() {
      const c = [330, 250], r = 150;
      return `<circle class="b" cx="${c[0]}" cy="${c[1]}" r="${r}" stroke-dasharray="6 8"/>` + sun(800, 250, 70) + [130, 210, 290, 370].map(y => arrow(690, y, 606, y, "b")).join("") + W(650, 60, "Sunlight", { c: "tb" }) + names.map((s, i) => { const a = i / 8 * E, x = c[0] + r * Math.cos(a), y = c[1] - r * Math.sin(a), lx = c[0] + (r + 40) * Math.cos(a), ly = c[1] - (r + 38) * Math.sin(a) + 7; return half(x, y, 24) + W(lx + (i === 0 ? -2 : 0), ly, s, { s: 20, w: 600, a: i === 2 || i === 6 ? "middle" : Math.cos(a) > 0 ? "start" : "end" }); }).join("") + `<circle cx="${c[0]}" cy="${c[1]}" r="44" fill="#4a90c8"/><path d="M${c[0] - 30} ${c[1] - 14}q20 -24 38 -10t-8 28t-28 4Z" fill="#7dbb7f"/>` + T(you(c[0], c[1] - 40, 0, 1));
    },
    both(t = .2) {
      const p = t * .999, a = p * E, c = [220, 240], r = 150, x = c[0] + r * Math.cos(a), y = c[1] - r * Math.sin(a), i = [.03, .22, .28, .47, .53, .72, .78, .97].filter(q => p > q).length % 8, ang = 90 - a * 360 / E;
      return `<circle class="b" cx="${c[0]}" cy="${c[1]}" r="${r}" stroke-dasharray="6 8"/>` + [140, 240, 340].map(q => arrow(456, q, 412, q, "b")).join("") + `<circle cx="${c[0]}" cy="${c[1]}" r="40" fill="#4a90c8"/>` + T(P(`M${n(c[0] + 74 * Math.cos(a))} ${n(c[1] - 74 * Math.sin(a))}L${n(c[0] + 118 * Math.cos(a))} ${n(c[1] - 118 * Math.sin(a))}`, "k", 'stroke-dasharray="2 11"') + you(c[0] + 38 * Math.cos(a), c[1] - 38 * Math.sin(a), ang, .9)) + half(x, y, 26) + W(220, 470, "From above", { w: 700 }) + `<circle cx="620" cy="240" r="150" fill="#27376b"/>` + seen(620, 240, 100, p) + W(620, 470, "What you see", { w: 700 }) + W(620, 60, names[i], { s: 26, w: 700 });
    },
    calendar() {
      const x0 = 74, dx = 94, y0 = 74, dy = 88;
      return ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((s, i) => W(x0 + 44 + i * dx, 48, s, { s: 20 })).join("") + Array.from({ length: 30 }, (_, i) => { const k = i + 1, x = x0 + (k % 7) * dx, y = y0 + (k / 7 | 0) * 82, full = i === 15; return night(x, y, 86, 74, 6) + seen(x + 54, y + 38, 21, Math.min(.999, (i + 0.01) / 29.53)) + `<text x="${x + 9}" y="${y + 24}" fill="#fff" style="font-size:18px;font-weight:600">${i + 1}</text>` + (full ? T(`<rect x="${x - 4}" y="${y - 4}" width="94" height="82" rx="9" fill="none" stroke="#e2364a" stroke-width="7"/>`) : ""); }).join("");
    },
    look() {
      const st = Array.from({ length: 46 }, (_, i) => `<circle cx="${(i * 179) % 800}" cy="${(i * 97) % 330}" r="${1 + i % 3 * .8}" fill="#fff" opacity="${.5 + i % 4 * .15}"/>`).join("");
      return grad("deep", "#0b1233", "#3a4f8f") + st + `<circle cx="560" cy="150" r="118" fill="#ffe9ae" opacity=".1"/>` + `<circle cx="560" cy="150" r="78" fill="#1f2c58"/><path d="${moonLit(560, 150, 78, .13)}" fill="#ffe9ae"/><path d="M0 410Q220 330 440 392T800 372V500H0Z" fill="#0a1029"/><path d="M262 388L300 312L334 384M300 312V390" stroke="#c9d3e6" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M262 340L384 262" stroke="#c9d3e6" stroke-width="22" stroke-linecap="round"/><path d="M350 284L392 257" stroke="#7db8e6" stroke-width="28" stroke-linecap="round"/>` + T(`<g>${fig(214, 392, 132, [20, 70, 60, 100, -8, -4, 10, 6], "#e2364a")}</g>`);
    }
  };

  /* ================= History: Apollo 11. Red is the spacecraft. ================= */
  const ship = (x, y, a = 0, s = 1) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${a}) scale(${s})">` + P("M0 -30L20 4H-20ZM-20 8H20V40H-20ZM-12 44H12L18 56H-18Z", "kf") + "</g>";
  const history = {
    timeline() {
      const X = d => 70 + (d - 16) * 72, ev = [[16.56, "16 July", "Launch", 0], [19.72, "19 July", "Reaches Moon orbit", 1], [20.85, "20 July", "Landing", 0], [21.12, "21 July", "First step", 1], [24.7, "24 July", "Splashdown", 0]];
      return T(L(X(16.56), 250, X(24.7), 250, "k")) + ev.map(([d, a, b, low]) => { const x = X(d), y = low ? 360 : 120; return L(x, 250, x, low ? 320 : 172) + C(x, 250, 11, "g") + W(x, y + (low ? -8 : 0), a, { s: 20, w: 500, c: "tb", a: d === 21.12 ? "start" : d === 19.72 ? "end" : "middle" }) + W(x, y + (low ? 20 : 30), b, { w: 700, a: d === 21.12 ? "start" : d === 19.72 ? "end" : "middle" }); }).join("") + W(400, 456, "Eight days, from launch to landing in the sea", { w: 500 }) + T(ship(X(16.56), 46, 0, .7));
    },
    causes() {
      const b = (x, y, yr, l, c = "s") => R(x, y, 210, 96, c, 8) + W(x + 105, y + 34, yr, { s: 20, c: c === "s" ? "tb" : "w" }) + W(x + 105, y + 68, l, { w: 700, c: c === "s" ? "t" : "w", s: 21 });
      return b(40, 50, "1957", "First satellite") + b(40, 350, "1961", "First human in space") .replace("First human in space", "Gagarin in orbit") + W(145, 178, "Soviet Union", { s: 20, w: 500 }) + W(145, 334, "Soviet Union", { s: 20, w: 500 }) + arrow(250, 98, 316, 98) + arrow(250, 398, 316, 398) + b(320, 50, "1958", "US starts NASA") + b(320, 350, "1961", "Kennedy's promise") + P("M530 98C600 98 580 200 616 226M530 398C600 398 580 300 616 276", "l") + P("M601 222L618 227L616 209M601 280L618 275L616 293", "l") + W(425, 256, "Each step answers the last", { s: 20, w: 500 }) + T(b(620, 204, "1969", "Apollo 11", "r").replace(/width="210"/, 'width="150"').replace(/x="725"/g, 'x="695"'));
    },
    rocket() {
      const u = 3.7, G = 460, r = (y0, y1, w, c) => R(300 - w / 2, G - y1 * u, w, (y1 - y0) * u - 2, c, 2);
      const side = (y, s, k, red) => L(330, G - y * u, 420, G - y * u) + W(430, G - y * u + 1, s, { ...start, w: 700, c: red ? "tr" : "t" }) + W(430, G - y * u + 25, k, { ...start, s: 20, w: 500 });
      return L(60, G, 740, G) + P(`M${270} ${G}l-18 0l18 -34ZM330 ${G}l18 0l-18 -34Z`, "g") + r(0, 42, 60, "bf") + r(42, 67, 60, "f") + r(67, 85, 42, "bf") + T(P(`M279 ${G - 85 * u}L288 ${G - 94 * u}V${G - 100 * u}L300 ${G - 104 * u}L312 ${G - 100 * u}V${G - 94 * u}L321 ${G - 85 * u}Z`, "kf")) + L(300, G - 104 * u, 300, G - 111 * u) +
        side(20, "Stage 1", "Lifts it off the ground") + side(54, "Stage 2", "Nearly to orbit") + side(76, "Stage 3", "Sends it to the Moon") + side(95, "The spacecraft", "Three people ride here", true) + `<g transform="translate(130 ${G})">` + P("M-34 0V-120H34V0ZM-24 -120V-174H24V-120Z", "f") + P("M-14 -174L-18 -270Q0 -292 18 -270L14 -174ZM8 -262L30 -330L38 -326L22 -256Z", "bf") + C(0, -292, 11, "bf") + "</g>" + W(130, 488, "Statue of Liberty, 93 m", { s: 20, w: 500 }) + W(340, 488, "Saturn V, 111 m", { s: 20, w: 500 });
    },
    route() {
      return `<circle cx="150" cy="260" r="70" fill="#4a90c8"/><path d="M110 226q34 -34 64 -12t-20 44t-44 4ZM150 292q30 -14 40 6t-24 20Z" fill="#7dbb7f"/><circle cx="660" cy="240" r="38" fill="#c3ccd8"/><circle cx="650" cy="230" r="8" fill="#a5b0bf"/><circle cx="674" cy="252" r="6" fill="#a5b0bf"/>` + T(P("M150 172C330 60 480 380 660 300A60 60 0 1 0 660 180C480 100 330 420 150 348", "k") + ship(306, 165, 113, .6)) + P("M330 330L306 326L318 308", "k") + [[178, 146, "1"], [500, 316, "2"], [742, 240, "3"], [500, 128, "4"], [196, 376, "5"]].map(([x, y, s]) => C(x, y, 17, "g") + W(x, y + 7, s, { s: 20, c: "w", w: 700 })).join("") + W(150, 268, "Earth", { c: "wt", w: 700 }) +
        ["1 Leave Earth", "2 Coast for 3 days", "3 Orbit the Moon", "4 Coast home", "5 Land in the sea"].map((s, i) => W(40 + [0, 250, 510, 0, 250][i], i < 3 ? 442 : 478, s, { ...start, s: 21 })).join("") + W(400, 40, "Not to scale", { s: 20, w: 500, c: "tb" });
    },
    photo() { return `<image href="assets/history/aldrin.jpg" width="800" height="500"/>` + T(`<circle cx="433" cy="62" r="27" fill="none" stroke="#e2364a" stroke-width="6"/>`); }
  };

  /* ================= Data: cholera in London, 1854. Red is the Broad Street pump. ================= */
  const K = window.CHOLERA, dots = (d, c, w = 5.5) => P(d, "l", `style="stroke:var(--${c});stroke-width:${w}"`), streets = () => P(K.streets, "b", 'style="stroke-width:1.6;opacity:.75"');
  const pump = (x, y, c = "g") => C(x, y, 9, c) + `<circle class="wl" cx="${x}" cy="${y}" r="9"/>`;
  const data = {
    ideas() {
      const mini = (x, y, near) => R(x, y, 290, 150, "f") + Array.from({ length: 26 }, (_, i) => { const a = i * 2.4, r = near ? 9 + Math.sqrt(i) * 10 : 14 + Math.sqrt(i) * 25; return C(x + 145 + Math.cos(a) * r * (near ? 1 : 1.05), y + 75 + Math.sin(a) * r * (near ? 1 : .5), 4.5, "g"); }).join("");
      return box(300, 30, 200, 62, "Why here?", "g", { w: 700, s: 24 }) + P("M340 92L222 142M460 92L578 142", "l") + W(222, 178, "Bad air", { w: 700, s: 28 }) + W(578, 178, "Bad water", { w: 700, s: 28 }) + W(222, 212, "Then deaths are spread out", { s: 21, w: 500 }) + W(578, 212, "Then deaths are near one pump", { s: 21, w: 500 }) + mini(77, 240, false) + mini(433, 240, true) + T(C(578, 315, 13, "kf")) + W(222, 440, "What most people believed", { s: 20, c: "tb" }) + W(578, 440, "What Dr. John Snow believed", { s: 20, c: "tb" });
    },
    dots() {
      const [x, y] = K.broad;
      return streets() + dots(K.near + K.far, "graphite") + K.pumps.map(q => pump(q[0], q[1], "bf")).join("") + T(C(x, y, 13, "kf")) + R(24, 398, 232, 82, "s") + C(48, 424, 4, "g") + W(66, 431, "One death", { ...start, s: 20 }) + C(48, 455, 9, "bf") + W(66, 462, "Water pump", { ...start, s: 20 });
    },
    zone() {
      const [x, y] = K.broad;
      return P(K.zone, "f") + streets() + dots(K.far, "blue") + dots(K.near, "graphite") + P(K.zone, "l", 'stroke-dasharray="10 9"') + K.pumps.map(q => pump(q[0], q[1], "bf")).join("") + T(C(x, y, 13, "kf")) + R(24, 398, 262, 82, "s") + Lx(["Inside the line, this", "pump is the closest"], 40, 432, { ...start, s: 21 });
    },
    bars() {
      const m = K.counts.slice(0, 7), k = 480 / m[0][1];
      return m.map(([s, v], i) => { const y = 40 + i * 58, r = R(200, y, Math.max(4, v * k), 42, i ? "bf" : "r", 4); return W(186, y + 29, { "So Soho": "Rupert Street", "Briddle St": "Bridle Lane", "Broad St": "Broad Street", "Oxford St #2": "Oxford St East", "Oxford St #1": "Oxford St West" }[s] || s, { a: "end", s: 21, w: i ? 500 : 700 }) + (i ? r : T(r)) + W(200 + v * k + 12, y + 30, String(v), { ...start, w: 700, c: i ? "t" : "tr" }); }).join("") + W(200, 478, `Deaths closest to each pump, ${K.total} in all`, { ...start, s: 20, w: 500 });
    },
    original() { return `<image href="assets/history/snow-map.jpg" width="800" height="500"/>` + T(`<circle cx="413" cy="249" r="26" fill="none" stroke="#e2364a" stroke-width="7"/>`); },
    handle() {
      const win = (x, y) => `<rect x="${x}" y="${y}" width="46" height="66" fill="#f6d98a"/><path d="M${x + 23} ${y}V${y + 66}M${x} ${y + 33}H${x + 46}" stroke="#4a3b52" stroke-width="4"/>`;
      return grad("fog", "#7f8fb5", "#f0d9b8") + `<path d="M0 90H250V400H0ZM270 50H520V400H270ZM540 110H800V400H540Z" fill="#6b5a78"/><path d="M0 90L30 60H220L250 90ZM270 50L300 20H490L520 50ZM540 110L570 80H800V110Z" fill="#4a3b52"/>` + [[40, 130], [150, 130], [40, 250], [310, 100], [430, 100], [590, 150], [700, 150], [700, 270]].map(q => win(...q)).join("") + `<path d="M0 396H800V500H0Z" fill="#b9a58d"/><path d="M0 396H800" stroke="#8a7865" stroke-width="6"/><ellipse cx="350" cy="452" rx="120" ry="16" fill="#8a7865"/>` +
        T(`<path d="M322 450V236Q322 214 350 214T378 236V450ZM312 224H388V210Q350 176 312 210ZM378 270H424V300H410V284H378ZM308 436H392V456H308Z" fill="#e2364a"/>`) + `<circle cx="322" cy="262" r="8" fill="#fff"/>` + fig(196, 462, 190, [-24, -8, 110, 150, -8, -3, 10, 4], "#1d2a44") + `<path d="M172 266H222M182 266V236H212V266" stroke="#1d2a44" stroke-width="8" fill="#1d2a44"/><path d="M252 292Q270 244 250 200" fill="none" stroke="#e2364a" stroke-width="12" stroke-linecap="round"/>` + [[560, 150], [620, 170], [676, 160]].map(([x, h], i) => fig(x, 464, h, [-10, -5, i ? 14 : 130, i ? 6 : 160, -8, -3, 8, 3], "#3a3350")).join("");
    }
  };

  /* ================= Writing: an essay about sleep. Red is the main idea. ================= */
  const writing = {
    dump() {
      const note = (x, y, a, lines, c) => `<g transform="translate(${x} ${y}) rotate(${a})">` + R(-80, -52, 160, 104, c, 3) + Lx(lines, 0, lines.length > 1 ? -6 : 8, { s: 21, c: c === "r" ? "wt" : c === "bf" ? "dt" : "t" }) + "</g>";
      return note(130, 100, -5, ["Phones at", "night"], "f") + note(320, 90, 3, ["Bad mood", "after no sleep"], "bf") + note(520, 110, -3, ["Why do", "we dream?"], "f") + note(690, 92, 6, ["Athletes", "sleep more"], "f") + note(130, 250, 4, ["Grandpa's", "naps"], "f") + T(note(400, 250, -2, ["Sleep fixes", "the brain"], "r")) + note(670, 250, -4, ["Remember", "more"], "bf") + note(180, 400, -3, ["Coffee"], "f") + note(420, 408, 4, ["Muscles", "repair"], "bf") + note(630, 400, 3, ["Cats sleep", "all day"], "f");
    },
    map() {
      const arm = (x, y, s, kids) => P(`M400 250Q${(400 + x) / 2 + (y - 250) * .1} ${y} ${x} ${y}`, "l", 'style="stroke-width:5"') + kids.map(([a, b, q]) => P(`M${x} ${y}Q${(x + a) / 2} ${b} ${a} ${b}`, "b") + W(a + (a > 400 ? 10 : -10), b + 7, q, { a: a > 400 ? "start" : "end", s: 20, w: 500 })).join("") + box(x - 66, y - 27, 132, 54, s, "bf", { r: 27, c: "dt", w: 700 });
      return arm(210, 110, "Memory", [[130, 46, "Learning"], [122, 170, "Exams"]]) + arm(590, 110, "Mood", [[670, 46, "Patience"], [676, 170, "Friends"]]) + arm(210, 390, "Body", [[130, 330, "Muscles"], [130, 454, "Growth"]]) + arm(590, 390, "Habits", [[670, 330, "Bedtime"], [676, 454, "Phones"]]) + T(R(290, 202, 220, 96, "r", 48) + Lx(["Sleep fixes", "the brain"], 400, 243, { c: "w", w: 700, s: 25 }));
    },
    outline() {
      const c = (x, y, w, s, k = "s") => box(x, y, w, 56, s, k, { s: 21, c: k === "bf" ? "dt" : k === "r" ? "w" : "t", w: k === "s" ? 500 : 700 });
      return P("M400 96V130M150 160V130H650V160M400 130V160", "l") + T(c(260, 40, 280, "Sleep fixes the brain", "r")) + [[60, "It saves memory", ["We learn all day", "Sleep files it away", "So: sleep before exams"]], [310, "It calms mood", ["Tired, we snap", "Rested, we wait", "So: fewer fights"]], [560, "It heals the body", ["Muscles repair", "Growth happens", "So: athletes nap"]]].map(([x, h, k]) => c(x - 20, 160, 220, h, "bf") + k.map((q, i) => L(x, 216 + i * 76, x, 262 + i * 76, "b") + W(x + 4, 266 + i * 76 + 8, q, { ...start, s: 20, w: 500 })).join("")).join("");
    },
    draft() {
      const w = [[["r", 250], ["f", 330]], [["bf", 420], ["f", 190]], [["f", 560]], [["g", 380], ["f", 170]], [["bf", 300], ["f", 280]], [["f", 480]], [["g", 520]], [["r", 330]]];
      return R(80, 30, 576, 440, "s", 4) + w.map((row, i) => { let x = 110; return row.map(([c, l], j) => { const q = R(x, 66 + i * 48, l - 60, 24, c, 4); x += l - 50; return c === "r" && !i ? T(q) : q; }).join(""); }).join("") + [["r", "Idea"], ["bf", "Reason"], ["g", "Proof"], ["f", "Other"]].map(([c, s], i) => R(674, 80 + i * 56, 24, 24, c, 4) + W(706, 99 + i * 56, s, { ...start, s: 18 })).join("");
    },
    page() {
      const ln = (x, y, w, k) => Array.from({ length: k }, (_, i) => `<rect x="${x}" y="${y + i * 17}" width="${i === k - 1 ? w * .6 : w}" height="7" rx="3" fill="#b9c4d6"/>`).join("");
      return `<rect width="800" height="500" fill="#2b3a67"/><g transform="translate(400 256) rotate(-2)"><path d="M-330 -206H0V206H-330Z" fill="#fff"/><path d="M0 -206H330V206H0Z" fill="#f4f7fb"/><path d="M0 -206H330V-10H0Z" fill="#16204a"/><circle cx="240" cy="-140" r="32" fill="#ffe9ae"/><circle cx="254" cy="-150" r="28" fill="#16204a"/><path d="M40 -46H290V-22H40Z" fill="#7db8e6"/><path d="M40 -60Q40 -78 66 -78H96Q104 -46 40 -46Z" fill="#fff"/><path d="M100 -46Q170 -110 290 -62V-22H100Z" fill="#4a90c8"/><circle cx="92" cy="-72" r="19" fill="#e8b48c"/><path d="M74 -78Q92 -106 111 -76Q92 -84 74 -78Z" fill="#1d2a44"/><g fill="#1d2a44" style="font-weight:800;font-size:46px"><text x="-296" y="-134">While you</text><text x="-296" y="-86">sleep</text></g>` + T(`<g><rect x="-296" y="-58" width="262" height="78" fill="#e2364a"/><text x="-278" y="-26" fill="#fff" style="font-weight:700;font-size:24px">Your brain is fixing</text><text x="-278" y="4" fill="#fff" style="font-weight:700;font-size:24px">itself. Let it.</text></g>`) + ln(-296, 48, 122, 8) + ln(-156, 48, 122, 8) + ln(36, 24, 122, 9) + ln(176, 24, 122, 9) + "</g>";
    }
  };

  Object.assign(window.VT.all, { math, biology, space, history, data, writing });
  Object.assign(window.VT.moving, { math: { proof: 6000 }, biology: { beat: 3600 }, space: { both: 8000 } });
})();
