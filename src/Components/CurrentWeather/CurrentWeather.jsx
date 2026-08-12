import {
  WiDaySunny,
  WiCloudy,
  WiRain,
  WiSnow,
  WiThunderstorm,
} from "react-icons/wi";

import "./CurrentWeather.css";

function CurrentWeather({ city, temp, condition, maxTemp, minTemp }) {

  function getWeatherIcon(condition) {
    switch (condition) {
      case "Clear":
        return <WiDaySunny className="weather-icon" />;

      case "Clouds":
        return <WiCloudy className="weather-icon" />;

      case "Rain":
        return <WiRain className="weather-icon" />;

      case "Snow":
        return <WiSnow className="weather-icon" />;

      case "Thunderstorm":
        return <WiThunderstorm className="weather-icon" />;

      default:
        return <WiDaySunny className="weather-icon" />;
    }
  }

  return (
    <div className="current-weather">

      <h2 className="city-name">{city}</h2>

      {getWeatherIcon(condition)}

      <h1 className="temperature">{Math.round(temp)}°</h1>

      <h2 className="weather-status">{condition}</h2>

      <div className="temp-range">
        <span>{maxTemp}°</span>
        <span>{minTemp}°</span>
      </div>

    </div>
  );
}

export default CurrentWeather;