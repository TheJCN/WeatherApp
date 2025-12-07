import { weatherApi } from "/web/weather/weather.api.js";
import { updateWeatherCard } from "/web/weather/weather-card.view.js";

export let lastSelectedCity = null;

export async function loadWeather(city) {
    lastSelectedCity = city;

    try {
        const data = await weatherApi.getForecast(city);

        if (data.error) {
            console.error("❌ Weather API error:", data.error);
            return;
        }

        updateWeatherCard(data);

        const card = document.getElementById("card");
        if (card) card.style.display = "block";

    } catch (err) {
        console.error("Ошибка загрузки погоды:", err);
    }
}
