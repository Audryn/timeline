"use strict";

const $ = id => document.getElementById(id);
const phone = $("phone");
const viewport = $("viewport");
const canvas = $("canvas");
const axis = $("ruler");
const labels = $("bands");
const contents = $("contents");
const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
const byDate = (a, b) => (a.start ?? Infinity) - (b.start ?? Infinity);
const first = 1946, last = 1991;
const state = {
  landscape: false, dark: false, ages: true, zoom: 1,
  visible: new Set(Object.keys(bands)), order: null,
};
let wide = false, device = false, pixels = 0, step = 0, scale = 1;
let shown = [], undated;
const order = () => state.order ?? (wide
  ? ["Schooling", "Homes", "Relationships", ...Object.keys(bands).slice(3)]
  : Object.keys(bands));
const timeScroll = () => wide ? viewport.scrollLeft : viewport.scrollTop;
const bandScroll = () => wide ? viewport.scrollTop : viewport.scrollLeft;
const timeLength = () => wide ? viewport.clientWidth : viewport.clientHeight;
const bandLength = () => wide ? viewport.clientHeight : viewport.clientWidth;
const timeAt = fraction => first + (timeScroll() + timeLength() * fraction) / pixels;
function scrollToPosition(time, band) {
  viewport.scrollTo(wide ? time : band, wide ? band : time);
  syncAxes();
}

function syncAxes() {
  const t = -timeScroll(), b = -bandScroll();
  axis.style.transform = wide ? `translateX(${t}px)` : `translateY(${t}px)`;
  labels.style.transform = wide ? `translateY(${b}px)` : `translateX(${b}px)`;
  if (undated) undated.style.transform = wide ? `translateX(${-t}px)` : `translateY(${-t}px)`;
}
viewport.addEventListener("scroll", syncAxes);

function layout() {
  // On rotation the viewport has already resized; use the previous time scale.
  const center = pixels ? first + timeScroll() / pixels + 25.5 / (2 * state.zoom) : null;
  const oldBand = step ? bandScroll() / step : 0;
  device = matchMedia("(pointer: coarse) and (max-width: 1024px)").matches || innerWidth < 600;
  document.body.classList.toggle("device", device);
  let [w, h] = $("size").value.split(",").map(Number);
  const oldWide = wide;
  wide = device ? innerWidth > innerHeight : state.landscape;
  phone.classList.toggle("wide", wide);
  if (wide) [w, h] = [h, w];
  const stage = $("stage");
  scale = device ? 1 : Math.min(1, (stage.clientWidth - 44) / w, (stage.clientHeight - 44) / h);
  phone.style.width = device ? "" : `${w}px`;
  phone.style.height = device ? "" : `${h}px`;
  phone.style.transform = device ? "" : `translate(-50%,-50%) scale(${scale})`;
  $("portrait").setAttribute("aria-pressed", !wide);
  $("landscape").setAttribute("aria-pressed", wide);
  $("overview").innerHTML = icon(wide ? "home" : "back");
  if (device && !pixels) state.dark = matchMedia("(prefers-color-scheme: dark)").matches;
  setTheme();
  render(center, .5, oldWide !== wide && !state.order && oldBand < 3 ? 0 : oldBand);
}

function setTheme() {
  phone.classList.toggle("dark", state.dark);
  $("theme").setAttribute("aria-pressed", state.dark);
  $("theme").innerHTML = icon(state.dark ? "sun" : "moon");
  $("theme").title = state.dark ? "Light mode" : "Dark mode";
}

function axisStyle(t, length) {
  return wide ? `left:${t}px;width:${length}px` : `top:${t}px;height:${length}px`;
}
function position(t, b) {
  return `left:${wide ? t : b}px;top:${wide ? b : t}px`;
}
function drawScale() {
  let ticks = "";
  const interval = Math.max(1, Math.ceil(21 / pixels));
  for (let year = first; year < last; year += interval) {
    const t = (year - first) * pixels;
    ticks += `<span class="year" style="${axisStyle(t, interval * pixels)}"><span>${year}</span></span>`;
    if (state.ages) {
      ticks += `<span class="years-old ${year % 2 ? "" : "odd"}" style="${axisStyle(t + .92 * pixels, interval * pixels)}">${year - first}</span>`;
    }
  }
  axis.innerHTML = ticks;
}

function render(anchor = timeAt(.5), fraction = .5, band = bandScroll() / step) {
  shown = order().filter(type => state.visible.has(type));
  phone.classList.toggle("no-ages", !state.ages);
  $("age").innerHTML = `${state.ages ? "Hide" : "Show"}<br>Age`;
  $("age").setAttribute("aria-pressed", state.ages);
  document.querySelector('[data-panel="filter"]').classList.toggle("active", shown.length < Object.keys(bands).length);
  pixels = timeLength() / 25.5 * state.zoom;
  step = wide ? Math.max(78, bandLength() / 3) : 149;
  const duration = (last - first) * pixels;
  canvas.style.width = `${wide ? duration : step * shown.length}px`;
  canvas.style.height = `${wide ? step * shown.length : duration}px`;
  drawScale();
  labels.innerHTML = shown.map((type, i) =>
    `<div class="band" style="--band:${bands[type][0]};${position(0, i * step)};width:${wide ? "100%" : "145px"}"><span>${type}</span></div>`
  ).join("");
  canvas.innerHTML = shown.map((type, i) => drawBand(type, i * step)).join("");
  undated = canvas.querySelector(".undated");
  scrollToPosition(anchor === null ? 0 : (anchor - first) * pixels - fraction * timeLength(), band * step);
}

function markerShape(type, stacked) {
  const geometry = wide ? "22,2 40,30 22,58 4,30" : "28,3 53,19 28,35 3,19";
  const diamond = `<polygon points="${geometry}" fill="var(--band)" stroke-width="2"/>`;
  const stack = stacked ? [8,4].map(d =>
    `<g transform="translate(${wide ? -d : 0} ${wide ? 0 : d})">${diamond}</g>`).join("") : "";
  return `<svg aria-hidden="true" viewBox="${wide ? "-5 0 49 60" : "0 0 56 41"}" overflow="visible">
    ${stack}${diamond}
    <use href="#${bands[type][1]}" x="${wide ? 11 : 20}" y="${wide ? 19 : 12}" width="${wide ? 22 : 16}" height="${wide ? 22 : 16}"/>
  </svg>`;
}

function drawBand(type, offset) {
  const color = `--band:${bands[type][0]};`;
  if (type === "Undated") {
    const items = events.filter(e => e.start === null && !e.within.length);
    return `<button class="undated" style="${position(wide ? 10 : 8, offset + (wide ? 23 : 4))};width:${wide ? 220 : 140}px" data-ids="${items.map(e => e.id)}">Undated memories<small>${items.length} entries · View all</small></button>`;
  }
  const entries = events.filter(e => e.type === type && e.start !== null).sort(byDate);
  const groups = [];
  let spans = "";
  for (const e of entries) {
    const at = (e.start - first) * pixels;
    const span = e.end ? (e.end - e.start) * pixels : 0;
    const details = `<small>${e.when}</small><b>${e.title}</b>`;
    const label = `data-ids="${e.id}" aria-label="${e.title}, ${e.when}"`;
    const fuzzy = span > 80 && /^\d{4} –/.test(e.when) && type === "Homes" ? " fuzzy" : "";
    if (wide && span > 32) {
      spans += `<button class="bar${fuzzy}" ${label} style="${color}${position(at, offset + step * .55 - 15)};width:${span}px">${span > 100 ? details : ""}</button>`;
    }
    if (!wide && span > 38) {
      spans += `<button class="card${fuzzy}" ${label} style="${color}${position(at + 1, offset + 2)};width:140px;height:${span - 2}px">${details}<small>${e.place}</small></button>`;
      continue;
    }
    const group = groups.at(-1);
    const gap = wide ? (group?.items.length > 1 ? 62 : 42) : 40;
    if (group && at - group.at < gap) group.items.push(e);
    else groups.push({ at, items: [e] });
  }
  const markers = groups.map(({ at, items }) => {
    const e = items[0];
    const stacked = items.length > 1;
    const memory = !stacked && related(e).some(child => child.start === null)
      ? `<span class="has-memory">${icon("memory")}</span>` : "";
    const label = `data-ids="${items.map(item => item.id)}" aria-label="${stacked ? items.length + " " + type + " events near " + Math.floor(e.start) : e.title + ", " + e.when + (memory ? ", with undated memory" : "")}"`;
    if (!wide && !stacked && !["met", "sister"].includes(e.id)) {
      return `<button class="card" ${label} style="${color}${position(at - 5, offset + 5)};width:140px;height:35px"><small>${e.when}</small><b>${e.title}</b><small>${e.place}</small>${memory}</button>`;
    }
    const t = clamp(at, 23, (last - first) * pixels - 25);
    const count = stacked ? `<span class="count">+${items.length - 1} more</span>` : "";
    return `<button class="marker${t > (last - first) * pixels - 68 ? " edge" : ""}" ${label}
      style="${color}${position(t, offset + (wide ? step * .55 : 40))}">${markerShape(type, stacked)}${count}${memory}</button>`;
  });
  return spans + markers.join("");
}

const byId = id => events.find(e => e.id === id);
const related = e => events.filter(item => item.within.includes(e.id)).sort(byDate);
const lane = e => e.start === null && !e.within.length ? "Undated" : e.type;
const trail = [];
let opener;

function dismiss() {
  trail.length = 0;
  $("overlay").hidden = true;
  $("workspace").inert = false;
  if (!opener?.isConnected) opener = viewport;
  opener.focus({ preventScroll: true });
}
function showPanel(name, value) {
  if (!trail.length) {
    opener = document.activeElement;
    $("workspace").inert = true;
    $("overlay").hidden = false;
  } else {
    trail.at(-1).scroll = contents.scrollTop;
  }
  trail.push({ name, value });
  drawPanel();
}
function goBack() {
  if (trail.length < 2) return dismiss();
  trail.pop();
  drawPanel();
}
function eventRows(items) {
  return items.map(e =>
    `<button class="row" data-event="${e.id}">
      <i style="--band:${bands[e.type][0]}"></i>
      <span>${e.title}<small>${[e.when, e.place].filter(Boolean).join(" · ")}</small></span>${icon("next")}
    </button>`).join("");
}
function action(id, text, primary = false) {
  return `<button class="action ${primary ? "primary" : ""}" data-action="${id}">${text}</button>`;
}
function drawPanel() {
  const panel = trail.at(-1);
  const { name, value } = panel;
  $("previous").style.visibility = trail.length > 1 ? "visible" : "hidden";
  let title, body;
  switch (name) {
    case "event": {
      const e = byId(value);
      const children = related(e);
      title = "Event preview";
      body = `<span class="tag" style="--band:${bands[e.type][0]}">${e.type}</span>
        <h2>${e.title}</h2>
        <div class="subtle">${[e.when, e.place].filter(Boolean).join(" · ")}</div>
        <p>${e.story}</p>
        ${e.within.length ? `<h3>Part of</h3>${eventRows(e.within.map(byId))}` : ""}
        ${children.length ? `<h3>Events within · ${children.length}</h3>${eventRows(children)}` : ""}
        <div class="choices">${action("locate", e.start === null ? "Close preview" : "Show on timeline", true)}</div>`;
      break;
    }
    case "cluster": {
      const items = value.map(byId);
      const range = items.at(-1).start - items[0].start;
      title = `${lane(items[0])} · ${items.length} events`;
      body = `${range && state.zoom < 16 ? `<div class="choices">${action("period", "Zoom to period", true)}</div>` : ""}${eventRows(items)}`;
      break;
    }
    case "filter": {
      title = "Filter";
      body = `<div class="choices">${action("all", "Select all")}${action("none", "Clear all")}</div>
        <h3>Show bands</h3>${order().map(type =>
          `<label class="row"><i style="--band:${bands[type][0]}"></i><span>${type}</span>
            <input type="checkbox" value="${type}" ${state.visible.has(type) ? "checked" : ""}></label>`).join("")}
        <div class="choices">${action("apply", "Apply filters", true)}</div>`;
      break;
    }
    case "sort": {
      title = "Sort bands";
      body = `<p class="subtle">Move bands into your preferred order.</p>` +
        order().map((type, i, list) => `<div class="row"><i style="--band:${bands[type][0]}"></i><span>${type}</span>
          <button data-move="-1" data-index="${i}" aria-label="Move ${type} up" ${!i ? "disabled" : ""}>↑</button>
          <button data-move="1" data-index="${i}" aria-label="Move ${type} down" ${i === list.length - 1 ? "disabled" : ""}>↓</button></div>`).join("") +
        `<div class="choices">${action("default", "Default order")}${action("done", "Done", true)}</div>`;
      break;
    }
    case "search":
      title = "Search";
      body = `<input id="query" type="search" aria-label="Search all bands" placeholder="Search all bands, places, years…">
        <div id="results"></div>`;
      break;
    case "overview":
      title = "Timeline";
      body = `<h2>Nora's timeline</h2><div class="subtle">Fictional preview · 1946 – 1990</div>
        <div class="choices">${action("minus", "− Zoom out")}${action("plus", "+ Zoom in")}</div>
        <h3><label for="jump">Jump to <output id="year">${Math.floor(timeAt(.5))}</output></label></h3>
        <input id="jump" type="range" min="${first}" max="${last - 1}" value="${Math.floor(timeAt(.5))}">
        <div class="choices">${action("jump", "Go to year", true)}</div>
        <div class="choices">${action("ages", state.ages ? "Hide age" : "Show age")}${action("theme", state.dark ? "Light mode" : "Dark mode")}</div>
        <div class="choices">${action("clear", "Reset timeline")}</div>
        <p class="subtle">Drag to explore. Pinch or double-tap to zoom. Tap the years to return here.</p>`;
      break;
  }
  $("panelTitle").textContent = title;
  contents.innerHTML = body;
  if (name === "search") {
    const input = $("query");
    input.value = panel.query || "";
    input.oninput = () => {
      panel.query = input.value;
      const q = input.value.trim().toLowerCase();
      const matches = events.filter(e => [e.title, e.when, e.place, e.type, e.story].join(" ").toLowerCase().includes(q)).sort(byDate);
      $("results").innerHTML = eventRows(matches) || "<p>No matching events</p>";
    };
    input.oninput();
    input.focus();
  } else {
    $("dismiss").focus({ preventScroll: true });
  }
  if (name === "overview") $("jump").oninput = () => $("year").textContent = $("jump").value;
  contents.scrollTop = panel.scroll || 0;
}

function zoom(factor, fraction = .5, anchor = timeAt(fraction)) {
  state.zoom = clamp(state.zoom * factor, 25.5 / (last - first), 16);
  render(anchor, fraction);
}
function reset() {
  state.order = null;
  state.visible = new Set(Object.keys(bands));
  state.ages = true;
  state.zoom = 1;
  render(null, 0, 0);
}
function toggleAge() {
  const anchor = timeAt(.5);
  state.ages = !state.ages;
  render(anchor);
}
function theme() {
  state.dark = !state.dark;
  setTheme();
}

contents.onclick = event => {
  const button = event.target.closest("button");
  if (!button) return;
  const { action: command, move, index } = button.dataset;
  if (button.dataset.event) return showPanel("event", button.dataset.event);
  if (move) {
    const list = order().slice();
    const j = +index + +move;
    [list[index], list[j]] = [list[j], list[index]];
    state.order = list;
    trail.at(-1).scroll = contents.scrollTop;
    render(timeAt(.5), .5, 0);
    drawPanel();
    contents.querySelector(`[data-index="${j}"][data-move="${move}"]`).focus({preventScroll:true});
    return;
  }
  const { value } = trail.at(-1);
  switch (command) {
    case "all": case "none":
      contents.querySelectorAll("input").forEach(input => input.checked = command === "all");
      return;
    case "apply": {
      const checked = contents.querySelectorAll("input:checked");
      if (!checked.length) {
        button.textContent = "Select at least one band";
        return;
      }
      state.visible = new Set([...checked].map(box => box.value));
      render(timeAt(.5), .5, 0);
      break;
    }
    case "default":
      state.order = null;
      render(timeAt(.5), .5, 0);
      break;
    case "theme": theme(); break;
    case "ages": toggleAge(); break;
    case "plus": zoom(1.6); break;
    case "minus": zoom(1 / 1.6); break;
    case "jump": render(+$("jump").value + .5); break;
    case "clear": reset(); break;
    case "locate": {
      const e = byId(value);
      if (e.start !== null) {
        state.visible.add(e.type);
        render(e.start, .4, order().filter(t => state.visible.has(t)).indexOf(e.type));
      }
      break;
    }
    case "period": {
      const a = byId(value[0]), b = byId(value.at(-1));
      state.zoom = Math.min(16, 25.5 / ((b.start - a.start) * 1.6));
      render((a.start + b.start) / 2);
      break;
    }
  }
  dismiss();
};
$("previous").onclick = goBack;
$("dismiss").onclick = dismiss;
$("overlay").onclick = e => { if (e.target === $("overlay")) dismiss(); };
document.addEventListener("keydown", e => {
  if (!trail.length) return;
  if (e.key === "Escape") goBack();
  if (e.key !== "Tab") return;
  const focusable = [...$("sheet").querySelectorAll("button:not(:disabled), input")].filter(el => el.style.visibility !== "hidden");
  const [start, end] = [focusable[0], focusable.at(-1)];
  if (document.activeElement === (e.shiftKey ? start : end)) {
    e.preventDefault();
    (e.shiftKey ? end : start).focus();
  }
});

$("portrait").onclick = () => { state.landscape = false; layout(); };
$("landscape").onclick = () => { state.landscape = true; layout(); };
$("size").onchange = layout;
$("theme").onclick = theme;
$("age").onclick = toggleAge;
$("out").onclick = () => zoom(1 / 1.6);
$("in").onclick = () => zoom(1.6);
$("reset").onclick = reset;
$("axis").onclick = $("overview").onclick = () => showPanel("overview");
document.querySelectorAll("#tools button").forEach(button => {
  button.onclick = () => showPanel(button.dataset.panel);
});

let drag, pinch, moved = false;
function fractionAt(x, y) {
  const rect = viewport.getBoundingClientRect();
  return clamp(wide ? (x - rect.left) / rect.width : (y - rect.top) / rect.height, 0, 1);
}
viewport.addEventListener("pointerdown", e => {
  moved = false;
  if (e.pointerType === "mouse" && e.button === 0) {
    drag = { x: e.clientX, y: e.clientY, left: viewport.scrollLeft, top: viewport.scrollTop };
  }
});
viewport.addEventListener("pointermove", e => {
  if (!drag || !e.buttons) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (!moved && Math.hypot(dx, dy) < 4) return;
  viewport.setPointerCapture(e.pointerId);
  moved = true;
  viewport.scrollTo(drag.left - dx / scale, drag.top - dy / scale);
});
window.addEventListener("pointerup", () => drag = null);
window.addEventListener("pointercancel", () => drag = null);
function gesture([a, b]) {
  return {
    distance: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY),
    fraction: fractionAt((a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2),
  };
}
viewport.addEventListener("touchstart", e => {
  if (e.touches.length !== 2) return;
  const { distance, fraction } = gesture(e.touches);
  pinch = { distance, zoom: state.zoom, year: timeAt(fraction) };
}, { passive: true });
viewport.addEventListener("touchmove", e => {
  if (!pinch || e.touches.length !== 2) return;
  e.preventDefault();
  moved = true;
  const { distance, fraction } = gesture(e.touches);
  zoom(pinch.zoom * distance / pinch.distance / state.zoom, fraction, pinch.year);
}, { passive: false });
viewport.addEventListener("touchend", () => pinch = null);
viewport.addEventListener("wheel", e => {
  if (!e.ctrlKey && !e.metaKey) return;
  e.preventDefault();
  zoom(Math.exp(-e.deltaY / 300), fractionAt(e.clientX, e.clientY));
}, { passive: false });
viewport.ondblclick = e => {
  if (!e.target.closest("button")) zoom(2, fractionAt(e.clientX, e.clientY));
};
canvas.onclick = e => {
  const button = e.target.closest("[data-ids]");
  if (!button || (moved && e.detail)) return;
  const ids = button.dataset.ids.split(",");
  if (ids.length === 1) showPanel("event", ids[0]);
  else showPanel("cluster", ids);
};
window.addEventListener("resize", layout);
layout();
