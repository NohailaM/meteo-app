import { WiHumidity } from "react-icons/wi";
import { FiWind, FiEye } from "react-icons/fi";
import { FaTemperatureHigh } from "react-icons/fa";

import "./WeatherDetails.css";

function WeatherDetails({
  humidity,
  wind,
  feelsLike,
  visibility
}) {
  return (
    <div className="weather-details">

      {/* Humidity */}
      <div className="detail-card">
        <WiHumidity className="detail-icon" />

        <div>
          <h4>Humidity</h4>
          <p>{humidity}%</p>
        </div>
      </div>


      {/* Wind */}
      <div className="detail-card">
        <FiWind className="detail-icon" />

        <div>
          <h4>Wind</h4>
          <p>{wind} m/s</p>
        </div>
      </div>


      {/* Feels Like */}
      <div className="detail-card">
        <FaTemperatureHigh className="detail-icon" />

        <div>
          <h4>Feels Like</h4>
          <p>{feelsLike}°</p>
        </div>
      </div>


      {/* Visibility */}
      <div className="detail-card">
        <FiEye className="detail-icon" />

        <div>
          <h4>Visibility</h4>
          <p>{visibility} km</p>
        </div>
      </div>

    </div>
  );
}

export default WeatherDetails;