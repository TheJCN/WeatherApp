export let lastSelectedCity = null;

export async function loadWeather(cityData) {
    lastSelectedCity = cityData;


    const API_KEY = "8f0fa31f1e2c426ca5f130723250312";

    const query = `${cityData.name}, ${cityData.region}, ${cityData.country}`;

    const url = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${encodeURIComponent(query)}`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        updateWeatherCard(data);

        card.style.display = "block";
    } catch (error) {
        console.error("Ошибка загрузки погоды:", error);
    }
}

function updateWeatherCard(data) {

    // --------------------------------------
    // 1. ОБНОВЛЯЕМ ТЕКСТОВЫЕ ДАННЫЕ
    // --------------------------------------
    document.querySelector(".wc-location span").textContent = data.location.name;

    const temp = Math.round(data.current.temp_c);
    document.querySelector(".temp").innerHTML = `${temp}<span class="deg">°</span>C`;

    const condition = data.current.condition.text;
    document.querySelector(".state").innerHTML =
        `${condition}<br><span class="state-small">${data.current.feelslike_c}° ↑</span>`;

    // --------------------------------------
    // 2. ВЫВОДИМ БОЛЬШУЮ ИКОНКУ (ВАЖНО!)
    // --------------------------------------
    setBigIcon(data.current.condition.code, data.current.is_day);

    // --------------------------------------
    // 3. ОБРАБАТЫВАЕМ ЧАСОВОЙ ПРОГНОЗ
    // --------------------------------------
    const fullHours = data.forecast.forecastday[0].hour;

    const localTime = data.location.localtime;
    const currentHour = Number(localTime.split(" ")[1].split(":")[0]);

    const nextHours = fullHours.slice(currentHour, currentHour + 7);

    if (nextHours.length < 7) {
        const rest = 7 - nextHours.length;
        const tomorrow = data.forecast.forecastday[1].hour.slice(0, rest);
        nextHours.push(...tomorrow);
    }

    const tempRow = document.querySelector(".hours-temps");
    const iconRow = document.querySelector(".hours-icons");
    const timeRow = document.querySelector(".hours-times");

    tempRow.innerHTML = "";
    iconRow.innerHTML = "";
    timeRow.innerHTML = "";

    nextHours.forEach(hour => {
        const t = Math.round(hour.temp_c);
        tempRow.innerHTML += `<span>${t}<span class="deg">°</span></span>`;

        const iconClass = chooseIconClass(hour.condition.code, hour.is_day);
        iconRow.innerHTML += `<div class="hour-icon ${iconClass}"></div>`;

        const time = hour.time.split(" ")[1].slice(0, 2);
        timeRow.innerHTML += `<span>${time}:00</span>`;
    });
}


function chooseIconClass(code, isDay = true) {
    if (code === 1000) return isDay ? "icon-sun" : "icon-moon";
    if ([1003, 1006, 1009].includes(code)) return "icon-cloud";
    if ([1063,1150,1153,1180,1183,1186,1189,1192,1195].includes(code)) return "icon-rainy";
    return "icon-cloud";
}

function setBigIcon(code, isDay) {
    const icon = document.getElementById("weatherIcon");

    icon.className = "weather-icon";
    icon.classList.add(chooseIconClass(code, isDay));
}

