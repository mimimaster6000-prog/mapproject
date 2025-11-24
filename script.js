let map = L.map("map").setView([20, 0], 2);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 6,
}).addTo(map);

let markers = [];
let dataCache;

// Daten laden
fetch("data.json")
  .then(res => res.json())
  .then(data => {
    dataCache = data;
    updateMap(2000);
  });

function updateMap(year) {
  markers.forEach(m => map.removeLayer(m));
  markers = [];

  for (const country in dataCache) {
    const { coords, migration } = dataCache[country];
    const value = migration[year];

    const color =
      value > 1_000_000 ? "red" :
      value > 500_000 ? "orange" :
      "green";

    let marker = L.circle(coords, {
      radius: value / 1000,
      color,
      fillColor: color,
      fillOpacity: 0.4,
    })
      .bindPopup(`<b>${country}</b><br>Migrant:innen: ${value}`)
      .addTo(map);

    markers.push(marker);
  }
}

// UI
const slider = document.getElementById("yearSlider");
const label = document.getElementById("yearLabel");

slider.addEventListener("input", (e) => {
  let y = e.target.value;
  label.textContent = y;
  updateMap(y);
});
