function WeatherAtmosphere({ theme, intensity }) {
  return (
    <div
      className={`weather-atmosphere weather-atmosphere--${theme} weather-intensity--${intensity}`}
      aria-hidden="true"
    />
  );
}

export default WeatherAtmosphere;
