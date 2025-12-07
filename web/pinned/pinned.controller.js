const STORAGE_KEY = "pinnedCities";

export const pinnedController = {

    getAll() {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    },

    saveAll(list) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    },

    add(city) {
        const list = this.getAll();

        const exists = list.some(c =>
            c.name === city.name &&
            c.region === city.region &&
            c.country === city.country
        );

        if (!exists) {
            list.push(city);
            this.saveAll(list);
        }
    },

    remove(city) {
        const updated = this.getAll().filter(c =>
            !(c.name === city.name &&
                c.region === city.region &&
                c.country === city.country)
        );

        this.saveAll(updated);
    }
};
