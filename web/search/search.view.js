import { searchController } from "/web/search/search.controller.js";
import { startTypingEffect } from "/web/search/typing.effect.js";
import { initSuggestions } from "/web/search/suggestions.view.js";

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
