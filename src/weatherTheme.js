const themeLabels = {
  clear: "Clear skies",
  "partly-cloudy": "Partly cloudy",
  cloudy: "Cloudy skies",
  overcast: "Overcast",
  drizzle: "Drizzle",
  rain: "Rain",
  thunderstorm: "Thunderstorm",
  snow: "Snowfall",
  fog: "Low visibility",
};

function classifyDescription(description) {
  if (description.includes("thunder")) return "thunderstorm";
  if (description.includes("drizzle")) return "drizzle";
  if (description.includes("rain")) return "rain";
  if (description.includes("snow")) return "snow";
  if (["fog", "mist", "haze", "smoke", "dust", "sand", "ash"].some((word) => description.includes(word))) {
    return "fog";
  }
  if (description.includes("clear")) return "clear";
  if (description.includes("overcast")) return "overcast";
  if (description.includes("cloud")) {
    return description.includes("few") || description.includes("scattered")
      ? "partly-cloudy"
      : "cloudy";
  }
  return "cloudy";
}

export function getWeatherTheme(weatherData) {
  const observation = weatherData?.weather?.[0];
  const conditionId = Number(observation?.id);
  const description = observation?.description?.toLowerCase() ?? "";
  const rainAmount = Number(weatherData?.rain?.["1h"] ?? 0);
  const snowAmount = Number(weatherData?.snow?.["1h"] ?? 0);

  let theme;
  if (conditionId >= 200 && conditionId < 300) {
    theme = "thunderstorm";
  } else if (conditionId >= 300 && conditionId < 400) {
    theme = "drizzle";
  } else if (conditionId >= 500 && conditionId < 600) {
    theme = "rain";
  } else if (conditionId >= 600 && conditionId < 700) {
    theme = "snow";
  } else if (conditionId >= 700 && conditionId < 800) {
    theme = "fog";
  } else if (conditionId === 800) {
    theme = "clear";
  } else if (conditionId === 801) {
    theme = "partly-cloudy";
  } else if (conditionId === 802) {
    theme = "cloudy";
  } else if (conditionId >= 803 && conditionId < 900) {
    theme = "overcast";
  } else {
    theme = classifyDescription(description);
  }

  let intensity = "normal";
  if (theme === "drizzle") {
    intensity = "light";
  } else if (theme === "rain") {
    intensity =
      rainAmount >= 7.5 || [502, 503, 504, 522, 531].includes(conditionId)
        ? "heavy"
        : rainAmount > 0 && rainAmount < 2.5 || [500, 520].includes(conditionId)
          ? "light"
          : "moderate";
  } else if (theme === "snow") {
    intensity =
      snowAmount >= 4 || [602, 622].includes(conditionId)
        ? "heavy"
        : [600, 620].includes(conditionId)
          ? "light"
          : "moderate";
  } else if (theme === "thunderstorm") {
    intensity =
      rainAmount >= 7.5 || [202, 212, 221, 232].includes(conditionId)
        ? "heavy"
        : "moderate";
  }

  return {
    theme,
    intensity,
    label: themeLabels[theme] ?? themeLabels.cloudy,
  };
}
