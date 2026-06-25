import axios from "axios";

const weatherClient = axios.create({
  baseURL: "https://api.openweathermap.org/data/2.5",
});

const WEATHER_API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export const fetchCurrentWeather = async (city = "Bengaluru") => {
  const response = await weatherClient.get("/weather", {
    params: { q: city, units: "metric", appid: WEATHER_API_KEY },
  });
  return response.data;
};
