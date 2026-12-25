// Draws a small schematic of an artifact's form: a matrix looks like a matrix, a curve like a curve.
// drawArtifact(form, name) returns SVG markup. The name seeds the variation, so a drawing never changes.
// Classes: l graphite line, b blue line, f pale fill, g graphite fill, bf blue fill, s paper with outline,
// k red line, kf red fill. Red marks the one part to look at first.
(() => {
  const n = v => Math.round(v * 10) / 10;
  const P = (d, c) => `<path class="${c}" d="${d}"${c === "k" ? ' pathLength="1"' : ""}/>`;
  const L = (x1, y1, x2, y2, c) => P(`M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}`, c);
  const R = (x, y, w, h, c, r = 0) => `<rect class="${c}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${r ? ` rx="${r}"` : ""}${c === "k" ? ' pathLength="1"' : ""}/>`;
  const C = (x, y, r, c) => `<circle class="${c}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"${c === "k" ? ' pathLength="1"' : ""}/>`;
  const poly = (pts, c, close) => P("M" + pts.map(p => n(p[0]) + " " + n(p[1])).join("L") + (close ? "Z" : ""), c);
  const smooth = (pts, c) => {
    let d = `M${n(pts[0][0])} ${n(pts[0][1])}`;
    for (let i = 1; i < pts.length; i++) {
      const [a, b] = pts[i - 1], [x, y] = pts[i], m = (a + x) / 2;
      d += `C${n(m)} ${n(b)} ${n(m)} ${n(y)} ${n(x)} ${n(y)}`;
    }
    return P(d, c);
  };
  const arrow = (x1, y1, x2, y2, c, s = 6) => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = t => [x2 - s * Math.cos(a + t), y2 - s * Math.sin(a + t)];
    return L(x1, y1, x2, y2, c) + poly([h(.5), [x2, y2], h(-.5)], c);
  };
  const text = (x, y, w, lines, c = "b", gap = 9) =>
    Array.from({ length: lines }, (_, i) => L(x, y + i * gap, x + w * (i === lines - 1 ? .6 : 1 - (i % 3) * .08), y + i * gap, c)).join("");
  const axes = () => P("M36 18V136H218", "l");
  // A jointed mannequin. a = [arm L, forearm L, arm R, forearm R, leg L, shin L, leg R, shin R], degrees from straight down.
  const man = (x, y, h, a, c = "l") => {
    const u = h / 8, to = (p, len, deg) => [p[0] + len * Math.sin(deg * Math.PI / 180), p[1] + len * Math.cos(deg * Math.PI / 180)];
    const neck = [x, y + u * 1.3], hip = [x, y + u * 4], limb = (o, p, q, l1, l2) => { const j = to(o, l1, p); return poly([o, j, to(j, l2, q)], c); };
    const sh = [x, y + u * 1.9];
    return C(x, y + u * .65, u * .65, c) + L(...neck, ...hip, c) + limb(sh, a[0], a[1], u * 1.5, u * 1.4) + limb(sh, a[2], a[3], u * 1.5, u * 1.4) +
      limb(hip, a[4], a[5], u * 2, u * 2) + limb(hip, a[6], a[7], u * 2, u * 2);
  };
  const body = (x, y, h, w, c) => {
    const u = h / 8;
    return C(x, y + u * .8, u * .8, c) + P(`M${n(x - w)} ${n(y + u * 2.3)}Q${n(x)} ${n(y + u * 1.4)} ${n(x + w)} ${n(y + u * 2.3)}L${n(x + w * .75)} ${n(y + u * 4.6)}L${n(x + w * .8)} ${n(y + h)}H${n(x + w * .2)}L${n(x)} ${n(y + u * 5)}L${n(x - w * .2)} ${n(y + h)}H${n(x - w * .8)}L${n(x - w * .75)} ${n(y + u * 4.6)}Z`, c);
  };

  const FORMS = {
    matrix(r) {
      const cols = r.i(4, 6), rows = r.i(4, 5), x0 = 58, y0 = 34, w = 160 / cols, h = 108 / rows, gx = r.i(1, cols - 1), gy = r.i(1, rows - 1);
      let o = "";
      for (let i = 0; i < cols; i++) o += L(x0 + i * w + 4, 24, x0 + i * w + w * .7, 24, "b");
      for (let j = 0; j < rows; j++) {
        o += L(22, y0 + j * h + h / 2, 22 + r.f(18, 28), y0 + j * h + h / 2, "b");
        for (let i = 0; i < cols; i++) {
          if (i === gx && j === gy) continue;
          const v = r();
          if (v < .3) o += R(x0 + i * w, y0 + j * h, w, h, "f");
          if (v < .62) o += C(x0 + i * w + w / 2, y0 + j * h + h / 2, v < .3 ? 5 : 3, v < .3 ? "g" : "bf");
        }
      }
      for (let i = 0; i <= cols; i++) o += L(x0 + i * w, y0, x0 + i * w, y0 + 108, "l");
      for (let j = 0; j <= rows; j++) o += L(x0, y0 + j * h, x0 + 160, y0 + j * h, "l");
      return o + R(x0 + gx * w, y0 + gy * h, w, h, "k");
    },
    table(r) {
      const rows = r.i(5, 7), h = 108 / rows, xs = [22, 22 + r.i(34, 56), r.i(112, 130), r.i(160, 180)], hot = r.i(1, rows - 1);
      let o = R(22, 20, 196, 18, "f") + R(22, 20, 196, 18 + 108, "l");
      xs.forEach((x, i) => { o += L(x + 7, 29, x + 26, 29, "l"); if (i) o += L(x, 20, x, 146, "b"); });
      for (let j = 0; j < rows; j++) {
        const y = 38 + j * h; o += L(22, y, 218, y, j ? "b" : "l");
        xs.forEach((x, i) => { const end = (xs[i + 1] || 218) - x - 14; o += L(x + 7, y + h / 2, x + 7 + end * r.f(.4, 1), y + h / 2, i ? "b" : "l"); });
      }
      return o + R(22, 38 + hot * h, 196, h, "k");
    },
    quad(r) {
      let o = R(120, 16, 92, 62, "f") + L(120, 12, 120, 148, "l") + L(24, 80, 216, 80, "l");
      for (let i = 0; i < 7; i++) o += C(r.f(36, 204), r.f(24, 136), r.f(3, 7), i % 2 ? "bf" : "g");
      const x = r.f(160, 196), y = r.f(28, 56);
      return o + C(x, y, 5, "kf") + C(x, y, 13, "k");
    },
    venn(r) {
      return C(94, 66, 42, "f") + C(94, 66, 42, "l") + C(146, 66, 42, "l") + C(120, 104, 42, "b") + P("M120 64.5Q131 77 136 92Q120 101 104 92Q109 77 120 64.5Z", "kf");
    },
    bars(r) {
      const k = r.i(5, 8), w = 170 / k, hs = Array.from({ length: k }, () => r.f(28, 88)), hot = r.i(1, k - 1);
      hs[hot] = 106; let o = "";
      [46, 76, 106].forEach(y => o += L(36, y, 218, y, "b"));
      hs.forEach((h, i) => o += i === hot ? R(44 + i * w, 136 - h, w * .62, h, "kf") : R(44 + i * w, 136 - h, w * .62, h, r() < .5 ? "bf" : "g"));
      return o + axes();
    },
    flow(r) {
      const alt = r() < .5, y = alt ? 52 : 80, y2 = alt ? 118 : 34;
      return arrow(56, y, 76, y, "l") + arrow(124, y, 144, y, "l") + R(18, y - 13, 38, 26, "s", 3) + R(144, y - 13, 38, 26, "s", 3) + arrow(182, y, 204, y, "l") + C(212, y, 7, "g") +
        poly([[100, y - 24], [124, y], [100, y + 24], [76, y]], "s", true) + L(26, y, 46, y, "b") + L(152, y, 172, y, "b") +
        (alt ? P(`M100 76V${y2}H138`, "k") + poly([[132, y2 - 5], [138, y2], [132, y2 + 5]], "k") : P(`M100 56V${y2}H138`, "k") + poly([[132, y2 - 5], [138, y2], [132, y2 + 5]], "k")) +
        R(140, y2 - 13, 42, 26, "s", 3) + L(149, y2, 172, y2, "b") + (alt ? "" : P("M100 104V130H138", "b") + R(140, 117, 42, 26, "f", 3));
    },
    state(r) {
      const p = [[56, 48], [r.i(150, 178), 40], [r.i(168, 186), 116], [64, 118]];
      return P(`M56 48Q110 8 ${p[1][0]} 40`, "l") + P(`M${p[1][0]} 40Q214 76 ${p[2][0]} 116`, "l") + P(`M${p[2][0]} 116Q120 156 64 118`, "k") + P("M64 118Q22 84 56 48", "l") + L(64, 118, p[1][0], 40, "b") +
        p.map(([x, y], i) => R(x - 25, y - 13, 50, 26, i === 1 ? "f" : "s", 13) + (i === 1 ? R(x - 25, y - 13, 50, 26, "l", 13) : "") + L(x - 11, y, x + 11, y, "b")).join("") + P("M106 140L98 135L106 130", "k");
    },
    cycle(r) {
      const k = r.i(3, 5), R0 = 50; let o = C(120, 80, R0, "l") + C(120, 80, 22, "b"), at = (i, q = R0) => { const a = -Math.PI / 2 + i * 2 * Math.PI / k; return [120 + q * Math.cos(a), 80 + q * Math.sin(a)]; };
      const [ax, ay] = at(0), [bx, by] = at(1);
      o += P(`M${n(ax)} ${n(ay)}A${R0} ${R0} 0 0 1 ${n(bx)} ${n(by)}`, "k");
      for (let i = 0; i < k; i++) { const [x, y] = at(i); o += C(x, y, 13, i ? "s" : "f") + (i ? "" : C(x, y, 13, "l")) + L(x - 5, y, x + 5, y, "b"); }
      const [mx, my] = at(.55), a = -Math.PI / 2 + .55 * 2 * Math.PI / k + Math.PI / 2;
      return o + poly([[mx - 8 * Math.cos(a + .6), my - 8 * Math.sin(a + .6)], [mx, my], [mx - 8 * Math.cos(a - .6), my - 8 * Math.sin(a - .6)]], "k");
    },
    panels(r) {
      let o = ""; const hot = r.i(0, 5);
      for (let i = 0; i < 6; i++) {
        const x = 20 + (i % 3) * 69, y = 18 + (i / 3 | 0) * 66, hz = y + r.f(20, 32), m = x + r.f(14, 44), q = r.f(5, 11);
        o += L(x, hz, x + 61, hz, "b") + C(m, hz - q - 3, q * .6, "g") + P(`M${n(m - q)} ${y + 40}Q${n(m)} ${n(hz - q)} ${n(m + q)} ${y + 40}Z`, "g") + R(x, y, 61, 40, "l") + L(x, y + 49, x + 44, y + 49, "b");
        if (i === hot) o += arrow(x + 8, y + 9, x + 52, y + 9, "k", 7);
      }
      return o;
    },
    funnel(r) {
      const w = [96, r.f(66, 80), r.f(40, 52), r.f(16, 26)]; let o = "";
      for (let i = 0; i < 3; i++) { const y = 20 + i * 41, q = [[120 - w[i], y], [120 + w[i], y], [120 + w[i + 1], y + 34], [120 - w[i + 1], y + 34]]; o += poly(q, i === 1 ? "s" : "f", true) + poly(q, "l", true) + L(108, y + 17, 132, y + 17, "b"); }
      return o + arrow(120 + w[1] + 4, 66, 214, 90, "k");
    },
    curve(r) {
      const k = r.i(5, 6), pts = Array.from({ length: k }, (_, i) => [44 + i * 168 / (k - 1), 122 - i * 78 / k - r.f(-14, 22)]), hi = pts.reduce((a, p) => p[1] < a[1] ? p : a);
      hi[1] = Math.max(30, hi[1] - 8);
      return R(n(hi[0]) - 14, 18, 28, 118, "f") + L(36, 54, 218, 54, "b") + L(36, 95, 218, 95, "b") + axes() + smooth(pts, "l") + pts.map(p => C(p[0], p[1], 3, "g")).join("") + C(hi[0], hi[1], 9, "k");
    },
    timeline(r) {
      const rows = r.i(4, 5), h = 104 / rows; let o = "", x = 26; const m = r.i(120, 190);
      for (let i = 0; i < 7; i++) o += L(24 + i * 32, 22, 24 + i * 32, 144, "b") + L(28 + i * 32, 22, 38 + i * 32, 22, "l");
      for (let j = 0; j < rows; j++) { const w = r.f(38, 74); o += R(x, 36 + j * h, Math.min(w, 214 - x), h * .55, ["g", "bf", "f"][j % 3], 2) + (j % 3 === 2 ? R(x, 36 + j * h, Math.min(w, 214 - x), h * .55, "l", 2) : ""); x = Math.min(x + w * r.f(.5, .9), 170); }
      return o + L(m, 30, m, 146, "k") + poly([[m, 14], [m + 8, 22], [m, 30], [m - 8, 22]], "kf", true);
    },
    wave(r) {
      const m = r.i(90, 170); let o = "";
      [44, 84, 124].forEach((y, t) => { o += R(20, y - 17, 200, 34, t === 1 ? "f" : "l"); for (let x = 26; x < 216; x += 6) { const a = 3 + 12 * Math.abs(Math.sin(x / (14 + t * 9) + t)) * r.f(.5, 1); o += L(x, y - a, x, y + a, t === 1 ? "l" : "b"); } });
      return o + L(m, 14, m, 148, "k") + poly([[m - 7, 12], [m + 7, 12], [m, 22]], "kf", true);
    },
    score(r) {
      let o = ""; const hot = r.i(1, 5);
      [36, 100].forEach((y, s) => { for (let i = 0; i < 5; i++) o += L(20, y + i * 7, 220, y + i * 7, "b"); [20, 120, 220].forEach(x => o += L(x, y, x, y + 28, "l"));
        for (let i = 0; i < 6; i++) { const x = 36 + i * 32, q = y + r.i(0, 7) * 3.5, red = !s && i === hot; o += `<ellipse class="${red ? "kf" : "g"}" cx="${x}" cy="${q}" rx="5.4" ry="3.8" transform="rotate(-20 ${x} ${q})"/>` + L(x + 5, q - 1, x + 5, q - 22, red ? "k" : "l"); } });
      return o;
    },
    pose(r) {
      const w = r.f(18, 30), sets = [
        [1, .35, -.35, -1].map(q => { const s = q * w; return [-s - 8, -s + 14, s + 8, s + 30, s, s - 14, -s, -s - 8]; }),
        [[-20, -10, 20, 10, -10, 0, 10, 0], [-60, -90, 60, 90, -34, 30, 34, -30], [-150, -165, 150, 165, -14, -6, 14, 6], [-95, -80, 95, 80, -26, -20, 26, 20]],
        [[-30, 20, 70, 130, -12, -4, 16, 8], [40, 80, 120, 170, -28, -16, 20, 0], [60, 80, 95, 95, -36, -30, 44, 4], [20, 60, 40, 50, -40, -36, 50, 0]],
        [[-15, -5, 15, 5, -8, -4, 8, 4], [-90, -90, 90, 90, -8, -4, 8, 4], [-135, -45, 135, 45, -30, -26, 30, 26], [-40, 40, 40, -40, -50, 20, 50, -20]]];
      const set = sets[r.i(0, 3)], blue = r.i(0, 2), xs = [44, 94, 146, 196], top = xs.map(x => [x, r.f(14, 27)]);
      return L(16, 136, 224, 136, "l") + xs.map((x, i) => man(x, 36, 98, set[i], (blue === 0 ? i % 3 : blue === 1 ? i < 3 : i % 2) ? "b" : "l")).join("") + smooth(top, "k") + top.map(p => C(p[0], p[1], 2.6, "kf")).join("");
    },
    map(r) {
      const a = r.f(-8, 8), blob = q => P(`M${n(50 - q)} ${n(70 + a)}C${n(44 - q)} ${n(26 - q)} ${n(110 + a)} ${n(20 - q)} ${n(150)} ${n(32 - q)}S${n(214 + q)} ${n(66 - a)} ${n(196 + q)} ${n(104)}S${n(130 - a)} ${n(142 + q)} ${n(96)} ${n(128 + q)}S${n(54 - q)} ${n(112)} ${n(50 - q)} ${n(70 + a)}Z`, q ? "b" : "l");
      const e = [r.f(158, 182), r.f(56, 70)];
      return blob(0).replace('"l"', '"f"') + blob(8) + blob(0) + P(`M${n(100 + a)} 27Q84 62 116 82T${n(120 - a)} 134`, "b") + poly([[70, 74], [78, 60], [86, 74]], "l") + poly([[82, 78], [91, 62], [100, 78]], "l") + C(76, 104, 4, "g") + C(140, 112, 4, "g") +
        `<path class="k dash" d="M76 104Q104 124 122 96T${n(e[0])} ${n(e[1] + 6)}"/>` + P(`M${n(e[0])} ${n(e[1] + 6)}C${n(e[0] - 12)} ${n(e[1] - 8)} ${n(e[0] - 8)} ${n(e[1] - 20)} ${n(e[0])} ${n(e[1] - 20)}S${n(e[0] + 12)} ${n(e[1] - 8)} ${n(e[0])} ${n(e[1] + 6)}Z`, "kf");
    },
    plan(r) {
      const a = r.i(84, 108), b = r.i(66, 88), c = r.i(148, 168);
      return R(24, 20, a - 24, b - 20, "f") + R(24, 20, 192, 122, "l") + P(`M${a} 20V${b - 26}M${a} ${b - 10}V${b}M24 ${b}H50M68 ${b}H${c - 30}M${c - 12} ${b}H216M${c} ${b}V112M${c} 130V142`, "l") +
        R(36, 30, 14, 10, "bf") + R(c + 14, 122, 26, 10, "bf") + R(a + 20, 32, 10, 22, "g") + R(36, 118, 22, 12, "g") + C(196, 40, 6, "b") + C(178, 40, 6, "b") +
        P(`M59 142V${b - 16}H${c - 21}V121H${c + 26}`, "k") + poly([[c + 20, 115], [c + 27, 121], [c + 20, 127]], "k") + C(59, 142, 4, "kf");
    },
    section(r) {
      const p = [r.i(96, 112), r.i(64, 82), r.i(40, 54)];
      return P(`M16 132H66V${p[0]}H112V${p[1]}H160V${p[2]}H224V150H16Z`, "f") + P(`M16 132H66V${p[0]}H112V${p[1]}H160V${p[2]}H224`, "l") + [0, 1, 2, 3, 4, 5, 6].map(i => L(30 + i * 28, 150, 40 + i * 28, 140, "b")).join("") + man(38, 102, 30, [-20, 0, 20, 40, 18, 0, -18, -24]) +
        L(206, p[2] - 4, 206, 22, "b") + L(200, 22, 212, 22, "b") + P(`M50 116Q62 ${p[0] - 28} 86 ${p[0] - 4}M96 ${p[0] - 8}Q112 ${p[1] - 28} 134 ${p[1] - 4}M144 ${p[1] - 8}Q160 ${p[2] - 26} 182 ${p[2] - 4}`, "k");
    },
    cone(r) {
      const t = r.f(-10, 10);
      return P(`M52 126L${n(150 + t)} 22A130 130 0 0 1 ${n(206)} ${n(84 + t)}Z`, "f") + R(20, 16, 200, 128, "b") + C(136, 70, 11, "s") + C(172, 92, 9, "s") + R(r.i(84, 100), 34, 26, 10, "g") + R(182, 118, 24, 12, "g") + R(40, 118, 18, 14, "g", 2) +
        L(52, 122, 150 + t, 22, "k") + L(52, 126, 206, 84 + t, "k") + P("M56 40A60 60 0 0 1 28 78", "b") + C(34, 34, 7, "l");
    },
    tree(r) {
      const k = r.i(3, 4), hot = r.i(0, k - 1), xs = Array.from({ length: k }, (_, i) => 120 + (i - (k - 1) / 2) * (184 / k)); let o = "", top = "";
      xs.forEach((x, i) => { const c = i === hot ? "k" : "l", w = 184 / k * .24; if (i !== hot) o += P(`M120 34V54H${n(x)}V76`, c); else top = P(`M120 34V54H${n(x)}V76`, c);
        [-1, 1].forEach(s => { const e = i === hot && s === 1 ? "k" : "l", d = P(`M${n(x)} 86V106H${n(x + s * w)}V124`, e); e === "k" ? top += d : o += d; o += ""; }); });
      return o + top + R(98, 16, 44, 20, "s", 2) + xs.map((x, i) => R(x - 16, 72, 32, 17, i === hot ? "s" : "s", 2) + [-1, 1].map(s => i === hot && s === 1 ? C(x + s * 184 / k * .24, 128, 7, "kf") : C(x + s * 184 / k * .24, 128, 6, "bf")).join("")).join("") + L(108, 26, 132, 26, "b");
    },
    network(r) {
      const p = [[48, 44], [112, 28], [186, 46], [72, 112], [136, 88], [200, 116]].map(([x, y]) => [x + r.f(-9, 9), y + r.f(-8, 8)]), hot = r.i(0, 3), E = [[1, 4], [0, 4], [4, 5], [3, 4]];
      let o = [[0, 1], [1, 2], [0, 3], [2, 5], [2, 4]].concat(E.filter((_, i) => i !== hot)).map(([a, b]) => L(...p[a], ...p[b], "l")).join("");
      o += L(...p[E[hot][0]], ...p[E[hot][1]], "k");
      return o + p.map((q, i) => i === 4 ? C(q[0], q[1], 15, "s") + C(q[0], q[1], 8, "g") : i % 2 ? R(q[0] - 14, q[1] - 10, 28, 20, "s", 2) + L(q[0] - 7, q[1], q[0] + 7, q[1], "b") : C(q[0], q[1], 10, "s") + C(q[0], q[1], 4, "bf")).join("");
    },
    layers() {
      let o = ""; for (let i = 3; i >= 0; i--) { const y = 34 + i * 25, q = [[120, y - 22], [206, y], [120, y + 22], [34, y]]; o += poly(q, "s", true) + (i === 1 ? poly(q, "f", true) + poly(q, "k", true) : ""); }
      return o + poly([[92, 34], [120, 24], [150, 36], [118, 44]], "bf", true);
    },
    sankey(r) {
      const a = r.f(-6, 6), band = (y1, y2, h, c) => P(`M40 ${n(y1)}C110 ${n(y1)} 120 ${n(y2)} 200 ${n(y2)}V${n(y2 + h)}C120 ${n(y2 + h)} 110 ${n(y1 + h)} 40 ${n(y1 + h)}Z`, c);
      return band(24, 20, 40, "f") + band(64, 92 + a, 26, "f") + band(100, 74 + a, 14, "bf") + band(116, 128, 14, "kf") + P("M36 24V90M36 100V130M204 20V60M204 74V118M204 128V142", "l");
    },
    kit(r) {
      const S = [(x, y) => R(x - 15, y - 12, 30, 24, "l"), (x, y) => C(x, y, 14, "l"), (x, y) => poly([[x, y - 15], [x + 16, y + 12], [x - 16, y + 12]], "l", true), (x, y) => P(`M${x - 15} ${y + 12}V${y}A15 15 0 0 1 ${x + 15} ${y}V${y + 12}Z`, "l"), (x, y) => poly([[x - 8, y - 14], [x + 8, y - 14], [x + 15, y], [x + 8, y + 14], [x - 8, y + 14], [x - 15, y]], "l", true), (x, y) => R(x - 6, y - 15, 12, 30, "g") + R(x - 15, y - 6, 30, 12, "g"), (x, y) => C(x, y, 14, "g"), (x, y) => R(x - 14, y - 12, 28, 24, "bf")];
      let o = ""; const off = r.i(0, 7), hot = r.i(0, 7);
      for (let i = 0; i < 8; i++) { const x = 46 + (i % 4) * 50, y = 50 + (i / 4 | 0) * 62; o += (i + (i / 4 | 0)) % 2 ? "" : R(x - 23, y - 26, 46, 52, "f"); o += S[(i * 3 + off) % 8](x, y); if (i === hot) o += R(x - 23, y - 26, 46, 52, "k"); }
      return o;
    },
    board(r) {
      const pic = (x, y, w, h, t) => (t === 0 ? R(x, y, w, h, "f") + P(`M${x} ${y + h}L${n(x + w * .35)} ${n(y + h * .4)}L${n(x + w * .6)} ${n(y + h * .75)}L${n(x + w * .75)} ${n(y + h * .55)}L${x + w} ${y + h}Z`, "bf") :
        t === 1 ? R(x, y, w, h, "bf") : t === 2 ? R(x, y, w, h, "f") + C(x + w / 2, y + h / 2, Math.min(w, h) * .3, "g") : t === 3 ? R(x, y, w, h, "g") :
        t === 4 ? [.25, .5, .75].map(q => L(x + w * q, y, x + w * q, y + h, "b")).join("") : text(x + 7, y + 10, w - 14, Math.max(2, (h - 8) / 9 | 0), "b")) + R(x, y, w, h, "l");
      const a = r.i(-10, 10), q = [
        [[20, 18, 86 + a, 70], [20, 94, 86 + a, 50], [112 + a, 18, 108 - a, 44], [112 + a, 68, 50, 76], [168 + a, 68, 52 - a, 76]],
        [[20, 18, 60, 56], [86, 18, 74 + a, 82], [166 + a, 18, 54 - a, 40], [20, 80, 60, 64], [86, 106, 74 + a, 38], [166 + a, 64, 54 - a, 80]],
        [[20, 18, 130 + a, 84], [156 + a, 18, 64 - a, 39], [156 + a, 63, 64 - a, 39], [20, 108, 62, 36], [88, 108, 62, 36], [156, 108, 64, 36]]][r.i(0, 2)];
      const kinds = [0, 1, 2, 3, 4, 5], k = r.i(0, 5), step = r() < .5 ? 1 : 5, [x, y, w] = q[r.i(0, 2)];
      return q.map((v, i) => pic(...v, kinds[(k + i * step) % 6])).join("") + P(`M${n(x + w / 2)} ${y + 2}L${n(x + w / 2 + 7)} ${y - 9}`, "k") + C(x + w / 2, y + 2, 5, "kf");
    },
    swatches(r) {
      let o = ""; const hot = r.i(0, 4), cl = ["g", "bf", "f", "bf", "g"], op = [1, 1, 1, .5, .5];
      for (let i = 0; i < 5; i++) { const x = 20 + i * 41, y = i === hot ? 14 : 24; o += `<g opacity="${op[i]}">` + R(x, y, 35, 76, i === hot ? "kf" : cl[i]) + "</g>" + R(x, y, 35, 104, "l") + text(x + 6, y + 86, 22, 2, "b", 8); }
      return o;
    },
    scene(r) {
      const h = r.i(78, 96), v = r.i(92, 152), sx = v + r.i(24, 44);
      return R(20, 18, 200, 124, "f") + [30, 80, 160, 215].map(x => L(v, h, x, 142, "b")).join("") + P(`M20 ${h}L58 ${h - 34}L84 ${h - 12}L108 ${h - 26}L136 ${h}Z`, "bf") + R(28, h - 48, 26, 142 - h + 40, "g") + R(192, h - 30, 28, 142 - h + 30, "g") + L(20, h, 220, h, "l") + R(20, 18, 200, 124, "l") + C(sx, h - 32, 11, "kf") + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return L(sx + 16 * Math.cos(a), h - 32 + 16 * Math.sin(a), sx + 21 * Math.cos(a), h - 32 + 21 * Math.sin(a), "k"); }).join("");
    },
    figure(r) {
      const w = r.f(11, 17), hs = [104, r.f(80, 108), r.f(60, 96), r.f(88, 108)];
      return [32, 58, 84, 110, 136].map(y => L(18, y, 222, y, "b")).join("") + hs.map((h, i) => body(46 + i * 49, 136 - h, h, w * (i === 2 ? .6 : 1), i === 0 ? "g" : "s")).join("") + P(`M${n(95 + w)} 82L118 60`, "k") + C(95 + w * .5, 87, 7, "k");
    },
    face(r) {
      const t = r.i(0, 2);
      return [52, 120, 188].map((x, i) => { const m = [`M${x - 9} 104Q${x} 114 ${x + 9} 104`, `M${x - 9} 110Q${x} 98 ${x + 9} 110`, `M${x - 6} 104A6 7 0 1 0 ${x + 6} 104A6 7 0 1 0 ${x - 6} 104`][(i + t) % 3];
        return P(`M${x - 27} 66A27 32 0 0 1 ${x + 27} 66Q${x + 26} 112 ${x} 128Q${x - 26} 112 ${x - 27} 66Z`, i === 1 ? "f" : "s") + (i === 1 ? P(`M${x - 27} 66A27 32 0 0 1 ${x + 27} 66Q${x + 26} 112 ${x} 128Q${x - 26} 112 ${x - 27} 66Z`, "l") : "") + L(x, 26, x, 136, "b") + L(x - 32, 78, x + 32, 78, "b") + C(x - 11, 77, 3, "g") + C(x + 11, 77, 3, "g") + P(`M${x} 82L${x - 3} 92H${x + 2}`, "l") + P(m, i === 1 ? "k" : "l"); }).join("");
    },
    screen(r) {
      const side = r() < .5, x = side ? 74 : 32;
      return R(24, 18, 192, 124, "l", 4) + L(24, 34, 216, 34, "l") + [32, 40, 48].map(q => C(q, 26, 2, "g")).join("") + (side ? R(25, 35, 42, 106, "f") + text(32, 48, 26, 5, "b", 12) : "") +
        R(x, 44, 206 - x, 38, "f") + L(x, 44, 206, 82, "b") + L(206, 44, x, 82, "b") + R(x, 44, 206 - x, 38, "l") + text(x, 94, (206 - x) * .5, 4, "b", 10) + R(162, 96, 44, 18, "kf", 3) + R(154, 88, 60, 34, "k", 0);
    },
    mark(r) {
      const v = r.i(0, 1);
      return [36, 80, 124].map(y => L(16, y, 224, y, "b")).join("") + [76, 120, 164].map(x => L(x, 12, x, 148, "b")).join("") + C(120, 80, 44, "b") +
        (v ? poly([[76, 124], [108, 36], [132, 36], [164, 124], [142, 124], [135, 104], [105, 104], [98, 124]], "g", true) + poly([[111, 87], [120, 61], [129, 87]], "s", true) : P("M120 36A44 44 0 1 0 164 80H142A22 22 0 1 1 120 58Z", "g")) + (v ? C(120, 80, 62, "k") : R(76, 36, 88, 88, "k"));
    },
    document(r) {
      const y = r.i(70, 104);
      return R(76, 14, 104, 132, "f") + R(64, 14, 108, 132, "s") + L(76, 30, 128, 30, "g2") + text(76, 44, 84, 10, "b", 10) + (r() < .5 ? R(126, 52, 36, 28, "f") + R(126, 52, 36, 28, "l") : "") + L(76, y + (4 - (y - 44) % 10), 146, y + (4 - (y - 44) % 10), "k") + P(`M184 ${y - 8}V${y + 14}`, "k") + text(190, y - 4, 26, 2, "b", 9);
    },
    deck(r) {
      return R(58, 16, 160, 92, "b") + R(42, 28, 160, 92, "s") + R(24, 42, 160, 92, "s") + L(38, 62, 100, 62, "g2") + text(38, 78, 58, 4, "b", 11) + [18, 30, r.i(22, 38), 48].map((h, i) => R(116 + i * 15, 118 - h, 10, h, i === 3 ? "kf" : "bf")).join("");
    },
    checklist(r) {
      const k = r.i(2, 4); let o = R(50, 14, 140, 132, "s") + L(64, 30, 120, 30, "g2");
      for (let i = 0; i < 5; i++) { const y = 44 + i * 20; o += R(64, y, 11, 11, "l", 1) + L(84, y + 6, 84 + r.f(50, 90), y + 6, "b") + (i < k ? P(`M66 ${y + 5}L69 ${y + 9}L75 ${y}`, i === k - 1 ? "k" : "l") : ""); }
      return o;
    },
    profile() {
      return R(24, 20, 192, 120, "s") + R(36, 32, 54, 60, "f") + C(63, 54, 12, "g") + P("M42 92Q44 70 63 70T84 92Z", "g") + R(36, 32, 54, 60, "l") + L(104, 38, 164, 38, "g2") + text(104, 52, 96, 3, "b", 10) + [94, 108, 122].map((y, i) => L(104, y, 200, y, "b") + C([176, 130, 158][i], y, 4.5, i === 0 ? "kf" : "g")).join("") + text(36, 106, 50, 3, "b", 10);
    },
    canvas(r) {
      let o = ""; const hx = r.i(0, 3); let hot = "";
      for (let i = 0; i < 4; i++) { const x = 20 + i * 51, k = r.i(1, 3); o += R(x, 18, 47, 124, "f") + L(x + 7, 28, x + 32, 28, "l"); for (let j = 0; j < k; j++) { const c = R(x + 5, 38 + j * 34, 37, 28, "s") + text(x + 11, 48 + j * 34, 24, 2, "b", 8); o += c; if (i === hx && j === 0) hot = R(x + 5, 38, 37, 28, "k"); } }
      return o + hot;
    }
  };

  window.drawArtifact = (form, name) => {
    let s = 2166136261;
    for (const ch of name) s = Math.imul(s ^ ch.codePointAt(0), 16777619);
    const r = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    r.f = (a, b) => a + r() * (b - a);
    r.i = (a, b) => Math.floor(a + r() * (b - a + 1));
    return `<svg class="drawing" viewBox="0 0 240 160" aria-hidden="true">${(FORMS[form] || FORMS.document)(r)}</svg>`;
  };
  window.ARTIFACT_FORMS = Object.keys(FORMS);
})();
