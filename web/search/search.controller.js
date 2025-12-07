import { weatherApi } from "../weather/weather.api.js";
import { loadWeather } from "../weather/weather.controller.js";

export const searchController = {

    async searchEnter(query) {
        if (!query.trim()) return;
        const result = await weatherApi.searchCity(query.trim());
        if (result?.length) {
            await loadWeather(result[0]);
        }
    },

    async searchSuggestions(query) {
        if (!query.trim()) return [];
        return await weatherApi.searchCity(query.trim());
    }
};
