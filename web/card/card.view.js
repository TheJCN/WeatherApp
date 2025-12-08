import { weatherCardController } from "./card.controller.js";

export async function loadCard() {
    const container = document.getElementById("card");

    const html = await fetchHtml("../card/card.html");
    container.innerHTML = html;

    initCardEvents(container);
}

async function fetchHtml(path) {
    const res = await fetch(path);
    return res.ok ? res.text() : "";
}

function initCardEvents(root) {

    const arrow = root.querySelector("#arrow");
    arrow.addEventListener("click", weatherCardController.hideCard);

    const pin = root.querySelector("#pin");
    pin.addEventListener("click", weatherCardController.pinCity);
}
