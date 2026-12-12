const byId = Object.fromEntries(PERSONS.map((p) => [p.id, p]));
const NODE_W = 168;
const NODE_H = 196;
const GAP_X = 18;
const GAP_Y = 74;

function esc(s) {
  return String(s ?? "").replace(/</g, "&lt;");
}

// --- Avatar dessiné : visage rond façon illustration, déterministe par personne
const FEMALE = /^(Margaret|Anne|Marie|Sidonie|Ferdinande|Eugénie|Céline|Bérangère|Monique|Charline|Chantal|Géraldine|Gabrielle|Épouse)/;
const SKIN = ["#ffd9b3", "#f7c59f", "#e8a87c", "#c68642"];
const HAIR = ["#5b3a29", "#2f2f2f", "#b07d4f", "#d9a441", "#7a4a2b", "#3d2b1f"];
const SHIRT = ["#e8836b", "#5b9bd5", "#7fbf7f", "#f2c14e", "#b48ede", "#ef9bb4", "#6bc5c5"];
function hash(s) {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}
function birthYear(p) {
  const m = String(p.birth || "").match(/(1[89]\d\d|20\d\d)/);
  return m ? Number(m[1]) : null;
}
function avatarSvg(p) {
  const h = hash(p.id);
  const female = FEMALE.test(p.name);
  const year = birthYear(p);
  const old = year !== null && year < 1930;
  const skin = SKIN[h % SKIN.length];
  const hair = old ? "#cfd4d6" : HAIR[h % HAIR.length];
  const shirt = SHIRT[h % SHIRT.length];
  const bg = ["#fdf3e3", "#e8f4ea", "#fdeef2", "#e9f1fb"][h % 4];
  const hairShape = female
    ? `<path d="M18 52 a32 32 0 0 1 64 0 l0 26 a10 10 0 0 1 -14 0 l0 -18 a18 18 0 0 0 -36 0 l0 18 a10 10 0 0 1 -14 0 z" fill="${hair}"/>${old ? `<circle cx="50" cy="14" r="10" fill="${hair}"/>` : ""}`
    : `<path d="M20 46 a30 30 0 0 1 60 0 l0 -6 a30 22 0 0 0 -60 0 z" fill="${hair}"/>`;
  const glasses = old
    ? `<g fill="none" stroke="#555" stroke-width="2"><circle cx="38" cy="56" r="9"/><circle cx="62" cy="56" r="9"/><path d="M47 56 h6"/></g>`
    : "";
  const beard = !female && h % 3 === 0 ? `<path d="M32 66 a18 14 0 0 0 36 0 l-4 12 a14 10 0 0 1 -28 0 z" fill="${hair}" opacity="0.85"/>` : "";
  return `
  <svg viewBox="0 0 100 100" class="avatar" aria-hidden="true">
    <circle cx="50" cy="50" r="50" fill="${bg}"/>
    <path d="M14 100 a36 26 0 0 1 72 0 z" fill="${shirt}"/>
    <circle cx="50" cy="54" r="27" fill="${skin}"/>
    ${hairShape}
    <circle cx="40" cy="56" r="2.6" fill="#333"/>
    <circle cx="60" cy="56" r="2.6" fill="#333"/>
    <path d="M42 68 a9 7 0 0 0 16 0" fill="none" stroke="#333" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="31" cy="64" r="4" fill="#f4a7a7" opacity="0.65"/>
    <circle cx="69" cy="64" r="4" fill="#f4a7a7" opacity="0.65"/>
    ${beard}${glasses}
  </svg>`;
}

// --- Placement : une rangée par génération, conjoints côte à côte
const generations = [...new Set(PERSONS.map((p) => p.generation))].sort((a, b) => a - b);
const rows = new Map(generations.map((g) => [g, PERSONS.filter((p) => p.generation === g)]));

function coupleBlocks(row, g) {
  const blocks = [];
  const seen = new Set();
  for (const p of row) {
    if (seen.has(p.id)) continue;
    const block = [p];
    seen.add(p.id);
    if (p.spouse && byId[p.spouse]?.generation === g && !seen.has(p.spouse)) {
      block.push(byId[p.spouse]);
      seen.add(p.spouse);
    }
    blocks.push(block);
  }
  return blocks;
}
for (const [g, row] of rows) row.splice(0, row.length, ...coupleBlocks(row, g).flat());

const pos = new Map();
function layout() {
  const maxRow = Math.max(...[...rows.values()].map((r) => r.length));
  const width = maxRow * (NODE_W + GAP_X);
  for (const g of generations) {
    const row = rows.get(g);
    const rowWidth = row.length * NODE_W + (row.length - 1) * GAP_X;
    let x = (width - rowWidth) / 2;
    const y = (g - generations[0]) * (NODE_H + GAP_Y);
    for (const p of row) {
      pos.set(p.id, { x, y, cx: x + NODE_W / 2, cy: y + 62 });
      x += NODE_W + GAP_X;
    }
  }
  return { width, height: generations.length * (NODE_H + GAP_Y) };
}
layout();
for (let pass = 0; pass < 5; pass++) {
  for (const g of generations.slice(1)) {
    const row = rows.get(g);
    const key = (p) => {
      const anchors = [...(p.parents || []), p.spouse].filter((id) => id && pos.has(id));
      if (!anchors.length) return pos.get(p.id).cx;
      return anchors.reduce((s, id) => s + pos.get(id).cx, 0) / anchors.length;
    };
    const blocks = coupleBlocks(row, g);
    blocks.sort((a, b) => key(a[0]) - key(b[0]));
    row.splice(0, row.length, ...blocks.flat());
    layout();
  }
}
const { width, height } = layout();

// --- Fond : grand arbre dessiné derrière les portraits
function treeBackground(w, h) {
  const cx = w / 2;
  let leaves = "";
  const leafColors = ["#ffffff", "#e6f2e4", "#d7ecd2"];
  for (let i = 0; i < 90; i++) {
    const lx = cx + Math.sin(i * 2.7) * (w * 0.42) * ((i % 10) / 10 + 0.25);
    const ly = (i / 90) * h * 0.92 + Math.cos(i * 1.9) * 40;
    const r = 14 + ((i * 37) % 30);
    leaves += `<circle cx="${lx.toFixed(0)}" cy="${ly.toFixed(0)}" r="${r}" fill="${leafColors[i % 3]}" opacity="0.5"/>`;
  }
  let branches = "";
  for (let i = 0; i < 7; i++) {
    const by = h * (0.12 + i * 0.12);
    const dir = i % 2 === 0 ? 1 : -1;
    branches += `<path d="M ${cx} ${by} Q ${cx + dir * w * 0.18} ${by - h * 0.05} ${cx + dir * w * 0.34} ${by - h * 0.1}" fill="none" stroke="#ffffff" stroke-width="${16 - i * 1.6}" stroke-linecap="round" opacity="0.75"/>`;
  }
  return `
  <svg class="tree-bg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">
    ${leaves}
    <path d="M ${cx - 34} ${h} C ${cx - 22} ${h * 0.62}, ${cx - 14} ${h * 0.3}, ${cx - 8} ${h * 0.06}
             L ${cx + 8} ${h * 0.06} C ${cx + 14} ${h * 0.3}, ${cx + 22} ${h * 0.62}, ${cx + 34} ${h} Z"
          fill="#ffffff" opacity="0.85"/>
    ${branches}
  </svg>`;
}

// --- Liens ---
let linksSvg = "";
const drawnCouples = new Set();
for (const p of PERSONS) {
  if (!p.spouse || drawnCouples.has(p.id)) continue;
  drawnCouples.add(p.id);
  drawnCouples.add(p.spouse);
  const a = pos.get(p.id);
  const b = pos.get(p.spouse);
  const [left, right] = a.x < b.x ? [a, b] : [b, a];
  linksSvg += `<line x1="${left.cx + 58}" y1="${left.cy}" x2="${right.cx - 58}" y2="${right.cy}" class="link spouse-link"/>`;
}
for (const p of PERSONS) {
  if (!p.parents?.length) continue;
  const child = pos.get(p.id);
  const mid =
    p.parents.length === 2
      ? {
          x: (pos.get(p.parents[0]).cx + pos.get(p.parents[1]).cx) / 2,
          y: pos.get(p.parents[0]).cy,
        }
      : { x: pos.get(p.parents[0]).cx, y: pos.get(p.parents[0]).cy };
  const yMid = mid.y + 58 + (child.y + 4 - (mid.y + 58)) / 2;
  const cls = p.parentsIncertains ? "link uncertain" : "link";
  linksSvg += `<path d="M ${mid.x} ${mid.y} V ${yMid} H ${child.cx} V ${child.y + 4}" class="${cls}"/>`;
  if (p.parentsIncertains) {
    linksSvg += `<circle cx="${(mid.x + child.cx) / 2}" cy="${yMid}" r="13" class="uncertain-badge"/><text x="${(mid.x + child.cx) / 2}" y="${yMid + 6}" class="uncertain-label">?</text>`;
  }
}

// --- Portraits ---
function years(p) {
  const b = birthYear(p);
  const d = String(p.death || "").match(/(1[89]\d\d|20\d\d)/);
  if (b && d) return `${b} – ${d[1]}`;
  if (b) return `né${FEMALE.test(p.name) ? "e" : ""} en ${b}`;
  return "";
}
function nodeHtml(p) {
  const cert = CERTAINTY[p.certainty];
  const { x, y } = pos.get(p.id);
  return `
  <article class="node" id="box-${p.id}" data-id="${p.id}" tabindex="0"
           style="left:${x}px;top:${y}px;width:${NODE_W}px"
           title="Cliquer pour le détail et les sources">
    <div class="portrait" style="--cert:${cert.color}">${avatarSvg(p)}</div>
    <div class="node-name">${esc(p.name)}</div>
    ${years(p) ? `<div class="node-years">${esc(years(p))}</div>` : ""}
    ${p.sources?.length ? `<div class="node-sources">${p.sources.map(() => "🔗").join(" ")}</div>` : ""}
  </article>`;
}

document.getElementById("tree").innerHTML = `
  <div class="zoom-bar">
    <button id="zoom-out" aria-label="Dézoomer">−</button>
    <button id="zoom-fit">Tout voir</button>
    <button id="zoom-in" aria-label="Zoomer">+</button>
    <span class="zoom-hint">Pincez ou faites glisser pour explorer l'arbre</span>
  </div>
  <div class="tree-scroll" id="tree-scroll">
    <div class="tree-scale" id="tree-scale" style="width:${width}px;height:${height}px">
      <div class="tree-canvas" style="width:${width}px;height:${height}px">
        ${treeBackground(width, height)}
        <svg class="links" width="${width}" height="${height}" aria-hidden="true">${linksSvg}</svg>
        ${PERSONS.map(nodeHtml).join("")}
      </div>
    </div>
  </div>`;

// --- Zoom responsive : ajusté à l'écran sur mobile, boutons + / − / Tout voir
const scrollEl = document.getElementById("tree-scroll");
const scaleEl = document.getElementById("tree-scale");
let scale = 1;
function applyScale(next, centerOn) {
  const prev = scale;
  scale = Math.min(1.6, Math.max(0.08, next));
  scaleEl.style.transform = `scale(${scale})`;
  scaleEl.style.width = `${width * scale}px`;
  scaleEl.style.height = `${height * scale}px`;
  if (centerOn) {
    const rect = scrollEl.getBoundingClientRect();
    scrollEl.scrollLeft = centerOn.x * scale - rect.width / 2;
    scrollEl.scrollTop = Math.max(0, centerOn.y * scale - rect.height / 2);
  } else if (prev !== scale) {
    const cx = (scrollEl.scrollLeft + scrollEl.clientWidth / 2) / prev;
    const cy = (scrollEl.scrollTop + scrollEl.clientHeight / 2) / prev;
    scrollEl.scrollLeft = cx * scale - scrollEl.clientWidth / 2;
    scrollEl.scrollTop = Math.max(0, cy * scale - scrollEl.clientHeight / 2);
  }
}
function fitScale() {
  return Math.min(1, (scrollEl.clientWidth - 8) / width);
}
function fitTree() {
  applyScale(fitScale());
  scrollEl.scrollLeft = 0;
  scrollEl.scrollTop = 0;
}
document.getElementById("zoom-in").addEventListener("click", () => applyScale(scale * 1.3));
document.getElementById("zoom-out").addEventListener("click", () => applyScale(scale / 1.3));
document.getElementById("zoom-fit").addEventListener("click", fitTree);

// Pincement tactile pour zoomer
let pinchDist = null;
scrollEl.addEventListener("touchmove", (e) => {
  if (e.touches.length === 2) {
    e.preventDefault();
    const [a, b] = e.touches;
    const dist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    if (pinchDist) applyScale(scale * (dist / pinchDist));
    pinchDist = dist;
  }
}, { passive: false });
scrollEl.addEventListener("touchend", () => { pinchDist = null; });

// Sur petit écran, démarrer en vue d'ensemble ; sur grand écran, taille réelle
if (window.innerWidth < 900) fitTree();
else applyScale(1);
window.addEventListener("resize", () => {
  if (scale <= fitScale() * 1.05) fitTree();
});

document.getElementById("legend").innerHTML =
  Object.values(CERTAINTY)
    .map((c) => `<span class="legend-item"><span class="dot" style="background:${c.color}"></span>${esc(c.label)}</span>`)
    .join("") +
  `<span class="legend-item"><span class="dash-sample"></span>lien incertain (?)</span>`;

// --- Panneau de détail ---
const detail = document.getElementById("detail");
function showDetail(id) {
  const p = byId[id];
  if (!p) return;
  document.querySelectorAll(".node.selected").forEach((b) => b.classList.remove("selected"));
  document.getElementById(`box-${id}`)?.classList.add("selected");
  const spouse = p.spouse ? byId[p.spouse] : null;
  const children = (p.children || []).map((cid) => byId[cid]).filter(Boolean);
  const parents = (p.parents || []).map((pid) => byId[pid]).filter(Boolean);
  detail.innerHTML = `
    <div class="detail-head">
      <div class="portrait small" style="--cert:${CERTAINTY[p.certainty].color}">${avatarSvg(p)}</div>
      <div>
        <h2>${esc(p.name)}</h2>
        <p class="detail-cert" style="color:${CERTAINTY[p.certainty].color}">● ${esc(CERTAINTY[p.certainty].label)}</p>
      </div>
    </div>
    ${p.birth ? `<p>🎂 <strong>Naissance :</strong> ${esc(p.birth)}</p>` : ""}
    ${p.death ? `<p>✝️ <strong>Décès :</strong> ${esc(p.death)}</p>` : ""}
    ${p.job ? `<p>⚒️ <strong>Métier :</strong> ${esc(p.job)}</p>` : ""}
    ${spouse ? `<p>💍 <strong>Conjoint :</strong> <a href="#" data-goto="${spouse.id}">${esc(spouse.name)}</a></p>` : ""}
    ${parents.length ? `<p>👨‍👩‍👧 <strong>Parents${p.parentsIncertains ? " (incertains ?)" : ""} :</strong> ${parents.map((par) => `<a href="#" data-goto="${par.id}">${esc(par.name)}</a>`).join(" et ")}</p>` : ""}
    ${p.lienParents ? `<p>🧬 ${esc(p.lienParents)}</p>` : ""}
    ${children.length ? `<p>👶 <strong>Enfants :</strong> ${children.map((c) => `<a href="#" data-goto="${c.id}">${esc(c.name)}</a>`).join(", ")}</p>` : ""}
    ${p.migration ? `<p>🧭 <strong>Parcours :</strong> ${esc(p.migration)}</p>` : ""}
    ${p.notes ? `<p>${esc(p.notes)}</p>` : ""}
    ${
      p.sources?.length
        ? `<h3>Sources qui mentionnent cette personne</h3><ul>${p.sources
            .map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`)
            .join("")}</ul>`
        : `<p class="no-source">Aucune source publique pour l'instant : information dite par la famille.</p>`
    }`;
}
document.getElementById("tree").addEventListener("click", (e) => {
  const node = e.target.closest(".node");
  if (node) {
    showDetail(node.dataset.id);
    detail.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
});
detail.addEventListener("click", (e) => {
  const link = e.target.closest("[data-goto]");
  if (link) {
    e.preventDefault();
    showDetail(link.dataset.goto);
    const p = pos.get(link.dataset.goto);
    if (p) applyScale(Math.max(scale, Math.min(1, scrollEl.clientWidth / 700)), { x: p.cx, y: p.cy });
  }
});
showDetail("gerard-1943");
