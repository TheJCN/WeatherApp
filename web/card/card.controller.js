import { addPinnedCity } from "../pinned/pinned.view.js";
import { lastSelectedCity } from "../weather/weather.controller.js";

export const weatherCardController = {

    hideCard() {
        const card = document.getElementById("card");
        if (card) card.style.display = "none";
    },

    pinCity() {
        if (lastSelectedCity) {
            addPinnedCity(lastSelectedCity);
        } else {
            console.warn("⚠ lastSelectedCity is empty, cannot pin");
        }
    }
};
