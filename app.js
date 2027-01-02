// Arbre généalogique en React, construit en parcourant data.json.
// Briques : PersonCard, CoupleLink, FamilyBus, Tree, DetailPanel,
// SearchBar, ThemeSwitch, App.
const { useState, useEffect, useRef, useMemo } = React;
const html = htm.bind(React.createElement);

const NODE_W = 168, NODE_H = 58, GAP_X = 30, GAP_Y = 64, COUPLE_GAP = 36;
const HOME_ID = "clement"; // personne sur laquelle la vue s'ouvre
const ANCESTOR_RED = "#dc2626"; // ancêtres directs de la personne sélectionnée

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

// Routage orthogonal des traits de filiation et de conjoint, demandé par
// Clément le 2 janvier 2027 après audit PNG : aucun trait ne doit passer
// sous une case, aucune extrémité ne doit pendre dans le vide, et les
// croisements entre familles sont pénalisés. A* sur la grille des couloirs
// libres entre cartes (bords de cartes décalés de 12 px), coût = longueur
// + pénalité de coude + pénalité de croisement/recouvrement avec les
// traits déjà routés.
function makeRouter(cards, width, height) {
  const routed = [];
  const buckets = new Map();
  const cellKey = (x, y) => Math.floor(x / 200) + "," + Math.floor(y / 200);
  function addRouted(points) {
    for (let i = 0; i < points.length - 1; i++) {
      const seg = { x1: points[i][0], y1: points[i][1], x2: points[i + 1][0], y2: points[i + 1][1] };
      const idx = routed.length;
      routed.push(seg);
      for (let gx = Math.floor(Math.min(seg.x1, seg.x2) / 200); gx <= Math.floor(Math.max(seg.x1, seg.x2) / 200); gx++) {
        for (let gy = Math.floor(Math.min(seg.y1, seg.y2) / 200); gy <= Math.floor(Math.max(seg.y1, seg.y2) / 200); gy++) {
          const k = gx + "," + gy;
          if (!buckets.has(k)) buckets.set(k, []);
          buckets.get(k).push(idx);
        }
      }
    }
  }
  function edgePenalty(p, q) {
    let penalty = 0;
    const seen = new Set();
    for (let gx = Math.floor(Math.min(p[0], q[0]) / 200); gx <= Math.floor(Math.max(p[0], q[0]) / 200); gx++) {
      for (let gy = Math.floor(Math.min(p[1], q[1]) / 200); gy <= Math.floor(Math.max(p[1], q[1]) / 200); gy++) {
        for (const idx of buckets.get(gx + "," + gy) || []) {
          if (seen.has(idx)) continue;
          seen.add(idx);
          const s = routed[idx];
          const horiz = Math.abs(p[1] - q[1]) < 0.6;
          const sHoriz = Math.abs(s.y1 - s.y2) < 0.6;
          if (horiz && sHoriz && Math.abs(p[1] - s.y1) < 0.6) {
            const ov = Math.min(Math.max(p[0], q[0]), Math.max(s.x1, s.x2))
              - Math.max(Math.min(p[0], q[0]), Math.min(s.x1, s.x2));
            if (ov > 4) penalty += 250 + ov * 3;
          } else if (!horiz && !sHoriz && Math.abs(p[0] - s.x1) < 0.6) {
            const ov = Math.min(Math.max(p[1], q[1]), Math.max(s.y1, s.y2))
              - Math.max(Math.min(p[1], q[1]), Math.min(s.y1, s.y2));
            if (ov > 4) penalty += 250 + ov * 3;
          } else if (horiz !== sHoriz) {
            const hx1 = horiz ? Math.min(p[0], q[0]) : Math.min(s.x1, s.x2);
            const hx2 = horiz ? Math.max(p[0], q[0]) : Math.max(s.x1, s.x2);
            const hy = horiz ? p[1] : s.y1;
            const vx = horiz ? s.x1 : p[0];
            const vy1 = horiz ? Math.min(s.y1, s.y2) : Math.min(p[1], q[1]);
            const vy2 = horiz ? Math.max(s.y1, s.y2) : Math.max(p[1], q[1]);
            if (vx > hx1 + 0.6 && vx < hx2 - 0.6 && hy > vy1 + 0.6 && hy < vy2 - 0.6) {
              penalty += 400; // croisement franc entre familles
            } else if (vx >= hx1 - 0.6 && vx <= hx2 + 0.6 && hy >= vy1 - 0.6 && hy <= vy2 + 0.6) {
              penalty += 150; // jonction en T trompeuse
            }
          }
        }
      }
    }
    return penalty;
  }
  function segmentBlocked(p, q, obstacles) {
    for (const c of obstacles) {
      if (Math.abs(p[0] - q[0]) < 0.6) {
        if (p[0] > c.x - 4 && p[0] < c.x + c.w + 4
            && Math.max(Math.min(p[1], q[1]), c.y - 4) < Math.min(Math.max(p[1], q[1]), c.y + c.h + 4)) return true;
      } else if (p[1] > c.y - 4 && p[1] < c.y + c.h + 4
          && Math.max(Math.min(p[0], q[0]), c.x - 4) < Math.min(Math.max(p[0], q[0]), c.x + c.w + 4)) return true;
    }
    return false;
  }
  function route(startExit, endEntry, ignoreIds) {
    for (const margin of [220, 600, 1600, 100000]) {
      const left = Math.max(46, Math.min(startExit[0], endEntry[0]) - margin);
      const right = Math.min(width - 8, Math.max(startExit[0], endEntry[0]) + margin);
      const top = Math.max(8, Math.min(startExit[1], endEntry[1]) - margin);
      const bottom = Math.min(height - 8, Math.max(startExit[1], endEntry[1]) + margin);
      const obstacles = cards.filter((c) => !ignoreIds.has(c.id)
        && c.x + c.w > left - 20 && c.x < right + 20 && c.y + c.h > top - 20 && c.y < bottom + 20);
      const xs = new Set([startExit[0], endEntry[0], left, right]);
      const ys = new Set([startExit[1], endEntry[1], top, bottom]);
      for (const c of obstacles) {
        for (const x of [c.x - 12, c.x + c.w + 12]) if (x > left && x < right) xs.add(x);
        for (const y of [c.y - 12, c.y + c.h + 12]) if (y > top && y < bottom) ys.add(y);
      }
      const X = [...xs].sort((a, b) => a - b);
      const Y = [...ys].sort((a, b) => a - b);
      const nx = X.length, ny = Y.length;
      const xi = new Map(X.map((x, i) => [x, i]));
      const yi = new Map(Y.map((y, i) => [y, i]));
      const startIx = xi.get(startExit[0]), startIy = yi.get(startExit[1]);
      const goalIx = xi.get(endEntry[0]), goalIy = yi.get(endEntry[1]);
      // Obstacles couvrant chaque coordonnée de grille, pour tester une
      // arête en ne regardant que les cartes qu'elle peut traverser.
      const vObs = X.map((x) => obstacles.filter((c) => x > c.x - 4 && x < c.x + c.w + 4));
      const hObs = Y.map((y) => obstacles.filter((c) => y > c.y - 4 && y < c.y + c.h + 4));
      const heuristic = (ix, iy) => Math.abs(X[ix] - endEntry[0]) + Math.abs(Y[iy] - endEntry[1]);
      const stateCount = nx * ny * 5;
      const dist = new Float64Array(stateCount).fill(Infinity);
      const prev = new Int32Array(stateCount).fill(-1);
      const closed = new Uint8Array(stateCount);
      const edgeCache = new Map();
      const heapF = [], heapS = [];
      const push = (f, s) => {
        heapF.push(f); heapS.push(s);
        let i = heapF.length - 1;
        while (i > 0) {
          const par = (i - 1) >> 1;
          if (heapF[par] <= heapF[i]) break;
          [heapF[par], heapF[i]] = [heapF[i], heapF[par]];
          [heapS[par], heapS[i]] = [heapS[i], heapS[par]];
          i = par;
        }
      };
      const pop = () => {
        const topS = heapS[0];
        const lastF = heapF.pop(), lastS = heapS.pop();
        if (heapF.length) {
          heapF[0] = lastF; heapS[0] = lastS;
          let i = 0;
          for (;;) {
            const l = 2 * i + 1, r = l + 1;
            let m = i;
            if (l < heapF.length && heapF[l] < heapF[m]) m = l;
            if (r < heapF.length && heapF[r] < heapF[m]) m = r;
            if (m === i) break;
            [heapF[m], heapF[i]] = [heapF[i], heapF[m]];
            [heapS[m], heapS[i]] = [heapS[i], heapS[m]];
            i = m;
          }
        }
        return topS;
      };
      const startState = (startIx * ny + startIy) * 5 + 4;
      dist[startState] = 0;
      push(heuristic(startIx, startIy), startState);
      let goalState = -1;
      while (heapF.length) {
        const state = pop();
        if (closed[state]) continue;
        closed[state] = 1;
        const dir = state % 5;
        const node = (state - dir) / 5;
        const ix = Math.floor(node / ny), iy = node % ny;
        const g = dist[state];
        if (ix === goalIx && iy === goalIy) { goalState = state; break; }
        // voisins : 0 droite, 1 gauche, 2 bas, 3 haut
        for (let nd = 0; nd < 4; nd++) {
          let nix = ix, niy = iy, blocked = false, len = 0;
          if (nd === 0) { nix = ix + 1; if (nix >= nx) continue; blocked = hObs[iy].some((c) => Math.max(X[ix], c.x - 4) < Math.min(X[nix], c.x + c.w + 4)); len = X[nix] - X[ix]; }
          else if (nd === 1) { nix = ix - 1; if (nix < 0) continue; blocked = hObs[iy].some((c) => Math.max(X[nix], c.x - 4) < Math.min(X[ix], c.x + c.w + 4)); len = X[ix] - X[nix]; }
          else if (nd === 2) { niy = iy + 1; if (niy >= ny) continue; blocked = vObs[ix].some((c) => Math.max(Y[iy], c.y - 4) < Math.min(Y[niy], c.y + c.h + 4)); len = Y[niy] - Y[iy]; }
          else { niy = iy - 1; if (niy < 0) continue; blocked = vObs[ix].some((c) => Math.max(Y[niy], c.y - 4) < Math.min(Y[iy], c.y + c.h + 4)); len = Y[iy] - Y[niy]; }
          if (blocked) continue;
          const eKey = (ix * ny + iy) * 4 + nd;
          let penalty = edgeCache.get(eKey);
          if (penalty === undefined) {
            penalty = edgePenalty([X[ix], Y[iy]], [X[nix], Y[niy]]);
            edgeCache.set(eKey, penalty);
          }
          const ng = g + len + penalty + (dir !== 4 && dir !== nd ? 45 : 0);
          const nState = (nix * ny + niy) * 5 + nd;
          if (ng < dist[nState]) {
            dist[nState] = ng;
            prev[nState] = state;
            push(ng + heuristic(nix, niy), nState);
          }
        }
      }
      if (goalState < 0) continue;
      const points = [];
      let state = goalState;
      while (state >= 0) {
        const dir = state % 5;
        const node = (state - dir) / 5;
        points.push([X[Math.floor(node / ny)], Y[node % ny]]);
        state = prev[state];
      }
      points.reverse();
      return points;
    }
    return [startExit, [startExit[0], endEntry[1]], endEntry];
  }
  function simplify(points) {
    const out = [];
    for (const p of points) {
      if (out.length && Math.abs(out[out.length - 1][0] - p[0]) < 0.6
          && Math.abs(out[out.length - 1][1] - p[1]) < 0.6) continue;
      out.push(p);
      while (out.length >= 3) {
        const a = out[out.length - 3], b = out[out.length - 2], c = out[out.length - 1];
        if ((Math.abs(a[0] - b[0]) < 0.6 && Math.abs(b[0] - c[0]) < 0.6)
            || (Math.abs(a[1] - b[1]) < 0.6 && Math.abs(b[1] - c[1]) < 0.6)) {
          out.splice(out.length - 2, 1);
        } else break;
      }
    }
    return out;
  }
  // Point de sortie/entrée libre : si le point juste sous le parent (ou
  // juste au-dessus de l'enfant) tombe dans une autre case, on glisse le
  // long du bord de la case jusqu'au premier couloir vertical libre,
  // sinon le routage est piégé dans la case et échoue.
  function channel(point, down, ignoreIds) {
    const yEdge = point[1] + (down ? 2 : -2);
    const obstacles = cards.filter((c) => !ignoreIds.has(c.id));
    const blocked = (p, q) => segmentBlocked(p, q, obstacles);
    const candidates = new Set([point[0]]);
    for (const c of obstacles) {
      for (const x of [c.x - 12, c.x + c.w + 12]) {
        if (Math.abs(x - point[0]) < 900) candidates.add(x);
      }
    }
    const sorted = [...candidates].sort((a, b) => Math.abs(a - point[0]) - Math.abs(b - point[0]));
    for (const x of sorted) {
      const exit = [x, point[1] + (down ? 72 : -72)];
      if (blocked([point[0], yEdge], [x, yEdge])) continue;
      if (blocked([x, yEdge], exit)) continue;
      return { exit, prefix: [[point[0], yEdge], [x, yEdge]] };
    }
    return { exit: [point[0], point[1] + (down ? 14 : -18)], prefix: [] };
  }
  return { route, addRouted, simplify, channel };
}

// Année de naissance estimée pour placer chaque carte sur l'axe du temps.
// Une année connue ne bouge jamais. Pour une année inconnue, on déduit une
// position approximative des proches : conjoint à peu près contemporain,
// parents environ 30 ans avant, enfants environ 30 ans après. Cette
// estimation ne sert qu'au placement, elle n'est jamais affichée comme une
// date. Elle évite surtout l'ancien repli fondé sur le champ "generation",
// dont le sens varie d'une branche à l'autre et qui envoyait des ancêtres
// sans année connue tout en bas de l'arbre, sous leurs descendants.
function estimateBirthYears(persons, byId) {
  const est = {};
  const fixed = new Set();
  const children = {};
  persons.forEach((p) => { children[p.id] = []; });
  persons.forEach((p) => {
    if (p.birth && p.birth.year) {
      est[p.id] = p.birth.year;
      fixed.add(p.id);
    } else if (p.death && p.death.year) {
      est[p.id] = p.death.year - 70;
    }
    (p.parentIds || []).forEach((id) => {
      if (byId[id]) children[id].push(p.id);
    });
  });

  const targetsFor = (p) => {
    const targets = [];
    const spouse = p.spouseId && byId[p.spouseId];
    if (spouse && est[spouse.id] != null) targets.push([est[spouse.id], 2]);
    (p.parentIds || []).forEach((id) => {
      if (est[id] != null) targets.push([est[id] + 30, 1]);
    });
    (children[p.id] || []).forEach((id) => {
      if (est[id] != null) targets.push([est[id] - 30, 1]);
    });
    return targets;
  };

  // Amorçage : propager les années connues de proche en proche.
  let changed = true;
  while (changed) {
    changed = false;
    for (const p of persons) {
      if (est[p.id] != null) continue;
      const targets = targetsFor(p);
      if (!targets.length) continue;
      est[p.id] = targets.reduce((s, [y, w]) => s + y * w, 0)
        / targets.reduce((s, [, w]) => s + w, 0);
      changed = true;
    }
  }

  // Fragments sans aucune date connue : année médiane des personnes de la
  // même branche et de la même génération, à défaut de la même génération.
  const median = (values) => {
    if (!values.length) return null;
    const sorted = [...values].sort((a, b) => a - b);
    return sorted[Math.floor(sorted.length / 2)];
  };
  for (const p of persons) {
    if (est[p.id] != null) continue;
    const sameBranch = persons
      .filter((q) => q.branch === p.branch && q.generation === p.generation
        && q.birth && q.birth.year)
      .map((q) => q.birth.year);
    const sameGeneration = persons
      .filter((q) => q.generation === p.generation && q.birth && q.birth.year)
      .map((q) => q.birth.year);
    est[p.id] = median(sameBranch) ?? median(sameGeneration) ?? 1950;
  }

  // Relaxation : rapprocher chaque estimation de l'ensemble de ses proches,
  // sans jamais déplacer une année de naissance connue.
  for (let iter = 0; iter < 160; iter++) {
    let maxDelta = 0;
    for (const p of persons) {
      if (fixed.has(p.id)) continue;
      const targets = targetsFor(p);
      if (p.death && p.death.year) targets.push([p.death.year - 70, 0.15]);
      if (!targets.length) continue;
      const next = targets.reduce((s, [y, w]) => s + y * w, 0)
        / targets.reduce((s, [, w]) => s + w, 0);
      maxDelta = Math.max(maxDelta, Math.abs(next - est[p.id]));
      est[p.id] += (next - est[p.id]) * 0.55;
    }
    if (maxDelta < 0.01) break;
  }
  return est;
}

// Mise en page chronologique : l'ordonnée est le temps. Plus on descend,
// plus on se rapproche d'aujourd'hui. Chaque couple forme une unité
// horizontale (conjoints toujours sur la même ligne), placée à l'année
// moyenne des deux conjoints. L'abscisse est ensuite tassée : deux unités
// ne se chevauchent jamais, mais des familles d'époques différentes
// réutilisent la même colonne au lieu de s'étendre indéfiniment vers la
// droite, ce qui rendait la fresque immense et presque vide.
function layoutTree(persons, byId) {
  // Espacement aéré demandé par Clément le 2 janvier 2027 : 8 px par année
  // (200 px entre deux graduations de 25 ans) et grand écart minimal
  // parent-enfant, pour que cases et traits respirent à l'œil.
  const PX_PER_YEAR = 8;
  const AXIS_GUTTER = 76;
  const TOP = 28;
  const MIN_PARENT_GAP = NODE_H + 70;
  const estYear = estimateBirthYears(persons, byId);

  // Unités : couples d'abord (conjoints réciproques), puis personnes seules.
  // Un conjoint d'un remariage dont l'autre moitié est déjà en couple reste
  // une unité seule, reliée par un trait de conjoint séparé.
  const units = [];
  const placed = new Set();
  for (const p of persons) {
    const spouse = p.spouseId && byId[p.spouseId];
    if (!placed.has(p.id) && spouse && spouse.spouseId === p.id
        && !placed.has(spouse.id)) {
      units.push({ members: [p, spouse] });
      placed.add(p.id); placed.add(spouse.id);
    }
  }
  for (const p of persons) {
    if (!placed.has(p.id)) {
      units.push({ members: [p] });
      placed.add(p.id);
    }
  }
  const unitOf = {};
  units.forEach((u) => u.members.forEach((m) => { unitOf[m.id] = u; }));
  units.forEach((u) => {
    u.w = u.members.length * NODE_W + (u.members.length - 1) * COUPLE_GAP;
    u.year = u.members.reduce((s, m) => s + estYear[m.id], 0) / u.members.length;
    u.parentUnits = [...new Set(
      u.members.flatMap((m) => (m.parentIds || [])
        .map((id) => unitOf[id]).filter((v) => v && v !== u))
    )];
    u.childUnits = [];
  });
  units.forEach((u) => u.parentUnits.forEach((par) => par.childUnits.push(u)));

  // Axe du temps, arrondi au quart de siècle pour les graduations.
  const years = units.map((u) => u.year);
  const startYear = Math.floor(Math.min(...years) / 25) * 25;
  let endYear = Math.ceil(Math.max(...years) / 25) * 25;
  units.forEach((u) => {
    u.y = TOP + (u.year - startYear) * PX_PER_YEAR;
  });
  // Un parent reste toujours au-dessus de son enfant, même quand les années
  // connues sont très rapprochées ou qu'une estimation est approximative.
  for (let iter = 0; iter < units.length + 2; iter++) {
    let moved = false;
    for (const u of [...units].sort((a, b) => a.y - b.y)) {
      for (const child of u.childUnits) {
        const minY = u.y + MIN_PARENT_GAP;
        if (child.y < minY) { child.y = minY; moved = true; }
      }
    }
    if (!moved) break;
  }
  const maxUnitY = Math.max(...units.map((u) => u.y));
  endYear = Math.max(endYear,
    Math.ceil((startYear + (maxUnitY - TOP) / PX_PER_YEAR) / 25) * 25);

  // Rang de parcours en profondeur : il garde les membres d'une même famille
  // voisins quand on tasse l'abscisse, et trie les fragments déconnectés du
  // plus ancien au plus récent.
  let rank = 0;
  const ranked = new Set();
  const visit = (u) => {
    if (ranked.has(u)) return;
    ranked.add(u);
    u.rank = rank++;
    [...u.childUnits]
      .sort((a, b) => a.year - b.year || a.members[0].name.localeCompare(b.members[0].name))
      .forEach(visit);
  };
  units.filter((u) => !u.parentUnits.length)
    .sort((a, b) => a.year - b.year || a.members[0].name.localeCompare(b.members[0].name))
    .forEach(visit);
  [...units].sort((a, b) => a.year - b.year).forEach(visit);

  // Décalage souhaité dans la fratrie, pour garder l'ordre de naissance
  // de gauche à droite autant que le tassement le permet.
  units.forEach((u) => {
    const parent = u.parentUnits[0];
    if (!parent) { u.siblingOffset = 0; return; }
    const siblings = [...parent.childUnits].sort((a, b) => a.year - b.year);
    const total = siblings.reduce((s, v) => s + v.w, 0)
      + GAP_X * Math.max(0, siblings.length - 1);
    let cursor = -total / 2;
    for (const sibling of siblings) {
      if (sibling === u) u.siblingOffset = cursor + u.w / 2;
      cursor += sibling.w + GAP_X;
    }
  });

  const yOverlap = (a, b) => Math.abs(a.y - b.y) < NODE_H + 10;
  const overlapsAt = (u, x, others) => others.some((v) => v !== u
    && yOverlap(u, v) && x < v.x + v.w + GAP_X && v.x < x + u.w + GAP_X);
  const findX = (u, desired, others) => {
    const candidates = new Set([Math.max(0, desired), 0]);
    for (const v of others) {
      if (v === u || !yOverlap(u, v)) continue;
      candidates.add(v.x + v.w + GAP_X);
      candidates.add(v.x - u.w - GAP_X);
    }
    const siblings = u.parentUnits[0]
      ? u.parentUnits[0].childUnits.filter((v) => v !== u && v.x != null)
      : [];
    let best = null;
    for (const x of candidates) {
      if (x < 0 || overlapsAt(u, x, others)) continue;
      let score = Math.abs(x - desired) + x * 0.001;
      // Garder l'ordre de naissance dans la fratrie, de gauche à droite.
      for (const sibling of siblings) {
        const before = sibling.year < u.year
          && x + u.w / 2 < sibling.x + sibling.w / 2;
        const after = sibling.year > u.year
          && x + u.w / 2 > sibling.x + sibling.w / 2;
        if (before || after) score += 500;
      }
      if (!best || score < best.score) best = { x, score };
    }
    return best ? best.x : Math.max(0, desired);
  };

  // Placement du haut vers le bas : les parents sont placés avant leurs
  // enfants, qui viennent se ranger sous eux.
  const done = [];
  for (const u of [...units].sort((a, b) => a.y - b.y || a.rank - b.rank)) {
    const placedParents = u.parentUnits.filter((par) => par.x != null);
    const desired = placedParents.length
      ? placedParents.reduce((s, par) => s + par.x + par.w / 2, 0)
          / placedParents.length - u.w / 2 + u.siblingOffset
      : 0;
    u.x = findX(u, desired, done);
    done.push(u);
  }
  // Recentrages successifs : chaque unité se rapproche du centre de ses
  // parents et de ses enfants, sans jamais créer de chevauchement.
  for (let pass = 0; pass < 8; pass++) {
    const order = [...units].sort((a, b) => (pass % 2 ? b.y - a.y : a.y - b.y));
    for (const u of order) {
      const centres = [];
      if (u.parentUnits.length) {
        centres.push(u.parentUnits.reduce((s, v) => s + v.x + v.w / 2, 0)
          / u.parentUnits.length + u.siblingOffset);
      }
      if (u.childUnits.length) {
        centres.push(u.childUnits.reduce((s, v) => s + v.x + v.w / 2, 0)
          / u.childUnits.length);
      }
      if (!centres.length) continue;
      const desired = centres.reduce((s, c) => s + c, 0) / centres.length - u.w / 2;
      const next = findX(u, desired, units);
      if (Math.abs(next - desired) < Math.abs(u.x - desired) - 2) u.x = next;
    }
  }

  const minX = Math.min(...units.map((u) => u.x));
  const pos = {};
  units.forEach((u) => {
    u.x = u.x - minX + AXIS_GUTTER;
    u.members.forEach((m, i) => {
      pos[m.id] = { x: u.x + i * (NODE_W + COUPLE_GAP), y: u.y };
    });
  });
  const width = Math.max(...units.map((u) => u.x + u.w)) + 24;
  const height = Math.max(TOP + (endYear - startYear) * PX_PER_YEAR,
    maxUnitY + NODE_H) + 40;

  // Familles : un trait routé par enfant, partant du milieu du couple
  // quand les deux parents sont dans la même unité ; parents dans des
  // unités différentes : un trait par parent, chacun touche sa case
  // (avant, le départ au milieu des deux cartes pendait dans le vide).
  const families = new Map();
  for (const p of persons) {
    const parentIds = (p.parentIds || []).filter((id) => byId[id]);
    if (!parentIds.length) continue;
    const key = [...parentIds].sort().join("|");
    if (!families.has(key)) families.set(key, { parentIds, children: [] });
    families.get(key).children.push(p);
  }
  const cards = persons.map((p) => ({ id: p.id, x: pos[p.id].x, y: pos[p.id].y, w: NODE_W, h: NODE_H }));
  const router = makeRouter(cards, width, height);
  const famList = [...families.values()]
    .sort((a, b) => Math.min(...a.parentIds.map((id) => pos[id].y))
      - Math.min(...b.parentIds.map((id) => pos[id].y)));
  for (const f of famList) {
    const parentUnits = [...new Set(f.parentIds.map((id) => unitOf[id]))];
    const sameUnit = parentUnits.length === 1 && f.parentIds.length === 2;
    f.routes = [];
    const children = [...f.children].sort((a, b) => pos[a.id].x - pos[b.id].x);
    for (const child of children) {
      const end = [pos[child.id].x + NODE_W / 2, pos[child.id].y];
      const endEntry = [end[0], end[1] - 18];
      const sources = sameUnit
        ? [{
            start: [parentUnits[0].x + parentUnits[0].w / 2, parentUnits[0].y + NODE_H / 2],
            edge: [parentUnits[0].x + parentUnits[0].w / 2, parentUnits[0].y + NODE_H],
            ignore: new Set([...f.parentIds, child.id]),
          }]
        : f.parentIds.map((id) => ({
            start: [pos[id].x + NODE_W / 2, pos[id].y + NODE_H],
            edge: [pos[id].x + NODE_W / 2, pos[id].y + NODE_H],
            ignore: new Set([id, child.id]),
          }));
      for (const src of sources) {
        const out = router.channel(src.edge, true, src.ignore);
        const into = router.channel(end, false, src.ignore);
        const points = router.simplify([
          src.start, ...out.prefix,
          ...router.route(out.exit, into.exit, new Set()),
          ...into.prefix.slice().reverse(), end,
        ]);
        f.routes.push({ childId: child.id, points });
      }
    }
    for (const route of f.routes) router.addRouted(route.points);
  }

  // Traits de conjoint hors unité commune (remariages), routés eux aussi
  // entre les bords des deux cases, sans passer sous une case.
  const spouseLinks = [];
  const seenLink = new Set();
  for (const p of persons) {
    const spouse = p.spouseId && byId[p.spouseId];
    if (!spouse || unitOf[p.id] === unitOf[spouse.id]) continue;
    const key = [p.id, spouse.id].sort().join("|");
    if (seenLink.has(key)) continue;
    seenLink.add(key);
    const a = pos[p.id], b = pos[spouse.id];
    const aRight = a.x + NODE_W / 2 <= b.x + NODE_W / 2;
    const start = [aRight ? a.x + NODE_W : a.x, a.y + NODE_H / 2];
    const end = [aRight ? b.x : b.x + NODE_W, b.y + NODE_H / 2];
    const startExit = [start[0] + (aRight ? 14 : -14), start[1]];
    const endEntry = [end[0] + (aRight ? -14 : 14), end[1]];
    const points = router.simplify([
      start, ...router.route(startExit, endEntry, new Set()), end,
    ]);
    spouseLinks.push({ a: p.id, b: spouse.id, points });
    router.addRouted(points);
  }

  return {
    units, pos, families: famList, spouseLinks, width, height,
    axis: { startYear, endYear, pxPerYear: PX_PER_YEAR, top: TOP, gutter: AXIS_GUTTER },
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
    if ((lines[lines.length - 1] + " " + w).trim().length > 21 && lines.length < 3) lines.push(w);
    else lines[lines.length - 1] = (lines[lines.length - 1] + " " + w).trim();
  }
  return lines;
}

// ---------- Briques ----------
function PersonCard({ person, x, y, dark, onPath, selected, directAncestor, certainty, onSelect }) {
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
  const spacing = lines.length > 4 ? 13 : 17;
  const longest = Math.max(...lines.map((l) => l.length));
  const nameSize = longest > 28 ? 11 : longest > 23 ? 12.5 : 14.5;
  const startY = y + NODE_H / 2 - ((lines.length - 1) * spacing) / 2 + 5;
  return html`
    <g className=${"node" + (selected ? " selected" : "") + (directAncestor ? " direct-ancestor" : "")} data-id=${person.id}
       style=${{ cursor: "pointer" }} onClick=${(e) => { if (!e.target.closest("a")) onSelect(person.id); }}>
      <rect x=${x} y=${y} width=${NODE_W} height=${NODE_H} rx="7"
            fill=${onPath ? fills.chemin : fills[person.certainty]}
            stroke=${selected ? (dark ? "#ffffff" : "#111827") : directAncestor ? ANCESTOR_RED : onPath ? "#e91e63" : certainty.color}
            strokeWidth=${selected || directAncestor || onPath ? 4 : 1.6} />
      ${lines.map((l, i) => {
        const isName = i < nameLines.length;
        const url = l.startsWith("🎂") ? person.birth.actUrl
                  : l.startsWith("✝") ? person.death.actUrl : null;
        const text = html`
          <text key=${i} x=${x + NODE_W / 2} y=${startY + i * spacing} textAnchor="middle"
                fontSize=${isName ? nameSize : Math.min(12.5, nameSize)} fontWeight=${isName ? 600 : 400}
                fill=${url ? (dark ? "#90caf9" : "#1565c0") : tc}
                textDecoration=${url ? "underline" : "none"}>${l}</text>`;
        return url
          ? html`<a key=${i} href=${url} target="_blank" rel="noopener">${text}</a>`
          : text;
      })}
    </g>`;
}

function CoupleLink({ unit, pos, dark, onPath, directAncestor }) {
  const [a, b] = unit.members;
  const line = dark ? "#9ca3af" : "#6b7280";
  const stroke = directAncestor ? ANCESTOR_RED : onPath ? "#e91e63" : line;
  const y = pos[a.id].y + NODE_H / 2;
  return html`
    <g>
      <line x1=${pos[a.id].x + NODE_W} y1=${y} x2=${pos[b.id].x} y2=${y}
            stroke=${stroke} strokeWidth=${directAncestor || onPath ? 5 : 1.6} />
      <circle cx=${(pos[a.id].x + NODE_W + pos[b.id].x) / 2} cy=${y} r="4.5" fill=${stroke} />
    </g>`;
}

// Traits familiaux routés : une polyligne orthogonale par enfant (et par
// parent quand les parents sont dans des unités différentes), qui contourne
// les cases au lieu de passer dessous, flèche sur le haut de la case enfant.
function FamilyBus({ family, pos, dark, pathIds, redIds }) {
  const line = dark ? "#9ca3af" : "#6b7280";
  const childById = Object.fromEntries(family.children.map((c) => [c.id, c]));
  return html`
    <g fill="none">
      ${family.routes.map((route, i) => {
        const child = childById[route.childId];
        const red = redIds.has(route.childId);
        const onPath = pathIds.has(route.childId);
        const stroke = red ? ANCESTOR_RED : onPath ? "#e91e63" : line;
        const pts = route.points;
        const end = pts[pts.length - 1];
        const d = pts.map((p, j) => (j ? "L" : "M") + " " + p[0] + " " + p[1]).join(" ");
        const firstOfChild = family.routes.findIndex((r) => r.childId === route.childId) === i;
        return html`
          <g key=${i}>
            <path d=${d} stroke=${stroke}
                  strokeWidth=${red || onPath ? 5 : 1.6}
                  strokeDasharray=${child.parentsUncertain ? "6 5" : "none"} />
            ${firstOfChild && html`
              <path d=${`M ${end[0] - 5} ${end[1] - 9} L ${end[0] + 5} ${end[1] - 9} L ${end[0]} ${end[1]} Z`}
                    fill=${stroke} stroke="none" />`}
            ${firstOfChild && child.parentsUncertain && html`
              <text x=${end[0] + 8} y=${end[1] - 12} fontSize="15" fontWeight="700"
                    fill="#b97a0a" stroke="none">?</text>`}
          </g>`;
      })}
    </g>`;
}

// Axe du temps à gauche de la fresque : graduations et étiquettes tous les
// 25 ans. Il rend l'ordre chronologique lisible dans l'image exportée
// comme à l'écran.
function TimeAxis({ layout, dark }) {
  const { axis } = layout;
  const ticks = [];
  for (let year = axis.startYear; year <= axis.endYear; year += 25) ticks.push(year);
  const line = dark ? "#374151" : "#e5e7eb";
  const text = dark ? "#9ca3af" : "#6b7280";
  return html`
    <g>
      ${ticks.map((year) => {
        const y = axis.top + (year - axis.startYear) * axis.pxPerYear;
        return html`
          <g key=${year}>
            <line x1=${axis.gutter - 12} y1=${y} x2=${layout.width} y2=${y}
                  stroke=${line} strokeWidth="1" />
            <text x=${axis.gutter - 18} y=${y + 4} textAnchor="end"
                  fontSize="12" fontWeight="600" fill=${text}>${year}</text>
          </g>`;
      })}
    </g>`;
}

// Conjoint d'un remariage, hors unité commune : trait pointillé routé entre
// les bords des deux cartes, sans passer sous une case.
function SpouseLink({ link, pos, dark, directAncestor }) {
  if (!link.points) return null;
  const stroke = directAncestor ? ANCESTOR_RED : dark ? "#9ca3af" : "#6b7280";
  const pts = link.points;
  const d = pts.map((p, j) => (j ? "L" : "M") + " " + p[0] + " " + p[1]).join(" ");
  let longest = 0, mid = pts[0];
  for (let i = 0; i < pts.length - 1; i++) {
    const len = Math.abs(pts[i + 1][0] - pts[i][0]) + Math.abs(pts[i + 1][1] - pts[i][1]);
    if (len > longest) {
      longest = len;
      mid = [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2];
    }
  }
  return html`
    <g fill="none">
      <path d=${d} stroke=${stroke} strokeWidth=${directAncestor ? 4 : 1.6} strokeDasharray="3 5" />
      <circle cx=${mid[0]} cy=${mid[1]} r="4.5" fill=${stroke} stroke="none" />
    </g>`;
}

const layoutCache = new Map();
function cachedLayout(persons, byId) {
  const key = persons.map((p) => p.id).join("|");
  if (!layoutCache.has(key)) {
    if (layoutCache.size > 8) layoutCache.clear();
    layoutCache.set(key, layoutTree(persons, byId));
  }
  return layoutCache.get(key);
}

function Tree({ data, dark, highlightId, selectedId, onSelect, view, scrollRef, handlers }) {
  const byId = useMemo(() => Object.fromEntries(data.persons.map((p) => [p.id, p])), [data]);
  const layout = useMemo(() => cachedLayout(data.persons, byId), [data, byId]);
  const pathIds = useMemo(
    () => new Set(highlightId ? [highlightId, ...ancestorsOf(byId, highlightId)] : []),
    [highlightId, byId]
  );
  // Ancêtres directs de la personne sélectionnée : bord des cases et
  // flèches de filiation en rouge, dans la fresque comme en vue focus.
  const ancestorIds = useMemo(
    () => (selectedId && byId[selectedId] ? ancestorsOf(byId, selectedId) : new Set()),
    [selectedId, byId]
  );
  const redIds = useMemo(
    () => new Set(selectedId ? [selectedId, ...ancestorIds] : []),
    [selectedId, ancestorIds]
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
          <${TimeAxis} layout=${layout} dark=${dark} />
          ${(layout.spouseLinks || []).map((link, i) => html`
            <${SpouseLink} key=${"spouse-" + i} link=${link} pos=${layout.pos} dark=${dark}
                           directAncestor=${ancestorIds.has(link.a) && ancestorIds.has(link.b)} />`)}
          ${layout.families.map((f, i) => html`
            <${FamilyBus} key=${i} family=${f} pos=${layout.pos} dark=${dark}
                          pathIds=${pathIds} redIds=${redIds} />`)}
          ${layout.units.filter((u) => u.members.length === 2).map((u, i) => html`
            <${CoupleLink} key=${i} unit=${u} pos=${layout.pos} dark=${dark}
                           onPath=${pathIds.has(u.members[0].id) && pathIds.has(u.members[1].id)}
                           directAncestor=${ancestorIds.has(u.members[0].id) && ancestorIds.has(u.members[1].id)} />`)}
          ${data.persons.map((p) => html`
            <${PersonCard} key=${p.id} person=${p} x=${layout.pos[p.id].x} y=${layout.pos[p.id].y}
                           dark=${dark} onPath=${pathIds.has(p.id)} selected=${p.id === selectedId}
                           directAncestor=${ancestorIds.has(p.id)}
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

function FocusCard({ person, data, onSelect, main, directAncestor }) {
  const initials = person.name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("");
  return html`
    <button className=${"focus-card cert-" + person.certainty + (main ? " main" : "") + (directAncestor ? " direct-ancestor" : "")}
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
  const card = (p, main, directAncestor) => html`<${FocusCard} key=${p.id} person=${p} data=${data}
                                                 onSelect=${onSelect} main=${main}
                                                 directAncestor=${directAncestor} />`;
  const labels = ["Parents", "Grands-parents", "Arrière-grands-parents"];
  const branch = (p, depth, seen) => {
    const parents = (p.parentIds || []).map((id) => byId[id]).filter(Boolean)
      .filter((par) => !seen.has(par.id));
    return html`
      <li key=${p.id} className="tree-node">
        ${card(p, depth === 0, depth > 0)}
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
        <div className="focus-row parents-row">${parents.map((par) => card(par, false, true))}</div>`}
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
              - window.innerHeight * 0.62;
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
