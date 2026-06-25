import { useEffect, useState } from "react";
import { fetchCurrentWeather } from "../services/weatherApi";
import { weatherIcon } from "../services/weatherIcon";

const WeatherWidget = ({ city = "Bengaluru" }) => {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCurrentWeather(city)
      .then(setWeather)
      .catch(() => setError("Couldn't load weather right now."));
  }, [city]);

  return (
    <div className="overflow-hidden rounded-xl bg-slate-800 text-white">
      <div className="bg-pink-500 px-4 py-2 text-sm font-semibold">
        {new Date().toLocaleString()}
      </div>
      <div className="p-4">
        {error && <p className="text-sm text-red-400">{error}</p>}
        {!error && !weather && <p className="text-sm text-slate-400">Loading weather…</p>}
        {weather && (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-3xl">{weatherIcon(weather.weather[0]?.main)}</span>
              <div>
                <p className="text-3xl font-bold leading-none">{Math.round(weather.main.temp)}°C</p>
                <p className="text-sm text-slate-400">{weather.weather[0]?.description}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center text-xs text-slate-300">
              <div>
                <p className="font-bold">{weather.wind.speed} km/h</p>
                <p>Wind</p>
              </div>
              <div>
                <p className="font-bold">{weather.main.pressure} mbar</p>
                <p>Pressure</p>
              </div>
              <div>
                <p className="font-bold">{weather.main.humidity}%</p>
                <p>Humidity</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherWidget;
