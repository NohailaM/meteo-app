import { useState, useEffect } from "react";
import "./App.css";

import CurrentWeather from "./Components/CurrentWeather/CurrentWeather";
import WeatherDetails from "./Components/CurrentWeather/WeatherDetails";
import ForecastSection from "./Components/Forecast/ForecastSection";
import SearchBar from "./Components/SearchBar/SearchBar";
import DayWeekToggle from "./Components/Toggle/DayWeekToggle";

import {
  getWeather,
  getForecast,
} from "./services/weatherApi";

export default function App() {

  const [city, setCity] = useState("rabat");

  const [weather, setWeather] = useState(null);

  const [forecast, setForecast] = useState(null);

  const [isWeek, setIsWeek] = useState(false);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");


  useEffect(() => {

    async function fetchWeather() {

      setLoading(true);
      setError("");

      try {

        const weatherData = await getWeather(city);

        const forecastData = await getForecast(city);

        setWeather(weatherData);
        setForecast(forecastData);

      } catch (error) {

        console.error("Weather error:", error);

        setError(error.message || "City not found");

      } finally {

        setLoading(false);

      }
    }

    fetchWeather();

  }, [city]);


  const condition =
    weather?.weather?.[0]?.main || "Clear";

  const weatherClass =
    condition.toLowerCase();


  return (

    <div className={`weather-app ${weatherClass}`}>

      {/* SEARCH */}

      <SearchBar setCity={setCity} />


      {/* ERROR */}

      {error && (

        <div className="weather-error">

          ⚠️ {error}

        </div>

      )}


      {/* CURRENT WEATHER */}

      <CurrentWeather

        city={weather?.name || city}

        temp={
          weather
            ? Math.round(weather.main.temp)
            : "--"
        }

        condition={
          weather
            ? condition
            : "Loading..."
        }

        maxTemp={
          weather
            ? Math.round(weather.main.temp_max)
            : "--"
        }

        minTemp={
          weather
            ? Math.round(weather.main.temp_min)
            : "--"
        }

      />


      {/* WEATHER DETAILS */}

      <WeatherDetails

        humidity={
          weather
            ? weather.main.humidity
            : "--"
        }

        wind={
          weather
            ? weather.wind.speed
            : "--"
        }

        feelsLike={
          weather
            ? Math.round(weather.main.feels_like)
            : "--"
        }

        visibility={
          weather
            ? Math.round(weather.visibility / 1000)
            : "--"
        }

      />


      {/* TOGGLE */}

      <DayWeekToggle

        isWeek={isWeek}

        setIsWeek={setIsWeek}

      />


      {/* FORECAST */}

      {forecast ? (

        <ForecastSection

          isWeek={isWeek}

          forecast={forecast}

        />

      ) : (

        <div className="forecast-loading">

          Loading forecast...

        </div>

      )}


      {/* UPDATE */}

      {loading && (

        <div className="small-loading">

          Updating weather...

        </div>

      )}

    </div>
  );
}