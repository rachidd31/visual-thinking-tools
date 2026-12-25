(() => {
  "use strict";
  const { fields, stages, tools } = window.CATALOG;
  const $ = s => document.querySelector(s);
  const CATS = Object.assign({}, ...fields.map(f => f.categories));
  const TEXT = ["n", "c", "s", "f", "p", "i", "o", "st", "ex", "img", "customLlmPrompt", "customImgPrompt"];
  const LEGACY_COUNT = 275; // built-in cards when edits were stored by list position

  // What each group of drawings helps you see. Every form belongs to exactly one question.
  const QUESTIONS = [
    { id: "compare", q: "How do these compare?", kind: "Grids and charts", show: "matrix", forms: ["matrix", "table", "quad", "venn", "bars"] },
    { id: "next", q: "What happens next?", kind: "Flows and sequences", show: "flow", forms: ["flow", "state", "cycle", "panels", "funnel"] },
    { id: "time", q: "How does it change over time?", kind: "Curves and timelines", show: "curve", forms: ["curve", "timeline", "wave", "score", "pose"] },
    { id: "where", q: "Where is everything?", kind: "Maps and plans", show: "map", forms: ["map", "plan", "section", "cone"] },
    { id: "parts", q: "What is it made of?", kind: "Trees and networks", show: "tree", forms: ["tree", "network", "layers", "sankey", "kit"] },
    { id: "look", q: "How should it look?", kind: "Boards and sheets", show: "scene", forms: ["board", "swatches", "scene", "figure", "face", "screen", "mark"] },
    { id: "decide", q: "What did we decide?", kind: "Briefs and guides", show: "document", forms: ["document", "deck", "checklist", "profile", "canvas"] }
  ];
  const FORM_NAMES = {
    matrix: "Matrix", table: "Table", quad: "Four quadrants", venn: "Overlapping sets", bars: "Bar chart", flow: "Flowchart", state: "States", cycle: "Loop",
    panels: "Panels", funnel: "Funnel", curve: "Curve", timeline: "Timeline", wave: "Audio tracks", score: "Sheet music", pose: "Poses", map: "Map", plan: "Floor plan",
    section: "Side view", cone: "Sightlines", tree: "Tree", network: "Network", layers: "Layers", sankey: "Branching flow", kit: "Set of parts", board: "Image board",
    swatches: "Swatches", scene: "Scene", figure: "Figures", face: "Faces", screen: "Screen", mark: "Lettering", document: "Document", deck: "Slides", checklist: "Checklist",
    profile: "Profile", canvas: "Columns of notes"
  };
  const questionOf = form => QUESTIONS.find(q => q.forms.includes(form));

  /* ---------- Storage ---------- */
  const read = (key, fallback) => {
    try { const v = JSON.parse(localStorage.getItem(key)); return v === null ? fallback : v; } catch (e) { return fallback; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (e) { toast("Your browser could not save this. Its storage may be full or turned off."); return false; }
  };
  const isObject = v => v && typeof v === "object" && !Array.isArray(v);
  // Keep known fields only, as text, so stored or imported data cannot break the page.
  const clean = raw => Object.fromEntries(TEXT.filter(k => raw[k] !== undefined && raw[k] !== null).map(k => [k, String(raw[k]).trim()]));

  // Brings data saved by earlier versions forward.
  function migrate() {
    const version = Number(read("vt-overrides-version", 1));
    if (version < 2) {
      // Edits used to be stored by list position.
      const names = tools.slice(0, LEGACY_COUNT).map(t => t.n), next = {};
      customs().forEach(c => { if (!names.includes(c.n)) names.push(c.n); });
      Object.entries(read("vt-card-overrides", {}) || {}).forEach(([id, v]) => { if (names[+id]) next[names[+id]] = v; });
      write("vt-card-overrides", next);
    }
    if (version < 3) {
      // Every edit also stored the card's stock photo; drawings replace those.
      const stock = v => { if (isObject(v) && /^https:\/\/images\.unsplash\.com\/.*\?w=640&h=400&fit=crop$/.test(v.img || "")) delete v.img; return v; };
      const edits = read("vt-card-overrides", {}) || {};
      Object.values(edits).forEach(stock);
      write("vt-card-overrides", edits);
      write("vt-custom-cards", customs().map(stock));
      write("vt-overrides-version", 3);
    }
  }
  function customs() { const v = read("vt-custom-cards", []); return Array.isArray(v) ? v.filter(c => isObject(c) && c.n) : []; }

  /* ---------- Cards ---------- */
  let cards = [], byKey = new Map(), bySlug = new Map(), saved;
  const slugify = s => s.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "artifact";

  function makeCard(key, data, own) {
    let slug = slugify(key), i = 2;
    while (bySlug.has(slug)) slug = `${slugify(key)}-${i++}`;
    const card = { key, slug, own, base: data };
    apply(card, {});
    cards.push(card); byKey.set(key, card); bySlug.set(slug, card);
    return card;
  }
  // A card is its original data with the person's edits on top.
  function apply(card, edits) {
    const d = { ...card.base, ...clean(edits) };
    if (!CATS[d.c]) d.c = CATS[card.base.c] ? card.base.c : "research";
    if (!stages.includes(d.s)) d.s = stages.includes(card.base.s) ? card.base.s : stages[0];
    if (!questionOf(d.f)) d.f = guessForm(d.n);
    card.d = d;
    card.find = { n: fold(d.n), meta: fold(`${CATS[d.c]} ${d.s} ${FORM_NAMES[d.f]}`), p: fold(d.p || ""), rest: fold(`${d.ex || ""} ${d.o || ""} ${d.st || ""}`) };
    card.node = null;
  }
  function guessForm(name) {
    const hit = [[/matrix|grid/i, "matrix"], [/flow|process/i, "flow"], [/curve|graph|arc/i, "curve"], [/timeline|schedule|roadmap|gantt/i, "timeline"], [/tree|hierarchy/i, "tree"], [/loop|cycle/i, "cycle"],
      [/storyboard|panel/i, "panels"], [/plan|layout/i, "plan"], [/map/i, "map"], [/board|gallery/i, "board"], [/table|list|sheet/i, "table"], [/chart/i, "bars"], [/network|diagram/i, "network"], [/screen|wireframe|mockup/i, "screen"], [/check/i, "checklist"]].find(([re]) => re.test(name));
    return hit ? hit[1] : "document";
  }
  const fold = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  function loadCards() {
    migrate();
    tools.forEach(t => makeCard(t.n, t, false));
    const edits = read("vt-card-overrides", {}) || {};
    customs().forEach(c => {
      const same = byKey.get(c.n);
      if (same) apply(same, { ...c, ...(edits[c.n] || {}) }); // the person's version of a card that is now built in
      else makeCard(c.n, clean(c), true);
    });
    Object.entries(edits).forEach(([key, v]) => {
      const card = byKey.get(key);
      if (card && isObject(v)) apply(card, { ...Object.fromEntries(Object.entries(card.d)), ...v });
    });
    const now = read("vt-saved", null);
    if (Array.isArray(now)) saved = new Set(now.filter(k => byKey.has(k)));
    else {
      // Favorites and bookmarks did the same job; both are now "saved". They were stored by displayed name.
      const old = [...(read("vt-favs", []) || []), ...(read("vt-marks", []) || [])];
      saved = new Set(old.map(n => cards.find(c => c.d.n === n)).filter(Boolean).map(c => c.key));
      write("vt-saved", [...saved]);
    }
  }

  /* ---------- State, kept in the address so any view can be shared ---------- */
  const state = { q: "", shape: "", stage: "", field: "", saved: false, open: "" };
  function readHash() {
    const h = new URLSearchParams(location.hash.slice(1));
    state.q = h.get("q") || "";
    state.shape = QUESTIONS.some(x => x.id === h.get("shape")) ? h.get("shape") : "";
    state.stage = stages.includes(h.get("stage")) ? h.get("stage") : "";
    state.field = CATS[h.get("field")] ? h.get("field") : "";
    state.saved = h.has("saved");
    state.open = bySlug.has(h.get("open")) ? h.get("open") : "";
  }
  function writeHash(push) {
    const h = new URLSearchParams();
    ["q", "shape", "stage", "field", "open"].forEach(k => { if (state[k]) h.set(k, state[k]); });
    if (state.saved) h.set("saved", "1");
    const s = h.toString(), url = s ? "#" + s : location.pathname + location.search;
    if (("#" + s) === location.hash || (!s && !location.hash)) return;
    history[push ? "pushState" : "replaceState"](push ? { vt: 1 } : history.state, "", url);
  }

  /* ---------- Search ---------- */
  function score(card, words) {
    let total = 0;
    for (const w of words) {
      const { n, meta, p, rest } = card.find, at = n.indexOf(w);
      if (at === 0) total += 60;
      else if (at > 0) total += /[^a-z0-9]/.test(n[at - 1]) ? 45 : 25;
      else if (meta.includes(w)) total += 15;
      else if (p.includes(w)) total += 8;
      else if (rest.includes(w)) total += 3;
      else return 0;
    }
    return total + (card.find.n === words.join(" ") ? 100 : 0);
  }
  const words = () => fold(state.q).split(/\s+/).filter(Boolean);
  // "skip" leaves one filter out, to count what each of its options would give.
  const passes = (c, skip) =>
    (!state.saved || saved.has(c.key)) &&
    (skip === "shape" || !state.shape || questionOf(c.d.f).id === state.shape) &&
    (skip === "stage" || !state.stage || c.d.s === state.stage) &&
    (skip === "field" || !state.field || c.d.c === state.field);

  function results() {
    const w = words();
    if (!w.length) return cards.filter(c => passes(c));
    return cards.map(c => [c, passes(c) ? score(c, w) : 0]).filter(x => x[1]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
  }
  function tally(skip, get) {
    const w = words(), out = {};
    cards.forEach(c => { if (passes(c, skip) && (!w.length || score(c, w))) out[get(c)] = (out[get(c)] || 0) + 1; });
    return out;
  }

  /* ---------- Rendering ---------- */
  function el(tag, props = {}, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k === "class") e.className = v;
      else if (k === "html") e.innerHTML = v; // only ever our own drawings and icons
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else if (v !== false && v !== undefined) e.setAttribute(k, v === true ? "" : v);
    }
    e.append(...kids.filter(x => x !== null && x !== undefined));
    return e;
  }
  const BOOKMARK = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3h10v14l-5-4-5 4z"/></svg>';
  function picture(card, cls) {
    const url = card.d.img;
    if (url && /^https?:\/\//i.test(url)) {
      const box = el("span", { class: cls });
      const img = el("img", { src: url, alt: "", loading: "lazy" });
      img.addEventListener("error", () => { box.innerHTML = drawArtifact(card.d.f, card.key); });
      box.append(img);
      return box;
    }
    return el("span", { class: cls, html: drawArtifact(card.d.f, card.key) });
  }
  function node(card) {
    if (card.node) return card.node;
    const open = el("button", { class: "open", onclick: () => show(card) }, picture(card, "pic"),
      el("span", { class: "name" }, card.d.n), el("span", { class: "meta" }, CATS[card.d.c]));
    const save = el("button", { class: "save", html: BOOKMARK, onclick: () => toggleSave(card) });
    card.node = el("li", { class: "card" }, open, save);
    card.saveBtn = save; card.openBtn = open;
    syncSave(card);
    return card.node;
  }
  function syncSave(card) {
    if (!card.node) return;
    const on = saved.has(card.key);
    card.saveBtn.setAttribute("aria-pressed", on);
    card.saveBtn.setAttribute("aria-label", `Save ${card.d.n}`);
    card.saveBtn.title = on ? "Saved. Click to remove." : "Save";
  }

  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let shown = [];

  function render(animate = true) {
    const list = results(), grid = $("#grid"), limit = innerHeight + 200;
    // Remember where visible cards were, so the ones that stay can glide to their new place.
    const before = new Map();
    if (animate && !calm.matches) for (const c of shown) {
      const b = c.node?.isConnected && c.node.getBoundingClientRect();
      if (b && b.bottom > -200 && b.top < limit) before.set(c, b);
    }
    const kids = [];
    if (state.saved) stages.forEach(s => {
      const group = list.filter(c => c.d.s === s);
      if (group.length) kids.push(el("li", { class: "group" }, el("h2", {}, s)), ...group.map(node));
    });
    else kids.push(...list.map(node));
    grid.replaceChildren(...kids);
    shown = list;

    if (before.size) for (const c of list) {
      const b = c.node.getBoundingClientRect(), a = before.get(c);
      if (b.top > limit) { if (!state.saved) break; continue; }
      if (a) {
        const x = a.left - b.left, y = a.top - b.top;
        if (Math.abs(x) + Math.abs(y) > 1) c.node.animate([{ translate: `${x}px ${y}px` }, { translate: "0 0" }], { duration: 320, easing: "cubic-bezier(.2,.8,.2,1)" });
      } else c.node.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });
    }
    renderControls(list.length);
  }

  function renderControls(count) {
    const filtered = state.shape || state.stage || state.field || state.q;
    $("#intro").hidden = state.saved;
    $("#savedHead").hidden = !state.saved;
    $("#copyPlan").hidden = !count;
    $("#savedBtn").setAttribute("aria-pressed", state.saved);
    $("#savedCount").textContent = saved.size;
    $("#total").textContent = cards.length;
    const q = $("#q"); if (q.value !== state.q) q.value = state.q;
    q.placeholder = `Search ${cards.length} artifacts`;

    const shapes = tally("shape", c => questionOf(c.d.f).id), st = tally("stage", c => c.d.s), fl = tally("field", c => c.d.c);
    document.querySelectorAll(".question").forEach(b => press(b, state.shape === b.dataset.v, shapes[b.dataset.v]));
    document.querySelectorAll(".stage").forEach(b => press(b, state.stage === b.dataset.v, st[b.dataset.v]));
    document.querySelectorAll(".field").forEach(b => { press(b, state.field === b.dataset.v, fl[b.dataset.v]); b.lastChild.textContent = fl[b.dataset.v] || 0; });
    const sel = $("#fieldSelect");
    sel.querySelectorAll("option").forEach(o => { if (o.value) { o.textContent = `${CATS[o.value]} (${fl[o.value] || 0})`; o.disabled = !fl[o.value] && o.value !== state.field; } });
    sel.value = state.field;

    $("#status").textContent = count ? `${count} ${count === 1 ? "artifact" : "artifacts"}` : "";
    $("#clearBtn").hidden = !filtered || !count;

    const empty = $("#empty");
    empty.hidden = !!count;
    $("#grid").hidden = !count;
    if (!count) {
      const none = state.saved && !filtered;
      empty.replaceChildren(
        el("h2", {}, none ? "Nothing saved yet" : state.q ? `Nothing matches “${state.q}” here` : "Nothing matches these filters"),
        el("p", {}, none ? "Use the bookmark on any drawing to collect the artifacts for a project. They appear here in the order you would make them." : "Try fewer words, or clear the filters to see everything."),
        el("button", { class: "btn solid", onclick: () => none ? set({ saved: false }) : clearFilters() }, none ? "Browse artifacts" : "Clear filters"));
    }
  }
  function press(b, on, n) { b.setAttribute("aria-pressed", on); b.disabled = !n && !on; }

  function set(change, animate) {
    Object.assign(state, change);
    writeHash(false);
    render(animate);
  }
  const clearFilters = () => set({ q: "", shape: "", stage: "", field: "" });

  /* ---------- Saving ---------- */
  function toggleSave(card) {
    const on = !saved.has(card.key);
    on ? saved.add(card.key) : saved.delete(card.key);
    write("vt-saved", [...saved]);
    syncSave(card);
    card.saveBtn?.classList.toggle("pop", on);
    if (state.saved) render(); else renderControls(shown.length);
    return on;
  }
  function planText() {
    const list = results();
    return stages.map(s => [s, list.filter(c => c.d.s === s)]).filter(x => x[1].length)
      .map(([s, g]) => `## ${s}\n\n` + g.map(c => `- [ ] **${c.d.n}**: ${(c.d.p || "").split(/(?<=\.)\s/)[0]}`).join("\n")).join("\n\n") + "\n";
  }

  /* ---------- Detail ---------- */
  const detail = $("#detail");
  let current = null;

  function assistantPrompt(d) {
    return d.customLlmPrompt || [
      `Help me make this artifact for my project: ${d.n}.`,
      d.p && `What it is for: ${d.p}`, d.i && `What it needs: ${d.i}`, d.o && `What I should end up with: ${d.o}`, d.st && `Layout: ${d.st}`,
      "First ask me, in one message, for any of those inputs I have not given you. Then make it with my content, and mark anything you assumed as an assumption.",
      d.ex && `For the level of detail only, here is an example from another project. Do not reuse its facts: ${d.ex}`
    ].filter(Boolean).join("\n\n");
  }
  function imagePrompt(d) {
    return d.customImgPrompt || [`A finished ${d.n} on a clean page, seen straight on.`, d.st && `Layout: ${d.st}`, d.ex && `Subject: ${d.ex}`,
      "Clear hierarchy, generous spacing, a limited palette with one accent color. Keep written text short. Landscape, 3:2."].filter(Boolean).join(" ");
  }
  function related(card) {
    const q = questionOf(card.d.f).id;
    return cards.filter(c => c !== card).map(c => [c, (c.d.c === card.d.c ? 3 : 0) + (c.d.f === card.d.f ? 2 : questionOf(c.d.f).id === q ? 1 : 0) + (c.d.s === card.d.s ? .5 : 0)])
      .sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]);
  }

  function fillDetail(card, sketch) {
    const d = card.d;
    const save = el("button", { class: "btn solid", onclick: () => { label(toggleSave(card)); } });
    const label = on => { save.textContent = on ? "Remove from saved" : "Save"; };
    label(saved.has(card.key));
    const row = (t, v) => v ? el("div", {}, el("dt", {}, t), el("dd", {}, v)) : null;
    const prompt = (title, text) => el("details", { class: "prompt" }, el("summary", {}, title), el("pre", {}, text));
    $("#dBody").replaceChildren(
      el("div", { class: "dpic" + (sketch ? " sketch" : "") }, picture(card, "paper"),
        el("div", { class: "more" }, el("h3", {}, "Similar artifacts"), el("div", { class: "related" }, ...related(card).map(c =>
          el("button", { onclick: () => step(c) }, picture(c, "pic"), c.d.n))))),
      el("div", { class: "dtext", tabindex: "0", role: "region", "aria-label": "Description" },
        el("h2", { id: "dName", tabindex: "-1", autofocus: true }, d.n),
        el("p", { class: "meta" }, `${CATS[d.c]}, ${d.s.toLowerCase()} stage`),
        el("p", { class: "lead" }, d.p || ""),
        el("div", { class: "actions" }, save,
          el("button", { class: "btn line", onclick: () => copy(assistantPrompt(d), "Prompt copied. Paste it into your AI assistant.") }, "Copy AI prompt"),
          el("button", { class: "btn line", onclick: () => copy(location.href, "Link copied") }, "Copy link")),
        el("dl", {}, row("What you need first", d.i), row("What you end up with", d.o), row("How it is laid out", d.st), row("Example", d.ex)),
        prompt("Prompt for an AI assistant", assistantPrompt(d)),
        prompt("Prompt for an image generator", imagePrompt(d))));
    $("#dBody").scrollTop = 0;
    const at = shown.indexOf(card);
    $("#dPrev").disabled = at <= 0;
    $("#dNext").disabled = at < 0 || at >= shown.length - 1;
    document.title = `${d.n} | Visual Thinking Toolkit`;
  }

  // The drawing you clicked grows into the open sheet, and shrinks back on close.
  function morph(from, to, change) {
    if (!document.startViewTransition || calm.matches) { change(); return; }
    const a = from(); if (a) a.style.viewTransitionName = "sheet";
    const t = document.startViewTransition(() => { if (a) a.style.viewTransitionName = ""; change(); const b = to(); if (b) b.style.viewTransitionName = "sheet"; });
    t.finished.finally(() => { const b = to(); if (b) b.style.viewTransitionName = ""; });
  }
  const cardPic = c => {
    const p = c?.node?.isConnected && c.node.querySelector(".pic"); if (!p) return null;
    const r = p.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight ? p : null;
  };
  const bigPic = () => detail.open ? detail.querySelector(".paper") : null;

  function openDetail(card) {
    if (detail.open) { current = card; fillDetail(card, true); $("#dName").focus({ preventScroll: true }); return; }
    morph(() => cardPic(card), bigPic, () => { current = card; fillDetail(card, false); detail.showModal(); });
  }
  function closeDetail() {
    if (!detail.open) return;
    const card = current;
    morph(bigPic, () => cardPic(card), () => { detail.close(); current = null; document.title = "Visual Thinking Toolkit"; card.node?.isConnected && card.openBtn.focus({ preventScroll: true }); });
  }
  function show(card) { state.open = card.slug; writeHash(true); openDetail(card); }
  function step(card) { state.open = card.slug; writeHash(false); openDetail(card); }
  function move(by) { const c = shown[shown.indexOf(current) + by]; if (current && shown.includes(current) && c) step(c); }
  // Closing goes back when opening added a history entry, so the Back button and Close agree.
  function leave() { if (history.state?.vt) history.back(); else { state.open = ""; writeHash(false); closeDetail(); } }

  /* ---------- Add and edit ---------- */
  const editor = $("#editor"), form = $("#eForm");
  let editing = null;
  function edit(card) {
    editing = card;
    form.reset(); $("#eError").textContent = "";
    $("#eTitle").textContent = card ? `Edit ${card.d.n}` : "Add an artifact";
    $("#eHint").textContent = "Changes are kept in this browser only.";
    if (card) TEXT.forEach(k => { form.elements[k].value = card.d[k] || ""; });
    $("#eImport").hidden = !!card;
    const rm = $("#eRemove"), changed = card && !card.own && isEdited(card);
    rm.hidden = !(card && (card.own || changed));
    rm.textContent = card?.own ? "Delete artifact" : "Restore original";
    form.querySelectorAll("details").forEach(d => { d.open = false; });
    editor.showModal();
  }
  const isEdited = c => c.key in (read("vt-card-overrides", {}) || {}) || customs().some(x => x.n === c.key);

  function store(card, data) {
    const edits = read("vt-card-overrides", {}) || {};
    edits[card.key] = data;
    if (!write("vt-card-overrides", edits)) return false;
    apply(card, { ...card.d, ...data });
    return true;
  }
  function addOwn(data) {
    if (!write("vt-custom-cards", [...customs(), data])) return null;
    return makeCard(data.n, data, true);
  }
  const findByName = n => cards.find(c => fold(c.d.n) === fold(n)) || cards.find(c => fold(c.key) === fold(n));

  form.addEventListener("submit", e => {
    e.preventDefault();
    const data = Object.fromEntries(TEXT.map(k => [k, form.elements[k].value.trim()])), err = $("#eError");
    const fail = (name, msg) => { err.textContent = msg; form.elements[name].focus(); };
    if (!data.n) return fail("n", "Give the artifact a name.");
    if (!data.p) return fail("p", "Say what the artifact is for.");
    const same = findByName(data.n);
    if (same && same !== editing) return fail("n", `There is already an artifact called ${same.d.n}. Choose another name.`);
    let card = editing;
    if (card) { if (!store(card, data)) return; }
    else if (!(card = addOwn(data))) return;
    editor.close();
    render(false);
    if (detail.open) fillDetail(card, false); else show(card);
    toast(editing ? "Changes saved" : "Artifact added");
  });

  $("#eRemove").addEventListener("click", () => {
    const card = editing, name = card.d.n;
    if (!confirm(card.own ? `Delete ${name}? This cannot be undone.` : `Restore the original ${name}? Your changes to it will be lost.`)) return;
    const edits = read("vt-card-overrides", {}) || {};
    delete edits[card.key];
    write("vt-card-overrides", edits);
    write("vt-custom-cards", customs().filter(c => c.n !== card.key));
    editor.close();
    if (card.own) {
      cards = cards.filter(c => c !== card); byKey.delete(card.key); bySlug.delete(card.slug);
      saved.delete(card.key); write("vt-saved", [...saved]);
      leave();
    } else { apply(card, {}); fillDetail(card, false); }
    render(false);
    toast(card.own ? `${name} deleted` : "Original restored");
  });

  $("#eImportBtn").addEventListener("click", () => {
    const err = $("#eError");
    err.textContent = "";
    let list;
    try { list = JSON.parse($("#eJson").value); } catch (e) { err.textContent = "This is not valid JSON. Check for a missing quote, comma or bracket."; return; }
    if (!Array.isArray(list)) list = [list];
    if (!list.length) { err.textContent = "The list is empty."; return; }
    const names = new Set();
    for (const [i, c] of list.entries()) {
      const at = `Artifact ${i + 1}`;
      if (!isObject(c) || typeof c.n !== "string" || !c.n.trim()) { err.textContent = `${at} needs a name in "n".`; return; }
      if (!CATS[c.c]) { err.textContent = `${at} (${c.n}) needs a field in "c". Use one of: ${Object.keys(CATS).join(", ")}.`; return; }
      if (!stages.includes(c.s)) { err.textContent = `${at} (${c.n}) needs a stage in "s". Use one of: ${stages.join(", ")}.`; return; }
      if (names.has(fold(c.n.trim()))) { err.textContent = `${c.n} appears twice in the list.`; return; }
      names.add(fold(c.n.trim()));
    }
    let added = 0, updated = 0;
    for (const c of list) {
      const data = clean(c), same = findByName(data.n);
      if (same) { if (!store(same, { ...clean(same.d), ...data })) return; updated++; } else { if (!addOwn(data)) return; added++; }
    }
    editor.close();
    render(false);
    toast([added && `${added} added`, updated && `${updated} updated`].filter(Boolean).join(", "));
  });
  $("#eCancel").addEventListener("click", () => editor.close());

  /* ---------- Small helpers ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    // A modal dialog covers everything outside it, so the message moves inside the open one.
    ([...document.querySelectorAll("dialog[open]")].pop() || document.body).append(t);
    t.textContent = msg; void t.offsetWidth; t.classList.add("on");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("on"), 2600);
  }
  async function copy(text, msg) {
    try { await navigator.clipboard.writeText(text); }
    catch (e) {
      const ta = el("textarea", { style: "position:fixed;opacity:0" }), host = detail.open ? detail : document.body;
      ta.value = text; host.append(ta); ta.select();
      const ok = document.execCommand("copy"); ta.remove();
      if (!ok) { toast("Your browser blocked copying. Select the text and copy it yourself."); return; }
    }
    toast(msg);
  }
  const isDark = () => document.documentElement.dataset.theme === "dark";
  function setTheme(t) {
    document.documentElement.dataset.theme = t;
    const b = $("#themeBtn");
    b.setAttribute("aria-label", t === "dark" ? "Switch to light theme" : "Switch to dark theme");
    b.innerHTML = t === "dark"
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5z"/></svg>';
  }

  /* ---------- Start ---------- */
  function build() {
    $("#questions").append(...QUESTIONS.map((q, i) => el("button", { class: "question", "data-v": q.id, style: `--n:${i}`, onclick: () => set({ shape: state.shape === q.id ? "" : q.id }) },
      el("div", { html: drawArtifact(q.show, q.id) }), el("span", {}, q.q), el("small", {}, q.kind))));
    $("#stages").append(...stages.map(s => el("button", { class: "stage", "data-v": s, onclick: () => set({ stage: state.stage === s ? "" : s }) }, s)));
    $("#fields").append(...fields.map(f => el("details", { open: f.categories[state.field] !== undefined || f === fields[0] }, el("summary", {}, f.name),
      ...Object.entries(f.categories).map(([k, n]) => el("button", { class: "field", "data-v": k, onclick: () => set({ field: state.field === k ? "" : k }) }, n, el("span", {}, ""))))));
    const groups = () => fields.map(f => el("optgroup", { label: f.name }, ...Object.entries(f.categories).map(([k, n]) => el("option", { value: k }, n))));
    $("#fieldSelect").append(el("option", { value: "" }, "All fields"), ...groups());
    form.elements.c.append(...groups());
    form.elements.s.append(...stages.map(s => el("option", {}, s)));
    form.elements.f.append(...QUESTIONS.map(q => el("optgroup", { label: q.kind }, ...q.forms.map(f => el("option", { value: f }, FORM_NAMES[f])))));
  }

  loadCards();
  readHash();
  build();
  setTheme(document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  if (!calm.matches) { $("#questions").classList.add("sketch"); setTimeout(() => $("#questions").classList.remove("sketch"), 2000); }
  render(false);
  if (state.open) openDetail(bySlug.get(state.open));

  $("#q").addEventListener("input", e => set({ q: e.target.value }));
  $("#q").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); if (shown.length === 1 || state.q && shown[0]) show(shown[0]); } });
  $("#fieldSelect").addEventListener("change", e => set({ field: e.target.value }));
  $("#clearBtn").addEventListener("click", clearFilters);
  $("#savedBtn").addEventListener("click", () => { set({ saved: !state.saved, q: "", shape: "", stage: "", field: "" }); scrollTo(0, 0); });
  $("#home").addEventListener("click", e => { e.preventDefault(); set({ saved: false, q: "", shape: "", stage: "", field: "" }); scrollTo(0, 0); });
  $("#addBtn").addEventListener("click", () => edit(null));
  $("#copyPlan").addEventListener("click", () => copy(planText(), "Checklist copied"));
  $("#themeBtn").addEventListener("click", () => { const t = isDark() ? "light" : "dark"; setTheme(t); try { localStorage.setItem("vt-theme", t); } catch (e) {} });
  $("#dPrev").addEventListener("click", () => move(-1));
  $("#dNext").addEventListener("click", () => move(1));
  $("#dEdit").addEventListener("click", () => edit(current));
  $("#dClose").addEventListener("click", leave);
  detail.addEventListener("cancel", e => { if (e.target === detail) { e.preventDefault(); leave(); } });
  detail.addEventListener("click", e => { if (e.target === detail) leave(); });
  addEventListener("popstate", () => {
    readHash(); render(false);
    state.open ? openDetail(bySlug.get(state.open)) : closeDetail();
  });
  addEventListener("scroll", () => $(".bar").classList.toggle("stuck", scrollY > 8), { passive: true });
  addEventListener("keydown", e => {
    if (editor.open || e.ctrlKey || e.metaKey || e.altKey) return;
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
    if (detail.open) { if (e.key === "ArrowLeft") move(-1); if (e.key === "ArrowRight") move(1); }
    else if (e.key === "/" && !typing) { e.preventDefault(); $("#q").focus(); }
    else if (e.key === "Escape" && e.target.id === "q" && state.q) { e.preventDefault(); set({ q: "" }); }
  });
})();
