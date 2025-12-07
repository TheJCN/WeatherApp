import { toggleTheme } from "../utils/theme.js";

export const headerController = {
    goTo(url) {
        window.location.href = url;
    },

    toggleSettingsMenu(isVisible) {
        const menu = document.getElementById("settingsMenu");
        menu.classList.toggle("hidden", !isVisible);
    },

    toggleTheme() {
        toggleTheme();
    }
};
