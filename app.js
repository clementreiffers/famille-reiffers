const byId = Object.fromEntries(PERSONS.map((p) => [p.id, p]));

function esc(s) {
  return String(s ?? "").replace(/</g, "&lt;");
}

function placeLine(kind, info) {
  if (!info || (!info.date && !info.place)) return "";
  const bits = [info.date, info.place, info.country].filter(Boolean).join(" · ");
  return `<div class="vital"><span class="vital-kind">${kind}</span> ${esc(bits)}</div>`;
}

function personCard(p) {
  const cert = CERTAINTY[p.certainty];
  const spouses = (p.spouses || [])
    .map(
      (s) =>
        `<div class="spouse">💍 <strong>${esc(s.name)}</strong>${s.note ? `<span class="note"> — ${esc(s.note)}</span>` : ""}</div>`
    )
    .join("");
  const children = (p.children || [])
    .map((id) => byId[id])
    .filter(Boolean)
    .map((c) => `<a href="#${c.id}">${esc(c.name)}</a>`)
    .join(", ");
  const parents = (p.parents || [])
    .map((id) => byId[id])
    .filter(Boolean)
    .map((c) => `<a href="#${c.id}">${esc(c.name)}</a>`)
    .join(", ");
  const migration = (p.migration || [])
    .map(
      (m) =>
        `<div class="migration">🧭 ${esc(m.from)} <strong>→</strong> ${esc(m.to)} <span class="note">(${esc(m.when)})</span></div>`
    )
    .join("");
  const sources = (p.sources || [])
    .map((s) => `<a href="${s.url}" target="_blank" rel="noopener">${esc(s.label)}</a>`)
    .join(" · ");

  return `
  <article class="card" id="${p.id}" style="--cert:${cert.color}">
    <div class="card-head">
      <h3>${esc(p.name)}</h3>
      <span class="badge" title="${esc(cert.label)}">${esc(cert.label)}</span>
    </div>
    ${p.job ? `<div class="job">⚒️ ${esc(p.job)}</div>` : ""}
    ${placeLine("Naissance", p.birth)}
    ${placeLine("Décès", p.death)}
    ${spouses}
    ${parents ? `<div class="rel">Parents : ${parents}</div>` : ""}
    ${children ? `<div class="rel">Enfants : ${children}</div>` : ""}
    ${migration}
    ${p.notes ? `<p class="notes">${esc(p.notes)}</p>` : ""}
    ${sources ? `<div class="sources">Sources : ${sources}</div>` : ""}
  </article>`;
}

document.getElementById("legend").innerHTML = Object.values(CERTAINTY)
  .map((c) => `<span class="legend-item"><span class="dot" style="background:${c.color}"></span>${esc(c.label)}</span>`)
  .join("");

const main = document.getElementById("tree");
for (const [branch, info] of Object.entries(BRANCHES)) {
  const people = PERSONS.filter((p) => p.branch === branch).sort(
    (a, b) => a.generation - b.generation
  );
  if (!people.length) continue;
  const generations = [...new Set(people.map((p) => p.generation))];
  main.innerHTML += `
    <section class="branch">
      <h2>${esc(info.title)}</h2>
      <p class="branch-text">${esc(info.text)}</p>
      ${generations
        .map(
          (g) => `
        <div class="generation">
          <div class="gen-label">Génération ${g}</div>
          <div class="cards">${people.filter((p) => p.generation === g).map(personCard).join("")}</div>
        </div>`
        )
        .join("")}
    </section>`;
}
