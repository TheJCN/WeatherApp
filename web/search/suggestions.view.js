import { searchController } from "/web/search/search.controller.js";

export function initSuggestions() {
    const input = document.getElementById("searchInput");
    const box = document.getElementById("suggestions");
    let timer = null;

    input.addEventListener("input", () => {
        clearTimeout(timer);
        timer = setTimeout(async () => {
            const list = await searchController.searchSuggestions(input.value);
            render(list);
        }, 250);
    });

    function render(list) {
        if (!list?.length) return box.classList.add("hidden");
        box.classList.remove("hidden");
        box.innerHTML = "";

        list.forEach(c => {
            const div = document.createElement("div");
            div.className = "suggestion-item";
            div.textContent = `${c.name}, ${c.country}`;

            div.onclick = () => {
                input.value = c.name;
                box.classList.add("hidden");
                searchController.searchEnter(c.name);
            };

            box.appendChild(div);
        });
    }

    document.addEventListener("click", e => {
        if (!box.contains(e.target) && e.target !== input) {
            box.classList.add("hidden");
        }
    });
}
