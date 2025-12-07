const STORAGE_KEY = "pinnedCities";
let templateHTML = "";

/* ---------------- ИНИЦИАЛИЗАЦИЯ ---------------- */
export async function initPinnedCities() {
    await loadTemplate();
    restoreCitiesFromStorage();
}

/* ---------------- ЗАГРУЗКА ШАБЛОНА ---------------- */
async function loadTemplate() {
    const response = await fetch("./templates/pinned-cities.html");

    if (!response.ok) {
        console.error("❌ Template not found:", response.status);
        return;
    }

    templateHTML = await response.text();
}

/* ---------------- РАБОТА С LOCALSTORAGE ---------------- */
function getStoredCities() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function saveCities(cities) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cities));
}

/* ---------------- ДОБАВЛЕНИЕ ГОРОДА ---------------- */
export function addPinnedCity(cityData) {
    const cities = getStoredCities();


    // Проверяем — нет ли уже такого города
    if (!cities.some(c => c.name === cityData.name &&
        c.country === cityData.country &&
        c.region === cityData.region)) {

        cities.push(cityData);
        saveCities(cities);
        renderPinnedCity(cityData);
    }
}

/* ---------------- ВОССТАНОВЛЕНИЕ ПРИ ЗАГРУЗКЕ ---------------- */
function restoreCitiesFromStorage() {
    const cities = getStoredCities();
    cities.forEach(renderPinnedCity);
}

/* ---------------- ОТРИСОВКА ЗАКРЕПЛЕННОГО ГОРОДА ---------------- */
function renderPinnedCity(cityData) {
    const container = document.getElementById("pinnedCities");

    const div = document.createElement("div");
    div.innerHTML = templateHTML.trim();

    const element = div.firstElementChild;

    // Имя
    element.querySelector(".city-name").textContent = cityData.name;

    // Клик по городу → загрузить погоду
    element.onclick = () => {
        onPinnedCityClick(cityData);
    };

    // Удаление города
    element.querySelector(".remove-city").onclick = (event) => {
        event.stopPropagation();
        removePinnedCity(cityData);
        element.remove();
    };

    container.appendChild(element);
}

/* ---------------- УДАЛЕНИЕ ГОРОДА ---------------- */
function removePinnedCity(cityData) {
    let cities = getStoredCities();

    cities = cities.filter(c =>
        !(c.name === cityData.name &&
            c.country === cityData.country &&
            c.region === cityData.region)
    );

    saveCities(cities);
}

/* ---------------- КЛИК ПО ЗАКРЕПЛЕННОМУ ГОРОДУ ---------------- */
function onPinnedCityClick(cityData) {
    import("./weather.js").then(module => {
        module.loadWeather(cityData);
    });
}
