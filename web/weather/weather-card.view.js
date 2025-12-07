export function updateWeatherCard(data) {

    if (!data?.forecast?.forecastday?.length) {
        console.error("❌ Нет данных прогноза", data);
        return;
    }

    updateHeader(data);
    updateMainInfo(data);
    updateHourlyForecast(data);
}

/* -------- Заголовок карточки -------- */
function updateHeader(data) {
    document.querySelector(".wc-location span").textContent = data.location.name;
}

/* -------- Температура, описание, большая иконка -------- */
function updateMainInfo(data) {
    const temp = Math.round(data.current.temp_c);
    const feels = data.current.feelslike_c;
    const state = data.current.condition.text;

    document.querySelector(".temp").innerHTML =
        `${temp}<span class="deg">°</span>C`;

    document.querySelector(".state").innerHTML =
        `${state}<br><span class="state-small">${feels}° ↑</span>`;

    setBigIcon(data.current.condition.code, data.current.is_day);
}

/* -------- Почасовой прогноз -------- */
function updateHourlyForecast(data) {
    const hours = getNextHours(data);

    if (!hours.length) {
        console.error("❌ Нет почасовых значений", data);
        return;
    }

    const tempRow = document.querySelector(".hours-temps");
    const iconRow = document.querySelector(".hours-icons");
    const timeRow = document.querySelector(".hours-times");

    tempRow.innerHTML = "";
    iconRow.innerHTML = "";
    timeRow.innerHTML = "";

    hours.forEach(hour => {
        const t = Math.round(hour.temp_c);
        tempRow.innerHTML += `<span>${t}<span class="deg">°</span></span>`;

        const iconClass = chooseIconClass(hour.condition.code, hour.is_day);
        iconRow.innerHTML += `<div class="hour-icon ${iconClass}"></div>`;

        const time = hour.time.split(" ")[1].slice(0, 2);
        timeRow.innerHTML += `<span>${time}:00</span>`;
    });
}

/* -------- Логика выбора 7 ближайших часов -------- */
function getNextHours(data) {
    const days = data.forecast.forecastday;
    if (!days?.length) return [];

    const today = days[0];
    const tomorrow = days[1];

    if (!today?.hour) return [];

    const now = Number(data.location.localtime.split(" ")[1].split(":")[0]);
    let next = today.hour.slice(now, now + 7);

    if (next.length < 7 && tomorrow?.hour) {
        next = next.concat(tomorrow.hour.slice(0, 7 - next.length));
    }

    return next;
}

/* -------- Иконки -------- */
function chooseIconClass(code, isDay = true) {
    if (code === 1000) return isDay ? "icon-sun" : "icon-moon";
    if ([1003,1006,1009].includes(code)) return "icon-cloud";
    if ([1063,1150,1153,1180,1183,1186,1189,1192,1195].includes(code))
        return "icon-rainy";

    return "icon-cloud";
}

function setBigIcon(code, isDay) {
    const icon = document.getElementById("weatherIcon");
    icon.className = "weather-icon";
    icon.classList.add(chooseIconClass(code, isDay));
}
