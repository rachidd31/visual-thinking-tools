// The Body paths: boxing, jiu-jitsu, MMA, eating well, losing weight and looking good. See scenes.js for the class names and helpers.
(() => {
  const { n, P, L, R, C, W, T, box, arrow, fig, smooth, grad, all, moving } = window.VT;
  const start = { a: "start" }, end = { a: "end" }, small = { s: 20, w: 500 };
  const Lx = (lines, x, y, o = {}) => lines.map((s, i) => W(x, y + i * (o.g || 27), s, o)).join("");
  const RED = "#e2364a";

  /* ================= Boxing: the jab and the cross. Red is the right glove. ================= */
  // A boxer who faces right. jab and cross go from 0 (guard) to 1 (arm straight). "ink" is a class name or a color.
  const boxer = (x, y, h, jab = 0, cross = 0, ink = "l", glove = "bf", flip = 1, right = "kf") => {
    const q = h / 7.8, pt = (o, l, a) => [o[0] + flip * l * Math.sin(a * Math.PI / 180), o[1] + l * Math.cos(a * Math.PI / 180)];
    const hip = [x, y - 3.4 * q], lean = 8 + 10 * cross, sh = [x + flip * q * lean / 14, y - 6 * q], mix = (a, b, t) => a + (b - a) * t;
    const arm = (o, k, g) => { const e = pt(o, 1.5 * q, mix(28, 92, k)); return [o, e, pt(e, 1.45 * q, mix(g, 92, k))]; };
    const l = arm([sh[0] + flip * .3 * q, sh[1]], jab, 152), r = arm([sh[0] - flip * .25 * q, sh[1] + .15 * q], cross, 164);
    const f = pt(hip, 1.8 * q, 34), b = pt(hip, 1.8 * q, -14), legs = [[hip, f, pt(f, 1.9 * q, -4)], [hip, b, pt(b, 1.85 * q, -34 + cross * 12)]];
    const line = (p, w = .62) => { const d = "M" + p.map(z => n(z[0]) + " " + n(z[1])).join("L"); return ink[0] === "#" ? `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${n(q * w)}" stroke-linecap="round" stroke-linejoin="round"/>` : P(d, "l", `style="stroke-width:${n(q * w)}"`); };
    const dot = (p, s, c) => c[0] === "#" ? `<circle cx="${n(p[0])}" cy="${n(p[1])}" r="${n(s)}" fill="${c}"/>` : C(p[0], p[1], s, c), head = [sh[0] + flip * .25 * q, sh[1] - 1.1 * q];
    const rg = dot(r[2], .62 * q, right);
    return { svg: line(legs[1]) + line(legs[0]) + line([hip, sh], 1) + line(r) + dot(head, .78 * q, ink === "l" ? "g" : ink) + line(l) + dot(l[2], .62 * q, glove), glove: rg, at: r[2], head, sh, hip };
  };
  const boxing = {
    stance() {
      const b = boxer(330, 440, 380), lab = (a, x, y, s, d) => L(a[0], a[1], x - 8, y - 8, "b") + W(x, y, s, { ...start, w: 700 }) + W(x, y + 27, d, { ...start, ...small });
      return L(60, 446, 740, 446) + b.svg + T(b.glove) + lab([b.head[0] + 34, b.head[1] + 12], 520, 80, "Chin down", "Eyes over the gloves") + lab([b.at[0] + 26, b.at[1] + 8], 520, 170, "Right hand at the chin", "It always comes back") + lab([b.sh[0] + 30, b.sh[1] + 90], 520, 260, "Elbows in", "They cover the ribs") + lab([420, 370], 520, 350, "Knees soft", "Ready to move") + Lx(["This is for right-handers.", "Left-handers mirror it."], 40, 60, { ...start, ...small, c: "tb" });
    },
    feet() {
      const foot = (x, y, a, c) => `<g transform="translate(${x} ${y}) rotate(${a})"><path class="${c}" d="M-52 -14Q-56 -30 -30 -24Q0 -16 36 -26Q66 -28 66 0T36 26Q0 18 -30 24Q-56 30 -52 14Z"/></g>`;
      return [0, 1, 2, 3, 4, 5, 6].map(i => L(100 + i * 100, 60, 100 + i * 100, 420, "b")).join("").replace(/ \/>/g, ' opacity=".35"/>') + [0, 1, 2, 3].map(i => L(60, 90 + i * 100, 740, 90 + i * 100, "b")).join("").replace(/ \/>/g, ' opacity=".35"/>') + foot(470, 180, 12, "g") + foot(270, 320, 42, "g") + P("M236 276A70 70 0 0 1 318 262", "l") + P("M300 252L320 262L306 280", "l") + W(560, 170, "Left foot", { ...start, w: 700 }) + W(560, 197, "Points at them", { ...start, ...small }) + W(80, 400, "Right foot", { ...start, w: 700 }) + W(80, 427, "Heel up. It turns, and the hip follows", { ...start, ...small }) + T(C(385, 236, 26, "r") + arrow(415, 226, 640, 262, "k", 18)) + W(560, 300, "The right glove", { ...start, c: "tr", w: 700 }) + W(400, 40, "From above", { c: "tb" });
    },
    combo(t) {
      const u = t ?? .72, k = (a, b, c) => u < a || u > c ? 0 : u < b ? (u - a) / (b - a) : 1 - (u - b) / (c - b), e = v => v * v * (3 - 2 * v), j = e(k(.12, .26, .44)), c = e(k(.5, .7, .92)), hit = Math.max(j, c) > .9;
      const b = boxer(270, 440, 330, j, c), bx = 450 + (j > .8 ? 5 : 0) + (c > .75 ? 16 : 0);
      return L(60, 446, 740, 446) + P(`M492 20V90L${bx + 40} 116`, "l") + R(bx, 116, 84, 240, "f", 24) + `<rect class="l" x="${bx}" y="116" width="84" height="240" rx="24"/>` + b.svg + T(b.glove) + (hit ? P(`M${bx - 14} 150L${bx - 34} 130M${bx - 20} 176H${bx - 46}M${bx - 14} 202L${bx - 34} 222`, "l") : "") + [["1  Jab", "Left. Measures the distance", u > .1 && u < .46], ["2  Cross", "Right. Carries the weight", u >= .46]].map(([a, d, on], i) => W(40, 56 + i * 66, a, { ...start, s: 28, w: 700, c: i && on ? "tr" : on ? "t" : "tb" }) + W(40, 82 + i * 66, d, { ...start, ...small })).join("");
    },
    round() {
      const X = s => 60 + s * 3.75, seg = [[0, 40, "Look", "Jabs only", 1], [40, 100, "Work", "Jab, jab, cross", 3], [100, 140, "Move", "Breathe", 1], [140, 180, "Finish strong", "Judges remember it", 4]];
      return seg.map(([a, b, q, d, v], i) => R(X(a), 330 - v * 58, (b - a) * 3.75 - 4, v * 58, i % 2 ? "bf" : "f", 4) + W(X((a + b) / 2), 370, q, { s: 21, w: 700 }) + W(X((a + b) / 2), 397, d, { s: 17, w: 500 })).join("") + T([[62, 180], [84, 180], [96, 180], [146, 120], [156, 120], [165, 120], [174, 120]].map(([s, y]) => C(X(s), y - 24, 10, "r")).join("")) + W(60, 60, "One round, three minutes", { ...start, w: 700 }) + W(60, 90, "Red: when you throw the cross", { ...start, ...small, c: "tr" }) + [0, 60, 120, 180].map(s => W(X(s), 450, `${s / 60}:00`, { ...small, c: "tb" }) + L(X(s), 416, X(s), 428, "b")).join("") + L(X(0), 422, X(180), 422, "b");
    },
    ring() {
      const a = boxer(290, 430, 280, 0, 1, "#f4f6fb", "#7db8e6", 1, RED), b = boxer(528, 430, 270, 0, 0, "#0b1028", "#7db8e6", -1, "#7db8e6");
      return grad("hall", "#141a3a", "#3a3f7a") + `<path d="M400 0L120 430H680Z" fill="#ffe9ae" opacity=".16"/>` + Array.from({ length: 26 }, (_, i) => `<circle cx="${i * 32}" cy="${300 + (i % 3) * 14}" r="13" fill="#0b1028"/>`).join("") + `<path d="M0 400H800V500H0Z" fill="#c9d8ec"/><path d="M0 400H800V412H0Z" fill="#8fa6c8"/>` + [190, 250, 310].map(y => `<path d="M0 ${y}H800" stroke="#7db8e6" stroke-width="7"/>`).join("") + `<rect x="24" y="160" width="24" height="250" fill="#f4f6fb"/><rect x="752" y="160" width="24" height="250" fill="#f4f6fb"/>` + b.svg + b.glove + a.svg + T(a.glove);
    }
  };

  /* ================= Jiu-jitsu: escape from the bottom. Red is you. ================= */
  // A person as thick lines through named joints, so two bodies can lock together. The torso comes first.
  const body = (head, lines, w, color) => {
    const cls = color ? `fill="none" stroke="${color}" stroke-linecap="round" stroke-linejoin="round"` : `class="l"`;
    return `<path ${cls} style="stroke-width:${w}" d="${lines.map(l => "M" + l.map(p => p.join(" ")).join("L")).join("")}"/>` + (color ? `<circle cx="${head[0]}" cy="${head[1]}" r="${w * .95}" fill="${color}"/>` : C(head[0], head[1], w * .95, "g"));
  };
  const at = (x, y, s, inner) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
  const pose = {
    under: c => body([-92, -20], [[[-66, -16], [16, -16]], [[16, -16], [52, -66], [70, -8]], [[-66, -16], [-40, -54], [-14, -70]]], 19, c),
    sitting: c => body([-28, -168], [[[-20, -138], [6, -56]], [[6, -56], [-36, -20], [44, -10]], [[-20, -138], [-14, -92], [-46, -52]]], 19, c),
    bridge: c => body([-92, -20], [[[-66, -18], [12, -66]], [[12, -66], [62, -76], [66, -8]], [[-66, -18], [-46, -62], [-18, -86]]], 19, c),
    tipping: c => body([-84, -186], [[[-64, -160], [-8, -96]], [[-8, -96], [-34, -50], [38, -44]], [[-64, -160], [-22, -132], [-20, -88]]], 19, c),
    back: c => body([-96, -20], [[[-68, -16], [16, -16]], [[16, -16], [34, -78], [82, -96]], [[-68, -16], [-46, -56], [-20, -84]]], 19, c),
    top: c => body([-8, -176], [[[4, -146], [54, -58]], [[54, -58], [34, -10], [104, -10]], [[4, -146], [-6, -96], [-40, -40]]], 19, c)
  };
  const bjj = {
    ladder() {
      const s = [["Under someone", "Worst"], ["Your legs around them", "Safe enough"], ["You passed their legs", "Good"], ["Sitting on top", "Great"], ["On their back", "Best"]];
      return s.map(([a, b], i) => { const x = 30 + i * 150, y = 400 - i * 78; return R(x, y, 140, 460 - y, i === 0 ? "f" : i % 2 ? "bf" : "f", 4) + Lx(a.split(/ (?=\S+ ?\S*$)/).length > 1 ? [a.split(" ").slice(0, Math.ceil(a.split(" ").length / 2)).join(" "), a.split(" ").slice(Math.ceil(a.split(" ").length / 2)).join(" ")] : [a], x + 70, y - 46, { s: 19, w: 700 }) + W(x + 70, 446, b, { s: 19, c: i % 2 ? "dt" : "t", w: 500 }); }).join("") + T(C(56, 300, 17, "r") + P("M86 290Q190 120 330 70", "k", 'stroke-dasharray="4 14"') + P("M308 62L334 68L320 92", "k")) + W(86, 306, "You", { ...start, c: "tr", w: 700 }) + W(30, 50, "Climb one step at a time", { ...start, w: 700 });
    },
    steps() {
      const cell = (i, a, b, q, d) => R(18 + i * 258, 96, 248, 290, "f", 10) + L(30 + i * 258, 350, 254 + i * 258, 350) + at(146 + i * 258, 344, .92, a + T(b)) + W(142 + i * 258, 72, `${i + 1}. ${q}`, { w: 700 }) + Lx(d, 142 + i * 258, 424, small);
      return cell(0, pose.sitting(), pose.under(RED), "Trap", ["Hold one arm, and hook", "the foot on that side"]) + cell(1, pose.tipping(), pose.bridge(RED), "Bridge", ["Push your hips up high", "Nothing holds them up"]) + cell(2, pose.back(), pose.top(RED), "Roll", ["Turn over that shoulder", "Now you are on top"]);
    },
    why() {
      const leg = (x, y, s, on) => R(x - 26, y, 52, 100, on ? "g" : "f", 6) + W(x, y + 134, s, { s: 20 });
      const tbl = (x, a, q) => R(x - 130, 160, 260, 26, "bf", 6) + W(x, 60, a, { w: 700 }) + q;
      return tbl(210, "They have four legs", [-104, -36, 36, 104].map((d, i) => leg(210 + d, 186, ["Hand", "Foot", "Foot", "Hand"][i], true)).join("")) + `<g transform="rotate(-8 570 286)">${R(460, 160, 260, 26, "bf", 6)}${R(570, 186, 52, 100, "g", 6)}${R(668, 186, 52, 100, "g", 6)}</g>` + W(600, 60, "You take away two", { w: 700 }) + T(P("M470 226L520 276M520 226L470 276", "k", 'style="stroke-width:12"') + P("M430 170Q396 220 416 280", "k") + P("M400 262L417 284L432 260", "k")) + L(60, 292, 740, 292) + Lx(["A table with two legs on one side", "falls to the other side. So does a person."], 400, 400, { s: 22 });
    },
    points() {
      const r = [["On their back", 4], ["Sitting on top", 4], ["Passing the legs", 3], ["Taking them down", 2], ["Turning over from your legs", 2]];
      return W(330, 50, "Points in a match", { ...start, w: 700 }) + r.map(([s, v], i) => { const y = 78 + i * 62; return W(312, y + 30, s, { ...end, s: 21 }) + R(330, y, v * 90, 44, i % 2 ? "f" : "bf", 4) + W(330 + v * 90 + 18, y + 30, String(v), { ...start, w: 700 }); }).join("") + T(R(330, 388, 14, 44, "r", 4)) + W(312, 418, "Your escape", { ...end, w: 700, c: "tr" }) + W(362, 418, "0, but now you can start", { ...start, w: 700, c: "tr" }) + W(400, 480, "Or make them tap, and the points don't matter", small);
    },
    mat() {
      return grad("gym", "#cfe3ee", "#f4efe2") + `<rect x="60" y="40" width="190" height="130" rx="4" fill="#fff"/><path d="M60 105H250M155 40V170" stroke="#b8cbd8" stroke-width="6"/><rect x="560" y="60" width="180" height="26" rx="13" fill="#1d2a44"/><rect x="694" y="60" width="26" height="26" fill="#e8b64c"/><path d="M0 340H800V500H0Z" fill="#4f97d1"/><path d="M60 372H740L790 480H10Z" fill="#8fc4ea"/>` + at(390, 452, 1.7, pose.back("#1d2a44") + T(pose.top(RED)) + `<path d="M34 -65L58 -79" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`);
    }
  };

  /* ================= MMA: a plan for one fight. Red is you. ================= */
  const mma = {
    ranges() {
      const b = (x, y, h, f, j, c, me) => { const q = boxer(x, y, h, j, 0, c, me ? RED : "bf", f, me ? RED : "bf"); return me ? T(q.svg + q.glove) : q.svg + q.glove; };
      const cell = (i, q, d, inner) => R(20 + i * 194, 80, 180, 280, "f", 10) + inner + W(110 + i * 194, 398, q, { w: 700 }) + W(110 + i * 194, 426, d, { s: 18, w: 500 });
      return W(400, 50, "How close are you?", { w: 700 }) + cell(0, "Kick", "Two big steps", b(56, 340, 130, 1, 0, RED, 1) + b(166, 340, 130, -1, 0, "l")) + cell(1, "Punch", "One arm away", b(262, 340, 170, 1, 1, RED, 1) + b(362, 340, 170, -1, 0, "l")) + cell(2, "Hold", "Chest to chest", b(474, 340, 170, 1, .7, RED, 1) + b(522, 340, 170, -1, .7, "l")) + cell(3, "Ground", "On the floor", at(690, 340, .78, pose.back() + T(pose.top(RED)))) + W(400, 476, "Each distance is a different sport", small);
    },
    skills() {
      const nm = ["Punches", "Kicks", "Throws", "Ground", "Breath"], a = [3, 2, 5, 5, 4], b = [5, 4, 2, 2, 3], pt = (i, v) => { const q = -Math.PI / 2 + i * Math.PI * .4; return [270 + Math.cos(q) * v * 36, 262 + Math.sin(q) * v * 36]; }, poly = v => "M" + v.map((r, i) => pt(i, r).map(n).join(" ")).join("L") + "Z";
      return [1, 2, 3, 4, 5].map(v => P(poly([v, v, v, v, v]), "b", 'opacity=".55"')).join("") + P(poly(b), "f", 'opacity=".8"') + P(poly(b), "l") + T(P(poly(a), "k")) + nm.map((s, i) => { const [x, y] = pt(i, 5.75); return W(x, y + 8, s, { s: 20, w: 700, a: ["middle", "start", "middle", "middle", "end"][i] }); }).join("") + L(540, 110, 580, 110, "k") + W(594, 118, "You", { ...start, c: "tr", w: 700 }) + L(540, 150, 580, 150) + W(594, 158, "Them", { ...start, w: 700 }) + Lx(["They hit harder.", "You are better", "on the ground."], 540, 230, { ...start, w: 500 }) + Lx(["So the fight should", "go to the ground."], 540, 344, { ...start, w: 700 });
    },
    plan() {
      const go = (y, a, d, e) => R(30, y, 210, 74, "f") + Lx(a, 135, y + 32, { s: 20 }) + arrow(240, y + 37, 296, y + 37) + T(R(300, y, 220, 74, "r")) + Lx(d, 410, y + 32, { s: 20, c: "wt", w: 700 }) + arrow(520, y + 37, 576, y + 37) + R(580, y, 190, 74, "s") + Lx(e, 675, y + 32, { s: 20 });
      return W(135, 50, "If they", { w: 700 }) + W(410, 50, "You", { w: 700, c: "tr" }) + W(675, 50, "Then", { w: 700 }) + go(76, ["step in", "to punch"], ["duck and", "grab the legs"], ["you land", "on top"]) + go(186, ["stay far", "and kick"], ["catch the kick", "and push"], ["they fall,", "you follow"]) + go(296, ["wait at", "the fence"], ["hold and lean,", "make them tired"], ["the throw", "gets easier"]) + W(400, 440, "Three answers, practiced until you don't have to think", small);
    },
    rounds() {
      const e = [[78, 1], [62, 2], [44, 3]];
      return W(40, 56, "Three rounds of five minutes", { ...start, w: 700 }) + e.map(([v, r], i) => { const x = 40 + i * 250, me = [96, 82, 70][i], th = [96, 66, 40][i], me2 = [84, 72, 58][i], th2 = [70, 46, 22][i], Y = q => 340 - q * 2.3; return R(x, 100, 220, 240, "f", 6) + P(`M${x} ${Y(th)}L${x + 220} ${Y(th2)}`, "l", 'style="stroke-width:5"') + T(P(`M${x} ${Y(me)}L${x + 220} ${Y(me2)}`, "k", 'style="stroke-width:7"')) + W(x + 110, 374, `Round ${r}`, { w: 700 }) + W(x + 110, 402, ["Stay safe, hold", "Take them down", "Stay on top"][i], small); }).join("") + W(56, 316, "Energy left", { ...start, s: 19, c: "tb" }) + W(500, 456, "You", { c: "tr", w: 700 }) + W(580, 456, "Them", { w: 700 }) + W(290, 456, "Holding costs them more:", small);
    },
    win() {
      return grad("arena", "#10142f", "#3b3570") + `<path d="M400 0L140 420H660Z" fill="#ffe9ae" opacity=".18"/>` + Array.from({ length: 26 }, (_, i) => `<circle cx="${i * 32}" cy="${270 + (i % 3) * 13}" r="12" fill="#0b1028"/>`).join("") + `<g stroke="#8b95c9" stroke-width="2" opacity=".6">` + Array.from({ length: 34 }, (_, i) => `<path d="M${i * 40 - 260} 170L${i * 40} 400M${i * 40} 170L${i * 40 - 260} 400"/>`).join("") + `</g><path d="M0 170H800" stroke="#1d2a44" stroke-width="22"/><path d="M0 400L120 384H680L800 400V500H0Z" fill="#c9d8ec"/><path d="M200 300V170M600 300V170" stroke="#1d2a44" stroke-width="18"/>` + fig(400, 460, 250, [-12, -6, -160, -170, -8, -4, 8, 4], "#8fa6c8") + fig(530, 456, 240, [-20, -8, 20, 8, -8, -4, 8, 4], "#0b1028") + T(fig(284, 460, 250, [-140, -165, 150, 172, -10, -4, 10, 4], RED)) + `<path d="M256 366H312" stroke="#e8b64c" stroke-width="18"/><circle cx="284" cy="366" r="15" fill="#ffe08a"/>`;
    }
  };

  /* ================= Diet: a week of good food. Red is the vegetables. ================= */
  const pepper = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -22Q-34 -34 -34 4Q-32 40 -12 38Q0 34 12 38Q32 40 34 4Q34 -34 0 -22Z" fill="${RED}"/><path d="M0 -22Q-2 -40 12 -44" stroke="#3f8a5a" stroke-width="8" fill="none" stroke-linecap="round"/></g>`;
  const diet = {
    plate() {
      const ray = a => [330 + 180 * Math.cos(a), 250 + 180 * Math.sin(a)].map(n).join(" "), q = Math.PI / 2;
      return `<circle class="s" cx="330" cy="250" r="214"/>` + T(`<path d="M322 70A180 180 0 0 0 322 430Z" fill="${RED}"/>`) + P(`M338 242V62A188 188 0 0 1 518 242Z`, "bf") + P(`M338 258H518A188 188 0 0 1 338 438Z`, "f") + Lx(["Half:", "vegetables", "and fruit"], 236, 230, { c: "wt", w: 700 }) + Lx(["Whole", "grains"], 412, 176, { c: "dt", w: 700 }) + Lx(["Protein"], 412, 334, { w: 700 }) + W(590, 130, "Brown rice, oats,", { ...start, ...small }) + W(590, 156, "whole bread", { ...start, ...small }) + W(590, 336, "Beans, fish,", { ...start, ...small }) + W(590, 362, "eggs, chicken", { ...start, ...small }) + L(520, 140, 580, 140, "b") + L(520, 340, 580, 340, "b") + W(590, 460, "Water with it", { ...start, ...small, c: "tb" });
    },
    week() {
      const d = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], m = [["Lentil", "soup"], ["Rice,", "beans"], ["Soup", "again"], ["Fish,", "greens"], ["Pizza"], ["Eat", "out"], ["Big", "roast"]], g = [2, 2, 2, 2, 1, 1, 3];
      return W(40, 50, "Dinner this week", { ...start, w: 700 }) + d.map((s, i) => { const x = 34 + i * 105; return W(x + 48, 96, s, { w: 700 }) + R(x, 112, 97, 120, i === 2 ? "bf" : "f", 6) + Lx(m[i], x + 48, m[i].length > 1 ? 166 : 180, { s: 20, c: i === 2 ? "dt" : "t" }) + T(Array.from({ length: g[i] }, (_, k) => pepper(x + 48, 274 + k * 52, .52)).join("")); }).join("") + W(40, 442, "Red: portions of vegetables", { ...start, c: "tr", w: 700 }) + W(40, 474, "Cook once, eat twice. Leave room for pizza.", { ...start, ...small });
    },
    shop() {
      const sh = (x, y, w, h, s) => R(x, y, w, h, "f", 4) + W(x + w / 2, y + h / 2 + 7, s, { s: 20 });
      return `<rect class="l" x="40" y="60" width="720" height="380" rx="6"/>` + sh(60, 80, 340, 54, "Fish and meat") + sh(420, 80, 320, 54, "Milk and eggs") + [0, 1, 2].map(i => sh(280 + i * 130, 190, 74, 170, ["Rice", "Beans", "Snacks"][i])).join("") + R(60, 180, 130, 190, "s", 6) + T(pepper(98, 230, .7) + pepper(150, 246, .7) + pepper(104, 310, .7) + pepper(156, 326, .7)) + W(125, 400, "Start here", { s: 20, w: 700, c: "tr" }) + W(728, 397, "Pay", { s: 20 }) + W(230, 480, "Door", { s: 20 }) + `<path class="l" d="M230 440V160H380V390H512V160H624V390H690" stroke-dasharray="10 9"/>` + P("M672 380L692 390L672 400", "l") + W(400, 36, "One loop, vegetables first", { w: 700 });
    },
    compare() {
      const b = (y, s, v, u, c) => W(250, y + 28, s, { ...end, s: 21 }) + R(270, y, v * 4.2, 40, c, 4) + W(270 + v * 4.2 + 14, y + 28, u, { ...start, w: 700 });
      return W(270, 60, "Sugar in one glass or piece", { ...start, w: 700 }) + b(90, "Cola, 330 ml", 35, "35 g", "g") + b(152, "Orange juice, 250 ml", 21, "21 g", "bf") + b(214, "One orange", 12, "12 g", "bf") + b(276, "Water", .5, "0 g", "bf") + T(R(270, 338, 5 * 4.2, 40, "r", 4)) + W(250, 366, "One red pepper", { ...end, s: 21, w: 700, c: "tr" }) + W(306, 366, "5 g", { ...start, w: 700, c: "tr" }) + W(400, 450, "Whole fruit also has fiber. Drinks are the easiest thing to change.", small);
    },
    meal() {
      return `<rect width="800" height="500" fill="#e8b98a"/><path d="M0 120H800M0 260H800M0 400H800" stroke="#dba671" stroke-width="5"/><circle cx="400" cy="250" r="214" fill="#c98f63" opacity=".5"/><circle cx="400" cy="242" r="210" fill="#fff"/><circle cx="400" cy="242" r="168" fill="#f0f4f8"/>` + T([[318, 170, 1], [276, 236, 1.05], [322, 304, 1], [352, 236, .8]].map(q => pepper(...q)).join("")) + [[256, 180], [270, 304], [372, 330], [366, 166]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20" fill="#5fae72"/><circle cx="${x + 12}" cy="${y + 8}" r="14" fill="#3f8a5a"/>`).join("") + `<path d="M410 100A148 148 0 0 1 546 236H410Z" fill="#d9b382"/>` + Array.from({ length: 30 }, (_, i) => `<ellipse cx="${424 + (i * 37) % 100}" cy="${134 + (i * 23) % 94}" rx="6" ry="3" fill="#b98548" transform="rotate(${i * 40} ${424 + (i * 37) % 100} ${134 + (i * 23) % 94})"/>`).join("") + `<path d="M420 296Q470 250 536 290Q560 320 530 344Q470 366 420 330L398 348V278Z" fill="#f2a77e"/><path d="M450 290Q462 314 450 336M480 284Q494 314 480 344M510 286Q522 314 510 344" stroke="#fbd3bb" stroke-width="5" fill="none"/><path d="M120 110V400M96 110V190Q96 214 120 214T144 190V110" stroke="#8fa6c8" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M680 110Q716 160 700 260H680ZM680 260V400" stroke="#8fa6c8" stroke-width="10" fill="#8fa6c8" stroke-linecap="round"/>`;
    }
  };

  /* ================= Weight: slowly and safely. Red is the trend, the line that matters. ================= */
  const days = Array.from({ length: 85 }, (_, i) => { const base = i / 7 * .42 - (i > 40 && i < 58 ? (i - 40) * .05 : i >= 58 ? .9 : 0); return [i, base, base + Math.sin(i * 2.3) * .5 + Math.sin(i * .9 + 1) * .45]; });
  const weight = {
    reason() {
      const q = [["Lose weight", "Why?"], ["Have more energy", "Why?"], ["Keep up with the kids", "Why?"]];
      return q.map(([a, b], i) => box(60 + i * 60, 40 + i * 104, 330, 62, a, i % 2 ? "bf" : "f", { c: i % 2 ? "dt" : "t" }) + arrow(240 + i * 60, 102 + i * 104, 240 + i * 60, 140 + i * 104) + W(260 + i * 60, 130 + i * 104, b, { ...start, s: 20, c: "tb" })).join("") + T(R(240, 352, 480, 72, "r")) + W(480, 397, "Run in the park without stopping", { c: "wt", w: 700 }) + Lx(["You can start on this one today,", "at any weight."], 480, 456, { ...small, g: 26 }) + Lx(["The number is", "not the reason."], 640, 70, { w: 700 });
    },
    trend() {
      const X = i => 100 + i * 7.6, Y = v => 90 + v * 62;
      return L(100, 420, 750, 420) + L(100, 420, 100, 50) + [0, 2, 4].map(v => L(100, Y(v), 740, Y(v), "b") + W(90, Y(v) + 7, v ? `-${v} kg` : "Start", { ...end, ...small })).join("") + days.map(([i, , v]) => C(X(i), Y(v), 4.5, "bf")).join("") + T(P("M" + days.map(([i, b]) => n(X(i)) + " " + n(Y(b))).join("L"), "k", 'style="stroke-width:8"')) + [0, 4, 8, 12].map(w => W(X(w * 7), 450, w ? `Week ${w}` : "Day 1", small)).join("") + W(440, 40, "Blue: what the scale says each day", { ...start, ...small, c: "tb" }) + W(440, 68, "Red: the average. Trust this one", { ...start, s: 20, w: 700, c: "tr" });
    },
    habits() {
      const r = [["Walk 30 minutes", "1111011101111"], ["Vegetables at dinner", "1101111111011"], ["Water, not soda", "1110111011111"], ["Bed before eleven", "0110111001101"]];
      return W(300, 60, "Two weeks", { ...start, w: 700 }) + r.map(([s, v], j) => W(280, 118 + j * 74, s, { ...end, s: 21 }) + [...(v + "1")].map((q, i) => R(300 + i * 33 + (i > 6 ? 12 : 0), 92 + j * 74, 28, 40, q === "1" ? "bf" : "f", 5)).join("")).join("") + T(smooth([[314, 420], [400, 414], [520, 424], [640, 436], [752, 446]], "k")) + W(280, 436, "The trend follows", { ...end, c: "tr", w: 700 }) + W(400, 486, "A missed day is fine. Try not to miss two.", small);
    },
    pause() {
      const X = i => 60 + i * 8.2, Y = v => 100 + v * 60, on = i => i > 40 && i < 58;
      return R(X(40), 60, X(58) - X(40), 330, "f", 6) + T(P("M" + days.map(([i, b]) => n(X(i)) + " " + n(Y(b))).join("L"), "k", 'style="stroke-width:8"')) + Lx(["Flat for", "two weeks"], X(49), 100, { w: 700 }) + W(X(12), 260, "It works", { s: 20 }) + W(X(74), 420, "It works again", { s: 20 }) + Lx(["This is where many people stop.", "It is normal. Keep the habits, and don't eat less and less."], 400, 448, small);
    },
    hill() {
      return grad("dawn", "#ffd9a0", "#fff4dc") + `<circle cx="620" cy="150" r="60" fill="#ffc861"/><path d="M0 300L160 200L320 290L520 160L800 300V500H0Z" fill="#c7a7c4"/><path d="M0 420Q200 400 360 330T640 220Q720 200 800 214V500H0Z" fill="#7fb98a"/><path d="M0 470Q300 460 520 380T800 320V500H0Z" fill="#5fa376"/>` + T(`<path d="M0 426Q200 406 360 336T640 226" fill="none" stroke="${RED}" stroke-width="12" stroke-linecap="round"/>`) + fig(600, 238, 150, [-60, 20, 50, 130, 40, -20, -30, -60], "#1d2a44", 8) + fig(500, 278, 90, [-50, 20, 50, 130, 40, -20, -30, -60], "#3d5a99", 6) + `<path d="M90 100q14 -16 28 0q14 -16 28 0M200 70q10 -12 20 0q10 -12 20 0" fill="none" stroke="#1d2a44" stroke-width="5" stroke-linecap="round"/>`;
    }
  };

  /* ================= Looksmaxing: your best look, safely. Red is the jacket. ================= */
  const jacket = (x, y, s, w = 1, len = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M${-34 * w} -60L-12 -72L0 -52L12 -72L${34 * w} -60L${52 * w} ${26 * len}L${38 * w} ${30 * len}L${30 * w} -14V${52 * len}H${-30 * w}V-14L${-38 * w} ${30 * len}L${-52 * w} ${26 * len}Z" fill="${RED}"/><path d="M0 -52V${52 * len}M-12 -72L-16 -40L0 -22L16 -40L12 -72" stroke="#fff" stroke-width="3" fill="none"/></g>`;
  const looks = {
    sort() {
      const d = (x, y, s, a = "start") => C(x, y, 10, "bf") + W(x + (a === "start" ? 18 : -18), y + 7, s, { a, ...small });
      return R(80, 40, 330, 200, "f", 0) + L(80, 240, 740, 240) + L(410, 40, 410, 440) + W(90, 28, "Changes a lot", { ...start, c: "tb", s: 20 }) + W(90, 470, "Changes little", { ...start, c: "tb", s: 20 }) + W(740, 264, "Risky", { ...end, c: "tb", s: 20 }) + W(90, 264, "Safe", { ...start, c: "tb", s: 20 }) + d(110, 80, "Sleep") + d(228, 80, "A good haircut") + d(110, 126, "Exercise") + d(228, 126, "Sunscreen") + T(jacket(122, 190, .42)) + W(152, 197, "Clothes that fit", { ...start, w: 700, c: "tr" }) + d(110, 330, "Another perfume") + d(110, 380, "Expensive logos") + P("M440 300H720V420H440Z", "l", 'stroke-dasharray="9 8"') + Lx(["Never", "Hitting your face", "Pills from strangers", "Crash diets"], 580, 330, { s: 20, g: 27 }) + W(575, 140, "Ask a doctor first", { w: 700 }) + W(575, 168, "Surgery, strong skin medicine", small);
    },
    fit() {
      const p = (x, w, l, s, d, on) => C(x, 116, 24, "g") + P(`M${x - 14} 250L${x - 20} 400M${x + 14} 250L${x + 20} 400`, "l", 'style="stroke-width:16"') + jacketAt(x, w, l, on) + W(x, 440, s, { w: 700 }) + W(x, 468, d, small), jacketAt = (x, w, l, on) => on ? T(jacket(x, 212, 1.05, w, l)) : `<g class="mono" opacity=".9">${jacket(x, 212, 1.05, w, l).replace(RED, "#7db8e6")}</g>`;
      return p(140, .74, .8, "Too small", "Pulls at the button") + p(400, 1, 1.05, "Fits", "", true) + p(700, 1.36, 1.3, "Too big", "Hides you") + L(430, 146, 484, 100, "b") + Lx(["Seam ends where", "the shoulder ends"], 490, 74, { ...start, s: 18, w: 500 }) + L(452, 246, 486, 300, "b") + Lx(["Sleeve ends", "at the wrist"], 478, 326, { ...start, s: 18, w: 500 });
    },
    day() {
      const st = (x, y, a, b) => R(x, y, 154, 96, "f", 8) + W(x + 77, y + 42, a, { w: 700 }) + W(x + 77, y + 70, b, { s: 18, w: 500 });
      return W(40, 70, "Morning", { ...start, w: 700 }) + st(40, 90, "Wash", "Mild, no scrub") + arrow(196, 138, 218, 138) + st(222, 90, "Moisturize", "A thin layer") + arrow(378, 138, 400, 138) + st(404, 90, "Sunscreen", "SPF 30 or more") + arrow(560, 138, 590, 138) + T(jacket(670, 150, 1)) + W(670, 236, "Get dressed", { w: 700, c: "tr" }) + W(40, 300, "Evening", { ...start, w: 700 }) + st(40, 320, "Wash", "Mild again") + arrow(196, 368, 218, 368) + st(222, 320, "Moisturize", "Same one") + arrow(378, 368, 400, 368) + R(404, 320, 336, 96, "bf", 8) + W(572, 362, "Sleep 8 hours", { w: 700, c: "dt" }) + W(572, 390, "It shows on your face", { s: 18, w: 500, c: "dt" }) + W(400, 470, "Four minutes a day, not forty", small);
    },
    outfits() {
      const sh = ["#ffffff", "#7db8e6", "#1d2a44"], pt = ["#3d5a99", "#b9a27c", "#5b6474"];
      return W(400, 44, "One jacket, three shirts, three pairs of trousers", { w: 700 }) + sh.map((c, i) => `<path transform="translate(${260 + i * 160} 96) scale(.72)" d="M-16 -36Q0 -24 16 -36L46 -22L36 4L24 -2V36H-24V-2L-36 4L-46 -22Z" fill="${c}" stroke="#7f93b8" stroke-width="3"/>`).join("") + pt.map((c, j) => `<path transform="translate(120 ${194 + j * 114})" d="M-24 -40H24L30 40H8L0 -10L-8 40H-30Z" fill="${c}"/>`).join("") + pt.map((c, j) => sh.map((s, i) => { const x = 260 + i * 160, y = 194 + j * 114; return R(x - 72, y - 50, 144, 104, "f", 8) + `<path d="M${x - 15} ${y + 10}H${x + 15}L${x + 18} ${y + 48}H${x + 5}L${x} ${y + 20}L${x - 5} ${y + 48}H${x - 18}Z" fill="${c}"/><rect x="${x - 14}" y="${y - 34}" width="28" height="46" fill="${s}"/>`; }).join("")).join("") + T(pt.map((c, j) => sh.map((s, i) => { const x = 260 + i * 160, y = 194 + j * 114; return `<path d="M${x - 24} ${y - 34}L${x - 6} ${y - 42}L${x - 8} ${y + 14}H${x - 22}ZM${x + 24} ${y - 34}L${x + 6} ${y - 42}L${x + 8} ${y + 14}H${x + 22}Z" fill="${RED}"/>`; }).join("")).join("")) + Lx(["9 looks", "from 7", "things"], 726, 270, { w: 700 });
    },
    mirror() {
      const me = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-26 70H26L32 210H8L0 100L-8 210H-32Z" fill="#26335f"/><path d="M-36 210H-6V224H-44ZM6 210H36L44 224H6Z" fill="#7a4f36"/><rect x="-16" y="-62" width="32" height="110" fill="#fff"/>` + `<rect x="-9" y="-92" width="18" height="30" fill="#c98a62"/><circle cy="-112" r="30" fill="#d79a70"/><path d="M-31 -112Q-36 -150 0 -148T31 -112Q22 -130 0 -130T-31 -112Z" fill="#2a1f2b"/><path d="M-10 -100q10 9 20 0" stroke="#7a4030" stroke-width="3" fill="none" stroke-linecap="round"/>`;
      return `<rect width="800" height="500" fill="#dfe9e2"/><rect y="420" width="800" height="80" fill="#c79a6c"/><rect x="430" y="40" width="230" height="400" rx="115" fill="#8a5836"/><rect x="446" y="56" width="198" height="368" rx="99" fill="#cfe7f2"/>` + `<g opacity=".85">` + me(545, 214, .86) + jacket(0, 0, 1.3) + "</g></g>" + me(250, 226, 1.08) + "</g>" + T(jacket(250, 226, 1.42)) + `<rect x="40" y="250" width="90" height="170" rx="6" fill="#b97a4e"/><path d="M40 306H130M40 362H130" stroke="#8a5836" stroke-width="5"/><path d="M85 250Q60 200 85 170Q110 200 85 250" fill="#5fae72"/>`;
    }
  };

  Object.assign(all, { boxing, bjj, mma, diet, weight, looks });
  Object.assign(moving, { boxing: { combo: 2600 } });
})();
