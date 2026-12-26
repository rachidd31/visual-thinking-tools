(() => {
  "use strict";
  const $ = s => document.querySelector(s), { PIECES, picture, items, read, write, most, esc } = FRAME;
  const KEY = "vt-guides";
  let all = {}, id = null, at = null;
  try { all = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  // Stored guides pass through the same cleaning as links: the browser's storage is not a safe place either.
  all = Object.fromEntries(Object.entries(all).flatMap(([k, g]) => { const c = FRAME.clean(g); return c && /^[a-z0-9]+$/.test(k) ? [[k, { ...c, up: /^[a-z0-9]+$/.test(g.up || "") ? g.up : undefined, t: +g.t || 0 }]] : []; }));
  let kept = true;
  function save() { try { localStorage.setItem(KEY, JSON.stringify(all)); kept = true; } catch (e) { kept = false; } }
  const make = (g, k = Math.random().toString(36).slice(2, 9)) => { all[k] = { ...g, t: Date.now() }; save(); return k; };
  const has = (g, p) => items(p, g.pieces[p]).length > 0;
  const words = (g, q) => q.head || q.text;

  function crumbs(g) {
    const up = []; let k = g.up;
    while (k && all[k] && up.length < 6 && !up.includes(k)) { up.unshift(k); k = all[k].up; }
    return up.map(u => `<a href="#${u}/all">${esc(all[u].goal)}</a> / `).join("");
  }
  function show(name) { for (const m of ["list", "edit", "whole"]) $("#" + m).hidden = m !== name; }

  function home(note = "") {
    id = null; show("list"); document.title = "Your guides | Visual Thinking Tools"; $("#note").textContent = note;
    const mine = Object.entries(all).filter(([, g]) => !g.up || !all[g.up]).sort((a, b) => b[1].t - a[1].t);
    $("#mine").hidden = !mine.length;
    $("#mytiles").innerHTML = mine.map(([k, g]) => { const p = ["how", "what", "why", ...PIECES.map(q => q.id)].find(q => has(g, q)); return `<a class="goal" href="#${k}/${p ? "all" : "why"}"><span class="shot">${p ? picture(p, g.pieces[p], g.goal) : picture("why", [])}</span><strong>${esc(g.goal)}</strong></a>`; }).join("");
  }

  const strip = () => { const g = all[id]; $("#strip").innerHTML = PIECES.map(p => `<li class="${has(g, p.id) ? "full" : ""}"><a href="#${id}/${p.id}"${p.id === at ? ' aria-current="step"' : ""}><span class="mini" aria-hidden="true">${has(g, p.id) ? picture(p.id, g.pieces[p.id], g.goal) : ""}</span><span>${p.name}</span></a></li>`).join(""); };
  const child = text => Object.keys(all).find(k => all[k].up === id && all[k].goal === text);

  function draw() {
    const g = all[id], p = FRAME.piece(at), mine = has(g, at), host = $("#picture");
    host.classList.toggle("example", !mine);
    host.innerHTML = mine ? picture(at, g.pieces[at], g.goal) : picture(at, p.eg, FRAME.EXAMPLE, "Example. " + p.name);
    const a = items(at, g.pieces[at]), red = a.find(q => q.red), n = a.length;
    if (mine) host.querySelectorAll(".item").forEach(e => { e.setAttribute("tabindex", "0"); e.setAttribute("role", "button"); e.setAttribute("aria-label", (at === "today" ? "Mark as done: " : "Make this the red one: ") + a[e.dataset.i].text); });
    $("#tip").textContent = !mine ? `An example: ${FRAME.EXAMPLE.toLowerCase()}. Write your own lines and the picture is yours.` : at === "today" ? (red ? "Tap a line when it is done." : "All done. What is next?") : "Tap the piece that matters most. It turns red.";
    $("#warn").textContent = !kept ? "This browser does not let the page save. Copy the link at the end to keep your guide." : n > most(at) ? `${most(at)} fit in one picture. Join some, or break one down into its own guide.` : "";
    const b = $("#deeper"), can = red && (at === "what" || at === "how");
    b.hidden = !can;
    if (can) { b.textContent = `${child(words(g, red)) ? "Open" : "Break down"}: ${words(g, red)}`; b.dataset.goal = words(g, red); }
  }
  function edit(first) {
    const g = all[id], i = PIECES.findIndex(p => p.id === at), p = PIECES[i];
    show("edit"); document.title = `${p.name}, ${g.goal} | Visual Thinking Tools`;
    $("#crumb").innerHTML = crumbs(g) + `<a href="#${id}/all">${esc(g.goal)}</a>`;
    $("#question").textContent = p.ask; $("#hint").textContent = p.how;
    const t = $("#lines"); t.value = (g.pieces[at] || []).join("\n"); t.placeholder = p.eg.map(l => l.replace(/^\* /, "")).join("\n");
    $("#prev").disabled = !i; $("#next").textContent = i < PIECES.length - 1 ? `Next: ${PIECES[i + 1].name.toLowerCase()}` : "See the whole guide";
    draw(); strip();
    const li = $("#strip").children[i], st = $("#strip"); st.scrollLeft = li.offsetLeft - st.clientWidth / 2 + li.offsetWidth / 2;
    if (!first) $("#question").focus({ preventScroll: true });
    if (matchMedia("(min-width: 901px)").matches) t.focus({ preventScroll: true }); else scrollTo(0, 0);
  }
  function whole() {
    const g = all[id], done = PIECES.filter(p => has(g, p.id)), rest = PIECES.filter(p => !has(g, p.id));
    show("whole"); document.title = `${g.goal} | Visual Thinking Tools`;
    $("#crumb2").innerHTML = crumbs(g) + (g.up ? esc(g.goal) : ""); $("#title").textContent = g.goal; $("#said").textContent = "";
    $("#help").hidden = !rest.length;
    $("#guesses").hidden = !g.guesses?.length;
    $("#guesses").innerHTML = g.guesses?.length ? `<strong>Check these guesses</strong><ul>${g.guesses.map(q => `<li>${esc(q)}</li>`).join("")}</ul>` : "";
    // The next action comes first: a guide is for doing.
    const order = [...done.filter(p => p.id === "today"), ...done.filter(p => p.id !== "today")];
    $("#sheets").innerHTML = order.map(p => `<section><h2><a href="#${id}/${p.id}">${p.ask}</a></h2>${picture(p.id, g.pieces[p.id], g.goal)}</section>`).join("")
      + rest.map(p => `<section class="none"><h2>${p.ask}</h2><a class="empty" href="#${id}/${p.id}">Answer this one</a></section>`).join("");
    const kids = Object.entries(all).filter(([, k]) => k.up === id);
    if (kids.length) $("#sheets").insertAdjacentHTML("beforeend", kids.map(([k, c]) => `<section class="none"><h2>${esc(c.goal)}</h2><a class="empty" href="#${k}/all">Open this smaller guide</a></section>`).join(""));
    scrollTo(0, 0); $("#title").focus({ preventScroll: true });
  }

  function route(first) {
    const h = location.hash.slice(1);
    if (h.startsWith("new=")) {
      let t = ""; try { t = decodeURIComponent(h.slice(4)); } catch (e) {}
      const g = FRAME.clean({ goal: t });
      return g ? location.replace(`#${make(g)}/why`) : home();
    }
    if (h.startsWith("g=")) {
      const g = FRAME.unpack(h.slice(2));
      if (!g) return home("This link is broken or cut off. Ask for it again.");
      // The same link always opens the same guide, and never overwrites your changes to it.
      let n = 5381; for (const c of h) n = (n * 33 ^ c.charCodeAt(0)) >>> 0;
      const k = "l" + n.toString(36); if (!all[k]) make(g, k);
      return location.replace(`#${k}/all`);
    }
    const [k, p] = h.split("/");
    if (!Object.hasOwn(all, k)) return home(h ? "This guide is not saved in this browser." : "");
    id = k; at = p;
    if (FRAME.piece(p)) edit(first); else whole();
  }

  const keep = lines => { const g = all[id]; if (lines.some(l => l.trim())) g.pieces[at] = lines; else delete g.pieces[at]; g.t = Date.now(); save(); draw(); strip(); };
  $("#lines").addEventListener("input", e => keep(e.target.value.split("\n").map(l => l.slice(0, 140)).slice(0, 12)));
  function tap(e) {
    const el = e.target.closest?.(".item"); if (!el || !has(all[id], at)) return;
    const i = +el.dataset.i; let n = -1;
    const lines = all[id].pieces[at].map(l => { const q = read(l); if (!q.text) return l; n++; if (at === "today") { if (n === i) { q.done = !q.done; q.red = false; } } else q.red = n === i; return write(q); });
    keep(lines); $("#lines").value = lines.join("\n");
    if (e.type === "keydown") $(`#picture .item[data-i="${i}"]`)?.focus();
  }
  $("#picture").addEventListener("click", tap);
  $("#picture").addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tap(e); } });
  $("#deeper").addEventListener("click", e => { const t = e.currentTarget.dataset.goal, k = child(t); location.hash = k ? `${k}/all` : `${make({ ...FRAME.clean({ goal: t }), up: id })}/why`; });
  const step = by => { const i = PIECES.findIndex(p => p.id === at) + by; location.hash = `${id}/${PIECES[i]?.id || "all"}`; };
  $("#next").addEventListener("click", () => step(1));
  $("#prev").addEventListener("click", () => step(-1));
  $("#goalform").addEventListener("submit", e => { e.preventDefault(); const g = FRAME.clean({ goal: $("#goal").value }); if (g) { $("#goal").value = ""; location.hash = `${make(g)}/why`; } });

  async function copy(text) { try { await navigator.clipboard.writeText(text); return true; } catch (e) { return false; } }
  $("#copy").addEventListener("click", async () => {
    const { up, t, ...g } = all[id], url = location.href.split("#")[0] + "#g=" + FRAME.pack(g);
    $("#said").textContent = await copy(url) ? "Link copied. The whole guide is inside the link, so anyone with it can read it." : "";
    if (!$("#said").textContent) window.prompt("Copy this link:", url);
  });
  $("#print").addEventListener("click", () => window.print());
  $("#drop").addEventListener("click", () => { if (!confirm(`Delete "${all[id].goal}"? This can't be undone.`)) return; const up = all[id].up; delete all[id]; save(); location.hash = up && all[up] ? `${up}/all` : ""; });
  $("#help").addEventListener("click", () => { $("#answer").value = ""; $("#aiwarn").textContent = "Your own lines stay as they are."; $("#ai").showModal(); });
  $("#copyask").addEventListener("click", async e => { const text = FRAME.prompt(all[id]), b = e.currentTarget; if (await copy(text)) b.textContent = "Copied"; else window.prompt("Copy this request:", text); setTimeout(() => { b.textContent = "Copy the request"; }, 1800); });
  $("#draw").addEventListener("click", () => {
    const got = FRAME.parse($("#answer").value), g = all[id];
    if (!got || !Object.keys(got.pieces).length) { $("#aiwarn").textContent = "No guide found in this text. Paste the whole reply, from the first { to the last }."; return; }
    for (const p of PIECES) if (!has(g, p.id) && got.pieces[p.id]) g.pieces[p.id] = got.pieces[p.id];
    if (got.guesses) g.guesses = got.guesses; if (got.red) g.red = got.red;
    save(); $("#ai").close(); whole();
  });

  function setTheme(t) {
    document.documentElement.dataset.theme = t;
    const b = $("#themeBtn"), dark = t === "dark";
    b.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    b.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${dark ? '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/>' : '<path d="M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5z"/>'}</svg>`;
  }
  setTheme(document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  $("#themeBtn").addEventListener("click", () => { const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; setTheme(t); try { localStorage.setItem("vt-theme", t); } catch (e) {} });
  addEventListener("hashchange", () => route(false));
  route(true);
})();
