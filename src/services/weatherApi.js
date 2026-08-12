const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export async function getWeather(city) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city
      )}&units=metric&appid=${API_KEY}`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "City not found");
    }

    return data;

  } catch (error) {
    console.error("getWeather error:", error);

    throw new Error(
      error.message || "Failed to fetch weather"
    );
  }
}


export async function getForecast(city) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(
        city
      )}&units=metric&appid=${API_KEY}`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || "Forecast not found"
      );
    }

    return data;

  } catch (error) {
    console.error("getForecast error:", error);

    throw new Error(
      error.message || "Failed to fetch forecast"
    );
  }
}