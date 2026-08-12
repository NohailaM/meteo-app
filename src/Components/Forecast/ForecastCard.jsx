import {
  WiDaySunny,
  WiCloudy,
  WiRain,
  WiSnow,
  WiThunderstorm,
} from "react-icons/wi";

import "./ForecastCard.css";

function ForecastCard({ day, temp, condition, active }) {

  function getWeatherIcon(condition) {
    switch (condition) {
      case "Clear":
        return <WiDaySunny className="forecast-icon" />;

      case "Clouds":
        return <WiCloudy className="forecast-icon" />;

      case "Rain":
        return <WiRain className="forecast-icon" />;

      case "Snow":
        return <WiSnow className="forecast-icon" />;

      case "Thunderstorm":
        return <WiThunderstorm className="forecast-icon" />;

      default:
        return <WiDaySunny className="forecast-icon" />;
    }
  }

  return (
    <div className={`forecast-card ${active ? "active" : ""}`}>

      <h3>{day}</h3>

      {getWeatherIcon(condition)}

      <h2>{temp}°</h2>

    </div>
  );
}

export default ForecastCard;