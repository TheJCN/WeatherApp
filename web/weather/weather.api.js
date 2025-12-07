const API_KEY = "8f0fa31f1e2c426ca5f130723250312";
const BASE = "https://api.weatherapi.com/v1";

export const weatherApi = {

    async searchCity(query) {
        const url = `${BASE}/search.json?key=${API_KEY}&q=${encodeURIComponent(query)}`;
        const res = await fetch(url);
        return res.json();
    },

    async getForecast(city) {
        const query = `${city.name}, ${city.region}, ${city.country}`;
        const url = `${BASE}/forecast.json?key=${API_KEY}&q=${encodeURIComponent(query)}&days=2`;

        const res = await fetch(url);
        return res.json();
    }
};
