// Maps OpenWeatherMap's main condition strings to a simple emoji icon —
// avoids needing an external icon library or image assets.
const ICONS = {
  Clear: "☀️",
  Clouds: "☁️",
  Rain: "🌧️",
  Drizzle: "🌦️",
  Thunderstorm: "⛈️",
  Snow: "❄️",
  Mist: "🌫️",
  Fog: "🌫️",
  Haze: "🌫️",
};

export const weatherIcon = (main) => ICONS[main] || "🌡️";
