const byId = Object.fromEntries(PERSONS.map((p) => [p.id, p]));
const BOX_W = 210;
const BOX_H = 118;
const GAP_X = 26;
const GAP_Y = 86;

function esc(s) {
  return String(s ?? "").replace(/</g, "&lt;");
}

// --- Placement : une rangée par génération, conjoints côte à côte,
// ordre affiné pour rapprocher les enfants de leurs parents.
const generations = [...new Set(PERSONS.map((p) => p.generation))].sort((a, b) => a - b);
const rows = new Map(generations.map((g) => [g, PERSONS.filter((p) => p.generation === g)]));

// Garder les conjoints adjacents dans chaque rangée
for (const row of rows.values()) {
  const seen = new Set();
  const ordered = [];
  for (const p of row) {
    if (seen.has(p.id)) continue;
    ordered.push(p);
    seen.add(p.id);
    if (p.spouse && byId[p.spouse] && byId[p.spouse].generation === p.generation && !seen.has(p.spouse)) {
      ordered.push(byId[p.spouse]);
      seen.add(p.spouse);
    }
  }
  row.splice(0, row.length, ...ordered);
}

const pos = new Map();
function layout() {
  const maxRow = Math.max(...[...rows.values()].map((r) => r.length));
  const width = maxRow * (BOX_W + GAP_X);
  for (const g of generations) {
    const row = rows.get(g);
    const rowWidth = row.length * BOX_W + (row.length - 1) * GAP_X;
    let x = (width - rowWidth) / 2;
    const y = (g - generations[0]) * (BOX_H + GAP_Y);
    for (const p of row) {
      pos.set(p.id, { x, y, cx: x + BOX_W / 2, cy: y + BOX_H / 2 });
      x += BOX_W + GAP_X;
    }
  }
  return { width, height: generations.length * (BOX_H + GAP_Y) };
}

// Tri barycentrique : rapprocher chaque rangée de la précédente
layout();
for (let pass = 0; pass < 4; pass++) {
  for (const g of generations.slice(1)) {
    const row = rows.get(g);
    const key = (p) => {
      const anchors = [...(p.parents || []), p.spouse].filter((id) => id && pos.has(id));
      if (!anchors.length) return pos.get(p.id).cx;
      return anchors.reduce((s, id) => s + pos.get(id).cx, 0) / anchors.length;
    };
    // Trier par blocs de conjoints pour ne pas les séparer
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
    blocks.sort((a, b) => key(a[0]) - key(b[0]));
    row.splice(0, row.length, ...blocks.flat());
    layout();
  }
}
const { width, height } = layout();

// --- Liens ---
function coupleMidpoint(a, b) {
  const pa = pos.get(a);
  const pb = pos.get(b);
  return { x: (pa.cx + pb.cx) / 2, y: pa.cy };
}

let linksSvg = "";
// Liens entre conjoints
const drawnCouples = new Set();
for (const p of PERSONS) {
  if (!p.spouse || drawnCouples.has(p.id)) continue;
  drawnCouples.add(p.id);
  drawnCouples.add(p.spouse);
  const a = pos.get(p.id);
  const b = pos.get(p.spouse);
  const [left, right] = a.x < b.x ? [a, b] : [b, a];
  linksSvg += `<line x1="${left.x + BOX_W}" y1="${left.cy}" x2="${right.x}" y2="${right.cy}" class="link spouse-link"/>`;
  linksSvg += `<text x="${(left.x + BOX_W + right.x) / 2}" y="${left.cy - 6}" class="link-label">💍</text>`;
}
// Liens parents -> enfants
for (const p of PERSONS) {
  if (!p.parents?.length) continue;
  const child = pos.get(p.id);
  const mid =
    p.parents.length === 2
      ? coupleMidpoint(p.parents[0], p.parents[1])
      : { x: pos.get(p.parents[0]).cx, y: pos.get(p.parents[0]).cy };
  const yMid = (mid.y + BOX_H / 2 + child.y) / 2;
  const cls = p.parentsIncertains ? "link uncertain" : "link";
  linksSvg += `<path d="M ${mid.x} ${mid.y + BOX_H / 2} V ${yMid} H ${child.cx} V ${child.y}" class="${cls}"/>`;
  if (p.parentsIncertains) {
    linksSvg += `<text x="${(mid.x + child.cx) / 2}" y="${yMid - 5}" class="link-label uncertain-label">?</text>`;
  }
}

// --- Carrés ---
function boxHtml(p) {
  const cert = CERTAINTY[p.certainty];
  const { x, y } = pos.get(p.id);
  const sources = (p.sources || [])
    .map((s) => `<a href="${s.url}" target="_blank" rel="noopener" title="${esc(s.label)}">🔗</a>`)
    .join(" ");
  return `
  <article class="box" id="box-${p.id}" data-id="${p.id}" tabindex="0"
           style="left:${x}px;top:${y}px;width:${BOX_W}px;height:${BOX_H}px;--cert:${cert.color}"
           title="Cliquer pour le détail et les sources">
    <div class="box-name">${esc(p.name)}</div>
    ${p.birth ? `<div class="box-line">🎂 ${esc(p.birth)}</div>` : ""}
    ${p.death ? `<div class="box-line">✝️ ${esc(p.death)}</div>` : ""}
    ${p.job ? `<div class="box-line">⚒️ ${esc(p.job)}</div>` : ""}
    <div class="box-foot">
      <span class="badge">${esc(cert.label)}</span>
      <span class="box-sources">${sources}</span>
    </div>
  </article>`;
}

document.getElementById("tree").innerHTML = `
  <div class="tree-scroll">
    <div class="tree-canvas" style="width:${width}px;height:${height}px">
      <svg width="${width}" height="${height}" aria-hidden="true">${linksSvg}</svg>
      ${PERSONS.map(boxHtml).join("")}
    </div>
  </div>`;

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
  document.querySelectorAll(".box.selected").forEach((b) => b.classList.remove("selected"));
  document.getElementById(`box-${id}`)?.classList.add("selected");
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
  detail.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

document.getElementById("tree").addEventListener("click", (e) => {
  const box = e.target.closest(".box");
  if (box && !e.target.closest("a")) showDetail(box.dataset.id);
});
detail.addEventListener("click", (e) => {
  const link = e.target.closest("[data-goto]");
  if (link) {
    e.preventDefault();
    showDetail(link.dataset.goto);
    document.getElementById(`box-${link.dataset.goto}`)?.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
  }
});

showDetail("gerard-1943");
