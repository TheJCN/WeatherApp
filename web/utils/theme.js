const saved = localStorage.getItem("theme");

if (saved === "dark") {
    document.documentElement.classList.add("dark");
}

export function toggleTheme() {
    document.documentElement.classList.toggle("dark");

    if (document.documentElement.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.removeItem("theme");
    }
}
