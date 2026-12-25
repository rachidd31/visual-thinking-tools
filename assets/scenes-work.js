// The Work paths: accounting, legal, online shop, YouTuber and streamer. See scenes.js for the class names and helpers.
(() => {
  const { n, P, L, R, C, W, T, box, arrow, fig, smooth, grad, all } = window.VT;
  const start = { a: "start" }, end = { a: "end" }, small = { s: 20, w: 500 }, bold = { w: 700 };
  const Lx = (lines, x, y, o = {}) => lines.map((s, i) => W(x, y + i * (o.g || 27), s, o)).join("");
  const tag = (x, y, w, h, s, o = {}) => T(R(x, y, w, h, "r", o.r ?? 8)) + W(x + w / 2, y + h / 2 + 8, s, { c: "wt", w: 700, ...o });

  /* ================= Accounting: one month of selling T-shirts. Red is the profit. ================= */
  const shirt = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-16 -40Q0 -26 16 -40L46 -26L36 0L24 -6V42H-24V-6L-36 0L-46 -26Z" fill="${c}"/>`;
  const accounting = {
    receipts() {
      const slip = (x, y, a, b, tilt) => `<g transform="rotate(${tilt} ${x + 74} ${y + 50})">` + P(`M${x} ${y}H${x + 148}V${y + 100}l-18.5 -10l-18.5 10l-18.5 -10l-18.5 10l-18.5 -10l-18.5 10l-18.5 -10l-18.5 10Z`, "s") + W(x + 74, y + 36, a, small) + W(x + 74, y + 68, b, bold) + "</g>";
      return R(30, 70, 300, 330, "f", 14) + R(360, 70, 410, 330, "f", 14) + W(180, 50, "Came in", bold) + W(565, 50, "Went out", bold) + slip(60, 110, "30 shirts, cash", "$600", -3) + slip(130, 250, "10 shirts, later", "$200", 4) + slip(390, 110, "60 blank shirts", "$420", 3) + slip(580, 130, "Printing", "$120", -4) + slip(480, 260, "Market stall", "$100", 2) + tag(270, 424, 260, 56, "What is left?");
    },
    cash() {
      const row = (x, y, a, b) => W(x, y, a, { ...start, ...small, s: 21 }) + W(x + 310, y, b, { ...end, w: 700 });
      return W(400, 50, "Cash box", { s: 28, w: 700 }) + P("M50 76H750M400 76V370", "l", 'style="stroke-width:6"') + W(210, 112, "In", { c: "tb" }) + W(590, 112, "Out", { c: "tb" }) + row(60, 160, "Own money to start", "$500") + row(60, 210, "30 shirts sold", "$600") + row(430, 160, "Blank shirts", "$420") + row(430, 210, "Printing", "$120") + row(430, 260, "Stall", "$100") + L(60, 320, 370, 320, "b") + L(430, 320, 740, 320, "b") + row(60, 354, "Total", "$1,100") + row(430, 354, "Total", "$640") + box(60, 404, 310, 60, "In the box now: $460", "g") + tag(430, 404, 310, 60, "But profit is not $460");
    },
    profit() {
      const Y = v => 400 - v * .4, bar = (i, a, b, c) => R(60 + i * 142, Y(a), 112, (a - b) * .4, c, 4), nm = ["40 shirts sold", "Their cost", "Printing", "Stall", "Profit"];
      return L(40, 400, 760, 400) + bar(0, 800, 0, "g") + bar(1, 800, 520, "bf") + bar(2, 520, 400, "bf") + bar(3, 400, 300, "bf") + T(bar(4, 300, 0, "r")) + [[0, 800], [1, 520], [2, 400], [3, 300]].map(([i, v]) => `<path class="b" d="M${172 + i * 142} ${Y(v)}H${202 + i * 142}" stroke-dasharray="6 5"/>`).join("") + ["$800", "-$280", "-$120", "-$100", "$300"].map((q, i) => W(116 + i * 142, Y([800, 800, 520, 400, 300][i]) - 12, q, { w: 700, c: i === 4 ? "tr" : "t" })).join("") + nm.map((q, i) => W(116 + i * 142, 432, q, { s: 20, w: i === 4 ? 700 : 500 })).join("") + W(400, 480, "Only the 40 shirts you sold count as a cost. The other 20 are still yours.", small);
    },
    balance() {
      const blk = (x, y, h, s, c, tc) => R(x, y, 230, h, c, 4) + W(x + 115, y + h / 2 + 8, s, { c: tc, s: 21 });
      return L(400, 420, 400, 380) + P("M340 456L400 392L460 456Z", "g") + P("M70 386H730", "l", 'style="stroke-width:9"') + W(215, 50, "What the shop has", bold) + W(585, 50, "Who it belongs to", bold) + blk(100, 200, 180, "Cash, $460", "bf", "dt") + blk(100, 128, 70, "Owed to you, $200", "f", "t") + blk(100, 72, 54, "20 shirts, $140", "f", "t") + blk(470, 190, 190, "Your money, $500", "bf", "dt") + T(R(470, 72, 230, 116, "r", 4)) + W(585, 138, "Profit, $300", { c: "wt", w: 700 }) + W(400, 490, "$800 on each side. It always balances.", { w: 700 });
    },
    stall() {
      return grad("day", "#8fd0ee", "#e9f6e4") + `<path d="M0 400Q400 360 800 400V500H0Z" fill="#8cc894"/><rect x="170" y="150" width="14" height="280" fill="#7a4f36"/><rect x="616" y="150" width="14" height="280" fill="#7a4f36"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${150 + i * 62.5} 90H${212.5 + i * 62.5}V160a31.25 26 0 0 1 -62.5 0Z" fill="${i % 2 ? "#fff" : "#4f97d1"}"/>`).join("") + `<path d="M184 214H616" stroke="#7a4f36" stroke-width="5"/>` + ["#fff", "#ffd98a", "#7db8e6", "#fff"].map((c, i) => shirt(240 + i * 72, 258, .8, c)).join("") + fig(560, 440, 210, [-30, -10, 40, 130, -6, -4, 8, 4], "#1d2a44") + `<rect x="150" y="340" width="380" height="96" fill="#b97a4e"/><rect x="140" y="326" width="400" height="18" rx="4" fill="#8a5836"/>` + T(`<rect x="250" y="268" width="150" height="58" rx="8" fill="#e2364a"/>`) + W(325, 306, "$300", { c: "wt", s: 28, w: 800 }) + `<path d="M280 268a45 26 0 0 1 90 0" fill="none" stroke="#1d2a44" stroke-width="6"/>` + fig(690, 470, 190, [-50, -100, 20, 10, -10, -4, 14, 6], "#3d5a99") + shirt(640, 330, .5, "#ffd98a");
    }
  };

  /* ================= Legal: a rental contract. Red is the deposit. ================= */
  const key = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="16" fill="none" stroke="#e8b64c" stroke-width="9"/><path d="M16 0H66M52 0V16M64 0V12" stroke="#e8b64c" stroke-width="9" fill="none"/></g>`;
  const legal = {
    people() {
      const who = (x, s, d) => C(x, 150, 34, "g") + P(`M${x - 58} 270Q${x - 58} 196 ${x} 196T${x + 58} 270Z`, "g") + W(x, 310, s, { s: 26, w: 700 }) + W(x, 340, d, small);
      return who(130, "You", "The tenant") + who(670, "The owner", "The landlord") + arrow(210, 130, 586, 130) + W(400, 116, "Rent, $800 every month", small) + T(arrow(210, 200, 586, 200, "k", 16)) + W(400, 186, "Deposit, $1,000 once", { c: "tr", w: 700 }) + arrow(590, 270, 214, 270) + W(400, 256, "A safe, working home", small) + `<path class="b" d="M590 400Q400 470 210 400" stroke-dasharray="10 9"/>` + P("M226 420L209 400L236 396", "b") + W(400, 472, "The deposit comes back", { c: "tb", s: 20 });
    },
    contract() {
      const line = (y, w, c) => R(90, y, w, 13, c, 4), b = (y, t, c, ws) => W(90, y, t, { ...start, s: 19, w: 700 }) + ws.map((w, i) => line(y + 12 + i * 22, w, c)).join("");
      const leg = (y, c, s, d) => R(500, y, 30, 30, c, 6) + W(546, y + 23, s, { ...start, w: 700 }) + W(546, y + 50, d, { ...start, ...small });
      return R(50, 24, 400, 452, "s", 4) + W(250, 62, "Rental contract", { w: 700 }) + b(100, "1. Rent", "bf", [310, 240]) + b(182, "2. Repairs", "f", [320, 280]) + T([286, 308, 330].map((y, i) => line(y, [320, 300, 180][i], "r")).join("")) + W(90, 274, "3. Deposit", { ...start, s: 19, w: 700 }) + b(376, "4. Leaving", "g", [300, 210]) + W(110, 456, "Sign here", { ...start, s: 19, c: "tb" }) + L(210, 458, 400, 458) +
        leg(80, "bf", "You pay", "How much, and when") + leg(170, "f", "They must do", "Heating, water, locks") + leg(260, "r", "Your deposit", "When do you get it back?") + leg(350, "g", "How it ends", "How many weeks' notice?");
    },
    dates() {
      const X = [90, 230, 480, 610, 730];
      return L(60, 240, 760, 240) + R(230, 226, 380, 28, "f", 0) + W(355, 288, "You live here", { c: "tb" }) + [["Sign,", "pay deposit", 0], ["Move in,", "take photos", 1], ["Tell them", "you're leaving", 2], ["Move out,", "photos again", 3]].map(([a, b, i]) => L(X[i], 214, X[i], 266) + (i ? C(X[i], 240, 12, "g") : "") + Lx([a, b], X[i], i === 2 ? 160 : 330, { s: 20 })).join("") + T(C(90, 240, 17, "r") + C(730, 240, 17, "r") + P("M90 222Q410 -60 728 216", "k", 'stroke-dasharray="4 14"')) + W(410, 62, "Deposit held", { c: "tr", w: 700 }) + Lx(["Deposit", "back"], 730, 290, { c: "tr", s: 20, w: 700 }) + W(545, 400, "1 month", { s: 20, c: "tb" }) + arrow(545, 372, 484, 372, "b", 9) + arrow(545, 372, 606, 372, "b", 9) + W(400, 470, "The photos are your proof", { w: 700 });
    },
    decide() {
      const d = (x, y, a, b) => P(`M${x} ${y - 66}L${x + 130} ${y}L${x} ${y + 66}L${x - 130} ${y}Z`, "s") + W(x, y - 4, a, { s: 20 }) + W(x, y + 21, b, { s: 20 });
      return box(300, 20, 200, 54, "You moved out") + arrow(400, 74, 400, 104) + d(400, 174, "Is anything", "broken?") + arrow(270, 174, 170, 174) + W(220, 160, "No", { s: 20 }) + arrow(400, 240, 400, 280) + W(418, 268, "Yes", { ...start, s: 20 }) + d(400, 350, "Only old", "and worn?") + P("M270 350H100V214", "l") + P("M91 232L100 213L109 232", "l") + W(220, 338, "Yes", { s: 20 }) + arrow(530, 350, 600, 350) + W(562, 338, "No", { s: 20 }) + T(R(24, 140, 144, 72, "r", 8)) + Lx(["All of it", "comes back"], 96, 170, { c: "wt", s: 20, w: 700 }) + R(604, 306, 172, 88, "f") + Lx(["They may keep", "the repair cost"], 690, 344, { s: 20 }) + W(400, 470, "Ask for the bill, and compare it with your photos", small);
    },
    back() {
      return grad("morning", "#ffe2b8", "#fdf3df") + `<rect y="420" width="800" height="80" fill="#c98f63"/><rect x="60" y="110" width="190" height="310" fill="#7b5a8c"/><rect x="76" y="126" width="158" height="294" fill="#8fd0ee"/><path d="M76 340Q160 300 234 350V420H76Z" fill="#8cc894"/><rect x="560" y="280" width="170" height="140" fill="#b97a4e"/><path d="M645 280V420M560 320H730" stroke="#8a5836" stroke-width="6"/><rect x="600" y="196" width="110" height="84" fill="#c98a55"/><path d="M655 196V280" stroke="#8a5836" stroke-width="6"/>` + fig(330, 440, 240, [-20, -10, 70, 100, -8, -4, 8, 4], "#1d2a44") + fig(520, 440, 230, [-76, -96, 20, 10, -8, -4, 8, 4], "#3d5a99") + key(392, 210, .8) + T(`<path d="M404 256L470 242L482 296L416 310Z" fill="#e2364a"/>`) + `<g transform="rotate(-12 443 276)">` + W(443, 284, "$1,000", { c: "wt", s: 19, w: 800 }) + "</g>";
    }
  };

  /* ================= Online shop: a store that sells mugs. Red is the sale. ================= */
  const mug = (x, y, s, c = "#4f97d1") => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M36 -22q34 -4 32 20t-36 24" fill="none" stroke="${c}" stroke-width="11"/><path d="M-40 -42H40V30Q40 46 24 46H-24Q-40 46 -40 30Z" fill="${c}"/><path d="M-40 -14H40V2H-40Z" fill="#fff" opacity=".75"/></g>`;
  const online = {
    funnel() {
      const r = [[1000, "Visit the shop"], [400, "Look at a mug"], [80, "Put it in the cart"], [30, "Buy it"]], ws = [440, 300, 170, 100];
      return r.map(([v, s], i) => { const y = 40 + i * 108, a = ws[i], b = ws[i + 1] || 84, d = `M${250 - a / 2} ${y}H${250 + a / 2}L${250 + b / 2} ${y + 92}H${250 - b / 2}Z`; return (i === 3 ? T(P(d, "r")) : P(d, ["bf", "bf", "f"][i])) + W(250, y + 54, String(v).replace("1000", "1,000"), { s: 28, w: 700, c: ["dt", "dt", "t", "wt"][i] }) + W(500, y + 54, s, { ...start, w: i === 3 ? 700 : 600, c: i === 3 ? "tr" : "t" }); }).join("") + W(500, 258, "Most people leave here", { ...start, s: 20, c: "tb" });
    },
    page() {
      const note = (x, y, x2, y2, s) => L(x2, y2, x, y, "b") + Lx(s, x < 400 ? 20 : 610, y - 4, { ...start, ...small });
      return R(220, 20, 340, 460, "s", 14) + L(220, 62, 560, 62) + [244, 264, 284].map(x => C(x, 41, 6, "f")).join("") + R(240, 80, 300, 170, "f") + mug(385, 170, 1.4) + W(240, 288, "Blue morning mug", { ...start, w: 700 }) + W(540, 288, "$30", { ...end, w: 700 }) + W(240, 320, "Made by hand. Holds 350 ml.", { ...start, s: 19, w: 500 }) + tag(240, 340, 300, 56, "Buy now") + W(390, 428, "Free returns for 30 days", { s: 19, w: 500 }) + W(390, 458, "4.8 stars from 212 people", { s: 19, w: 500 }) +
        note(600, 150, 545, 150, ["One big,", "true picture"]) + note(600, 280, 545, 280, ["Price is easy", "to find"]) + note(600, 368, 545, 368, ["One button,", "one color"]) + note(200, 424, 270, 424, ["The last fear,", "answered"]);
    },
    mugmoney() {
      const p = [["Clay and work", 9], ["Postage", 6], ["Ads", 5], ["Card fee", 2]]; let y = 60;
      return p.map(([s, v], i) => { const h = v * 13, q = R(250, y, 200, h - 3, i % 2 ? "f" : "bf", 4) + W(232, y + h / 2 + 7, s, { ...end, s: 21 }) + W(350, y + h / 2 + 7, "$" + v, { s: 21, w: 700, c: i % 2 ? "t" : "dt" }); y += h; return q; }).join("") + T(R(250, y, 200, 104, "r", 4)) + W(232, y + 60, "Left for you", { ...end, w: 700, c: "tr" }) + W(350, y + 62, "$8", { s: 34, w: 800, c: "wt" }) + mug(630, 200, 1.7) + W(620, 330, "One mug, $30", { w: 700 }) + Lx(["If ads cost $13 a mug,", "you work for free."], 620, 376, small);
    },
    loop() {
      const s = (x, y, a, c = "s") => box(x - 100, y - 32, 200, 64, a, c, { r: 32, s: 21 });
      return P("M500 96Q640 110 650 200M650 296Q630 400 506 412M294 412Q170 400 150 296M150 200Q170 110 294 96", "l") + P("M640 184L651 202L660 182M524 402L504 412L524 422M142 314L150 294L162 312M276 88L296 96L278 106", "l") + T(R(300, 60, 200, 72, "r", 36)) + W(400, 104, "Someone buys", { c: "wt", w: 700 }) + s(650, 248, "Loves the box") + s(400, 412, "Posts a photo") + s(150, 248, "A friend looks") + mug(388, 250, 1.1) + W(400, 334, "Each turn needs no ad", { s: 20, c: "tb" });
    },
    door() {
      return grad("noon", "#a9dbf2", "#eef8ee") + `<rect x="200" width="600" height="420" fill="#f1dcc0"/><rect y="420" width="800" height="80" fill="#b7a58c"/><rect x="420" y="90" width="200" height="330" fill="#2f5d62"/><rect x="446" y="116" width="148" height="110" fill="#bfe3ee"/><circle cx="596" cy="280" r="8" fill="#e8b64c"/><rect x="396" y="414" width="250" height="16" fill="#8a7a64"/><rect x="680" y="350" width="70" height="70" fill="#b5654a"/><circle cx="715" cy="310" r="48" fill="#5fae72"/>` + T(`<rect x="450" y="330" width="120" height="86" rx="4" fill="#e2364a"/>`) + `<path d="M510 330V416" stroke="#fff" stroke-width="10" opacity=".85"/><rect x="522" y="342" width="38" height="24" fill="#fff"/>` + mug(478, 384, .32, "#fff") + fig(250, 450, 240, [-30, -20, 70, 120, -20, -10, 24, 4], "#1d2a44", 6) + `<path d="M40 420V330H110L140 370V420Z" fill="#4f97d1"/><path d="M108 340L128 370H108Z" fill="#e6f4fb"/><circle cx="66" cy="424" r="16" fill="#1d2a44"/><circle cx="118" cy="424" r="16" fill="#1d2a44"/>`;
    }
  };

  /* ================= YouTuber: "I built a boat from cardboard". Red is the boat. ================= */
  const boat = (x, y, s = 1) => `<path transform="translate(${n(x)} ${n(y)}) scale(${s})" d="M-60 -14H60L40 20H-40ZM-5 -20V-84L-46 -26H-5ZM5 -20V-70L36 -26H5Z" fill="#e2364a"/>`;
  const wave = (x, y, w) => P(`M${x} ${y}` + Array.from({ length: Math.round(w / 40) }, () => "q10 -12 20 0t20 0").join(""), "b");
  const youtuber = {
    thumbs() {
      const f = (i, inner, a, b, on) => R(24 + i * 256, 110, 240, 150, on ? "s" : "f", 6) + inner + W(144 + i * 256, 300, a, { s: 21, w: 700 }) + W(144 + i * 256, 328, b, small);
      return W(400, 60, "\"I built a boat from cardboard\"", { s: 28, w: 700 }) + f(0, T(boat(144, 210, .8)), "Just the boat", "Pretty, no question") + f(1, R(300, 130, 200, 112, "s", 4) + Lx(["Cardboard boat", "build, part 1"], 400, 180, { s: 20 }), "Only words", "Hard to read small") + f(2, wave(556, 226, 180) + `<g transform="rotate(-18 610 200)">${T(boat(610, 200, .7))}</g>` + C(706, 166, 25, "g") + C(698, 162, 4, "sf") + C(712, 162, 4, "sf") + C(705, 176, 6, "sf"), "Will it sink?", "You have to know", true) + P("M600 372L640 408L710 346", "l", 'style="stroke-width:9"') + W(400, 450, "Choose the picture before you film anything", small);
    },
    beats() {
      const s = [[0, .5, "Hook", "Boat tips over"], [.5, 2.5, "Plan", "Why cardboard?"], [2.5, 6, "Build", "Three things go wrong"], [6, 9, "Test", "On the real lake"], [9, 10, "End", "What I learned"]], X = m => 50 + m * 70;
      return s.map(([a, b, t, d], i) => R(X(a), 190, (b - a) * 70 - 4, 100, i % 2 ? "bf" : "f", 4) + (i ? W(X((a + b) / 2), 248, t, { w: 700, c: i % 2 ? "dt" : "t" }) : "")).join("") + W(50, 170, "Hook", { ...start, w: 700 }) + [[145, "Why cardboard?"], [345, "Three things go wrong"], [575, "On the real lake"]].map(([x, q]) => W(x + 10, 326, q, { ...small, s: 19 })).join("") + [0, 2, 4, 6, 8, 10].map(m => W(X(m), 380, m + " min", { ...small, c: "tb" }) + L(X(m), 344, X(m), 356, "b")).join("") + L(50, 344, 750, 344, "b") + T(boat(66, 120, .55) + boat(X(7.5), 160, .75)) + W(110, 118, "Show it first,", { ...start, s: 20 }) + W(X(7.5) + 60, 118, "then keep", { ...start, s: 20 }) + W(X(7.5) + 60, 144, "the promise", { ...start, s: 20 }) + W(400, 450, "The first 30 seconds promise something. Minute 6 delivers it.", { s: 21 });
    },
    shots() {
      const cam = (x, y, a, l) => `<g transform="translate(${x} ${y}) rotate(${a})"><path class="bf" d="M14 0L170 -56V56Z" opacity=".35"/><rect class="g" x="-24" y="-15" width="38" height="30" rx="5"/></g>` + W(x, y + 42, l, { s: 20 });
      return `<path class="f" d="M300 230Q290 60 520 50T760 240Q750 430 540 420T300 230Z"/>` + W(640, 100, "Lake", { c: "tb" }) + cam(130, 250, 0, "1") + cam(520, 440, -90, "") + W(562, 448, "2", { ...start, s: 20 }) + cam(700, 210, 170, "3") + T(`<path d="M430 250Q490 205 560 250Q490 295 430 250Z" fill="#e2364a"/>`) + C(486, 250, 11, "sf") + Lx(["1  Wide: the whole lake", "2  Low: water comes in", "3  Close: your face"], 30, 390, { ...start, s: 20, g: 32 }) + W(30, 60, "Three cameras, one try", { ...start, w: 700 });
    },
    keep() {
      const X = m => 100 + m * 64, Y = v => 420 - v * 3.5, d = [[0, 100], [.5, 72], [1.5, 62], [3, 54], [4.5, 47], [5.6, 44], [6.4, 53], [7.5, 50], [9, 42], [10, 22]].map(([a, b]) => [X(a), Y(b)]);
      return L(100, 420, 750, 420) + L(100, 420, 100, 50) + [50, 100].map(v => L(100, Y(v), 740, Y(v), "b") + W(90, Y(v) + 7, v + "%", { ...end, ...small })).join("") + [0, 2, 4, 6, 8, 10].map(m => W(X(m), 450, String(m), small)).join("") + W(420, 484, "Minutes into the video", { s: 20, c: "tb" }) + smooth(d, "l") + W(168, 110, "Some leave at once", { ...start, s: 20 }) + W(168, 136, "Normal", { ...start, ...small }) + T(boat(X(6.5), Y(53) - 30, .62)) + W(X(6.5), 130, "The boat hits the water", { w: 700, s: 20 }) + W(X(7), 336, "People come back to watch again", small);
    },
    video() {
      return grad("lake", "#8fd0ee", "#dff3f7") + `<path d="M0 220L120 120L250 210L380 100L540 210L660 130L800 220V300H0Z" fill="#6d9fb0"/><path d="M0 260H800V500H0Z" fill="#3f8fbf"/><path d="M0 300q40 -14 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V500H0Z" fill="#347aa8"/>` + fig(420, 330, 170, [-120, -140, 120, 140, -20, -8, 20, 8], "#1d2a44") + `<g transform="rotate(-5 420 330)">` + T(`<path d="M270 316H570L526 392H314Z" fill="#e2364a"/>`) + `</g><path d="M0 376q40 -14 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V500H0Z" fill="#2b6690"/><path d="M0 440H800V500H0Z" fill="#0f1734" opacity=".75"/><path d="M30 456H770" stroke="#fff" stroke-width="6" opacity=".4"/><path d="M30 456H560" stroke="#fff" stroke-width="6"/><path d="M34 470V492L52 481Z" fill="#fff"/>` + W(70, 488, "7:12 of 10:00", { ...start, s: 18, c: "wt" }) + W(770, 488, "It floats!", { ...end, s: 20, c: "wt", w: 700 });
    }
  };

  /* ================= Streamer: the first live evening. Red is the live sign. ================= */
  const streamer = {
    desk() {
      const lab = (x, y, x2, y2, s, d, a = "start") => L(x, y, x2, y2, "b") + W(x2 + (a === "start" ? 8 : -8), y2 + 2, s, { a, s: 21, w: 700 }) + W(x2 + (a === "start" ? 8 : -8), y2 + 27, d, { a, ...small, s: 19 });
      return P("M180 380H640M210 380V470M610 380V470", "l", 'style="stroke-width:7"') + R(310, 210, 220, 140, "s", 8) + L(420, 350, 420, 378) + R(326, 226, 188, 108, "f", 4) + R(400, 184, 40, 22, "g", 6) + P("M250 380V300L290 268", "l", 'style="stroke-width:6"') + R(278, 236, 26, 44, "g", 13) + P("M600 380V230", "l") + C(600, 210, 34, "bf") + T(R(350, 60, 140, 54, "r", 8)) + W(420, 96, "Live", { c: "wt", s: 26, w: 800 }) + lab(286, 240, 236, 170, "Microphone", "A fist from your mouth", "end") + lab(440, 192, 560, 130, "Camera", "At eye height") + lab(630, 220, 660, 250, "Light", "In front") + W(420, 440, "Sound first. People forgive a bad picture.", small);
    },
    screen() {
      return R(50, 30, 700, 394, "s", 8) + R(62, 42, 676, 370, "f", 4) + W(330, 220, "The game", { s: 30, w: 700 }) + W(330, 254, "Nothing covers the middle", small) + R(566, 54, 160, 226, "s", 6) + W(646, 86, "Chat", { w: 700 }) + [110, 140, 170, 200, 230].map((y, i) => R(580, y, [110, 80, 126, 60, 100][i], 12, "bf", 6)).join("") + R(74, 274, 180, 126, "s", 6) + C(164, 322, 22, "g") + P("M120 398Q120 354 164 354T208 398Z", "g") + W(268, 392, "You", { ...start, w: 700 }) + tag(74, 54, 100, 44, "Live") + R(434, 356, 292, 44, "s", 6) + W(580, 385, "Goal tonight: beat level 5", { s: 20 }) + W(400, 466, "Someone who just arrived understands it in five seconds", small);
    },
    evening() {
      const X = h => 60 + h * 226, s = [[0, .2, "f"], [.2, 1, "bf"], [1, 1.15, "f"], [1.15, 2, "bf"], [2, 2.15, "f"], [2.15, 2.8, "bf"], [2.8, 3, "f"]];
      return T(R(X(0), 150, 678, 12, "r", 6)) + W(X(0), 132, "Live", { ...start, c: "tr", w: 700 }) + s.map(([a, b, c]) => R(X(a), 180, (b - a) * 226 - 4, 100, c, 4)).join("") + [["Levels 1 and 2", .6], ["Levels 3 and 4", 1.57], ["Level 5", 2.47]].map(([q, h]) => W(X(h), 236, q, { c: "dt", s: 21 })).join("") + [["Say hello", .1, 60], ["Water, stretch", 1.07, 0], ["Answer chat", 2.07, 0], ["Say goodbye", 2.9, 0]].map(([q, h, dx]) => L(X(h), 284, X(h), 316, "b") + W(X(h) + dx, 342, q, { s: 20 })).join("") + ["19:00", "20:00", "21:00", "22:00"].map((q, i) => W(X(i), 400, q, { ...small, c: "tb" }) + L(X(i), 366, X(i), 378, "b")).join("") + L(X(0), 372, X(3), 372, "b") + W(400, 60, "One plan, taped next to the screen", { w: 700 });
    },
    viewers() {
      const X = q => 90 + q * 3.7, Y = v => 400 - v * 5.6, d = [[0, 2], [15, 9], [35, 15], [60, 12], [80, 20], [100, 22], [118, 21], [125, 46], [140, 34], [160, 40], [172, 38], [180, 14]].map(([a, b]) => [X(a), Y(b)]);
      return R(X(0), 420, X(180) - X(0), 14, "f", 7) + T(R(X(0), 420, X(180) - X(0), 14, "r", 7)) + W(X(0), 462, "Live", { ...start, c: "tr", w: 700 }) + W(X(180), 462, "3 hours", { ...end, ...small }) + L(90, 400, 760, 400) + [20, 40].map(v => L(90, Y(v), 756, Y(v), "b") + W(80, Y(v) + 7, String(v), { ...end, ...small })).join("") + smooth(d, "l") + W(90, 60, "People watching", { ...start, c: "tb", s: 20 }) + W(X(60), Y(12) + 40, "Break: a few leave", { s: 20 }) + W(X(118), 100, "A friend sends", { ...end, s: 20 }) + W(X(118), 126, "their viewers over", { ...end, s: 20 });
    },
    room() {
      return grad("night", "#1a1740", "#3b2a6b") + `<rect y="420" width="800" height="80" fill="#241d4d"/><path d="M40 60H190V180H40Z" fill="#0f1230"/><circle cx="150" cy="96" r="12" fill="#ffe9ae"/><path d="M60 180V130H80V180M96 180V146H124V180" fill="#2b2a63"/><path d="M620 0L520 420H800V0Z" fill="#7db8e6" opacity=".12"/>` + T(`<rect x="300" y="50" width="200" height="80" rx="14" fill="#e2364a"/>`) + W(400, 105, "Live", { c: "wt", s: 42, w: 800 }) + `<rect x="288" y="38" width="224" height="104" rx="22" fill="none" stroke="#e2364a" stroke-width="4" opacity=".5"/><path d="M330 400V250Q330 220 360 220H440Q470 220 470 250V400Z" fill="#4f46a5"/><circle cx="400" cy="230" r="42" fill="#f0c19a"/><path d="M356 226a44 44 0 0 1 88 0" fill="none" stroke="#0f1230" stroke-width="12"/><rect x="346" y="216" width="20" height="36" rx="8" fill="#0f1230"/><rect x="434" y="216" width="20" height="36" rx="8" fill="#0f1230"/><path d="M384 240q16 16 32 0" fill="none" stroke="#1d2a44" stroke-width="4" stroke-linecap="round"/><path d="M340 400Q340 284 400 284T460 400Z" fill="#7db8e6"/><rect x="120" y="392" width="560" height="22" rx="4" fill="#6b4a8f"/><rect x="500" y="280" width="160" height="104" rx="6" fill="#0f1230"/><rect x="510" y="290" width="140" height="84" fill="#7db8e6"/><path d="M580 384V394" stroke="#0f1230" stroke-width="12"/><path d="M220 392V320L262 296" fill="none" stroke="#0f1230" stroke-width="7"/><rect x="256" y="268" width="24" height="42" rx="12" fill="#0f1230"/>`;
    }
  };

  Object.assign(all, { accounting, legal, online, youtuber, streamer });
})();
