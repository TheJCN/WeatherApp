import { map, citiesLayer } from "/web/map/map.js";
import { loadWeather } from "/web/weather/weather.controller.js";

function isCapital(p) {
    return p.adm0cap === 1 || p.ADM0CAP === 1 || p.featurecla === "Admin-0 capital";
}

function filterCity(feature, zoom) {
    const p = feature.properties;
    const isCap = isCapital(p);
    const pop = p.pop_max ?? p.POP_MAX ?? 0;

    if (zoom < 3) return false;
    if (zoom === 3) return isCap;

    return pop > 500000 || isCap;
}

function createMarker(feature, latlng) {
    const capital = isCapital(feature.properties);

    return L.circleMarker(latlng, {
        radius: capital ? 8 : 6,
        fillColor: capital ? '#f00' : '#0a0',
        color: "#fff",
        weight: 2,
        fillOpacity: 1
    });
}

function attachPopup(feature, layer) {
    const p = feature.properties;

    const name = p.name ?? p.NAME ?? "Без названия";
    const pop = p.pop_max ?? p.POP_MAX ?? null;

    const popText = pop ? pop.toLocaleString() : "н/д";

    layer.bindTooltip(`<b>${name}</b><br>Нас: ${popText}`, { direction: "top" });

    layer.on('click', () => {
        const country = p.adm0name ?? p.ADM0NAME ?? "";
        const region = p.adm1name ?? p.ADM1NAME ?? "";

        loadWeather({
            name,
            country,
            region
        });
    });

}

let citiesData = null;

export function updateCities() {
    if (!citiesData) return;

    const zoom = map.getZoom();
    citiesLayer.clearLayers();

    L.geoJSON(citiesData, {
        filter: feature => filterCity(feature, zoom),
        pointToLayer: createMarker,
        onEachFeature: attachPopup
    }).addTo(citiesLayer);
}

export function loadCities() {
    fetch('../data/ne_50m_populated_places_simple.geojson')
        .then(res => res.json())
        .then(data => {
            citiesData = data;
            updateCities();
        });

    map.on('zoomend', updateCities);
}

loadCities();
