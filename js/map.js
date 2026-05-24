const map = L.map("map").setView([51.05, 4.4], 8);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap",
}).addTo(map);

const logoIcon = L.icon({
  iconUrl: "./assets/logo.png",
  iconSize: [40, 40],
  iconAnchor: [20, 40],
});

L.marker([51.2194, 4.4025], { icon: logoIcon })
  .addTo(map)
  .bindPopup("LaptopHub Antwerpen");

L.marker([50.8503, 4.3517], { icon: logoIcon })
  .addTo(map)
  .bindPopup("LaptopHub Brussel");
