import { toggleTheme } from "./theme.js"; // если в отдельном файле

export async function loadHeader() {
    const response = await fetch("./templates/header.html");
    const headerHTML = await response.text();

    document.getElementById("header").innerHTML = headerHTML;

    setupHeaderEvents();
}

function setupHeaderEvents() {
    const settingsMenu = document.getElementById("settingsMenu");

    document.getElementById("logo").addEventListener("click", () => {
        window.location.href = "index.html";
    });

    // Открыть / закрыть меню
    document.getElementById("settings").addEventListener("click", () => {
        settingsMenu.classList.toggle("hidden");
    });

    // Тема
    document.getElementById("themeToggle").addEventListener("click", () => {
        toggleTheme();
        if (lastWeatherData) updateWeatherCard(lastWeatherData);
    });

    // О приложении
    document.getElementById("about").addEventListener("click", () => {
        window.location.href = "about.html";
    });

    // Закрыть
    document.getElementById("closeMenu").addEventListener("click", () => {
        settingsMenu.classList.add("hidden");
    });

    // Закрытие меню при клике вне его
    document.addEventListener("click", (event) => {
        const isClickInsideMenu = settingsMenu.contains(event.target);
        const isSettingsIcon = event.target.id === "settings";

        if (!isClickInsideMenu && !isSettingsIcon) {
            settingsMenu.classList.add("hidden");
        }
    });
}
