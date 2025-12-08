import { searchController } from "./search.controller.js";
import { startTypingEffect } from "./typing.effect.js";
import { initSuggestions } from "./suggestions.view.js";

export function initSearch() {
    const input = document.getElementById("searchInput");

    input.addEventListener("keydown", e => {
        if (e.key === "Enter") {
            searchController.searchEnter(input.value);
        }
    });

    startTypingEffect();
    initSuggestions();
}
