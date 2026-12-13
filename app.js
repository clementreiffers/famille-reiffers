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

// --- Génération du diagramme Mermaid ---
// Chaque personne est un nœud, chaque couple a un nœud de jonction (petit rond),
// les enfants partent de la jonction du couple. Lien incertain = pointillés + « ? ».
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
function buildMermaid() {
  const ancestors = highlightId ? ancestorsOf(highlightId) : new Set();
  const onPath = new Set(highlightId ? [highlightId, ...ancestors] : []);
  const pathEdges = [];
  let edgeIndex = 0;
  const lines = ["flowchart TD"];
  const dark =
    document.documentElement.dataset.theme === "dark" ||
    (!document.documentElement.dataset.theme &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);
  const tc = dark ? "#f3f4f6" : "#1f2937";
  lines.push(
    `classDef prouve fill:${dark ? "#1b2e1f" : "#eef6ee"},stroke:#2e7d32,stroke-width:1.5px,color:${tc}`,
    `classDef probable fill:${dark ? "#33270f" : "#fdf6e9"},stroke:#b97a0a,stroke-width:1.5px,color:${tc}`,
    `classDef hypothese fill:${dark ? "#2a1b33" : "#f7eefc"},stroke:#8e24aa,stroke-width:1.5px,color:${tc}`,
    `classDef famille fill:${dark ? "#16283d" : "#eaf2fb"},stroke:#1565c0,stroke-width:1.5px,color:${tc}`,
    "classDef jonction fill:#9ca3af,stroke:#9ca3af,color:#ffffff",
    `classDef chemin fill:${dark ? "#3d1626" : "#fce4ec"},stroke:#e91e63,stroke-width:4px,color:${tc}`
  );

  for (const p of PERSONS) {
    const deathPlace = deathPlaceOf(p);
    const deathLine = deathPlace
      ? p.deathActUrl
        ? `✝ <a href="${p.deathActUrl}" target="_blank" rel="noopener">${deathPlace}</a>`
        : `✝ ${deathPlace}`
      : "";
    const birthPlace = birthPlaceOf(p);
    const birthLine = birthPlace && p.birthActUrl
      ? `🎂 <a href="${p.birthActUrl}" target="_blank" rel="noopener">${birthPlace}</a>`
      : "";
    const label = [p.name, years(p), birthLine, deathLine].filter(Boolean).join("<br/>").replace(/"/g, "'");
    lines.push(`${mermaidId(p.id)}["${label}"]:::${onPath.has(p.id) ? "chemin" : p.certainty}`);
  }

  // Couples : jonction entre conjoints
  const couples = new Map();
  const drawn = new Set();
  for (const p of PERSONS) {
    if (!p.spouse || drawn.has(p.id)) continue;
    drawn.add(p.id);
    drawn.add(p.spouse);
    const jid = `couple_${mermaidId(p.id)}_${mermaidId(p.spouse)}`;
    couples.set([p.id, p.spouse].sort().join("|"), jid);
    // Sous-graphe horizontal : les deux conjoints au même niveau, jonction entre eux
    lines.push(`subgraph ${jid}_box[" "]`, "direction LR",
      `${mermaidId(p.id)}`, `${jid}(( )):::jonction`, `${mermaidId(p.spouse)}`, "end");
    if (onPath.has(p.id) && onPath.has(p.spouse)) pathEdges.push(edgeIndex, edgeIndex + 1);
    lines.push(`${mermaidId(p.id)} --- ${jid}`); edgeIndex++;
    lines.push(`${jid} --- ${mermaidId(p.spouse)}`); edgeIndex++;
  }

  // Enfants : depuis la jonction du couple parental (ou du parent seul)
  for (const p of PERSONS) {
    if (!p.parents?.length) continue;
    let from;
    if (p.parents.length === 2) {
      from = couples.get([...p.parents].sort().join("|")) || mermaidId(p.parents[0]);
    } else {
      from = mermaidId(p.parents[0]);
    }
    if (onPath.has(p.id)) pathEdges.push(edgeIndex);
    if (p.parentsIncertains) {
      lines.push(`${from} -. "?" .-> ${mermaidId(p.id)}`);
    } else {
      lines.push(`${from} --> ${mermaidId(p.id)}`);
    }
    edgeIndex++;
  }
  for (const i of pathEdges) lines.push(`linkStyle ${i} stroke:#e91e63,stroke-width:5px`);
  return lines.join("\n");
}

document.getElementById("legend").innerHTML =
  Object.values(CERTAINTY)
    .map((c) => `<span class="legend-item"><span class="dot" style="background:${c.color}"></span>${esc(c.label)}</span>`)
    .join("") +
  `<span class="legend-item"><span class="dash-sample"></span>lien incertain (?)</span>`;

const scrollEl = document.getElementById("tree-scroll");
const scaleEl = document.getElementById("tree-scale");
const treeEl = document.getElementById("mermaid-tree");
treeEl.textContent = buildMermaid();

function isDark() {
  return (
    document.documentElement.dataset.theme === "dark" ||
    (!document.documentElement.dataset.theme &&
      window.matchMedia("(prefers-color-scheme: dark)").matches)
  );
}
function initMermaid() {
  const darkMode = isDark();
  mermaid.initialize({
    startOnLoad: false,
    theme: "base",
    themeVariables: {
      fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
      fontSize: "15px",
      lineColor: darkMode ? "#9ca3af" : "#6b7280",
      primaryColor: darkMode ? "#1f2937" : "#ffffff",
      primaryBorderColor: "#9ca3af",
      primaryTextColor: darkMode ? "#f3f4f6" : "#1f2937",
    },
    flowchart: { curve: "stepAfter", nodeSpacing: 28, rankSpacing: 64, htmlLabels: true },
  });
}
initMermaid();
const themeToggle = document.getElementById("theme-toggle");
if (themeToggle) {
  themeToggle.checked = isDark();
  themeToggle.addEventListener("change", () => {
    const theme = themeToggle.checked ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch (e) {}
    initMermaid();
    treeEl.removeAttribute("data-processed");
    treeEl.innerHTML = "";
    treeEl.textContent = buildMermaid();
    renderTree(false);
  });
}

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
scrollEl.addEventListener(
  "touchmove",
  (e) => {
    if (e.touches.length === 2) {
      e.preventDefault();
      const [a, b] = e.touches;
      const dist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      if (pinchDist) applyScale(scale * (dist / pinchDist));
      pinchDist = dist;
    }
  },
  { passive: false }
);
scrollEl.addEventListener("touchend", () => {
  pinchDist = null;
});

// --- Panneau de détail ---
const detail = document.getElementById("detail");
function showDetail(id) {
  const p = byId[id];
  if (!p) return;
  document.querySelectorAll("#mermaid-tree .node.selected").forEach((n) => n.classList.remove("selected"));
  document
    .querySelector(`#mermaid-tree .node[id*="${mermaidId(id)}"]`)
    ?.classList.add("selected");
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
  // Mermaid mesure les étiquettes dans le DOM : neutraliser le zoom pendant le rendu,
  // sinon les cases sont dimensionnées à l'échelle réduite et le texte est rogné.
  const savedScale = scale;
  scaleEl.style.transform = "none";
  return mermaid.run({ nodes: [treeEl] }).then(() => {
  const svg = treeEl.querySelector("svg");
  if (svg) {
    const viewBox = svg.viewBox.baseVal;
    naturalWidth = viewBox.width;
    naturalHeight = viewBox.height;
    svg.setAttribute("width", naturalWidth);
    svg.setAttribute("height", naturalHeight);
    svg.style.maxWidth = "none";
  }
  // Clic sur un nœud -> détail
  treeEl.querySelectorAll(".node").forEach((node) => {
    node.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      const match = PERSONS.find((p) => node.id.includes(mermaidId(p.id)));
      if (match) {
        showDetail(match.id);
        detail.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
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
    applyScale(savedScale);
  }
  });
}
renderTree(true);

// --- Recherche d'une personne : chemin vers ses ancêtres en gros trait coloré ---
const searchInput = document.getElementById("person-search");
const searchClear = document.getElementById("search-clear");
document.getElementById("person-list").innerHTML = PERSONS.map(
  (p) => `<option value="${esc(p.name)}"></option>`
).join("");
function rerender() {
  treeEl.removeAttribute("data-processed");
  treeEl.innerHTML = "";
  treeEl.textContent = buildMermaid();
  return renderTree(false);
}
searchInput.addEventListener("change", async () => {
  const q = searchInput.value.trim().toLowerCase();
  if (!q) return;
  const match =
    PERSONS.find((p) => p.name.toLowerCase() === q) ||
    PERSONS.find((p) => p.name.toLowerCase().includes(q));
  if (!match) return;
  highlightId = match.id;
  searchClear.hidden = false;
  await rerender();
  showDetail(match.id);
  const node = [...treeEl.querySelectorAll(".node")].find((n) =>
    n.id.includes(mermaidId(match.id))
  );
  if (node) {
    const box = node.getBBox();
    scrollEl.scrollLeft = Math.max(0, (box.x + box.width / 2) * scale - scrollEl.clientWidth / 2);
    scrollEl.scrollTop = Math.max(0, (box.y + box.height / 2) * scale - scrollEl.clientHeight / 2);
  }
});
searchClear.addEventListener("click", async () => {
  highlightId = null;
  searchInput.value = "";
  searchClear.hidden = true;
  await rerender();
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
