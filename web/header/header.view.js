import { headerController } from "/web/header/header.controller.js";

export async function loadHeader() {
    const html = await fetch("/web/header/header.html").then(r => r.text());
    document.getElementById("header").innerHTML = html;

    initHeaderEvents();
}

function initHeaderEvents() {

    const menu = document.getElementById("settingsMenu");
    let menuOpen = false;

    const actions = {
        logo:     () => headerController.goTo("index.html"),
        settings: () => { toggleMenu(); },
        themeToggle: () => headerController.toggleTheme(),
        about:    () => headerController.goTo("about.html"),
        closeMenu: () => closeMenu()
    };

    document.addEventListener("click", (e) => {
        const id = e.target.id;

        if (id in actions) {
            actions[id]();
            return;
        }

        if (!menu.contains(e.target) && id !== "settings") {
            closeMenu();
        }
    });

    function toggleMenu() {
        menuOpen = !menuOpen;
        headerController.toggleSettingsMenu(menuOpen);
    }

    function closeMenu() {
        menuOpen = false;
        headerController.toggleSettingsMenu(false);
    }
}
