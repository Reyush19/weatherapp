import axios from "axios";
import { useEffect, useState } from "react";
import WeatherAtmosphere from "./WeatherAtmosphere.jsx";
import { getWeatherTheme } from "./weatherTheme.js";
import NavBar from "./navbar.jsx";
import "./App.css";

const OPENWEATHER_API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

function Home() {
  const [weatherData, setWeatherData] = useState(null);
  const [city, setCity] = useState("Kathmandu");
  const [isLoading, setIsLoading] = useState(true);
  const [unit, setUnit] = useState(() => {
    const savedUnit = window.localStorage.getItem("unit");
    return savedUnit === "imperial" ? "imperial" : "metric";
  });
  const [isDarkTheme, setIsDarkTheme] = useState(() => {
    return window.localStorage.getItem("colorTheme") === "dark";
  });
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const fetchWeatherData = async () => {
      if (!OPENWEATHER_API_KEY) {
        if (!cancelled) {
          setWeatherData(null);
          setError(
            "Weather API key is missing. Add VITE_OPENWEATHER_API_KEY to your .env.local file.",
          );
          setIsLoading(false);
        }
        return;
      }

      try {
        setError("");
        setIsLoading(true);
        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${encodeURIComponent(OPENWEATHER_API_KEY)}&units=${unit}`,
        );
        if (!cancelled) {
          setWeatherData(response.data);
          setIsLoading(false);
        }
      } catch (requestError) {
        if (!cancelled) {
          setWeatherData(null);
          setError(
            requestError.response?.data?.message || "Unable to load weather data.",
          );
          setIsLoading(false);
        }
      }
    };

    fetchWeatherData();
    return () => {
      cancelled = true;
    };
  }, [city, unit]);

  const handleUnitChange = () => {
    const newUnit = unit === "metric" ? "imperial" : "metric";
    setUnit(newUnit);
    window.localStorage.setItem("unit", newUnit);
  };

  const handleThemeChange = (event) => {
    const darkTheme = event.target.checked;
    setIsDarkTheme(darkTheme);
    window.localStorage.setItem("colorTheme", darkTheme ? "dark" : "light");
  };

  const weatherTheme = weatherData
    ? getWeatherTheme(weatherData)
    : { theme: "loading", intensity: "normal", label: "Finding your sky" };
  const temperatureUnit = unit === "metric" ? "°C" : "°F";

  return (
    <main
      className={`weather-app weather-theme--${weatherTheme.theme} ${isDarkTheme ? "color-theme-dark" : "color-theme-light"}`}
    >
      <WeatherAtmosphere
        theme={weatherTheme.theme}
        intensity={weatherTheme.intensity}
      />
      <div className="weather-layout">
        <NavBar />
        <header className="weather-header">
          <div className="weather-brand">
            <p className="eyebrow">A window into the sky</p>
            <h1>Weather, in the moment.</h1>
          </div>
          <div className="weather-tools">
            <div className="weather-status" aria-live="polite">
              <span className="status-indicator" />
              <span>{weatherTheme.label}</span>
            </div>
            <label className="theme-switch">
              <span>{isDarkTheme ? "Dark" : "Light"}</span>
              <input
                type="checkbox"
                role="switch"
                aria-label="Dark theme"
                checked={isDarkTheme}
                onChange={handleThemeChange}
              />
              <span className="theme-switch-track" aria-hidden="true">
                <span className="theme-switch-thumb">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {isDarkTheme ? (
                      <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
                    ) : (
                      <>
                        <circle cx="12" cy="12" r="4" />
                        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                      </>
                    )}
                  </svg>
                </span>
              </span>
            </label>
          </div>
        </header>

        <section className="location-panel" aria-label="Weather location">
          <div>
            <p className="section-label">Your location</p>
            <label htmlFor="city">Explore another city</label>
          </div>
          <select
            id="city"
            value={city}
            onChange={(event) => setCity(event.target.value)}
          >
            <option value="Kathmandu">Kathmandu</option>
            <option value="Pokhara">Pokhara</option>
            <option value="Butwal">Butwal</option>
            <option value="Biratnagar">Biratnagar</option>
            <option value="Bhaktapur">Bhaktapur</option>
          </select>
        </section>

        {isLoading ? (
          <section className="weather-results loading-card" aria-live="polite">
            <span className="loading-orbit" aria-hidden="true" />
            <p>Reading the sky above {city}...</p>
          </section>
        ) : error ? (
          <p role="alert" className="weather-error">{error}</p>
        ) : weatherData ? (
          <section className="weather-results" aria-labelledby="current-weather-title">
            <div className="weather-hero">
              <div className="weather-current">
                <p className="section-label">Right now in</p>
                <h2 id="current-weather-title">{weatherData.name}</h2>
                <p className="weather-description">
                  {weatherData.weather[0].description}
                </p>
              </div>
              <img
                className="weather-icon"
                src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
                alt=""
              />
              <div className="temperature-group">
                <p className="temperature">
                  {weatherData.main.temp.toFixed(1)}
                </p>
                <button
                  type="button"
                  className="unit-toggle"
                  aria-label={`Switch to ${unit === "metric" ? "Fahrenheit" : "Celsius"}`}
                  onClick={handleUnitChange}
                >
                  {temperatureUnit}
                </button>
              </div>
            </div>
            <dl className="weather-details" aria-label="Weather details">
              <div>
                <dt>Feels like</dt>
                <dd>{weatherData.main.feels_like.toFixed(1)}{temperatureUnit}</dd>
              </div>
              <div>
                <dt>Humidity</dt>
                <dd>{weatherData.main.humidity}%</dd>
              </div>
              <div>
                <dt>Wind</dt>
                <dd>
                  {weatherData.wind.speed.toFixed(1)}{" "}
                  {unit === "metric" ? "m/s" : "mph"}
                </dd>
              </div>
              <div>
                <dt>Pressure</dt>
                <dd>{weatherData.main.pressure} hPa</dd>
              </div>
              <div>
                <dt>Visibility</dt>
                <dd>
                  {unit === "metric"
                    ? `${(weatherData.visibility / 1000).toFixed(1)} km`
                    : `${(weatherData.visibility / 1609.344).toFixed(1)} mi`}
                </dd>
              </div>
            </dl>
          </section>
        ) : (
          <section className="weather-results loading-card" aria-live="polite">
            <span className="loading-orbit" aria-hidden="true" />
            <p>Reading the sky above {city}...</p>
          </section>
        )}

        <footer className="weather-footer">
          <span>Live conditions</span>
          {weatherData && <span>{weatherData.sys.country}</span>}
        </footer>
      </div>
    </main>
  );
}

export default Home;
