// ----------------------------
// Initialize Map
// ----------------------------

const map = L.map("map").setView([10.8505, 76.2711], 7);

// Base Layer
const tileLayer = L.tileLayer(
  "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  {
    attribution: "&copy; OpenStreetMap Contributors",
  }
);

tileLayer.addTo(map);

// ----------------------------
// Layer Groups
// ----------------------------

const riskLayer = L.layerGroup();
const userLayer = L.layerGroup();
const rainLayer = L.layerGroup();

// ----------------------------
// Risk Colours
// ----------------------------

const riskColours = {
  low: "#2ecc71",
  medium: "#f39c12",
  high: "#e74c3c",
};

function zoneStyle(feature) {
  return {
    fillColor: riskColours[feature.properties.riskLevel] || "#cccccc",
    color: "#333",
    weight: 2,
    fillOpacity: 0.5,
  };
}

// ----------------------------
// Load Flood Zones
// ----------------------------

const API_BASE_URL = window.FLOOD_API_BASE_URL || "";

async function loadFloodZones() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/zones`);

    const zones = await response.json();

    const geojson = {
      type: "FeatureCollection",
      features: zones.map((zone) => ({
        type: "Feature",
        properties: {
          name: zone.name,
          riskLevel: zone.riskLevel,
          district: zone.district,
        },
        geometry: zone.geometry,
      })),
    };

    L.geoJSON(geojson, {
      style: zoneStyle,

      onEachFeature: function (feature, layer) {
        layer.bindPopup(`
            <b>${feature.properties.name}</b><br>
            District : ${feature.properties.district}<br>
            Risk : ${feature.properties.riskLevel.toUpperCase()}
        `);
      },
    }).addTo(riskLayer);

    riskLayer.addTo(map);
  } catch (err) {
    console.error(err);
  }
}

// ----------------------------
// Check Flood Risk
// ----------------------------

async function checkFloodRisk(lat, lng) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/api/check-location`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          lat,
          lng,
        }),
      }
    );

    return await response.json();
  } catch (err) {
    console.log(err);
  }
}

// ----------------------------
// Show Alert
// ----------------------------

function showAlert(data) {
  const box = document.getElementById("alertBox");

  if (data.riskLevel === "high") {
    box.style.background = "#ffebee";
    box.style.color = "#b71c1c";
    box.style.borderLeft = "8px solid red";

    box.innerHTML =
      "🚨 HIGH FLOOD RISK<br>" +
      data.zoneName +
      "<br>" +
      data.district;
  }

  else if (data.riskLevel === "medium") {
    box.style.background = "#fff8e1";
    box.style.color = "#ef6c00";
    box.style.borderLeft = "8px solid orange";

    box.innerHTML =
      "⚠️ MEDIUM FLOOD RISK<br>" +
      data.zoneName;
  }

  else if (data.riskLevel === "low") {
    box.style.background = "#e8f5e9";
    box.style.color = "#1b5e20";
    box.style.borderLeft = "8px solid green";

    box.innerHTML =
      "✅ LOW FLOOD RISK<br>" +
      data.zoneName;
  }

  else {
    box.style.background = "#eeeeee";
    box.style.color = "#333";
    box.style.borderLeft = "8px solid gray";

    box.innerHTML =
      "No flood zone found for your location.";
  }
}

// ----------------------------
// Locate User
// ----------------------------

async function locateUser() {
  if (!navigator.geolocation) {
    alert("Geolocation not supported.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async (position) => {

      const lat = position.coords.latitude;
      const lng = position.coords.longitude;

      userLayer.clearLayers();

      const marker = L.marker([lat, lng])
        .bindPopup("📍 Your Location")
        .addTo(userLayer);

      userLayer.addTo(map);

      map.setView([lat, lng], 14);

      const risk = await checkFloodRisk(lat, lng);

      showAlert(risk);

      marker.openPopup();
    },

    () => {
      alert("Unable to get your location.");
    }
  );
}

// ----------------------------
// Dummy Rain Gauge Markers
// ----------------------------

const cities = [
  {
    name: "Kochi",
    lat: 9.9312,
    lng: 76.2673,
    rain: 14,
  },
  {
    name: "Alappuzha",
    lat: 9.4981,
    lng: 76.3388,
    rain: 9,
  },
  {
    name: "Kozhikode",
    lat: 11.2588,
    lng: 75.7804,
    rain: 5,
  },
];

cities.forEach((city) => {
  L.circle([city.lat, city.lng], {
    radius: city.rain * 500,
    color: "#2980b9",
    fillOpacity: 0.4,
  })
    .bindPopup(
      `<b>${city.name}</b><br>Rainfall : ${city.rain} mm`
    )
    .addTo(rainLayer);
});

rainLayer.addTo(map);

// ----------------------------
// Layer Controls
// ----------------------------

L.control.layers(
  {
    "Street Map": tileLayer,
  },
  {
    "Flood Zones": riskLayer,
    "Rain Gauges": rainLayer,
    "My Location": userLayer,
  }
).addTo(map);

// ----------------------------
// Button Click
// ----------------------------

document
  .getElementById("locateBtn")
  .addEventListener("click", locateUser);

// ----------------------------
// Initial Load
// ----------------------------

loadFloodZones();
