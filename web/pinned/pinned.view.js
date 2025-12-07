import { pinnedController } from "/web/pinned/pinned.controller.js";

let template = "";

export async function initPinnedCities() {
    template = await loadHtml("/web/pinned/pinned.html");
    renderAll();
}

async function loadHtml(path) {
    const r = await fetch(path);
    return r.ok ? r.text() : "";
}

function renderAll() {
    const cities = pinnedController.getAll();
    cities.forEach(renderCity);
}

export function renderCity(city) {
    const container = document.getElementById("pinnedCities");

    const wrapper = document.createElement("div");
    wrapper.innerHTML = template;

    const el = wrapper.firstElementChild;

    el.querySelector(".city-name").textContent = city.name;

    el.addEventListener("click", () => loadCityWeather(city));

    el.querySelector(".remove-city").addEventListener("click", (e) => {
        e.stopPropagation();
        pinnedController.remove(city);
        el.remove();
    });

    container.appendChild(el);
}

function loadCityWeather(city) {
    import("/web/weather/weather.controller.js").then(m => m.loadWeather(city));
}

export function addPinnedCity(city) {
    pinnedController.add(city);
    renderCity(city);
}
