const byId = Object.fromEntries(PERSONS.map((p) => [p.id, p]));

function esc(s) {
  return String(s ?? "").replace(/</g, "&lt;");
}
function birthYear(p) {
  const m = String(p.birth || "").match(/(1[89]\d\d|20\d\d)/);
  return m ? Number(m[1]) : null;
}
function years(p) {
  const b = birthYear(p);
  const d = String(p.death || "").match(/(1[89]\d\d|20\d\d)/);
  if (b && d) return `${b} – ${d[1]}`;
  if (b) return `né en ${b}`;
  return "";
}
function birthPlaceOf(p) {
  const b = String(p.birth || "");
  const m = b.match(/·\s*([^·(]+)/);
  return m ? m[1].trim() : "";
}
function deathPlaceOf(p) {
  const d = String(p.death || "");
  if (!d || /inconnue|vivant|probablement|\?/.test(d)) return "";
  const m = d.match(/·\s*([^·(]+)/);
  return m ? m[1].trim() : "";
}
function mermaidId(id) {
  return id.replace(/[^a-zA-Z0-9]/g, "_");
}


// --- Arbre SVG maison ---
// Mermaid décalait les conjoints d'un rang ; ici chaque couple est une unité
// horizontale : les deux conjoints sont toujours sur la même ligne, les
// enfants descendent du milieu du couple. Lien incertain = pointillés + « ? ».
let highlightId = null;
function ancestorsOf(id) {
  const set = new Set();
  const queue = [id];
  while (queue.length) {
    const cur = byId[queue.pop()];
    if (!cur) continue;
    for (const par of cur.parents || []) {
      if (!set.has(par)) { set.add(par); queue.push(par); }
    }
  }
  return set;
}
function isDark() {
  return (
    document.documentElement.dataset.theme === "dark" ||
    (!document.documentElement.dataset.theme &&
      window.matchMedia("(prefers-color-scheme: dark)").matches)
  );
}

const NODE_W = 196, NODE_H = 66, GAP_X = 26, GAP_Y = 86, COUPLE_GAP = 34;

function layoutTree() {
  // Profondeur par filiation, conjoints alignés sur la même ligne
  const depth = {};
  function depthOf(p, seen) {
    if (depth[p.id] != null) return depth[p.id];
    if (seen.has(p.id)) return 0;
    seen.add(p.id);
    const parents = (p.parents || []).map((id) => byId[id]).filter(Boolean);
    depth[p.id] = parents.length ? Math.max(...parents.map((par) => depthOf(par, seen))) + 1 : 0;
    return depth[p.id];
  }
  PERSONS.forEach((p) => depthOf(p, new Set()));
  for (const p of PERSONS) {
    if (p.spouse && byId[p.spouse]) {
      const d = Math.max(depth[p.id], depth[p.spouse]);
      depth[p.id] = d; depth[p.spouse] = d;
    }
  }
  // Unités : couples et personnes seules, par ligne
  const units = [];
  const placed = new Set();
  for (const p of PERSONS) {
    if (placed.has(p.id)) continue;
    if (p.spouse && byId[p.spouse] && !placed.has(p.spouse)) {
      units.push({ members: [p, byId[p.spouse]], depth: depth[p.id] });
      placed.add(p.id); placed.add(p.spouse);
    } else {
      units.push({ members: [p], depth: depth[p.id] });
      placed.add(p.id);
    }
  }
  const unitOf = {};
  units.forEach((u) => u.members.forEach((m) => (unitOf[m.id] = u)));
  units.forEach((u) => {
    u.w = u.members.length * NODE_W + (u.members.length - 1) * COUPLE_GAP;
    u.parents = [...new Set(u.members.flatMap((m) => (m.parents || []).map((id) => unitOf[id]).filter(Boolean)))];
  });
  const rows = new Map();
  units.forEach((u) => {
    if (!rows.has(u.depth)) rows.set(u.depth, []);
    rows.get(u.depth).push(u);
  });
  // Ordre initial : ordre des données ; puis recentrage barycentrique sur les parents
  const depths = [...rows.keys()].sort((a, b) => a - b);
  for (const d of depths) {
    let x = 0;
    for (const u of rows.get(d)) { u.x = x; x += u.w + GAP_X; }
  }
  for (let pass = 0; pass < 6; pass++) {
    for (const d of depths) {
      const row = rows.get(d);
      for (const u of row) {
        if (u.parents.length) {
          const target = u.parents.reduce((s, par) => s + par.x + par.w / 2, 0) / u.parents.length;
          u.x = target - u.w / 2;
        }
      }
      row.sort((a, b) => a.x - b.x);
      let x = -Infinity;
      for (const u of row) { u.x = Math.max(u.x, x); x = u.x + u.w + GAP_X; }
    }
  }
  let minX = Infinity, maxX = -Infinity;
  units.forEach((u) => { minX = Math.min(minX, u.x); maxX = Math.max(maxX, u.x + u.w); });
  units.forEach((u) => {
    u.x -= minX;
    u.y = u.depth * (NODE_H + GAP_Y);
    u.members.forEach((m, i) => {
      m._x = u.x + i * (NODE_W + COUPLE_GAP);
      m._y = u.y;
    });
  });
  return { units, unitOf, width: maxX - minX, height: (Math.max(...depths) + 1) * (NODE_H + GAP_Y) - GAP_Y };
}

function wrapName(name) {
  const words = name.split(" ");
  const lines = [""];
  for (const w of words) {
    if ((lines[lines.length - 1] + " " + w).trim().length > 24 && lines.length < 2) lines.push(w);
    else lines[lines.length - 1] = (lines[lines.length - 1] + " " + w).trim();
  }
  return lines;
}

function buildSVG() {
  const dark = isDark();
  const tc = dark ? "#f3f4f6" : "#1f2937";
  const line = dark ? "#9ca3af" : "#6b7280";
  const fills = {
    prouve: dark ? "#1b2e1f" : "#eef6ee",
    probable: dark ? "#33270f" : "#fdf6e9",
    hypothese: dark ? "#2a1b33" : "#f7eefc",
    famille: dark ? "#16283d" : "#eaf2fb",
    chemin: dark ? "#3d1626" : "#fce4ec",
  };
  const ancestors = highlightId ? ancestorsOf(highlightId) : new Set();
  const onPath = new Set(highlightId ? [highlightId, ...ancestors] : []);
  const { units, unitOf, width, height } = layoutTree();
  const parts = [];
  // Liens parents -> enfant (depuis le milieu du couple parental)
  for (const p of PERSONS) {
    if (!p.parents?.length) continue;
    const parentUnit = unitOf[p.parents[0]];
    if (!parentUnit) continue;
    const x1 = parentUnit.x + parentUnit.w / 2, y1 = parentUnit.y + NODE_H;
    const x2 = p._x + NODE_W / 2, y2 = p._y;
    const midY = y1 + GAP_Y / 2;
    const path = onPath.has(p.id);
    const stroke = path ? "#e91e63" : line;
    const wdt = path ? 5 : 1.6;
    const dash = p.parentsIncertains ? ' stroke-dasharray="6 5"' : "";
    parts.push(`<path d="M ${x1} ${y1} V ${midY} H ${x2} V ${y2}" fill="none" stroke="${stroke}" stroke-width="${wdt}"${dash}/>`);
    parts.push(`<path d="M ${x2 - 5} ${y2 - 9} L ${x2 + 5} ${y2 - 9} L ${x2} ${y2} Z" fill="${stroke}"/>`);
    if (p.parentsIncertains) {
      parts.push(`<text x="${x2 + 8}" y="${midY + 4}" font-size="15" font-weight="700" fill="#b97a0a">?</text>`);
    }
  }
  // Liens de couple (horizontaux, même ligne)
  const drawnCouples = new Set();
  for (const u of units) {
    if (u.members.length !== 2) continue;
    const [a, b] = u.members;
    const key = [a.id, b.id].sort().join("|");
    if (drawnCouples.has(key)) continue;
    drawnCouples.add(key);
    const path = onPath.has(a.id) && onPath.has(b.id);
    parts.push(`<line x1="${a._x + NODE_W}" y1="${a._y + NODE_H / 2}" x2="${b._x}" y2="${b._y + NODE_H / 2}" stroke="${path ? "#e91e63" : line}" stroke-width="${path ? 5 : 1.6}"/>`);
    parts.push(`<circle cx="${(a._x + NODE_W + b._x) / 2}" cy="${a._y + NODE_H / 2}" r="4.5" fill="${path ? "#e91e63" : line}"/>`);
  }
  // Cases
  for (const p of PERSONS) {
    const path = onPath.has(p.id);
    const cert = CERTAINTY[p.certainty];
    const nameLines = wrapName(p.name);
    const sub = [years(p),
      birthPlaceOf(p) && p.birthActUrl ? `🎂 ${birthPlaceOf(p)}` : "",
      deathPlaceOf(p) ? `✝ ${deathPlaceOf(p)}` : ""].filter(Boolean);
    const lines = [...nameLines, ...sub];
    const startY = p._y + NODE_H / 2 - ((lines.length - 1) * 17) / 2 + 5;
    const texts = lines.map((l, i) => {
      const isName = i < nameLines.length;
      const isLink = (l.startsWith("🎂") && p.birthActUrl) || (l.startsWith("✝") && p.deathActUrl);
      const url = l.startsWith("🎂") ? p.birthActUrl : p.deathActUrl;
      const t = `<text x="${p._x + NODE_W / 2}" y="${startY + i * 17}" text-anchor="middle" font-size="${isName ? 14.5 : 12.5}" ${isName ? 'font-weight="600"' : ""} fill="${isLink ? (dark ? "#90caf9" : "#1565c0") : tc}" ${isLink ? 'text-decoration="underline"' : ""}>${esc(l)}</text>`;
      return isLink ? `<a href="${url}" target="_blank" rel="noopener">${t}</a>` : t;
    }).join("");
    parts.push(
      `<g class="node" data-id="${p.id}" style="cursor:pointer">` +
      `<rect x="${p._x}" y="${p._y}" width="${NODE_W}" height="${NODE_H}" rx="7" fill="${path ? fills.chemin : fills[p.certainty]}" stroke="${path ? "#e91e63" : cert.color}" stroke-width="${path ? 4 : 1.6}"/>` +
      texts + `</g>`
    );
  }
  return { svg: `<svg id="tree-svg" xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif">${parts.join("")}</svg>`, width, height };
}

document.getElementById("legend").innerHTML =
  Object.values(CERTAINTY)
    .map((c) => `<span class="legend-item"><span class="dot" style="background:${c.color}"></span>${esc(c.label)}</span>`)
    .join("") +
  `<span class="legend-item"><span class="dash-sample"></span>lien incertain (?)</span>`;

const scrollEl = document.getElementById("tree-scroll");
const scaleEl = document.getElementById("tree-scale");
const treeEl = document.getElementById("mermaid-tree");

// --- Zoom responsive ---
let scale = 1;
let naturalWidth = 0;
let naturalHeight = 0;
function applyScale(next) {
  const prev = scale;
  scale = Math.min(3, Math.max(0.05, next));
  scaleEl.style.transform = `scale(${scale})`;
  scaleEl.style.width = `${naturalWidth * scale}px`;
  scaleEl.style.height = `${naturalHeight * scale}px`;
  if (prev !== scale && naturalWidth) {
    const cx = (scrollEl.scrollLeft + scrollEl.clientWidth / 2) / prev;
    const cy = (scrollEl.scrollTop + scrollEl.clientHeight / 2) / prev;
    scrollEl.scrollLeft = Math.max(0, cx * scale - scrollEl.clientWidth / 2);
    scrollEl.scrollTop = Math.max(0, cy * scale - scrollEl.clientHeight / 2);
  }
}
function fitScale() {
  return naturalWidth ? Math.min(1, (scrollEl.clientWidth - 12) / naturalWidth) : 1;
}
function fitTree() {
  applyScale(fitScale());
  scrollEl.scrollLeft = 0;
  scrollEl.scrollTop = 0;
}
document.getElementById("zoom-in").addEventListener("click", () => applyScale(scale * 1.3));
document.getElementById("zoom-out").addEventListener("click", () => applyScale(scale / 1.3));
document.getElementById("zoom-fit").addEventListener("click", fitTree);
document.getElementById("zoom-full").addEventListener("click", () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else scrollEl.requestFullscreen?.();
});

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

// --- Panneau de détail ---
const detail = document.getElementById("detail");

const detail = document.getElementById("detail");
function showDetail(id) {
  const p = byId[id];
  if (!p) return;
  document.querySelectorAll("#tree-svg .node.selected").forEach((n) => n.classList.remove("selected"));
  document.querySelector(`#tree-svg .node[data-id="${id}"]`)?.classList.add("selected");
  const spouse = p.spouse ? byId[p.spouse] : null;
  const children = (p.children || []).map((cid) => byId[cid]).filter(Boolean);
  const parents = (p.parents || []).map((pid) => byId[pid]).filter(Boolean);
  detail.innerHTML = `
    <h2>${esc(p.name)}</h2>
    <p class="detail-cert" style="color:${CERTAINTY[p.certainty].color}">● ${esc(CERTAINTY[p.certainty].label)}</p>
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


function renderTree(first) {
  const { svg, width, height } = buildSVG();
  treeEl.innerHTML = svg;
  naturalWidth = width;
  naturalHeight = height;
  treeEl.querySelectorAll(".node").forEach((node) => {
    node.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      showDetail(node.dataset.id);
      detail.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });
  if (first) {
    if (window.innerWidth < 900) {
      applyScale(Math.max(fitScale(), 0.55));
      scrollEl.scrollLeft = Math.max(0, (naturalWidth * scale - scrollEl.clientWidth) / 2);
      scrollEl.scrollTop = 0;
    } else applyScale(1);
    showDetail("gerard-1943");
  } else {
    applyScale(scale);
  }
}
renderTree(true);

// --- Mode sombre ---
const themeToggle = document.getElementById("theme-toggle");
if (themeToggle) {
  themeToggle.checked = isDark();
  themeToggle.addEventListener("change", () => {
    const theme = themeToggle.checked ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch (e) {}
    renderTree(false);
  });
}

// --- Recherche d'une personne : chemin vers ses ancêtres en gros trait coloré ---
const searchInput = document.getElementById("person-search");
const searchClear = document.getElementById("search-clear");
document.getElementById("person-list").innerHTML = PERSONS.map(
  (p) => `<option value="${esc(p.name)}"></option>`
).join("");
searchInput.addEventListener("change", () => {
  const q = searchInput.value.trim().toLowerCase();
  if (!q) return;
  const match =
    PERSONS.find((p) => p.name.toLowerCase() === q) ||
    PERSONS.find((p) => p.name.toLowerCase().includes(q));
  if (!match) return;
  highlightId = match.id;
  searchClear.hidden = false;
  renderTree(false);
  showDetail(match.id);
  scrollEl.scrollLeft = Math.max(0, (match._x + NODE_W / 2) * scale - scrollEl.clientWidth / 2);
  scrollEl.scrollTop = Math.max(0, (match._y + NODE_H / 2) * scale - scrollEl.clientHeight / 2);
});
searchClear.addEventListener("click", () => {
  highlightId = null;
  searchInput.value = "";
  searchClear.hidden = true;
  renderTree(false);
});

detail.addEventListener("click", (e) => {
  const link = e.target.closest("[data-goto]");
  if (link) {
    e.preventDefault();
    showDetail(link.dataset.goto);
  }
});
window.addEventListener("resize", () => {
  if (naturalWidth && scale <= fitScale() * 1.05) fitTree();
});
