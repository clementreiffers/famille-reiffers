// Arbre généalogique en React, construit en parcourant data.json.
// Briques : PersonCard, CoupleLink, FamilyBus, Tree, DetailPanel,
// SearchBar, ThemeSwitch, App.
const { useState, useEffect, useRef, useMemo } = React;
const html = htm.bind(React.createElement);

const NODE_W = 168, NODE_H = 58, GAP_X = 14, GAP_Y = 64, COUPLE_GAP = 22;
const HOME_ID = "clement"; // personne sur laquelle la vue s'ouvre

function ancestorsOf(byId, id) {
  const set = new Set();
  const queue = [id];
  while (queue.length) {
    const cur = byId[queue.pop()];
    if (!cur) continue;
    for (const par of cur.parentIds || []) {
      if (!set.has(par)) { set.add(par); queue.push(par); }
    }
  }
  return set;
}

// Mise en page : une ligne par génération (profondeur de filiation),
// chaque couple est une unité horizontale (conjoints toujours alignés).
function layoutTree(persons, byId) {
  const depth = {};
  function depthOf(p, seen) {
    if (depth[p.id] != null) return depth[p.id];
    if (seen.has(p.id)) return 0;
    seen.add(p.id);
    const parents = (p.parentIds || []).map((id) => byId[id]).filter(Boolean);
    depth[p.id] = parents.length
      ? Math.max(...parents.map((par) => depthOf(par, seen))) + 1
      : 0;
    return depth[p.id];
  }
  persons.forEach((p) => depthOf(p, new Set()));
  for (const p of persons) {
    if (p.spouseId && byId[p.spouseId]) {
      const d = Math.max(depth[p.id], depth[p.spouseId]);
      depth[p.id] = d;
      depth[p.spouseId] = d;
    }
  }
  const units = [];
  const placed = new Set();
  for (const p of persons) {
    if (placed.has(p.id)) continue;
    if (p.spouseId && byId[p.spouseId] && !placed.has(p.spouseId)) {
      units.push({ members: [p, byId[p.spouseId]], depth: depth[p.id] });
      placed.add(p.id); placed.add(p.spouseId);
    } else {
      units.push({ members: [p], depth: depth[p.id] });
      placed.add(p.id);
    }
  }
  const unitOf = {};
  units.forEach((u) => u.members.forEach((m) => (unitOf[m.id] = u)));
  units.forEach((u) => {
    u.w = u.members.length * NODE_W + (u.members.length - 1) * COUPLE_GAP;
    u.parentUnits = [...new Set(
      u.members.flatMap((m) => (m.parentIds || []).map((id) => unitOf[id]).filter(Boolean))
    )];
  });
  // Mise en page par sous-arbres : les enfants d'une famille restent groupés
  // sous leurs parents, les cousins sont séparés par un espace plus large.
  const FAMILY_GAP = 36;
  units.forEach((u) => { u.childUnits = []; });
  for (const u of units) {
    const primary = u.parentUnits[0];
    if (primary) primary.childUnits.push(u);
  }
  function subtreeWidth(u, seen) {
    if (seen.has(u)) return u.w;
    seen.add(u);
    if (!u.childUnits.length) return u.w;
    const kids = u.childUnits.reduce((s, c) => s + subtreeWidth(c, seen), 0)
      + GAP_X * (u.childUnits.length - 1);
    return Math.max(u.w, kids);
  }
  function place(u, x, seen) {
    if (seen.has(u)) return;
    seen.add(u);
    const total = subtreeWidth(u, new Set());
    u.x = x + (total - u.w) / 2;
    const years=u.members.map(m=>m.birth&&m.birth.year).filter(Boolean);
    const estYear=years.length?Math.min(...years):(2025-(Math.max(...u.members.map(m=>m.generation||1))-1)*28);
    u.year=estYear; u.y=Math.max(0,Math.floor((estYear-1600)/25))*112;
    let cx = x + (total - (u.childUnits.reduce((s, c) => s + subtreeWidth(c, new Set()), 0)
      + GAP_X * Math.max(0, u.childUnits.length - 1))) / 2;
    for (const c of u.childUnits) {
      place(c, cx, seen);
      cx += subtreeWidth(c, new Set()) + GAP_X;
    }
  }
  const roots = units.filter((u) => !u.parentUnits.length)
    .sort((a, b) => a.depth - b.depth);
  const seen = new Set();
  let rx = 0;
  for (const r of roots) {
    place(r, rx, seen);
    rx += subtreeWidth(r, new Set()) + FAMILY_GAP;
  }
  // Unités non atteintes (cycles ou parents secondaires) : à la suite
  for (const u of units) {
    if (!seen.has(u)) { place(u, rx, seen); rx += subtreeWidth(u, new Set()) + FAMILY_GAP; }
  }
  for(let iter=0;iter<20;iter++){let moved=false;for(const u of units){for(const c of u.childUnits){const minY=u.y+NODE_H+42;if(c.y<minY){c.y=minY;moved=true;}}}if(!moved)break;}
  let minX = Infinity, maxX = -Infinity;
  units.forEach((u) => { minX = Math.min(minX, u.x); maxX = Math.max(maxX, u.x + u.w); });
  const pos = {};
  units.forEach((u) => {
    u.x -= minX;
    u.members.forEach((m, i) => {
      pos[m.id] = { x: u.x + i * (NODE_W + COUPLE_GAP), y: u.y };
    });
  });
  const depths = units.map((u) => u.depth);
  const families = new Map();
  for (const p of persons) {
    if (!p.parentIds?.length) continue;
    const unit = unitOf[p.parentIds[0]];
    if (!unit) continue;
    const key = unit.members.map((m) => m.id).sort().join("|");
    if (!families.has(key)) families.set(key, { unit, children: [] });
    families.get(key).children.push(p);
  }
  const famList = [...families.values()];
  const byRow = new Map();
  famList.forEach((f) => {
    const row = f.unit.y;
    if (!byRow.has(row)) byRow.set(row, []);
    byRow.get(row).push(f);
  });
  byRow.forEach((list) => {
    list.sort((a, b) => a.unit.x - b.unit.x);
    list.forEach((f, i) => { f.busLevel = i % 3; });
  });
  return {
    units, pos, families: famList,
    width: maxX - minX,
    height: Math.max(...units.map(u=>u.y))+NODE_H+40,
  };
}

function yearsLabel(p) {
  if (p.birth.year && p.death.year) return `${p.birth.year} – ${p.death.year}`;
  if (p.birth.year) return `${/^(Maria|Léopoldine|Élisa|Elise|Marie|Anna|Anne|Margaretha|Catharina|Catherine|Elisabeth|Elisabetha|Dorothy|Mary|Elizabeth|Jane|Prudence|Rosalie|Alzie|Renée|Margaret|Ann|Jeanne|Rose|Hortense|Claire|Gilberte|Juliette|Alphonsine|Sidonie|Bérangère|Charline|Chantal|Monique|Eugénie|Géraldine|Apolline|Alice|Berthe|Léontine|Angèle|Camille|Christiane|Christianne|Audrey|Annick|Pauline|Ferdinande|Céline|Germaine|Hanna|Lina|Marthe|Marie-Claire|Marie|Joséphine|Aimée|Sophie|Adeline|Alphonsine|Léonie|Berthe|Émilienne|Jacqueline|Germaine|Henriette|Robertine|Hyacinthe|Léona|Adèle|Pélagie|Françoise|Amory)/.test(p.name)?"née":"né"} en ${p.birth.year}`;
  return "";
}
function wrapName(name) {
  const lines = [""];
  for (const w of name.split(" ")) {
    if ((lines[lines.length - 1] + " " + w).trim().length > 24 && lines.length < 2) lines.push(w);
    else lines[lines.length - 1] = (lines[lines.length - 1] + " " + w).trim();
  }
  return lines;
}

// ---------- Briques ----------
function PersonCard({ person, x, y, dark, onPath, selected, certainty, onSelect }) {
  const tc = dark ? "#f3f4f6" : "#1f2937";
  const fills = {
    prouve: dark ? "#1b2e1f" : "#eef6ee",
    probable: dark ? "#33270f" : "#fdf6e9",
    hypothese: dark ? "#2a1b33" : "#f7eefc",
    famille: dark ? "#16283d" : "#eaf2fb",
    chemin: dark ? "#3d1626" : "#fce4ec",
  };
  const nameLines = wrapName(person.name);
  const sub = [
    yearsLabel(person),
    person.birth.place && person.birth.actUrl ? `🎂 ${person.birth.place}` : "",
    person.death.place ? `✝ ${person.death.place}` : "",
  ].filter(Boolean);
  const lines = [...nameLines, ...sub];
  const startY = y + NODE_H / 2 - ((lines.length - 1) * 17) / 2 + 5;
  return html`
    <g className=${"node" + (selected ? " selected" : "")} data-id=${person.id}
       style=${{ cursor: "pointer" }} onClick=${(e) => { if (!e.target.closest("a")) onSelect(person.id); }}>
      <rect x=${x} y=${y} width=${NODE_W} height=${NODE_H} rx="7"
            fill=${onPath ? fills.chemin : fills[person.certainty]}
            stroke=${selected ? (dark ? "#ffffff" : "#111827") : onPath ? "#e91e63" : certainty.color}
            strokeWidth=${selected || onPath ? 4 : 1.6} />
      ${lines.map((l, i) => {
        const isName = i < nameLines.length;
        const url = l.startsWith("🎂") ? person.birth.actUrl
                  : l.startsWith("✝") ? person.death.actUrl : null;
        const text = html`
          <text key=${i} x=${x + NODE_W / 2} y=${startY + i * 17} textAnchor="middle"
                fontSize=${isName ? 14.5 : 12.5} fontWeight=${isName ? 600 : 400}
                fill=${url ? (dark ? "#90caf9" : "#1565c0") : tc}
                textDecoration=${url ? "underline" : "none"}>${l}</text>`;
        return url
          ? html`<a key=${i} href=${url} target="_blank" rel="noopener">${text}</a>`
          : text;
      })}
    </g>`;
}

function CoupleLink({ unit, pos, dark, onPath }) {
  const [a, b] = unit.members;
  const line = dark ? "#9ca3af" : "#6b7280";
  const stroke = onPath ? "#e91e63" : line;
  const y = pos[a.id].y + NODE_H / 2;
  return html`
    <g>
      <line x1=${pos[a.id].x + NODE_W} y1=${y} x2=${pos[b.id].x} y2=${y}
            stroke=${stroke} strokeWidth=${onPath ? 5 : 1.6} />
      <circle cx=${(pos[a.id].x + NODE_W + pos[b.id].x) / 2} cy=${y} r="4.5" fill=${stroke} />
    </g>`;
}

// Bus familial : descente du milieu du couple, barre horizontale au-dessus
// des enfants, puis une flèche par enfant. Un seul tracé propre par famille.
function FamilyBus({ family, pos, dark, pathIds }) {
  const line = dark ? "#9ca3af" : "#6b7280";
  const { unit, children } = family;
  const cx = unit.x + unit.w / 2;
  // La descente part du point de jonction du couple (milieu de la hauteur),
  // entre les deux cases ; pour un parent seul, du bas de sa case.
  const yTop = unit.members.length === 2 ? unit.y + NODE_H / 2 : unit.y + NODE_H;
  const yBus = unit.y + NODE_H + 22 + (family.busLevel || 0) * 20;
  const childCenters = children.map((c) => pos[c.id].x + NODE_W / 2);
  const xMin = Math.min(cx, ...childCenters);
  const xMax = Math.max(cx, ...childCenters);
  const familyOnPath = children.some((c) => pathIds.has(c.id));
  return html`
    <g fill="none">
      <path d=${`M ${cx} ${yTop} V ${yBus}`} stroke=${familyOnPath ? "#e91e63" : line}
            strokeWidth=${familyOnPath ? 5 : 1.6} />
      ${xMax > xMin && html`
        <path d=${`M ${xMin} ${yBus} H ${xMax}`} stroke=${line} strokeWidth="1.6" />`}
      ${children.filter((c) => pathIds.has(c.id)).map((c) => {
        const x2 = pos[c.id].x + NODE_W / 2;
        return html`
          <path key=${"bar-" + c.id}
                d=${`M ${Math.min(cx, x2)} ${yBus} H ${Math.max(cx, x2)}`}
                stroke="#e91e63" strokeWidth="5" />`;
      })}
      ${children.map((c) => {
        const x2 = pos[c.id].x + NODE_W / 2;
        const y2 = pos[c.id].y;
        const onPath = pathIds.has(c.id);
        const stroke = onPath ? "#e91e63" : line;
        return html`
          <g key=${c.id}>
            <path d=${`M ${x2} ${yBus} V ${y2}`} stroke=${stroke}
                  strokeWidth=${onPath ? 5 : 1.6}
                  strokeDasharray=${c.parentsUncertain ? "6 5" : "none"} />
            <path d=${`M ${x2 - 5} ${y2 - 9} L ${x2 + 5} ${y2 - 9} L ${x2} ${y2} Z`}
                  fill=${stroke} stroke="none" />
            ${c.parentsUncertain && html`
              <text x=${x2 + 8} y=${yBus + 16} fontSize="15" fontWeight="700"
                    fill="#b97a0a" stroke="none">?</text>`}
          </g>`;
      })}
    </g>`;
}

function Tree({ data, dark, highlightId, selectedId, onSelect, view, scrollRef, handlers }) {
  const byId = useMemo(() => Object.fromEntries(data.persons.map((p) => [p.id, p])), [data]);
  const layout = useMemo(() => layoutTree(data.persons, byId), [data, byId]);
  const pathIds = useMemo(
    () => new Set(highlightId ? [highlightId, ...ancestorsOf(byId, highlightId)] : []),
    [highlightId, byId]
  );
  useEffect(() => { Tree.layout = layout; }, [layout]);
  return html`
    <div id="tree-scroll" ref=${scrollRef} ...${handlers}>
      <div id="tree-scale" style=${{
        transform: `translate(${view.x}px, ${view.y}px) scale(${view.k})`,
        width: layout.width,
        height: layout.height,
      }}>
        <svg id="tree-svg" width=${layout.width} height=${layout.height}
             viewBox=${`0 0 ${layout.width} ${layout.height}`}
             fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif">
          ${layout.families.map((f, i) => html`
            <${FamilyBus} key=${i} family=${f} pos=${layout.pos} dark=${dark} pathIds=${pathIds} />`)}
          ${layout.units.filter((u) => u.members.length === 2).map((u, i) => html`
            <${CoupleLink} key=${i} unit=${u} pos=${layout.pos} dark=${dark}
                           onPath=${pathIds.has(u.members[0].id) && pathIds.has(u.members[1].id)} />`)}
          ${data.persons.map((p) => html`
            <${PersonCard} key=${p.id} person=${p} x=${layout.pos[p.id].x} y=${layout.pos[p.id].y}
                           dark=${dark} onPath=${pathIds.has(p.id)} selected=${p.id === selectedId}
                           certainty=${data.certaintyLevels[p.certainty]} onSelect=${onSelect} />`)}
        </svg>
      </div>
    </div>`;
}

function DetailPanel({ data, personId, onSelect }) {
  const byId = Object.fromEntries(data.persons.map((p) => [p.id, p]));
  const p = byId[personId];
  if (!p) return null;
  const spouse = p.spouseId ? byId[p.spouseId] : null;
  const parents = (p.parentIds || []).map((id) => byId[id]).filter(Boolean);
  const children = (p.childrenIds || []).map((id) => byId[id]).filter(Boolean);
  const link = (person) => html`
    <a key=${person.id} href="#" onClick=${(e) => { e.preventDefault(); onSelect(person.id); }}>${person.name}</a>`;
  const joinLinks = (list) => list.flatMap((person, i) => (i ? [", ", link(person)] : [link(person)]));
  return html`
    <section id="detail" aria-live="polite">
      <h2>${p.name}</h2>
      <p className="detail-cert" style=${{ color: data.certaintyLevels[p.certainty].color }}>
        ● ${data.certaintyLevels[p.certainty].label}
      </p>
      ${p.birth.label && html`<p>🎂 <strong>Naissance :</strong> ${p.birth.label}</p>`}
      ${p.death.label && html`<p>✝️ <strong>Décès :</strong> ${p.death.label}</p>`}
      ${p.job && html`<p>⚒️ <strong>Métier :</strong> ${p.job}</p>`}
      ${spouse && html`<p>💍 <strong>Conjoint :</strong> ${link(spouse)}</p>`}
      ${parents.length > 0 && html`
        <p>👨‍👩‍👧 <strong>Parents${p.parentsUncertain ? " (incertains ?)" : ""} :</strong>
           ${" "}${parents.flatMap((par, i) => (i ? [" et ", link(par)] : [link(par)]))}</p>`}
      ${p.parentLinkNote && html`<p>🧬 ${p.parentLinkNote}</p>`}
      ${children.length > 0 && html`
        <p>👶 <strong>Enfants :</strong> ${joinLinks(children)}</p>`}
      ${p.migration && html`<p>🧭 <strong>Parcours :</strong> ${p.migration}</p>`}
      ${p.notes && html`<p>${p.notes}</p>`}
      ${p.sources?.length
        ? html`<h3>Sources qui mentionnent cette personne</h3>
               <ul>${p.sources.map((s, i) => html`
                 <li key=${i}>${s.url ? html`<a href=${s.url} target="_blank" rel="noopener">${s.label}</a>` : s.label}</li>`)}</ul>`
        : html`<p className="no-source">Aucune source publique pour l'instant : information dite par la famille.</p>`}
    </section>`;
}

function ThemeSwitch({ dark, onToggle }) {
  return html`
    <label className="theme-switch" aria-label="Mode sombre">
      <span className="theme-icon">☀️</span>
      <input type="checkbox" checked=${dark} onChange=${(e) => onToggle(e.target.checked)} />
      <span className="theme-slider"></span>
      <span className="theme-icon">🌙</span>
    </label>`;
}

function FamilySelector({ family, onChange }) {
  const options = [
    ["reiffers", "Reiffers"],
    ["gosteau", "Gosteau"],
    ["brood", "Brood"],
    ["both", "Toutes"],
  ];
  return html`
    <div className="family-selector" role="group" aria-label="Choisir la famille affichée">
      ${options.map(([value, label]) => html`
        <button key=${value} className=${family === value ? "active" : ""}
                aria-pressed=${family === value}
                onClick=${() => onChange(value)}>${label}</button>`)}
    </div>`;
}

function SearchBar({ persons, onSearch, onClear, hasPath }) {
  const [value, setValue] = useState("");
  return html`
    <div className="search-bar">
      <label htmlFor="person-search">Prénom d'arrivée :</label>
      <input id="person-search" list="person-list" placeholder="Ex. Clément, Gérard, Mathias…"
             autoComplete="off" value=${value}
             onChange=${(e) => { setValue(e.target.value); onSearch(e.target.value); }} />
      <datalist id="person-list">
        ${persons.map((p) => html`<option key=${p.id} value=${p.name}></option>`)}
      </datalist>
      ${hasPath && html`
        <button onClick=${() => { setValue(""); onClear(); }}>Effacer le chemin</button>`}
    </div>`;
}

function FocusCard({ person, data, onSelect, main }) {
  const initials = person.name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("");
  return html`
    <button className=${"focus-card cert-" + person.certainty + (main ? " main" : "")}
            onClick=${() => onSelect(person.id)}>
      <span className="focus-avatar">${initials}</span>
      <span className="focus-text">
        <strong>${person.name}</strong>
        <small>${yearsLabel(person) || "dates inconnues"}${person.birth.place ? " · " + person.birth.place : ""}</small>
      </span>
    </button>`;
}

function FocusView({ data, selectedId, onSelect }) {
  const byId = Object.fromEntries(data.persons.map((p) => [p.id, p]));
  const person = byId[selectedId] || byId[HOME_ID] || data.persons[0];
  if (!person) return null;
  const card = (p, main) => html`<${FocusCard} key=${p.id} person=${p} data=${data}
                                                 onSelect=${onSelect} main=${main} />`;
  const labels = ["Parents", "Grands-parents", "Arrière-grands-parents"];
  const branch = (p, depth, seen) => {
    const parents = (p.parentIds || []).map((id) => byId[id]).filter(Boolean)
      .filter((par) => !seen.has(par.id));
    return html`
      <li key=${p.id} className="tree-node">
        ${card(p, depth === 0)}
        ${parents.length > 0 && depth < 3 && html`
          <div className="tree-label">${labels[depth]}</div>
          <ul className="tree-children">
            ${parents.map((par) => branch(par, depth + 1, new Set([...seen, par.id])))}
          </ul>`}
      </li>`;
  };
  const parents = (person.parentIds || []).map((id) => byId[id]).filter(Boolean);
  const spouse = person.spouseId ? byId[person.spouseId] : null;
  const children = (person.childrenIds || []).map((id) => byId[id]).filter(Boolean);
  return html`
    <div className="focus-view">
      <p className="focus-hint">Ancêtres en haut, enfants en bas. Touchez un nom pour recentrer.</p>
      ${parents.length > 0 && html`
        ${parents.map((par, i) => html`
          <section key=${par.id} className="side-section">
            <h3 className="focus-title">${i === 0 ? "Côté paternel" : "Côté maternel"} : ascendance de ${par.name}</h3>
            <ul className="tree-root">${branch(par, 1, new Set([person.id, par.id]))}</ul>
          </section>`)}
        <h3 className="focus-title">Parents de ${person.name.split(" ")[0]}</h3>
        <div className="focus-row parents-row">${parents.map((par) => card(par))}</div>`}
      <div className="focus-row">${card(person, true)}${spouse && card(spouse)}</div>
      ${children.length > 0 && html`
        <h3 className="focus-title">Enfants</h3>
        <div className="focus-row">${children.map((c) => card(c))}</div>`}
    </div>`;
}

function App() {
  const [data, setData] = useState(null);
  const [dark, setDark] = useState(() =>
    document.documentElement.dataset.theme === "dark" ||
    (!document.documentElement.dataset.theme &&
      window.matchMedia("(prefers-color-scheme: dark)").matches));
  const [selectedId, setSelectedId] = useState(HOME_ID);
  const [showHelp, setShowHelp] = useState(() => { try { return !localStorage.getItem("aide-vues-centre"); } catch (e) { return true; } });
  const [mode, setMode] = useState(() => window.innerWidth < 900 ? "focus" : "fresque");
  const [highlightId, setHighlightId] = useState(null);
  const [view, setView] = useState({ x: 0, y: 0, k: 1 });
  const [collapsed, setCollapsed] = useState(() => new Set());
  const [exporting, setExporting] = useState("");
  const pointers = useRef(new Map());
  const pinch = useRef(null);
  const [family, setFamily] = useState("both");
  const scrollRef = useRef(null);
  const pageScrolledForMode = useRef(null);
  const selectedRef = useRef(selectedId);
  selectedRef.current = selectedId;

  useEffect(() => {
    fetch("data.json")
      .then((r) => r.json())
      .then(setData);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
  }, [dark]);

  // Vue d'ouverture : centrée sur la personne de départ (HOME_ID, sélection
  // initiale), et recentrée sur la personne sélectionnée quand on passe de
  // la vue focus à la fresque. Sans le mode dans les dépendances, l'effet ne
  // tournait qu'en vue focus (fresque non montée, Tree.layout absent) et la
  // fresque s'ouvrait ensuite en haut à gauche, sur du vide.
  useEffect(() => {
    if (!data || mode !== "fresque") return;
    let raf2;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        const el = scrollRef.current;
        if (!el || !Tree.layout) return;
        const focusId = Tree.layout.pos[selectedRef.current] ? selectedRef.current
          : Tree.layout.pos[HOME_ID] ? HOME_ID
          : Object.keys(Tree.layout.pos)[0];
        const pos = Tree.layout.pos[focusId];
        if (!pos) return;
        const k = el.clientWidth < 700 ? 0.85 : 0.9;
        setView({ k, x: el.clientWidth / 2 - (pos.x + NODE_W / 2) * k,
                  y: el.clientHeight * 0.58 - (pos.y + NODE_H / 2) * k });
        // Centrer dans le conteneur ne suffit pas : à l'ouverture, le
        // conteneur commence sous l'en-tête et les contrôles, donc la
        // carte centrée peut rester sous le pli de la page. On défile
        // aussi la page, une fois par entrée dans la fresque, pour
        // amener la carte elle-même dans le premier écran.
        if (pageScrolledForMode.current !== "fresque") {
          pageScrolledForMode.current = "fresque";
          const bringCard = () => {
            const card = el.querySelector(`[data-id="${focusId}"]`);
            if (!card) return;
            const r = card.getBoundingClientRect();
            const top = window.scrollY + r.top + r.height / 2
              - window.innerHeight * 0.55;
            window.scrollTo(0, Math.max(0, top));
          };
          requestAnimationFrame(() => requestAnimationFrame(bringCard));
          setTimeout(bringCard, 220);
        }
      });
    });
    return () => { cancelAnimationFrame(raf1); if (raf2) cancelAnimationFrame(raf2); };
  }, [data, family, mode]);

  // Vue focus : la personne de départ (puis chaque personne recentrée) est
  // amenée au centre de l'écran, sinon elle reste sous ses parents et toute
  // son ascendance à l'arrivée sur le site.
  useEffect(() => {
    if (!data || mode !== "focus") return;
    pageScrolledForMode.current = "focus";
    const bringCard = () => {
      const card = document.querySelector(".focus-card.main");
      if (!card) return;
      const r = card.getBoundingClientRect();
      const top = window.scrollY + r.top + r.height / 2
        - window.innerHeight * 0.55;
      window.scrollTo(0, Math.max(0, top));
    };
    // Double rAF + rappel différé : un seul scrollIntoView immédiat
    // pouvait être annulé par la fin de mise en page (polices, aide),
    // laissant la personne de départ sous le pli à l'ouverture.
    let raf2;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(bringCard);
    });
    const timer = setTimeout(bringCard, 220);
    return () => {
      cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
      clearTimeout(timer);
    };
  }, [data, mode, selectedId]);


  if (!data) return html`<p style=${{ textAlign: "center", padding: "2rem" }}>Chargement de l'arbre…</p>`;

  const visiblePersons = data.persons.filter((p) => {
    if (family === "both") return true;
    if (family === "gosteau")
      return p.branch === "gosteau" || ["clement", "julien-reiffers"].includes(p.id)
        || p.spouseId === "marie-claude-gosteau";
    if (family === "brood")
      return p.branch === "brood" || p.parentIds?.includes("rose-brood")
        || ["denis", "geraldine", "jean-paul", "clement", "julien-reiffers",
            "hanna-sabeg", "lina-sabeg", "apolline-reiffers", "arthur-reiffers", "baptiste-reiffers"].includes(p.id)
        || p.spouseId === "marie-claire-brood";
    return p.branch !== "gosteau" && p.branch !== "brood";
  });
  const byIdAll = Object.fromEntries(data.persons.map((p) => [p.id, p]));
  const hidden = new Set();
  const hideDesc = (id) => (byIdAll[id]?.childrenIds || []).forEach((c) => {
    if (!hidden.has(c)) { hidden.add(c); hideDesc(c); }
  });
  collapsed.forEach(hideDesc);
  const visibleData = { ...data, persons: visiblePersons.filter((p) => !hidden.has(p.id)) };

  const fitTree = () => {
    const el = scrollRef.current;
    if (!el || !Tree.layout) return;
    const k = Math.min(1, (el.clientWidth - 12) / Tree.layout.width,
                       (el.clientHeight - 12) / Tree.layout.height);
    setView({ k, x: (el.clientWidth - Tree.layout.width * k) / 2, y: 8 });
  };
  const centerOn = (id) => {
    const el = scrollRef.current, pos = Tree.layout?.pos[id];
    if (!el || !pos) return;
    const k = Math.max(view.k, 0.85);
    setView({ k, x: el.clientWidth / 2 - (pos.x + NODE_W / 2) * k,
              y: el.clientHeight / 2 - (pos.y + NODE_H / 2) * k });
  };
  const exportSvg = () => {
    const svg = document.getElementById("tree-svg");
    if (!svg) return null;
    const clone = svg.cloneNode(true);
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    const w = Number(svg.getAttribute("width")), h = Number(svg.getAttribute("height"));
    const bg = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    bg.setAttribute("width", w); bg.setAttribute("height", h);
    bg.setAttribute("fill", dark ? "#14181d" : "#ffffff");
    clone.insertBefore(bg, clone.firstChild);
    return { xml: new XMLSerializer().serializeToString(clone), w, h };
  };
  const saveBlob = (blob, ext) => {
    const names = { reiffers: "reiffers", gosteau: "gosteau", brood: "brood", both: "toutes-familles" };
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `arbre-genealogique-${names[family]}-${new Date().toISOString().slice(0, 10)}.${ext}`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const downloadSvg = () => {
    try {
      const out = exportSvg();
      if (out) saveBlob(new Blob([out.xml], { type: "image/svg+xml;charset=utf-8" }), "svg");
    } catch (e) { alert("Export SVG impossible : " + e.message); }
  };
  const downloadPng = async () => {
    try {
      setExporting("Préparation de l'image…");
      await new Promise((r) => setTimeout(r, 30));
      const out = exportSvg();
      if (!out) return;
      const url = URL.createObjectURL(new Blob([out.xml], { type: "image/svg+xml;charset=utf-8" }));
      const img = new Image();
      await new Promise((resolve, reject) => { img.onload = resolve; img.onerror = reject; img.src = url; });
      const maxSide = 12000, maxPixels = 60000000;
      let ratio = Math.min(2, maxSide / out.w, maxSide / out.h);
      ratio = Math.min(ratio, Math.sqrt(maxPixels / (out.w * out.h)));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(out.w * ratio); canvas.height = Math.round(out.h * ratio);
      setExporting(`Génération PNG ${canvas.width} × ${canvas.height}…`);
      await new Promise((r) => setTimeout(r, 30));
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = dark ? "#14181d" : "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
      if (!blob) throw new Error("canvas trop grand pour ce navigateur, utilisez l'export SVG");
      saveBlob(blob, "png");
    } catch (e) { alert("Export PNG impossible : " + e.message); }
    finally { setExporting(""); }
  };
  const zoomBy = (factor) => {
    const el = scrollRef.current;
    if (!el) return;
    setView((v) => {
      const k = Math.min(3, Math.max(0.03, v.k * factor));
      const cx = el.clientWidth / 2, cy = el.clientHeight / 2;
      return { k, x: cx - (cx - v.x) * k / v.k, y: cy - (cy - v.y) * k / v.k };
    });
  };
  const handlers = {
    onWheel: (e) => { e.preventDefault(); zoomBy(e.deltaY < 0 ? 1.12 : 1 / 1.12); },
    onPointerDown: (e) => { e.currentTarget.setPointerCapture(e.pointerId);
      pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY }); },
    onPointerMove: (e) => {
      const prev = pointers.current.get(e.pointerId);
      if (!prev) return;
      pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const pts = [...pointers.current.values()];
      if (pts.length === 1) {
        setView((v) => ({ ...v, x: v.x + e.clientX - prev.x, y: v.y + e.clientY - prev.y }));
      } else if (pts.length === 2) {
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (pinch.current) zoomBy(dist / pinch.current);
        pinch.current = dist;
      }
    },
    onPointerUp: (e) => { pointers.current.delete(e.pointerId); pinch.current = null; },
    onPointerCancel: (e) => { pointers.current.delete(e.pointerId); pinch.current = null; },
  };
  const onSearch = (q) => {
    const query = q.trim().toLowerCase();
    if (!query) return;
    const match =
      data.persons.find((p) => p.name.toLowerCase() === query) ||
      data.persons.find((p) => p.name.toLowerCase().includes(query));
    if (!match) return;
    setHighlightId(match.id);
    setSelectedId(match.id);
    requestAnimationFrame(() => centerOn(match.id));
  };

  return html`
    <${ThemeSwitch} dark=${dark} onToggle=${setDark} />
    <div className="legend">
      ${Object.values(data.certaintyLevels).map((c, i) => html`
        <span key=${i} className="legend-item">
          <span className="dot" style=${{ background: c.color }}></span>${c.label}
        </span>`)}
      <span className="legend-item"><span className="dash-sample"></span>lien incertain (?)</span>
    </div>
    <${FamilySelector} family=${family} onChange=${(f) => { setFamily(f); setHighlightId(null); }} />
    <${SearchBar} persons=${visiblePersons} onSearch=${onSearch}
                  onClear=${() => setHighlightId(null)} hasPath=${!!highlightId} />
    ${showHelp && html`
      <div className="help-banner" role="note">
        <button className="help-close" aria-label="Fermer l'aide"
                onClick=${() => { setShowHelp(false); try { localStorage.setItem("aide-vues-centre", "1"); } catch (e) {} }}>×</button>
        <p><strong>Vue focus</strong> : une personne à la fois, ses parents, puis l'ascendance de chaque côté. Touchez un nom pour recentrer l'arbre sur lui. C'est la vue pensée pour le téléphone.</p>
        <p><strong>Fresque complète</strong> : tout l'arbre d'un coup, à déplacer et zoomer au doigt ou à la souris. C'est aussi depuis la fresque que vous téléchargez l'arbre entier en SVG ou PNG.</p>
      </div>`}
    <div className="family-selector" role="group" aria-label="Mode d'affichage">
      <button className=${mode === "focus" ? "active" : ""} onClick=${() => setMode("focus")}>Vue focus</button>
      <button className=${mode === "fresque" ? "active" : ""} onClick=${() => setMode("fresque")}>Fresque complète</button>
    </div>
    ${mode === "focus" && html`
      <div className="zoom-bar">
        <button onClick=${() => { setMode("fresque"); setTimeout(downloadSvg, 350); }}>⬇ Télécharger la fresque (SVG)</button>
        <button onClick=${() => { setMode("fresque"); setTimeout(downloadPng, 350); }}>⬇ PNG</button>
        <button onClick=${() => { setMode("fresque"); setTimeout(() => scrollRef.current?.requestFullscreen?.(), 350); }}>⛶ Fresque plein écran</button>
      </div>`}
    ${mode === "fresque" && html`<div className="zoom-bar">
      <button aria-label="Dézoomer" onClick=${() => zoomBy(1 / 1.3)}>−</button>
      <button onClick=${fitTree}>Tout voir</button>
      <button aria-label="Zoomer" onClick=${() => zoomBy(1.3)}>+</button>
      <button onClick=${() => {
        if (document.fullscreenElement) document.exitFullscreen();
        else scrollRef.current?.requestFullscreen?.();
      }}>⛶ Plein écran</button>
      <button onClick=${downloadSvg}>⬇ Toute la fresque (SVG)</button>
      <button onClick=${downloadPng} disabled=${!!exporting}>⬇ PNG</button>
      <button onClick=${() => setCollapsed((prev) => {
        const next = new Set(prev);
        if (next.has(selectedId)) next.delete(selectedId); else next.add(selectedId);
        return next;
      })}>${collapsed.has(selectedId) ? "Déplier" : "Replier"} la branche</button>
      ${exporting && html`<span className="zoom-hint" role="status">${exporting}</span>`}
      <span className="zoom-hint">Glissez pour déplacer, pincez pour zoomer</span>
    </div>`}
    ${mode === "focus"
      ? html`<${FocusView} data=${data} selectedId=${selectedId} onSelect=${setSelectedId} />`
      : html`<${Tree} data=${visibleData} dark=${dark} highlightId=${highlightId} selectedId=${selectedId}
             onSelect=${setSelectedId} view=${view} scrollRef=${scrollRef} handlers=${handlers} />`}
    <${DetailPanel} data=${data} personId=${selectedId} onSelect=${setSelectedId} />`;
}

ReactDOM.createRoot(document.getElementById("root")).render(html`<${App} />`);
