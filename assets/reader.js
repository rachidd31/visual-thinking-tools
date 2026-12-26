(() => {
  "use strict";
  const $ = s => document.querySelector(s), PATHS = window.PATHS, GROUPS = window.GROUPS;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let path = null, at = 0, frame = 0, playing = false, showing = false;

  const pic = (p, s, t) => SCENES.picture(p, s, t);
  const link = (p, s) => `#${p.id}/${s.id}`;

  function build() {
    $("#goals").innerHTML = GROUPS.map(g => `<section id="group-${g.id}"><h2>${g.name}</h2><p>${g.line}</p><div class="tiles">${PATHS.filter(p => p.group === g.id).map(p => `<a class="goal" href="${link(p, p.steps[0])}"><span class="shot">${pic(p, p.steps[p.steps.length - 1])}</span><strong>${p.name}</strong><small>${p.goal}</small></a>`).join("")}</div></section>`).join("");
    $("#jump").innerHTML = GROUPS.map(g => `<button class="btn line" data-to="group-${g.id}">${g.name}</button>`).join("");
  }

  function stop() { cancelAnimationFrame(frame); playing = false; SONG.stop(); }
  // Draw the current picture at moment t without touching the element itself.
  function paint(p, s, t) { $("#picture").lastElementChild.innerHTML = new DOMParser().parseFromString(pic(p, s, t), "text/html").body.firstChild.innerHTML; }
  function listen() {
    const p = path, s = path.steps[at], clock = SONG.play(s.sound, s.bars, s.joins), beats = s.bars * 4;
    if (!clock) return;
    playing = true; label();
    let last = -1;
    const tick = () => {
      if (!playing) return;
      const b = clock(), n = Math.floor(b * 8);
      if (b >= beats + .3) { stop(); label(); paint(p, s); return; }
      if (n !== last && b >= 0 && b < beats) { last = n; paint(p, s, b / beats); }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }
  function play() {
    if (path.steps[at].sound) return listen();
    const s = path.steps[at], p = path, t0 = performance.now(), long = SCENES.moving[p.id][s.id], all = Math.round(long / 1000 * 12);
    let last = -1;
    playing = true; label();
    const tick = now => {
      if (!playing) return;
      // Two screen frames per drawing, the way animation is usually shot.
      const n = Math.floor(((now - t0) % (long + 900)) / long * all);
      if (n !== last) { last = n; paint(p, s, Math.min(1, n / (all - 1))); }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }
  function label() { const s = path.steps[at].sound; $("#play").textContent = s ? playing ? "Stop" : "Listen" : playing ? "Pause" : "Play"; }

  // The red part flies from the old picture to its place in the new one, so the eye never loses it.
  function redBox(svg) {
    const host = $("#picture").getBoundingClientRect(), b = svg?.querySelector(".thread > *")?.getBoundingClientRect();
    return b && (b.width || b.height) ? { left: b.left - host.left, top: b.top - host.top, width: Math.max(b.width, 6), height: Math.max(b.height, 6) } : null;
  }
  function change(html, move) {
    const host = $("#picture"), old = host.lastElementChild;
    host.querySelectorAll(".flight").forEach(f => f.remove());
    [...host.children].slice(0, -1).forEach(e => e.remove());
    old?.getAnimations().forEach(a => a.finish());
    host.insertAdjacentHTML("beforeend", html);
    const now = host.lastElementChild;
    if (!old || !move || calm.matches) { old?.remove(); return; }
    const a = redBox(old), b = redBox(now), px = r => ({ left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", borderRadius: "8px" });
    const ease = "cubic-bezier(.3,.75,.2,1)";
    now.animate([{ opacity: 0 }, { opacity: 0, offset: .3 }, { opacity: 1 }], { duration: 460, easing: "ease-out" });
    old.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 170, fill: "forwards" }).onfinish = () => old.remove();
    if (a && b) {
      const f = document.createElement("div"); f.className = "flight"; host.insertBefore(f, now); // the picture itself stays last
      f.animate([{ ...px(a), opacity: .9 }, { ...px(b), opacity: .9, offset: .8 }, { ...px(b), opacity: 0 }], { duration: 520, easing: ease }).onfinish = () => f.remove();
    }
  }

  function route(first) {
    const [pid, sid] = location.hash.slice(1).split("/"), p = PATHS.find(x => x.id === pid);
    stop();
    $("#start").hidden = !!p; $("#path").hidden = !p; $("#tabs").hidden = !p;
    if (!p) { path = null; document.title = "Visual Thinking Tools"; return; }
    const same = path === p, i = Math.max(0, p.steps.findIndex(s => s.id === sid)), s = p.steps[i];
    path = p; at = i;
    change(pic(p, s, s.play ? .55 : undefined), same);
    $("#name").textContent = s.name;
    $("#ask").textContent = s.ask;
    $("#credit").innerHTML = s.credit || (i === 0 ? `Follow the red. It is ${p.red} in every picture.` : "");
    $("#prev").disabled = i === 0;
    $("#next").textContent = i < p.steps.length - 1 ? `Next: ${p.steps[i + 1].name.toLowerCase()}` : "Now do your own";
    $("#play").hidden = !s.play && !s.sound; label();
    const f = $("#film"); f.hidden = !s.film; showing = false; f.setAttribute("aria-pressed", "false");
    if (s.film) f.innerHTML = `<img src="${s.film.src}" width="1280" height="692" alt=""><span><b>In ${s.film.name}</b>${s.film.why}</span>`;
    if (!same) $("#strip").innerHTML = p.steps.map(q => `<li><a href="${link(p, q)}"><span class="mini" aria-hidden="true">${pic(p, q)}</span><span>${q.name}</span></a></li>`).join("");
    document.querySelectorAll("#strip li").forEach((li, n) => {
      li.classList.toggle("done", n <= i);
      const a = li.firstElementChild; n === i ? a.setAttribute("aria-current", "step") : a.removeAttribute("aria-current");
      if (n === i) { const st = $("#strip"); st.scrollTo({ left: li.offsetLeft - st.clientWidth / 2 + li.offsetWidth / 2, behavior: same && !calm.matches ? "smooth" : "auto" }); }
    });
    if (!same) {
      // Only the neighbors: the other paths in the same group.
      const tb = $("#tabs");
      tb.innerHTML = `<a href="#">All paths</a>` + PATHS.filter(q => q.group === p.group).map(q => `<a href="${link(q, q.steps[0])}"${q === p ? ' aria-current="true"' : ""}>${q.name}</a>`).join("");
      const a = tb.querySelector("[aria-current]"); tb.scrollLeft = a.offsetLeft - tb.clientWidth / 2 + a.offsetWidth / 2;
    }
    document.title = `${s.name}, ${p.name} | Visual Thinking Tools`;
    if (!first) { $("#name").focus({ preventScroll: true }); if (!same) scrollTo(0, 0); }
    if (s.play) { label(); if (!calm.matches) setTimeout(() => { if (path === p && at === i && !playing && !showing) play(); }, same ? 560 : 100); }
  }
  // Swap the drawing for the same idea in a finished film, whole and unaltered, with its credit.
  function toggleFilm() {
    const s = path.steps[at];
    stop(); showing = !showing;
    $("#film").setAttribute("aria-pressed", showing);
    $("#play").hidden = showing || !s.play;
    change(showing ? `<figure class="still"><img src="${s.film.src}" alt="A still from ${s.film.name}"><figcaption>${s.film.credit}</figcaption></figure>` : SCENES.picture(path, s, s.play ? .55 : undefined), true);
    if (s.play && !showing) { if (calm.matches) label(); else play(); }
  }
  function go(by) {
    if (!path) return;
    const s = path.steps[at + by];
    if (s) location.hash = link(path, s);
    else if (by > 0) location.href = "guide.html";
  }

  function setTheme(t) {
    document.documentElement.dataset.theme = t;
    const b = $("#themeBtn"), dark = t === "dark";
    b.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    b.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${dark ? '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/>' : '<path d="M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5z"/>'}</svg>`;
  }

  setTheme(document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  build();
  route(true);
  addEventListener("hashchange", () => route(false));
  $("#goalform").addEventListener("submit", e => { e.preventDefault(); const t = $("#goal").value.trim(); if (t) location.href = "guide.html#new=" + encodeURIComponent(t); });
  $("#home").addEventListener("click", e => { e.preventDefault(); location.hash = ""; });
  $("#jump").addEventListener("click", e => { const b = e.target.closest("button"); if (b) document.getElementById(b.dataset.to).scrollIntoView({ behavior: calm.matches ? "auto" : "smooth" }); });
  $("#next").addEventListener("click", () => go(1));
  $("#prev").addEventListener("click", () => go(-1));
  $("#film").addEventListener("click", toggleFilm);
  $("#play").addEventListener("click", () => { if (playing) { stop(); label(); if (path.steps[at].sound) paint(path, path.steps[at]); } else play(); });
  $("#themeBtn").addEventListener("click", () => { const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; setTheme(t); try { localStorage.setItem("vt-theme", t); } catch (e) {} });
  addEventListener("keydown", e => { if (e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); });
  let x0 = null;
  $("#picture").addEventListener("pointerdown", e => { x0 = e.clientX; });
  addEventListener("pointerup", e => { if (x0 !== null && Math.abs(e.clientX - x0) > 50) go(e.clientX < x0 ? 1 : -1); x0 = null; });
})();
