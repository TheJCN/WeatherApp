import { addPinnedCity } from "./pinnedCities.js"
export async function loadWeatherCard() {
    const cardContainer = document.getElementById("card");

    const response = await fetch("./templates/weather-card.html");
    const html = await response.text();

    cardContainer.innerHTML = html;

    const arrow = cardContainer.querySelector("#arrow");
    arrow.addEventListener("click", () => {
        cardContainer.style.display = "none";
    });

    const pin = cardContainer.querySelector("#pin");
    pin.addEventListener("click", () => {
        import("./weather.js").then(module => {
            addPinnedCity(module.lastSelectedCity);
        });
    });
}
