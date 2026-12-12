// Carte des trajets probables, génération après génération (Leaflet + OpenStreetMap).
const PLACES = {
  lentzweiler: [49.98, 6.04, "Lentzweiler 🇱🇺"],
  boevange: [49.96, 5.93, "Boevange 🇱🇺 (canton de Wiltz)"],
  boxhorn: [50.08, 6.02, "Boxhorn / Uschler 🇱🇺"],
  asselborn: [50.09, 6.03, "Asselborn 🇱🇺"],
  liege: [50.63, 5.57, "Liège 🇧🇪"],
  nandrin: [50.52, 5.42, "Nandrin 🇧🇪"],
  auchel: [50.51, 2.48, "Auchel 🇫🇷"],
  camblain: [50.45, 2.53, "Camblain-Châtelain 🇫🇷"],
  calonne: [50.48, 2.47, "Calonne-Ricouart 🇫🇷"],
  chicago: [41.88, -87.63, "Chicago 🇺🇸"],
};
const ROUTES = [
  { gen: "Génération 1833 — Mathias, de Lentzweiler à Boevange", color: "#8e24aa",
    path: ["lentzweiler", "boevange"],
    text: "Mathias Reiffers, né en 1833 à Lentzweiler, épouse Catherine Flesch à Boevange en 1859 et y meurt en 1912." },
  { gen: "Foyer d'Asselborn — Boxhorn, l'incendie de 1884", color: "#b97a0a",
    path: ["boxhorn", "asselborn"],
    text: "Mathias et Margaretha Schmitz à Boxhorn/Uschler ; maison brûlée en août 1884, décès à Asselborn en 1899 et 1900." },
  { gen: "Génération 1868 — Mathias, de Lentzweiler à Liège", color: "#1565c0",
    path: ["lentzweiler", "liege"],
    text: "Mathias, né le 22 juin 1868 à Lentzweiler, épouse Célina Halleux (de Nandrin) à Liège en 1892." },
  { gen: "Branche américaine — Anna Maria, de Boxhorn à Chicago", color: "#c62828",
    path: ["boxhorn", "chicago"],
    text: "Anna Maria Reiffers, née en 1879 à Boxhorn, meurt à Chicago en 1934 (Anna Mary Hansen)." },
  { gen: "Génération 1892-1894 — Marie et Mathieu, de Liège à Auchel", color: "#2e7d32",
    path: ["liege", "auchel", "camblain", "calonne"],
    text: "Marie (née à Liège en 1892) et Mathieu Ferdinand (né à Liège en 1894) s'installent avant 1919 entre Auchel, Camblain-Châtelain et Calonne-Ricouart." },
];
const map = L.map("map", { scrollWheelZoom: false });
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap",
  maxZoom: 18,
}).addTo(map);
const bounds = [];
for (const route of ROUTES) {
  const latlngs = route.path.map((key) => PLACES[key].slice(0, 2));
  L.polyline(latlngs, { color: route.color, weight: 4, opacity: 0.85, dashArray: "8 6" })
    .addTo(map)
    .bindPopup(`<strong>${route.gen}</strong><br>${route.text}`);
  for (const key of route.path) {
    const [lat, lng, label] = PLACES[key];
    L.circleMarker([lat, lng], { radius: 6, color: route.color, fillColor: "#fff", fillOpacity: 1, weight: 3 })
      .addTo(map)
      .bindPopup(`<strong>${label}</strong><br>${route.text}`);
    if (key !== "chicago") bounds.push([lat, lng]);
  }
}
map.fitBounds(bounds, { padding: [30, 30] });
document.getElementById("map-legend").innerHTML = ROUTES.map(
  (r) => `<span><span class="swatch" style="border-color:${r.color}"></span>${r.gen}</span>`
).join("") + `<span>Chicago est hors cadre : dézoomez pour voir la branche américaine.</span>`;
