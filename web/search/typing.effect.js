export function startTypingEffect() {
    const el = document.getElementById("typingText");
    const input = document.getElementById("searchInput");

    const words = ["Weather App", "Moscow", "Tokyo", "Berlin", "London"];
    let i = 0, ci = 0, forward = true, stop = false;

    function tick() {
        if (stop) return;
        let word = words[i];

        if (forward) {
            el.textContent = word.slice(0, ci++);
            if (ci > word.length) {
                forward = false;
                return setTimeout(tick, 1000);
            }
        } else {
            el.textContent = word.slice(0, ci--);
            if (ci < 0) {
                forward = true;
                i = (i + 1) % words.length;
                return setTimeout(tick, 400);
            }
        }

        setTimeout(tick, forward ? 160 : 90);
    }

    el.addEventListener("click", activate);
    input.addEventListener("mousedown", activate);

    function activate() {
        stop = true;
        el.style.opacity = "0";
        input.style.opacity = "1";
        input.style.pointerEvents = "all";
        input.focus();
    }

    input.addEventListener("blur", () => {
        if (!input.value.trim()) {
            stop = false;
            el.style.opacity = "1";
            input.style.opacity = "0";
            input.style.pointerEvents = "none";
            tick();
        }
    });

    tick();
}
