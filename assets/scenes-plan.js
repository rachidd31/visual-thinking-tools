// The Plan paths: architecture, product, business, cooking, travel and sport. See scenes.js for the class names and helpers.
(() => {
  const { n, P, L, R, C, W, T, box, arrow, fig, smooth, grad } = window.VT;
  const start = { a: "start" }, end = { a: "end" }, small = { s: 20, w: 500 };
  const Lx = (lines, x, y, o = {}) => lines.map((s, i) => W(x, y + i * (o.g || 27), s, o)).join("");
  const dim = (x1, y1, x2, y2, s, lx, ly) => arrow((x1 + x2) / 2, (y1 + y2) / 2, x1, y1, "b", 9) + arrow((x1 + x2) / 2, (y1 + y2) / 2, x2, y2, "b", 9) + W(lx, ly, s, { s: 20, c: "tb" });

  /* ================= Architecture: a tiny house. Red is the front door. ================= */
  const pine = (x, y, s, c = "#3f8a5a") => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -130L38 -62H20L52 -8H8V14H-8V-8H-52L-20 -62H-38Z" fill="${c}"/>`;
  const architecture = {
    site() {
      const tree = (x, y, r) => C(x, y, r, "f") + `<circle class="b" cx="${x}" cy="${y}" r="${r}"/>` + C(x, y, 4, "bf");
      return R(40, 30, 720, 54, "f", 0) + W(560, 65, "Street") + `<path class="b" d="M90 400A310 270 0 0 1 710 400" stroke-dasharray="10 10"/>` + [[90, 400, "Morning sun", 40, 454, "start"], [400, 130, "Noon sun, south", 436, 124, "start"], [710, 400, "Evening sun", 764, 454, "end"]].map(([x, y, q, a, b, c]) => C(x, y, 24, "bf") + W(a, b, q, { ...small, a: c })).join("") + R(270, 220, 260, 170, "s", 0) + W(400, 314, "House", { w: 700 }) + T(R(296, 211, 60, 18, "r", 2)) + P("M326 90V206", "l", 'stroke-dasharray="8 8"') + tree(200, 330, 38) + tree(226, 402, 24) + tree(600, 330, 32) + W(326, 65, "Path") + W(400, 454, "North", { s: 20, c: "tb" });
    },
    bubbles() {
      const b = (x, y, r, s, c = "s") => C(x, y, r, c) + W(x, y + 8, s, { w: 700, c: c === "r" ? "w" : c === "bf" ? "dt" : "t" }), j = (a, b, c, d, w) => P(`M${a} ${b}L${c} ${d}`, "l", `style="stroke-width:${w}"`);
      return j(400, 250, 400, 420, 12) + j(400, 250, 200, 170, 12) + j(400, 250, 610, 150, 12) + j(200, 170, 190, 360, 4) + j(610, 150, 640, 340, 4) + b(400, 240, 104, "Living", "bf") + b(200, 160, 74, "Kitchen") + b(610, 150, 78, "Bedroom") + b(640, 350, 54, "Bath") + b(190, 370, 58, "Store") + T(b(400, 424, 50, "Door", "r")) + W(764, 480, "Thick line: right next to it", { ...small, ...end, c: "tb" });
    },
    plan() {
      const wall = d => P(d, "l", 'style="stroke-width:11;stroke-linecap:square"');
      return R(100, 50, 600, 370, "f", 0) + wall("M330 420H100V50H700V420H410M480 50V170M480 250V290H560M640 290H700M480 290V420") + P("M330 420A80 80 0 0 1 410 340", "b") + T(P("M410 420V340", "k", 'style="stroke-width:11"')) + P("M480 170A80 80 0 0 0 400 250", "b") +
        R(116, 66, 56, 180, "s", 4) + C(144, 110, 15, "f") + C(144, 160, 15, "f") + `<circle class="b" cx="144" cy="110" r="15"/><circle class="b" cx="144" cy="160" r="15"/>` + C(280, 160, 44, "s") + [[280, 98], [280, 222], [218, 160], [342, 160]].map(([x, y]) => R(x - 15, y - 15, 30, 30, "s", 6)).join("") + R(116, 330, 160, 66, "s", 10) + L(196, 330, 196, 396) + R(560, 66, 124, 160, "s", 6) + R(570, 74, 48, 34, "f", 6) + R(626, 74, 48, 34, "f", 6) + L(560, 124, 684, 124) + R(580, 350, 104, 54, "s", 22) + R(500, 360, 44, 40, "s", 12) +
        W(196, 306, "Living") + W(236, 270, "Kitchen", { s: 20 }) + W(590, 262, "Bedroom") + W(590, 332, "Bath") + dim(100, 454, 700, 454, "6 m", 400, 486) + dim(66, 50, 66, 420, "3.7 m", 60, 34);
    },
    section() {
      return P("M40 400H760", "l", 'style="stroke-width:7"') + R(150, 400, 500, 26, "g", 0) + P("M148 169L560 70L690 210", "l", 'style="stroke-width:13"') + P("M160 256V244M160 186V172M640 400V160", "l", 'style="stroke-width:11"') + R(430, 236, 200, 12, "g", 0) + R(450, 206, 150, 28, "f", 10) + W(530, 194, "Guest bed", { s: 20 }) + P("M416 400L440 236", "l") + [0, 1, 2, 3, 4].map(i => L(419 + i * 4.2, 372 - i * 30, 440 + i * 4.2, 372 - i * 30)).join("") + T(R(153, 256, 14, 144, "r", 0)) + P("M160 186V244", "b", 'style="stroke-width:7"') + `<path d="M60 74L160 186L352 398H242L160 244Z" fill="#ffc94d" opacity=".4"/>` + C(56, 70, 24, "bf") + W(96, 60, "Low winter sun warms the floor", { ...small, ...start }) + P("M200 366Q260 330 300 260T520 130", "b", 'stroke-dasharray="10 8"') + P("M502 130L521 129L511 146", "b") + W(560, 330, "Warm air rises,", small) + W(560, 356, "cool air enters", small) + `<g>${window.VT.man(340, 296, 398, [-20, -10, 30, 60, -8, -4, 8, 4], "l")}</g>` + dim(720, 400, 720, 82, "4 m", 744, 250);
    },
    house() {
      return grad("eve", "#f7b58a", "#fdeccf") + `<path d="M0 330L140 190L250 300L390 160L560 320L680 220L800 320V500H0Z" fill="#c99bb0" opacity=".7"/><path d="M0 392Q400 350 800 392V500H0Z" fill="#7fb48a"/>` + pine(90, 410, 1.5) + pine(170, 420, 1.05, "#57a06f") + pine(706, 412, 1.6) + pine(640, 402, .9, "#57a06f") +
        `<path d="M240 410V212L560 150V410Z" fill="#fff"/><path d="M240 250H560M240 290H560M240 330H560M240 370H560" stroke="#e3e9f2" stroke-width="3"/><path d="M212 226L590 150V124L212 200Z" fill="#1d2a44"/><rect x="380" y="226" width="150" height="104" fill="#ffd98a"/><path d="M455 226V330M380 278H530" stroke="#1d2a44" stroke-width="6"/><rect x="380" y="226" width="150" height="104" fill="none" stroke="#1d2a44" stroke-width="6"/><path d="M350 460L376 410H270L240 460Z" fill="#efe1c4"/>` + T(`<rect x="272" y="258" width="78" height="152" fill="#e2364a"/>`) + `<circle cx="336" cy="338" r="5" fill="#fff"/><rect x="290" y="276" width="42" height="42" fill="#ffd98a"/><rect x="254" y="408" width="316" height="10" fill="#b98f6a"/>`;
    }
  };

  /* ================= Product: a desk lamp. Red is the shade. ================= */
  const lamp = (x, y, s = 1, red = true) => `<g transform="translate(${x} ${y}) scale(${s})">` + P("M-46 0H46", "l", 'style="stroke-width:14"') + P("M0 0L-44 -130L54 -224", "l", 'style="stroke-width:8"') + C(-44, -130, 10, "g") + P("M30 -240L74 -196L128 -196Q124 -272 60 -290Z", red ? "kf" : "bf") + "</g>";
  const product = {
    sketches() {
      const cell = (i, s, t) => R(40 + i * 246, 70, 228, 300, i === 2 ? "s" : "f") + s + W(154 + i * 246, 414, t, { w: 700 });
      return cell(0, P("M110 340H198M154 340V200", "l") + P("M104 200Q154 90 204 200Z", "s"), "Simple") + cell(1, P("M366 340H434M400 340V130H470", "l") + P("M440 130H500L516 176H424Z", "s"), "Reaches") + cell(2, T(lamp(626, 340, .84)), "Reaches and bends") + W(40, 40, "Draw three before you choose one", { ...small, ...start }) + W(154, 446, "Shines in your eyes", small) + W(400, 446, "Can't bend", small);
    },
    reach() {
      return P("M60 440H740M120 300H640M150 300V440M610 300V440", "l", 'style="stroke-width:6"') + `<path d="M356 128L250 300H520L402 128Z" fill="#ffc94d" opacity=".35"/>` + P("M520 294H590", "l", 'style="stroke-width:10"') + P("M555 294L590 196L410 96", "l", 'style="stroke-width:7"') + C(590, 196, 9, "g") + T(P("M352 134Q352 76 412 74L432 104L404 134Z", "kf")) + R(290, 288, 130, 10, "bf", 2) + C(204, 144, 30, "f") + `<circle class="l" cx="204" cy="144" r="30"/>` + P("M204 174V330L300 340V440M204 210L262 262L310 280", "l") + P("M160 340H250M206 340V440", "l") +
        P("M232 148L340 280", "b", 'stroke-dasharray="7 7"') + dim(460, 290, 460, 112, "45 cm", 500, 210) + W(560, 60, "Light on the page, not in the eyes", small);
    },
    exploded() {
      const lab = (x, y, x2, y2, s) => L(x, y, x2, y2) + W(x2 + 10, y2 + 7, s, start);
      return `<path class="b" d="M230 30V480" stroke-dasharray="6 8"/>` + T(P("M150 130Q160 40 230 40T310 130Z", "kf")) + C(230, 168, 24, "s") + P("M218 190H242V210H218Z", "g") + R(196, 230, 68, 18, "bf", 4) + P("M230 268V336", "l", 'style="stroke-width:12"') + C(230, 362, 15, "s") + C(230, 362, 5, "g") + P("M230 386V426", "l", 'style="stroke-width:12"') + `<ellipse class="g" cx="230" cy="458" rx="86" ry="18"/>` +
        lab(312, 100, 440, 80, "Shade, folded steel") + lab(256, 168, 440, 150, "LED bulb, 5 watts") + lab(266, 239, 440, 220, "Ring that holds the bulb") + lab(240, 304, 440, 290, "Arm, bent tube") + lab(248, 362, 440, 360, "Hinge, turns by hand") + lab(318, 456, 440, 430, "Heavy base, so it can't tip");
    },
    drawing() {
      return `<g transform="translate(40 0)">` + P("M120 420H280M200 420V230L330 130", "l") + C(200, 230, 9, "s") + P("M306 118L352 164H412Q408 96 344 82Z", "s") + T(P("M306 118L352 164H412Q408 96 344 82Z", "k")) + dim(120, 452, 280, 452, "16 cm", 200, 484) + dim(80, 420, 80, 82, "45 cm", 72, 60) + P("M100 82H330M352 176V206M412 176V206", "b") + dim(306, 196, 412, 196, "12 cm", 360, 226) + "</g>" + W(260, 40, "Side", { w: 700 }) + `<circle class="s" cx="620" cy="250" r="96"/>` + T(`<circle class="k" cx="620" cy="250" r="66"/>`) + `<path class="b" d="M620 130V370M500 250H740" stroke-dasharray="14 5 3 5"/>` + W(620, 40, "Top", { w: 700 }) + dim(524, 396, 716, 396, "16 cm", 620, 428) + W(620, 484, "Every size the workshop needs", small);
    },
    desk() {
      return grad("room", "#26335f", "#3c4c86") + `<path d="M470 190L250 420H760L560 190Z" fill="#ffe9b0" opacity=".32"/><rect x="0" y="416" width="800" height="84" fill="#a9714b"/><path d="M0 416H800" stroke="#8a5836" stroke-width="6"/><path d="M236 418H700Q470 446 236 418Z" fill="#ffd98a" opacity=".45"/><path d="M370 404L490 392L610 404V414L490 402L370 414Z" fill="#fff"/><path d="M490 392V402" stroke="#c9d3e6" stroke-width="3"/><rect x="60" y="80" width="150" height="190" rx="6" fill="#16204a"/><circle cx="160" cy="130" r="18" fill="#ffe9ae"/><path d="M135 80V270M60 175H210" stroke="#51619c" stroke-width="6"/><rect x="660" y="362" width="44" height="52" rx="6" fill="#7db8e6"/><path d="M704 374q22 0 20 16t-22 14" fill="none" stroke="#7db8e6" stroke-width="7"/><path d="M220 412H330" stroke="#0f1734" stroke-width="18" stroke-linecap="round"/><path d="M276 408L230 250L440 148" fill="none" stroke="#0f1734" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><circle cx="230" cy="250" r="13" fill="#0f1734"/><circle cx="512" cy="190" r="24" fill="#fff3cf"/>` + T(`<path d="M424 128L454 190H572Q566 96 470 84Z" fill="#e2364a"/>`);
    }
  };

  /* ================= Business: a bakery. Red is the customer. ================= */
  const loaf = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 18Q-52 -22 -18 -24H22Q52 -22 40 18Z" fill="#d9944e"/><path d="M-18 -18l8 20M4 -20l8 20M24 -18l6 18" stroke="#fbe0b8" stroke-width="5" stroke-linecap="round"/></g>`;
  const business = {
    canvas() {
      const c = (x, y, w, h, t, l, red) => R(x, y, w, h, red ? "r" : "s", 4) + W(x + 12, y + 30, t, { ...start, s: 20, w: 700, c: red ? "wt" : "t" }) + l.map((q, i) => W(x + 12, y + 60 + i * 27, q, { ...start, s: 18, w: 500, c: red ? "wt" : "t" })).join("");
      return c(30, 30, 146, 280, "Partners", ["Flour mill", "Farm eggs"]) + c(180, 30, 146, 138, "Work", ["Bake at 4 am", "Sell"]) + c(180, 172, 146, 138, "Things", ["Oven", "Two bakers"]) + c(330, 30, 146, 280, "Promise", ["Warm bread", "before work"]) + c(480, 30, 146, 138, "Friendship", ["We know", "your name"]) + c(480, 172, 146, 138, "Reach", ["Corner shop", "Smell!"]) + T(c(630, 30, 142, 280, "Customers", ["People who", "walk past", "to the train"], true)) + c(30, 314, 369, 150, "Money out", ["Rent and wages, $200 a day", "Flour and power, $1 a loaf"]) + c(403, 314, 369, 150, "Money in", ["Bread, $5 a loaf"]);
    },
    journey() {
      const s = ["Walks past", "Smells bread", "Waits in line", "Buys a loaf", "Eats on train", "Comes back"], y = [250, 130, 330, 190, 110, 80], X = i => 90 + i * 124;
      return [["Happy", 90], ["Fine", 220], ["Unhappy", 350]].map(([q, v]) => L(40, v, 760, v, "b") + W(40, v - 10, q, { ...start, s: 18, c: "tb", w: 500 })).join("") + T(smooth(s.map((_, i) => [X(i), y[i]]), "k")) + s.map((q, i) => C(X(i), y[i], 11, "g") + Lx(q.split(/ (?=\S+$)/), X(i), 420, { s: 20 })).join("") + R(268, 352, 140, 38, "f", 6) + W(338, 378, "Fix this first", { s: 19, w: 700 });
    },
    breakeven() {
      const X = q => 110 + q * 6.2, Y = d => 420 - d * .72;
      return P(`M${X(50)} ${Y(250)}L${X(100)} ${Y(500)}V${Y(300)}Z`, "f") + L(110, 420, 750, 420) + L(110, 420, 110, 40) + P(`M${X(0)} ${Y(200)}L${X(100)} ${Y(300)}`, "l", 'style="stroke-width:5"') + T(P(`M${X(0)} ${Y(0)}L${X(100)} ${Y(500)}`, "k")) + `<path class="b" d="M${X(50)} ${Y(250)}V420" stroke-dasharray="8 8"/>` + C(X(50), Y(250), 11, "g") + [0, 25, 50, 75, 100].map(q => W(X(q), 450, String(q), { s: 20, w: q === 50 ? 800 : 500 })).join("") + [100, 300, 500].map(d => W(98, Y(d) + 7, "$" + d, { ...end, ...small })).join("") + W(430, 484, "Loaves sold in a day", { s: 20, c: "tb" }) + W(X(68), Y(422), "From customers", { ...end, c: "tr", w: 700 }) + W(X(18), Y(250), "Our costs", { w: 700 }) + W(X(86), Y(322), "Profit", { w: 700 }) + W(X(52), Y(60), "50 loaves pays for the day", { ...start, s: 20 });
    },
    plan() {
      const X = w => 220 + w * 67, rows = [["Rent the shop", 0, 1.6], ["Buy the oven", 1, 2], ["Test recipes", 1, 4], ["Paint and shelves", 3, 2.4], ["Hire a baker", 4, 2], ["Tell the street", 5, 2], ["First customer", 7, 1]];
      return Array.from({ length: 8 }, (_, i) => W(X(i) + 33, 48, String(i + 1), { s: 20 }) + L(X(i), 62, X(i), 470, "b")).join("") + L(X(8), 62, X(8), 470, "b") + W(204, 48, "Week", { ...end, s: 20, c: "tb" }) + rows.map(([s, a, d], i) => { const y = 76 + i * 56, last = i === 6, b = R(X(a) + 3, y, d * 67 - 6, 38, last ? "r" : "bf", 6); return W(204, y + 26, s, { ...end, s: 21, w: last ? 700 : 500 }) + (last ? T(b) : b); }).join("");
    },
    shop() {
      return grad("dawn", "#f9c79b", "#fdf0d9") + `<rect x="90" y="60" width="470" height="370" fill="#7a4a5a"/><rect x="130" y="196" width="270" height="170" fill="#ffe6a8"/><path d="M130 300H400" stroke="#a9714b" stroke-width="8"/><path d="M130 366H400" stroke="#a9714b" stroke-width="10"/>${[180, 265, 350].map(x => loaf(x, 278, .9)).join("")}${[180, 265, 350].map(x => loaf(x, 342, .9)).join("")}<rect x="430" y="196" width="96" height="234" fill="#ffe6a8"/><rect x="430" y="196" width="96" height="234" fill="none" stroke="#5a3342" stroke-width="9"/><circle cx="512" cy="320" r="6" fill="#5a3342"/>` + Array.from({ length: 10 }, (_, i) => `<path d="M${100 + i * 45} 140H${145 + i * 45}V176A22.5 20 0 0 1 ${100 + i * 45} 176Z" fill="${i % 2 ? "#fff" : "#7db8e6"}"/>`).join("") + `<text x="325" y="116" text-anchor="middle" fill="#fff" style="font-size:42px;font-weight:800">Warm bread</text><path d="M0 430H800V500H0Z" fill="#cdb79c"/>` + fig(660, 470, 170, [-12, -6, 12, 6, -8, -3, 8, 3], "#46527c") + fig(746, 472, 184, [-40, -110, 12, 6, -8, -3, 8, 3], "#46527c") + T(`<g>${fig(576, 470, 176, [-14, -6, -50, -88, -9, -4, 9, 4], "#e2364a")}</g>`) + loaf(516, 384, .8);
    }
  };

  /* ================= Cooking: pizza. Red is the tomato sauce. ================= */
  const leaf = (x, y, a, s = 1) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${a}) scale(${s})"><path d="M0 -26Q22 -4 0 26Q-22 -4 0 -26Z" fill="#4f9a55"/><path d="M0 -20V22" stroke="#9fd0a0" stroke-width="2.5"/></g>`;
  const tomato = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">` + C(0, 0, 34, "kf") + `<path d="M0 -26l-16 -10l12 0l4 -12l4 12l12 0Z" fill="#4f9a55"/></g>`;
  const cooking = {
    ingredients() {
      const c = (i, s, a, b) => { const x = 40 + (i % 4) * 184, y = 30 + (i / 4 | 0) * 228; return R(x, y, 168, 136, i === 4 ? "s" : "f") + `<g transform="translate(${x + 84} ${y + 68})">${s}</g>` + W(x + 84, y + 166, a, { w: 700 }) + W(x + 84, y + 192, b, small); };
      return c(0, P("M-34 46L-28 -30H28L34 46Z", "s") + P("M-28 -30L-20 -46H20L28 -30", "s") + W(0, 20, "00", { s: 24 }), "Flour", "500 g") + c(1, P("M-24 -44H24L18 46H-18Z", "s") + P("M-22 -8H22L18 44H-18Z", "bf"), "Water", "325 ml") + c(2, P("M-26 -34H26V34H-26Z", "s") + W(0, 8, "Yeast", { s: 17 }), "Yeast", "1 teaspoon") + c(3, P("M-20 -20H20L26 44H-26ZM-20 -20Q0 -50 20 -20", "s") + [-8, 0, 8].map(x => C(x, -30, 2.5, "g")).join(""), "Salt", "2 teaspoons") + c(4, T(tomato(-20, 8, 1) + tomato(34, 16, .78)), "Tomatoes", "400 g") + c(5, C(0, 0, 40, "s") + P("M-24 -12Q0 -28 24 -12", "b"), "Mozzarella", "250 g") + c(6, leaf(-16, 4, -30, 1.3) + leaf(18, 0, 28, 1.3), "Basil", "A handful") + c(7, P("M-12 -46H12V-26Q24 -16 24 4V46H-24V4Q-24 -16 -12 -26Z", "s") + R(-21, 8, 42, 34, "bf", 0), "Olive oil", "2 spoons");
    },
    flow() {
      const b = (x, y, s, w = 122) => box(x, y, w, 54, s, "s", { s: 21 });
      return W(40, 40, "Dough", { ...start, c: "tb" }) + b(40, 56, "Mix") + arrow(162, 83, 198, 83) + b(202, 56, "Knead") + arrow(324, 83, 360, 83) + b(364, 56, "Rise") + W(40, 200, "Sauce", { ...start, c: "tr", w: 700 }) + T(box(40, 216, 122, 54, "Crush", "r", { s: 21 }) + L(162, 243, 198, 243, "k") + box(202, 216, 122, 54, "Simmer", "r", { s: 21 })) + W(40, 360, "Toppings", { ...start, c: "tb" }) + b(40, 376, "Tear") + P("M486 83H540V216M162 403H540V276", "l") + P("M534 204L540 218L546 204M534 288L540 274L546 288", "l") + P("M324 243H470", "k") + P("M456 232L472 243L456 254", "k") + box(476, 218, 128, 54, "Build", "g") + arrow(604, 245, 632, 245) + box(636, 218, 124, 54, "Bake", "g") + W(698, 306, "10 min, very hot", { ...small }) + W(540, 440, "Nothing joins until all three are ready", small);
    },
    clock() {
      const X = m => 170 + m * 4.7, row = (y, s, bars) => W(154, y + 31, s, { ...end, w: 700 }) + bars.map(([a, b, t, c]) => R(X(a) + 1, y, (b - a) * 4.7 - 2, 46, c, 5) + (t ? W((X(a) + X(b)) / 2, y + 30, t, { s: 19, c: c === "f" ? "t" : c === "bf" ? "dt" : c === "g" ? "w" : "wt" }) : "")).join("");
      return [["17:00", 0], ["17:30", 30], ["18:00", 60], ["18:30", 90], ["19:00", 120]].map(([s, m]) => W(X(m), 60, s, { s: 20 }) + L(X(m), 76, X(m), 420, "b")).join("") + row(96, "Dough", [[0, 20, "Knead", "bf"], [20, 90, "Rise, no work", "f"]]) + T(row(176, "Sauce", [[50, 85, "Simmer", "r"]])) + row(256, "Oven", [[60, 105, "Heat up", "f"], [105, 115, "", "g"]]) + W(X(110), 326, "Bake", { s: 20 }) + row(336, "Hands", [[90, 105, "Build", "bf"]]) + C(X(120), 440, 9, "g") + W(X(120) - 20, 447, "Friends arrive. Plan backwards from here.", { ...end, w: 500 });
    },
    layers() {
      const disc = (y, rx, c, x = "") => `<ellipse class="${c}" cx="280" cy="${y}" rx="${rx}" ry="${rx * .27}" ${x}/>`, lab = (y, a, b) => L(490, y, 556, y) + W(566, y + 2, a, { ...start, w: 700 }) + W(566, y + 28, b, { ...start, ...small });
      return `<path class="b" d="M280 60V440" stroke-dasharray="6 8"/>` + disc(410, 196, "f") + disc(398, 196, "s") + T(disc(296, 172, "kf")) + [[200, 190], [280, 176], [360, 192], [236, 214], [326, 216]].map(([x, y]) => `<ellipse class="s" cx="${x}" cy="${y}" rx="34" ry="11"/>`).join("") + leaf(220, 84, 60) + leaf(290, 72, 100) + leaf(350, 92, 40) + lab(84, "Basil", "After the oven") + lab(196, "Mozzarella", "Torn, not too much") + lab(296, "Sauce", "Thin, not to the edge") + lab(400, "Dough", "Thick rim, thin middle");
    },
    pizza() {
      return `<rect width="800" height="500" fill="#3b5b57"/><path d="M0 125H800M0 250H800M0 375H800" stroke="#33504c" stroke-width="5"/><circle cx="410" cy="262" r="216" fill="#2c4643" opacity=".5"/><circle cx="400" cy="250" r="216" fill="#c98b4e"/><circle cx="400" cy="250" r="206" fill="#eab571"/>` + Array.from({ length: 18 }, (_, i) => `<circle cx="${n(400 + 194 * Math.cos(i * 1.7))}" cy="${n(250 + 194 * Math.sin(i * 1.7))}" r="${4 + i % 4 * 2}" fill="#a8683a" opacity=".7"/>`).join("") + T(`<circle cx="400" cy="250" r="174" fill="#d9363c"/>`) + [[330, 180, 40], [450, 160, 34], [500, 270, 42], [400, 270, 36], [300, 290, 36], [410, 370, 40], [330, 372, 20], [488, 356, 22]].map(([x, y, r]) => `<path d="M${x - r} ${y}q${r * .1} ${-r} ${r} ${-r * .9}t${r} ${r}q-4 ${r * .8} ${-r} ${r * .8}t${-r} ${-r * .9}Z" fill="#fff6e3"/>`).join("") + [[380, 200, 30], [460, 220, -50], [350, 330, 70], [450, 320, 10], [290, 230, -20]].map(([x, y, a]) => leaf(x, y, a, 1.3)).join("") + `<path d="M400 250L590 150M400 250L584 366" stroke="#8a4a2a" stroke-width="5"/>` + leaf(90, 90, 40, 1.8) + leaf(140, 130, 100, 1.5) + `<circle cx="710" cy="410" r="44" fill="#d9363c"/><path d="M710 382l-18 -10l14 -1l4 -13l4 13l14 1Z" fill="#4f9a55"/>`;
    }
  };

  /* ================= Travel: a day in Kyoto. Red is the route. Places sit at their true map positions. ================= */
  const spot = { station: [330, 330], inari: [387, 424], temple: [437, 285], market: [355, 234], gold: [197, 61] };
  const torii = (x, y, s, c = "#e2364a") => `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s)})"><path d="M-70 -120Q0 -106 70 -120V-104Q0 -90 -70 -104ZM-58 -84H58V-72H-58ZM-46 -100H-32V0H-46ZM32 -100H46V0H32Z" fill="${c}"/><path d="M-74 -126Q0 -112 74 -126V-117Q0 -103 -74 -117Z" fill="#1d2a44"/></g>`;
  const travel = {
    choose() {
      const d = (x, y, s, red) => { const q = C(x, y, 12, red ? "kf" : "bf"); return q + W(x, y + 36, s, { s: 20, w: red ? 700 : 500 }); };
      return R(402, 40, 340, 206, "f", 0) + L(400, 40, 400, 450) + L(60, 248, 742, 248) + W(400, 30, "Really want to see", { s: 20 }) + W(400, 478, "Could skip", { s: 20 }) + W(60, 236, "Far", { ...start, s: 20 }) + W(742, 236, "Close together", { ...end, s: 20 }) + T(d(510, 90, "Red gates", 1) + d(650, 80, "Hill temple", 1) + d(590, 170, "Food market", 1)) + d(190, 100, "Golden temple") + d(250, 330, "Monkey park") + d(120, 390, "Film studio") + d(560, 340, "Station tower") + d(660, 400, "Shopping mall");
    },
    map() {
      const { station: s, inari: i, temple: t, market: m, gold: g } = spot, p = ([x, y], name, k, a = "start", dx = 24, dy = 7) => C(x, y, k ? 17 : 11, k ? "g" : "bf") + (k ? W(x, y + 7, k, { c: "w", s: 20, w: 700 }) : "") + W(x + dx, y + dy, name, { a, s: 21, w: k ? 700 : 500 });
      return P("M384 0C376 90 400 170 384 250S372 330 340 420L300 500M20 60C80 160 130 300 180 420L230 500", "b", 'style="stroke-width:14;opacity:.45"') + W(400, 40, "Kamo river", { ...start, s: 20, c: "tb", w: 500 }) + P("M560 0Q500 120 480 240T520 500H800V0Z", "f") + W(700, 120, "Hills", { c: "tb", s: 20, w: 500 }) + T(P(`M${s}L${i}L${t}L${m}L${s}`.replace(/,/g, " "), "k", 'style="stroke-width:7"')) + p(s, "Station", "1", "end", -26) + p(i, "Red gates", "2") + p(t, "Hill temple", "3") + p(m, "Market", "4", "end", -26) + p(g, "Golden temple", "", "end", -20) + W(g[0] - 20, g[1] + 34, "Too far today", { ...end, s: 19, w: 500, c: "tb" }) + P("M740 470V420M730 434L740 418L750 434", "l") + W(740, 406, "N", { s: 20 }) + L(50, 470, 140, 470) + L(50, 462, 50, 478) + L(140, 462, 140, 478) + W(95, 456, "2 km", { s: 20 });
    },
    day() {
      const Y = h => 40 + (h - 7) * 34.5, ev = [[7.5, 10, "Red gates", "Early, before the crowds"], [10.5, 13, "Hill temple", "Walk up through old streets"], [13.5, 15.3, "Food market", "Lunch, standing up"], [16, 18, "River walk", "Nothing planned. Rest."]];
      return [7, 9, 11, 13, 15, 17, 19].map(h => W(110, Y(h) + 7, `${h}:00`, { ...end, s: 20, w: 500 })).join("") + T(L(150, Y(7), 150, Y(19), "k")) + ev.map(([a, b, s, d], i) => R(190, Y(a), 400, (b - a) * 34.5, i === 3 ? "s" : i % 2 ? "f" : "bf", 6) + W(210, Y((a + b) / 2) - 3, s, { ...start, w: 700, c: i % 2 ? "t" : "dt" }) + W(210, Y((a + b) / 2) + 21, d, { ...start, s: 19, w: 500, c: i % 2 ? "t" : "dt" }) + C(150, Y(a), 9, "g")).join("") + [[10.25, "Train"], [13.25, "Bus"], [15.65, "Walk"]].map(([h, s]) => W(610, Y(h) + 6, s, { ...start, s: 20, c: "tb" })).join("");
    },
    budget() {
      const it = [["Train and bus", 11, "bf"], ["Lunch", 15, "f"], ["Temple ticket", 4, "bf"], ["Dinner", 25, "f"], ["Surprises", 15, "s"]], k = 9.6; let x = 56;
      return W(56, 80, "$70 for the day", { ...start, s: 38, w: 800 }) + it.map(([s, v, c], i) => { const w = v * k, q = R(x, 130, w - 4, 120, c, 4) + W(x + w / 2 - 2, 200, "$" + v, { w: 800, s: 26, c: c === "bf" ? "dt" : "t" }) + L(x + w / 2, 250, x + w / 2, 290 + (i % 2) * 60) + W(x + w / 2, 316 + (i % 2) * 60, s, { s: 20 }); x += w; return q; }).join("") + T(P("M56 270H158", "k") + W(107, 0, "", {})) + W(56, 452, "The route itself costs $11. The red gates are free.", { ...start, w: 500, s: 21 });
    },
    gates() {
      const g = [.3, .4, .54, .74, 1.05, 1.55, 2.4].map((s, i) => [400 + 30 * Math.sin(i * .9) * (1 - i / 7), 250 + s * 92, s * 1.5, ["#8f2436", "#a22a3a", "#b52e40", "#c63144", "#d53447", "#e2364a", "#e2364a"][i]]);
      return grad("wood", "#1f4a3f", "#6fae7c") + Array.from({ length: 16 }, (_, i) => `<rect x="${(i * 53 + 10) % 800}" y="0" width="${14 + i % 3 * 8}" height="${330 + i % 4 * 14}" fill="#173a33" opacity="${.35 + i % 3 * .15}"/>`).join("") + `<path d="M0 330Q400 230 800 330V500H0Z" fill="#3f7f58"/><path d="M384 268H416L640 500H160Z" fill="#cbb89a"/>` + g.slice(0, 5).map(q => torii(...q)).join("") + T(torii(...g[5])) + fig(400, 420, 108, [-14, -6, 14, 6, -12, -6, 14, 2], "#1d2a44") + torii(...g[6]);
    }
  };

  /* ================= Sport: one soccer goal. Red is the ball. ================= */
  // Attack goes to the right. Ours are dark, theirs are open circles.
  const field = () => R(30, 30, 740, 440, "s", 0) + L(400, 30, 400, 470, "b") + `<circle class="b" cx="400" cy="250" r="62"/><path class="b" d="M30 130H140V370H30M770 130H660V370H770M30 190H70V310H30M770 190H730V310H770"/>` + R(770, 210, 14, 80, "f", 0) + R(16, 210, 14, 80, "f", 0);
  const us = (x, y, s) => C(x, y, 17, "g") + (s ? W(x, y + 7, s, { c: "w", s: 19, w: 700 }) : ""), them = (x, y) => C(x, y, 16, "s"), ball = (x, y, r = 11) => C(x, y, r, "kf");
  const sport = {
    shape() {
      return field() + [[60, 250, "1"], [190, 90, "3"], [170, 190, "4"], [170, 310, "5"], [190, 410, "2"], [330, 150, "8"], [290, 250, "6"], [330, 350, "10"], [520, 100, "11"], [560, 250, "9"], [520, 400, "7"]].map(q => us(...q)).join("") + P("M190 90L170 190V310L190 410M330 150L290 250L330 350M520 100L560 250L520 400", "b", 'stroke-dasharray="6 8"') + T(ball(318, 272)) + W(180, 20, "4 behind", { s: 19 }) + W(330, 20, "3 in the middle", { s: 19 }) + W(540, 20, "3 in front", { s: 19 });
    },
    play() {
      return field() + them(520, 200) + them(600, 150) + them(610, 280) + them(560, 370) + them(748, 250) + T(P("M300 330L470 392", "k") + P("M456 378L472 393L452 398", "k") + P("M494 392Q600 420 640 262", "k") + P("M628 276L641 258L650 280", "k") + P("M654 236L764 226", "k") + P("M750 216L767 226L752 238", "k") + ball(300, 312)) + us(280, 320, "6") + us(486, 400, "7") + us(520, 262, "9") + us(420, 130, "11") + P("M540 262Q600 214 636 244", "l", 'stroke-dasharray="9 9"') + P("M622 226L638 246L614 248", "l") + P("M440 126L560 84", "l", 'stroke-dasharray="9 9"') + P("M546 80L563 83L552 97", "l") + R(40, 404, 218, 60, "s", 6) + L(56, 422, 100, 422, "k") + W(112, 429, "The ball", { ...start, s: 19 }) + P("M56 448H100", "l", 'stroke-dasharray="9 9"') + W(112, 454, "A run", { ...start, s: 19 });
    },
    network() {
      const p = { 1: [80, 250, 14], 4: [210, 160, 22], 5: [210, 340, 22], 6: [340, 250, 36], 8: [440, 130, 24], 10: [450, 340, 26], 7: [600, 400, 26], 9: [660, 240, 20], 11: [600, 90, 16] }, e = [[1, 4, 4], [1, 5, 5], [4, 6, 12], [5, 6, 14], [6, 8, 9], [6, 10, 12], [6, 7, 8], [10, 7, 13], [8, 11, 5], [7, 9, 10], [8, 9, 3], [4, 8, 4]];
      return e.map(([a, b, w]) => P(`M${p[a][0]} ${p[a][1]}L${p[b][0]} ${p[b][1]}`, "b", `style="stroke-width:${w}"`)).join("") + T([[5, 6], [6, 7], [7, 9]].map(([a, b]) => P(`M${p[a][0]} ${p[a][1]}L${p[b][0]} ${p[b][1]}`, "k")).join("")) + Object.entries(p).map(([k, [x, y, r]]) => C(x, y, r, "g") + W(x, y + 7, k, { c: "w", s: 20, w: 700 })).join("") + W(40, 480, "Bigger circle or thicker line: more passes", { ...start, s: 20, w: 500 }) + W(40, 50, "Almost everything goes through number 6", { ...start, w: 700 });
    },
    move(t = 0) {
      const at = (k) => { for (let i = 1; i < k.length; i++) if (t <= k[i][0]) { const [a, x, y] = k[i - 1], [b, u, v] = k[i], q = (t - a) / (b - a); return [x + (u - x) * q, y + (v - y) * q]; } return k[k.length - 1].slice(1); };
      const b = [[0, 302, 312], [.12, 302, 312], [.32, 506, 392], [.5, 580, 402], [.7, 652, 250], [.76, 656, 248], [.9, 776, 232], [1, 776, 232]], trail = b.filter(q => q[0] < t).map(q => q.slice(1)).concat([at(b)]);
      return field() + [[[0, 520, 200], [.6, 600, 210], [1, 620, 210]], [[0, 600, 150], [1, 650, 170]], [[0, 610, 280], [.5, 580, 340], [1, 620, 330]], [[0, 560, 370], [.4, 548, 384], [1, 580, 390]], [[0, 748, 250], [.7, 744, 268], [.9, 740, 262], [1, 740, 262]]].map(k => them(...at(k))).join("") + [["6", [0, 280, 320], [1, 330, 320]], ["7", [0, 440, 400], [.32, 490, 400], [.5, 564, 408], [1, 590, 400]], ["9", [0, 500, 262], [.45, 540, 230], [.7, 634, 252], [1, 660, 250]], ["11", [0, 420, 130], [1, 640, 90]]].map(([s, ...k]) => us(...at(k), s)).join("") + T(ball(...at(b), 12) + P("M" + trail.map(q => n(q[0]) + " " + n(q[1])).join("L"), "k", 'style="stroke-width:3;opacity:.6"')) + (t >= .9 ? W(400, 120, "Goal!", { s: 72, w: 800 }) : "");
    },
    goal() {
      return grad("lights", "#16245a", "#5a78c4") + [90, 710].map(x => `<path d="M${x} 60L${x - 130} 330H${x + 130}Z" fill="#fff" opacity=".1"/><rect x="${x - 34}" y="36" width="68" height="30" rx="5" fill="#fff"/><path d="M${x} 66V290" stroke="#0f1734" stroke-width="7"/>`).join("") + `<path d="M0 230H800V330H0Z" fill="#1b2750"/>` + Array.from({ length: 84 }, (_, i) => `<circle cx="${(i % 28) * 29 + (i / 28 | 0) * 12}" cy="${246 + (i / 28 | 0) * 26}" r="9" fill="${["#7db8e6", "#dfe9f6", "#8f9fd0", "#4a5c9c"][i * 7 % 4]}"/>`).join("") + `<path d="M0 326H800V500H0Z" fill="#3f9a5a"/><path d="M0 356H800M0 420H800" stroke="#4fae6a" stroke-width="16"/><g stroke="#fff" fill="none"><path d="${Array.from({ length: 13 }, (_, i) => `M${430 + i * 25} 130V350`).join("")}${Array.from({ length: 9 }, (_, i) => `M430 ${142 + i * 25}H730`).join("")}" stroke-width="1.5" opacity=".7"/><path d="M424 360V124H736V360" stroke-width="10" stroke-linejoin="round"/></g>` + fig(570, 384, 150, [130, 120, 112, 122, -70, -30, 20, 10], "#ffc94d", 40) + fig(170, 470, 210, [-60, -90, 70, 100, -30, -60, 60, 64], "#0f1734", 14) + T(`<circle cx="690" cy="166" r="24" fill="#e2364a"/>`) + `<path d="M664 184Q480 300 270 440" fill="none" stroke="#e2364a" stroke-width="5" stroke-dasharray="3 15" stroke-linecap="round"/>`;
    }
  };

  Object.assign(window.VT.all, { architecture, product, business, cooking, travel, sport });
  Object.assign(window.VT.moving, { sport: { move: 5000 } });
})();
