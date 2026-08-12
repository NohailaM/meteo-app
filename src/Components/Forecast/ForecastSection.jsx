import ForecastCard from "./ForecastCard";
import "./ForecastSection.css";

function ForecastSection({ isWeek, forecast }) {

  if (!forecast) {
    return null;
  }

  // =========================
  // DAY - كل 3 ساعات
  // =========================

  const hourlyForecast = forecast.list.slice(0, 5);


  // =========================
  // WEEK - يوم واحد من كل نهار
  // =========================

  const dailyForecast = [];

  forecast.list.forEach((item) => {

    const date = new Date(item.dt * 1000);

    const day = date.toLocaleDateString([], {
      weekday: "short",
    });

    // ناخدو غير أول forecast ديال كل نهار
    const alreadyExists = dailyForecast.some(
      (forecastItem) => forecastItem.day === day
    );

    if (!alreadyExists) {
      dailyForecast.push({
        day: day,
        temp: item.main.temp,
        condition: item.weather[0].main,
        dt: item.dt,
      });
    }

  });


  // =========================
  // DATA اللي غادي نعرضو
  // =========================

  const dataToDisplay = isWeek
    ? dailyForecast.slice(0, 5)
    : hourlyForecast;


  return (
    <div className="forecast-section">

      {dataToDisplay.map((item, index) => {

        // DAY
        if (!isWeek) {

          const date = new Date(item.dt * 1000);

          const hour = date.toLocaleTimeString([], {
            hour: "numeric",
            minute: "2-digit",
          });

          return (
            <ForecastCard
              key={item.dt}
              day={index === 0 ? "NOW" : hour}
              temp={Math.round(item.main.temp)}
              condition={item.weather[0].main}
              active={index === 0}
            />
          );
        }


        // WEEK

        return (
          <ForecastCard
            key={item.dt}
            day={item.day}
            temp={Math.round(item.temp)}
            condition={item.condition}
          />
        );

      })}

    </div>
  );
}

export default ForecastSection;